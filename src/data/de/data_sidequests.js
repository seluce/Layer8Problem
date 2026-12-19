export const sidequests = [

    {
        id: "sq_toilet_1",
        kind: "text",
        title: "Mission: Porzellan",
        text: "Deine Blase meldet 'Füllstand: 110%'. Du hast es eilig. Doch zwischen dir und der erlösenden Keramik steht Björn, der Marketing-Leiter. Er scannt den Flur wie ein Raubtier auf der Suche nach einem Opfer für ein 'spontanes Brainstorming'.",
        opts: [
            { 
                t: "Ergeben Blickkontakt herstellen", 
                next: "path_toilet_pastel", 
                m: 60, l: -20, a: 30, b: -10, 
                r: "Anfängerfehler! Er hakt dich sofort unter: 'Ah, Müller! Perfekt! Wir brauchen dein Tech-Mindset zu den neuen Pastellfarben für das Logo!' Du sitzt 60 Minuten im Meeting. Deine Blase platzt fast. Hölle auf Erden." 
            },
            { 
                t: "Aggressiv durchrennen", 
                m: 2, l: 0, a: 10, b: 5, 
                r: "Du rempelst ihn fast um. 'PLATZ DA! BIO-NOTFALL!' Björn starrt dir entsetzt hinterher. 'Kein Flow, der Typ...', murmelt er. Unhöflich, aber effektiv." 
            },
            { 
                t: "'HINTER DIR! ELON MUSK!'", 
                next: "path_toilet_lie", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du brüllst und zeigst in die andere Richtung. Björn wirbelt herum: 'Wo?! Der Disruptor?!'. Du nutzt die Sekunde und sprintest in die Kabine. Knapp, aber erfolgreich." 
            }
        ]
    },
    {
        id: "sq_toilet_2a",
        kind: "text",
        title: "Meeting: 'Color of Success'",
        reqStory: "path_toilet_pastel",
        text: "Björn hat dich wieder eingeladen. Da du beim letzten Mal nicht weggelaufen bist, hält er dich für interessiert. 'So, IT-Brain! Welche Farbe passt besser zum Serverraum-Feng-Shui? 'Soft Salmon' oder 'Baby Breath Blue'?' Alle starren dich erwartungsvoll an.",
        opts: [
            { 
                t: "'Blau kühlt die Hardware.'", 
                m: 30, l: -10, a: 10, b: 0, 
                r: "Du hältst einen Vortrag über Thermodynamik. Nach 30 Minuten schlafen alle. Sieg durch Monotonie." 
            },
            { 
                t: "'Vantablack. Wie meine Seele.'", 
                m: 10, l: 5, a: -5, b: 0, 
                r: "Björn notiert eifrig: 'Oh, Edgy! Dark Mode für Wände! Genial!' Sie lieben es. Du bist jetzt der 'Chief Visionary Officer' wider Willen." 
            }
        ]
    },
    {
        id: "sq_toilet_2b",
		char: "Egon",
        kind: "text",
        title: "Der Fehlalarm",
        reqStory: "path_toilet_lie",
        text: "Hausmeister Egon steht mit einem Werkzeugkasten vor dir. 'Björn sagte, hier war ein Promi? Oder ein Feuer? Er hat was von 'heißer Luft' geredet. Ich soll die Lüftung checken.'",
        opts: [
            { 
                t: "'War nur ein Test.'", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Egon zuckt mit den Schultern. 'Mir egal, ich werde stündlich bezahlt.' Er setzt sich hin und macht Pause. Du hast einen Verbündeten." 
            },
            { 
                t: "'Ich musste aufs Klo.'", 
                rep: { "Egon": 5 },
                m: 10, l: 0, a: 5, b: 0, 
                r: "Egon lacht dreckig. 'Guter Trick. Muss ich mir merken.' Er erzählt es aber weiter. Dein Ruf als 'Lügner' steigt." 
            }
        ]
    },
    {
        id: "sq_cake_1",
        kind: "text",
        title: "Der Kuchen-Krieg",
        text: "Ein unbekannter Held hat Geburtstagskuchen spendiert. Mächtige Schoko-Sahne-Torte! Doch Chantal (Marketing) blockiert den Zugang und hält einen Monolog über ihre neue 'Low-Carb-High-Sadness'-Diät. Im Hintergrund lauern schon hungrige Kollegen.",
        opts: [
            { 
                t: "Das letzte Stück demonstrativ vor dem Chef essen", 
                next: "path_cake_boss", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 10, a: 5, b: 25, 
                r: "Du schiebst dir das letzte Stück genüsslich in den Mund, genau als der Chef danach greift. Er greift ins Leere. Er starrt auf deine schokolierten Lippen, sein Gesicht läuft dunkelrot an. Er flüstert: 'Das war meins...'" 
            },
            { 
                t: "Kuchen schnappen & flüchten", 
                next: "path_cake_sugar", 
                rep: { "Chantal": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Zack! Während Chantal Luft holt, greifst du dir ein riesiges Stück mit der bloßen Hand und verschwindest im Serverraum. Die Sahne klebt überall, aber der Zucker-Rush setzt sofort ein." 
            },
            { 
                t: "Höflich warten & zuhören", 
                next: "path_cake_crumb", 
                rep: { "Chantal": 5 },
                m: 30, l: -5, a: 20, b: 0, 
                r: "Schwerer Fehler. Während Chantal über Kalorien referiert, fällt der Vertrieb wie ein Heuschreckenschwarm über das Blech her. Als sie fertig ist, ist das Blech blankgeputzt. Du stehst vor dem Nichts." 
            }
        ]
    },
    {
        id: "sq_cake_2a",
        kind: "text",
        title: "Der Zucker-Trip",
        reqStory: "path_cake_sugar",
        text: "Du sitzt am Platz. Das war zu viel Zucker auf leeren Magen. Deine Pupillen vibrieren. Du siehst plötzlich den Matrix-Code auf deinem Bildschirm. Die Excel-Tabelle spricht zu dir: 'Füttere mich mit Daten!'",
        opts: [
            { 
                t: "Sich für den Zucker-Crash unter den Tisch legen", 
                m: 30, l: 20, a: 10, b: 10, 
                r: "Der Absturz kommt hart. Du rollst dich unter dem Schreibtisch zusammen und wimmerst leise. Kevin findet dich und denkt, du bist tot. Er stiehlt deinen Bürostuhl." 
            },
            { 
                t: "Die Zucker-Welle reiten und durcharbeiten", 
                m: 60, l: -30, a: -10, b: 0, 
                r: "Du tippst mit Lichtgeschwindigkeit. Deine Hände sind nur noch Schemen. Du hast Arbeit für drei Wochen in einer Stunde erledigt. Leider ist alles in Wingdings-Schriftart. Egal, es fühlte sich gut an." 
            }
        ]
    },
    {
        id: "sq_cake_2b",
        kind: "text",
        title: "Das Krümel-Monster",
        reqStory: "path_cake_crumb",
        text: "Der Hunger treibt dich in den Wahnsinn. Du bist allein in der Küche. Auf dem leeren Kuchenblech kleben noch Reste von Sahne und Schokostreuseln. Niemand ist zu sehen...",
        opts: [
            { 
                t: "Das Blech ablecken, Würde ist relativ", 
				 rep: { "Dr. Wichtig": -2 },	
                m: 5, l: 5, a: -10, b: 10, 
                r: "Du leckst gierig über das Metall. Plötzlich geht das Licht an. Der Großkunde aus Japan steht mit dem Chef in der Tür. Sie starren dich an. Du hast Sahne an der Nase. Der Chef sagt leise: 'Wir finden allein raus.'" 
            },
            { 
                t: "Einen alten Keks aus der Ritze essen", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du findest einen 'Prinzenrolle'-Keks hinter der Mikrowelle. Er ist weich. Er schmeckt nach Staub und Zwiebeln. Du würgst ihn runter. Der Tiefpunkt ist erreicht." 
            }
        ]
    },
    {
        id: "sq_cake_2c",
		char: "Dr. Wichtig",
        kind: "text",
        title: "Das Back-Mandat",
        reqStory: "path_cake_boss",
        text: "Der Chef zitiert dich ins Büro. Er wirkt ruhig, zu ruhig. 'Müller. Sie haben mir eine strategische Ressource (Kuchen) entzogen. Ich fordere Restitution. Sie werden morgen für das Board-Meeting backen. Und wehe, es ist Fertigmischung!'",
        opts: [
            { 
                t: "'Ich kann nur Rührei.'", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "Der Chef grinst böse. 'Dann lernen Sie es. Youtube existiert. Wenn dieser Kuchen nicht schmeckt, streiche ich Ihren Urlaub.' Der Druck ist unmenschlich." 
            },
            { 
                t: "'Ich bin Hobby-Konditor!'", 
				rep: { "Dr. Wichtig": 5 },
                m: 10, l: 5, a: -5, b: 0, 
                r: "Du kaufst beim Bäcker eine Torte, nimmst sie aus der Schachtel und streust Mehl drauf, damit es 'selbstgemacht' aussieht. Der Chef liebt es. 'Müller, Sie haben Talente!' (Kosten: 30€, aber Job gerettet)." 
            }
        ]
    },
    {
        id: "sq_fire_1",
        kind: "text",
        title: "Alarmstufe Popcorn",
        text: "WUUUP! WUUUP! Die Sirene brüllt. Es riecht nicht nach Inferno, sondern eindeutig nach verbranntem 'Salty Caramel'-Popcorn aus der Teeküche. Die Kollegen rennen panisch zum Sammelplatz.",
        opts: [
            { 
                t: "Küche stürmen!", 
                req: "fire_ext", 
                next: "path_fire_hero", 
                m: 5, l: -20, a: -20, b: -10, 
                r: "Du trittst die Küchentür ein, entsicherst den Löscher und brüllst: 'FIRE IN THE HOLE!' Eine gewaltige weiße Wolke hüllt die qualmende Mikrowelle (und das halbe Stockwerk) ein." 
            },
            { 
                t: "Die Gunst der Stunde nutzen: Plündern", 
                next: "path_fire_loot", 
                m: 10, l: 15, a: -10, b: 5, 
                r: "Während alle zu den Notausgängen stürmen, schleichst du in den verlassenen Konferenzraum. Du klaust die 'Guten Kekse' (die mit Schokolade) und verschwindest ungesehen. Chaos ist eine Leiter." 
            },
            { 
                t: "Pflichtbewusst evakuieren", 
                next: "path_fire_rain", 
                m: 45, l: -10, a: 10, b: -5, 
                r: "Du folgst den grünen Schildern. Draußen regnet es quer. Du stehst 45 Minuten frierend auf dem Parkplatz, während die Feuerwehr feststellt, dass es nur Popcorn war." 
            }
        ]
    },
    {
        id: "sq_fire_2a",
		char: "Egon",
        kind: "text",
        title: "Schneegestöber",
        reqStory: "path_fire_hero",
        text: "Der Rauch ist weg. Dafür ist die Küche jetzt komplett weiß gepudert. Hausmeister Egon betrachtet das Werk von der Tür aus und wischt mit dem Finger über den staubigen Tisch. Er sieht dich vernichtend an.",
        opts: [
            { 
                t: "'Gefahr neutralisiert!'", 
                rep: { "Egon": -5 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "'Das war eine Tüte Popcorn, Rambo!' Egon drückt dir einen Besen in die Hand. 'Du gehst hier nicht weg, bis das sauber ist.' Dein Heldenstatus bröckelt beim Fegen." 
            },
            { 
                t: "'Hust, der Rauch...' - und weg",
                rep: { "Egon": -10 }, 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du täuschst eine Rauchvergiftung vor und wankst davon. Egon flucht hinter dir her. Er wird sich rächen (wahrscheinlich klemmt morgen dein Bürostuhl)." 
            }
        ]
    },
    {
        id: "sq_fire_2b",
        kind: "text",
        title: "Süße Beute",
        reqStory: "path_fire_loot",
        text: "Der Alarm ist vorbei. Du sitzt am Platz und mampfst die gestohlenen Kekse. Bis eine Rundmail vom Chefsekretariat aufploppt: 'Wer hat während der Evakuierung das Catering für den Aufsichtsrat gestohlen?! Wir sichten die Kameras!'",
        opts: [
            { 
                t: "Die Beweis-Kekse schnell aufessen", 
                m: 5, l: 5, a: 10, b: 0, 
                r: "Du stopfst dir drei Kekse gleichzeitig in den Mund. Du verschluckst dich fast, aber die Beweise sind weg. Dein Magen rebelliert, dein Gewissen ist im Zuckerkoma." 
            },
            { 
                t: "Packung bei Kevin unterschieben",
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "Du legst die leere Packung auf Kevins Tisch. Kurz darauf hörst du Schreie aus seinem Büro. Das war böse. Sehr böse. Aber effektiv." 
            }
        ]
    },
    {
        id: "sq_fire_2c",
		char: "Dr. Wichtig",
        kind: "text",
        title: "Networking im Nieselregen",
        reqStory: "path_fire_rain",
        text: "Draußen auf dem Parkplatz stehst du direkt neben Dr. Wichtig. Er friert im Hemd und zittert. Er hat dich bemerkt. Es gibt kein Entkommen vor dem Smalltalk.",
        opts: [
            { 
                t: "Galant die Jacke anbieten", 
				rep: { "Dr. Wichtig": 10 },
                m: 10, l: -5, a: 15, b: -15, 
                r: "Du gibst ihm deine Jacke. Er nimmt sie dankbar an. 'Guter Mann, Müller.' Du frierst dir den Hintern ab und bist morgen garantiert krank, aber du hast Bonuspunkte gesammelt." 
            },
            { 
                t: "Witz machen: 'Schönes Wetter heute!'", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -5, b: 10, 
                r: "Er starrt dich an, als wärst du irre. Wasser tropft von seiner Nase. 'Sehr witzig.' Er dreht sich weg. Das war unangenehm." 
            }
        ]
    },
    {
        id: "sq_usb_1",
        kind: "text",
        title: "Fundsache",
        text: "Auf dem Flur liegt ein USB-Stick mit der Aufschrift 'GEHEIM' und einem Totenkopf-Sticker. Er liegt genau im toten Winkel der Überwachungskamera.",
        opts: [
            { 
                t: "In den Müll kicken", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Ein gezielter Tritt befördert das Sicherheitsrisiko unter den Getränkeautomaten. Aus den Augen, aus dem Sinn." 
            },
            { 
                t: "Ihn heimlich einstecken", 
                loot: "usb_stick", 
                next: "path_usb_keep", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Mit einer fließenden Bewegung lässt du den Stick in deiner Tasche verschwinden. Niemand hat es gesehen. Er gehört jetzt dir. Aber was ist drauf?" 
            },
            { 
                t: "Ihn pflichtbewusst am Empfang abgeben", 
                next: "path_usb_gabi_fail", 
                rep: { "Gabi": 5 },
                m: 10, l: -5, a: 0, b: -5, 
                r: "Du bringst ihn zu Gabi. 'Oh, danke! 'Geheim'? Spannend! Ich guck mal schnell rein, wem der gehört, bevor ich ihn ins Fundbüro lege...'" 
            }
        ]
    },
    {
        id: "sq_usb_2a",
        kind: "text",
        title: "Die Büchse der Pandora",
        reqStory: "path_usb_keep",
        text: "Du sitzt an deinem Platz und drehst den Stick in den Fingern. Die Aufschrift 'GEHEIM' brennt förmlich. Ist es die Kündigungsliste? Bitcoins? Oder nur Müll?",
        opts: [
            { 
                t: "Anschließen & Risikieren", 
                m: 15, l: 5, a: -5, b: 10, 
                r: "Die Neugier siegt. Du öffnest den Ordner. Es sind... 500 Seiten Fan-Fiction über Vampire, geschrieben von Dr. Wichtig?! 'Der Graf biss in den Hals der Buchhalterin.' Du hast jetzt mächtiges Erpressungsmaterial." 
            },
            { 
                t: "Formatieren & Behalten", 
                rem: "usb_stick", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Sicher ist sicher. Du löschst alles unwiederbringlich. Jetzt hast du einen leeren 64GB Stick für deine Urlaubsfotos. Langweilig, aber nützlich. (Item entfernt, Stick 'genutzt')" 
            }
        ]
    },
    {
        id: "sq_usb_2b",
		char: "Gabi",
        kind: "text",
        title: "Gabis Fehler",
        reqStory: "path_usb_gabi_fail",
        text: "Irgendwann winkt dich Gabi hektisch zu sich. Sie ist kreidebleich. Aus ihren Lautsprechern dröhnt russische Techno-Musik. Auf dem Bildschirm tanzen halbnackte Skelette. 'Ich hab nur auf 'Rechnung.exe' geklickt! Mach das weg, bevor der Chef kommt!'",
        opts: [
            { 
                t: "Lachen & Weggehen", 
                rep: { "Gabi": -10 },
                m: 2, l: 5, a: -5, b: 0, 
                r: "'Tja, IT-Sicherheitsschulung geschwänzt, Gabi?' Du lässt sie mit dem Techno-Problem allein. Sie wird dich dafür hassen, aber es sieht extrem lustig aus." 
            },
            { 
                t: "Helfen und den Stecker ziehen", 
                rep: { "Gabi": 5 },
                m: 5, l: -5, a: 10, b: 0, 
                r: "Du kriechst unter den Tisch und reißt das Stromkabel raus. Die Musik stirbt. Gabi atmet schwer. 'Das bleibt unter uns, okay? Hier, nimm einen Keks.'" 
            }
        ]
    },
    {
        id: "sq_printer_1",
        kind: "text",
        title: "PC LOAD LETTER",
        text: "Der Abteilungsdrucker blinkt panisch rot. Das Display meldet: 'SCHWERER PAPIERSTAU IN FACH 2'. Du öffnest Fach 2 – es ist leer. Gleichzeitig klingelt das Fax-Modul schrill wie ein altes Telefon, und aus dem Lautsprecher plärrt eine verzerrte Stimme: 'HALLO?! HÖREN SIE MICH?! ICH WILL MEINE ERBSEN!'",
        opts: [
            { 
                t: "Den Hörer abnehmen und dem Fax antworten", 
                next: "path_printer_call", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du drückst die grüne Taste. 'Hier ist Müller?' - 'WER? ICH WILL DEN BOFROST-MANN!' Der Drucker fängt plötzlich an, ratternde Geräusche zu machen, als würde er das Gespräch verdauen." 
            },
            { 
                t: "Percussive Maintenance anwenden", 
                req: "hammer", 
                next: "path_printer_smash", 
                m: 2, l: 0, a: -20, b: 10, 
                r: "BÄM! Du gibst dem Leasing-Gerät einen massiven Kinnhaken mit dem Hammer. Das Klingeln hört auf. Plastik splittert. Das Display wird schwarz. Endlich Ruhe." 
            },
            { 
                t: "Streng logisch Cyan gegen den Papierstau nachfüllen", 
                next: "path_printer_leasing", 
                m: 10, l: -5, a: 5, b: 0, 
                r: "Du folgst der Drucker-Logik: Wenn er 'Papier' sagt, meint er 'Cyan'. Du fummelst eine Kartusche rein, die du im Schrank gefunden hast. Das Blinken hört auf. Vorerst." 
            }
        ]
    },
    {
        id: "sq_printer_2a",
        kind: "text",
        title: "Die Leasing-Inquisition",
        reqStory: "path_printer_leasing",
        text: "Ein Mann in grauem Kittel steht vor dem Drucker. Auf seinem Rücken steht 'Print & Pray Solutions'. Er hält die Cyan-Kartusche hoch wie ein Beweisstück in einem Mordprozess. 'Wer hat diese nicht-zertifizierte Fremdtinte installiert? Das ist ein Verstoß gegen Paragraf 128 des Leasingvertrags. Ich muss das Gerät stilllegen.'",
        opts: [
            { 
                t: "Ihn machen lassen - Stilllegung läuft", 
                m: 20, l: 10, a: -5, b: 10, 
                r: "Er rollt den Drucker auf einer Sackkarre weg. 'Ersatz kommt in 6-8 Wochen aus Übersee.' Die Blicke der Kollegen pendeln zwischen dir und der leeren Stelle. Du hast das Drucken abgeschafft. Eigentlich ein Sieg für die Umwelt." 
            },
            { 
                t: "'Nehmen Sie auch den alten Toner?'", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "Er schnüffelt an der alten Kartusche. 'Ist das Original HP High-Yield? ... Na gut. Ich drücke ein Auge zu. Aber drucken Sie nie wieder PDFs, das mag er nicht.'" 
            }
        ]
    },
    {
        id: "sq_printer_2b",
        kind: "text",
        title: "Der Papier-Tsunami",
        reqStory: "path_printer_call",
        text: "Du kommst zurück in den Flur. Der Boden ist bedeckt mit Papier. Der Drucker läuft auf Hochtouren und druckt unaufhörlich schwarze Seiten voller Nullen und Einsen. Er versucht offenbar, das Telefonat von vorhin zu transkribieren. Der Papierstapel erreicht bald die Decke.",
        opts: [
            { 
                t: "Papier als Notizblöcke verteilen", 
                m: 15, l: -5, a: -5, b: 0, 
                r: "Recycling! Du bindest die Fehlprints zu Blöcken ('Matrix-Edition') und verteilst sie im Büro. Die Kollegen freuen sich über Gratis-Material. Kreative Problemlösung." 
            },
            { 
                t: "Stecker ziehen", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du killst den Strom. Der Drucker gibt ein letztes, trauriges Piepen von sich. Du stehst knöcheltief im Müll. Es ist vorbei." 
            }
        ]
    },
    {
        id: "sq_printer_2c",
        kind: "text",
        title: "Das Smart-Upgrade",
        reqStory: "path_printer_smash",
        text: "An der Stelle des alten Druckers steht nun ein glänzendes, futuristisches Gerät: Der 'PrintHub 360 AI'. Er hat keine Knöpfe, nur einen riesigen Touchscreen. Darauf steht: 'Um zu drucken, schließen Sie bitte ein Abo ab. 19,99€ pro Seite (Schwarzweiß).'",
        opts: [
            { 
                t: "Das Abo auf die Firmenkarte abschließen", 
				rep: { "Dr. Wichtig": -5 },
                m: 10, l: 0, a: 10, b: 20, 
                r: "Du buchst das 'Platinum-Enterprise-Paket'. Der Chef sieht die Abbuchung auf seinem Handy und bekommt Schnappatmung. Aber hey, er druckt jetzt (manchmal)!" 
            },
            { 
                t: "Schild 'DEFEKT' drankleben", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du gibst auf. Die Zukunft ist zu dumm. Du empfiehlst den Kollegen 'Stift und Papier' und gehst Mittagessen." 
            }
        ]
    },
    {
        id: "sq_investigation",
        kind: "text",
        title: "Die verschwundene Maus",
        text: "Frau Erna vom Empfang ist aufgelöst. Ihre geliebte 'Glücksmaus' (ein graues Stofftier) ist weg. Der Hauptverdächtige ist Bello, der Büro-Hund, der unschuldig unter dem Schreibtisch hechelt und so tut, als könne er kein Deutsch.",
        opts: [
            { 
                t: "Detektiv spielen & Körbchen durchsuchen", 
                next: "path_investigation_thief", 
                m: 30, l: -10, a: 10, b: -10, 
                r: "Du wühlst dich durch sein Sabber-Nest. Aha! Zwischen einem Knochen und einem alten Socken findest du die Maus. Sie ist nass und eklig. Erna ist überglücklich, Bello knurrt dich leise an. Du hast ihm sein Spielzeug geklaut." 
            },
            { 
                t: "Bello verhören - durch Anbellen", 
                next: "path_investigation_leader", 
                m: 5, l: 10, a: -10, b: 10, 
                r: "Du gehst auf alle Viere und bellst ihn laut an: 'WAU! WO IST SIE?!'. Bello ist erst verwirrt, wedelt dann aber begeistert. Der Chef kommt vorbei: 'Müller... alles okay?'. Egal, du hast jetzt den Respekt des Hundes." 
            },
            { 
                t: "Neue Maus aus dem Lager holen", 
                next: "path_investigation_bored", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "Du holst einfach eine neue Werbe-Maus aus dem Schrank. Erna nimmt sie zögernd. 'Es ist nicht dasselbe... aber danke.' Bello gähnt. Ihm ist langweilig." 
            }
        ]
    },
    {
        id: "sq_investigation_2a",
        kind: "text",
        title: "Die Geiselnahme",
        reqStory: "path_investigation_thief",
        text: "Du willst drucken, aber Bello liegt *auf* dem Drucker. Er knurrt, wenn du dich näherst. Er fordert offensichtlich Ersatz für die konfiszierte Glücksmaus. Das Papierfach ist seine Geisel.",
        opts: [
            { 
                t: "Ihn mit dem Laserpointer weglocken", 
                m: 10, l: 5, a: 0, b: 0, 
                r: "Du lässt den roten Punkt durch den Flur tanzen. Bello dreht durch, rutscht auf dem Parkett aus und jagt den Punkt bis ins Marketing. Der Drucker gehört wieder dir." 
            },
            { 
                t: "Chef rufen: 'Der Hund sabotiert die Arbeit!'", 
			    rep: { "Dr. Wichtig": 2 },	
                m: 15, l: 0, a: 20, b: 5, 
                r: "Der Chef kommt, sieht den Hund und sagt mit Babystimme: 'Na wer ist denn da ein feiner Drucker-Wächter? Ja wer denn?' Er krault Bello 10 Minuten lang. Du kriegst deinen Ausdruck nicht." 
            },
            { 
                t: "Ihm einen Donut opfern", 
                rem: "donut", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du legst den Donut auf den Boden. Bello springt runter und inhaliert das Gebäck. Der Weg zum Drucker ist frei. Bestechung funktioniert auch bei Tieren." 
            }
        ]
    },
    {
        id: "sq_investigation_2b",
        kind: "text",
        title: "Beute für das Alpha-Tier",
        reqStory: "path_investigation_leader",
        text: "Bello kommt schwanzwedelnd in dein Büro. Er sieht dich als Rudelführer. Er legt dir stolz seine neueste 'Beute' auf die Füße: Einen teuren, italienischen Herrenschuh. Er ist vollgesabbert und leicht angekaut. Er gehört definitiv dem Chef.",
        opts: [
            { 
                t: "Bello loben: 'Feiner Junge!'", 
                m: 10, l: 10, a: -20, b: 20, 
                r: "Du kraulst ihn. Bello ist so glücklich, dass er losrennt und auch den *zweiten* Schuh holt. Jetzt hast du das Paar komplett. Wenn der Chef jetzt reinkommt, bist du tot." 
            },
            { 
                t: "Den Tatort reinigen, sprich: Schuh putzen", 
                m: 20, l: -10, a: 5, b: -5, 
                r: "Du versuchst panisch, den Sabber mit Taschentüchern zu entfernen. Du stellst den Schuh nachts heimlich vor die Cheftür. Das war knapp." 
            },
            { 
                t: "Schuh heimlich unter das Sofa kicken", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du lässt das Beweisstück verschwinden. Bello guckt enttäuscht, holt den Schuh aber sofort wieder hervor. Er will 'Hol Stöckchen' spielen. Mit einem 500€-Schuh." 
            }
        ]
    },
    {
        id: "sq_investigation_2c",
        kind: "text",
        title: "Markierarbeiten",
        reqStory: "path_investigation_bored",
        text: "Weil niemand mit ihm gespielt hat, hat Bello sich selbst beschäftigt. Er steht im Serverraum (Tür war offen) und hebt das Bein an Rack 3. Das ist der Haupt-Switch.",
        opts: [
            { 
                t: "Hechtsprung, um den Strahl abzufangen", 
                m: 5, l: -5, a: 10, b: -10, 
                r: "Du wirfst dich dazwischen. Deine Hose ist nass (und warm), aber der 10.000€-Switch ist trocken. Du bist ein Held, aber du riechst streng." 
            },
            { 
                t: "Laut klatschen & 'PFUI!' schreien", 
                m: 2, l: 0, a: 10, b: -5, 
                r: "Bello erschrickt, kneift den Schwanz ein und rennt weg. Ein paar Tropfen haben das Gehäuse getroffen, aber nichts Kritisches. Du musst wischen." 
            },
            { 
                t: "Filmen für YouTube", 
                m: 5, l: 10, a: -10, b: 50, 
                r: "Du hältst drauf. *ZISCH-BRUTZEL*. Der Switch fällt aus. Das Video 'Dog vs Internet' geht viral. Du verlierst deinen Job, wirst aber Influencer." 
            }
        ]
    },
    {
        id: "sq_loose_cable",
        kind: "text",
        title: "Die Stolperfalle",
        text: "Im Flur liegt ein graues LAN-Kabel quer über dem Weg. Es sieht gefährlich aus. Dr. Wichtig kommt gleich hier lang und schaut auf sein Handy.",
        opts: [
            { 
                t: "Als Fundsache mitnehmen", 
                loot: "cable", 
                next: "path_cable_missing",			
                m: 5, l: 5, a: 0, b: 10, 
                r: "Zack, eingesteckt. 'Wer das hier liegen lässt, braucht es wohl nicht.' Du hast jetzt ein langes Kabel. Inventar +1." 
            },
            { 
                t: "Liegen lassen & zusehen", 
                m: 2, l: 10, a: 5, b: -5, 
                r: "Der Chef steigt elegant drüber, ohne aufzublicken. Du bist enttäuscht. Keine Action." 
            },
            { 
                t: "Mit Tape sichern", 
                req: "tape", 
                next: "path_cable_stuck",
                rep: { "Dr. Wichtig": 2 },					
                m: 5, l: -5, a: 0, b: -5, 
                r: "Du wickelst ordentlich Panzertape drüber. Das bewegt sich keinen Millimeter mehr. Unfallverhütungsvorschrift: Erfüllt." 
            }
        ]
    },
    {
        id: "sq_loose_cable_2a",
        kind: "text",
        title: "Bombenfest",
        reqStory: "path_cable_stuck",
        text: "Ein externer Techniker steht kniend im Flur und flucht. 'Wer hat mein Mess-Kabel hier einbetoniert?! Das war nur temporär! Ich krieg das nicht ab, ohne den Teppich rauszureißen!' Er zerrt vergeblich am Panzertape.",
        opts: [
            { 
                t: "Mit einem Teppichmesser helfen", 
                m: 20, l: -10, a: 5, b: -5, 
                r: "Ihr schneidet das Kabel gemeinsam aus dem Boden. Der Teppich hat jetzt einen hässlichen Riss. 'Sagen wir einfach, das war Verschleiß', meint der Techniker." 
            },
            { 
                t: "'Safety First!'", 
                m: 5, l: 5, a: 10, b: 0, 
                r: "'Stolperfallen sind verboten!' Der Techniker starrt dich hasserfüllt an. Er schneidet das Kabel einfach an beiden Enden ab und lässt den Rest kleben. Ein Denkmal für die Ewigkeit." 
            }
        ]
    },
    {
        id: "sq_loose_cable_2b",
        kind: "text",
        title: "Blinder Fleck",
        reqStory: "path_cable_missing",
        text: "Ein Mann von 'Secure & Safe' läuft suchend umher. 'Verdammt! Wo ist das Patchkabel? Ich sollte hier die neue 4K-Überwachungskamera für den Chef installieren! Er will sehen, wer immer früher geht!' Ohne Kabel kein Bild.",
        opts: [
            { 
                t: "'Bestimmt die Putzkolonne.'", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "'Mist. Dann muss ich morgen wiederkommen.' Er packt die Kamera wieder ein. Du hast der Belegschaft (und dir) einen weiteren Tag Freiheit erkauft. Held!" 
            },
            { 
                t: "'Das habe ich nur gefunden.'", 
                rem: "cable", 
				rep: { "Dr. Wichtig": 2 },					
                m: 5, l: -5, a: 10, b: -10, 
                r: "Du gibst es ihm. Er montiert die Kamera. Sie zeigt jetzt direkt auf DEINE Bürotür. Der Chef sieht alles. Du hast dir selbst ins Knie geschossen." 
            }
        ]
    },
    {
        id: "sq_package_open_1",
        kind: "text",
        title: "Die Festung aus Pappe",
        text: "Ein Paket für die IT liegt auf deinem Tisch. Der Absender war offensichtlich paranoid und hat eine komplette Rolle Panzertape verbraucht. Es gibt keine Lasche, keinen Anfang, nur glatte, braune Unendlichkeit.",
        opts: [
            { 
                t: "Den Karton gegen die Wand pfeffern", 
                next: "path_package_glass", 
                m: 5, l: 5, a: -20, b: 10, 
                r: "KRACH! Das Paket platzt auf wie eine reife Melone. Leider war es die Lieferung der neuen 'Magic Glass Trackpads' für den Vorstand. Das Geräusch von splitterndem Glas ist irgendwie... befriedigend." 
            },
            { 
                t: "Chirurgisch mit dem Schraubendreher öffnen", 
                req: "screw", 
                next: "path_package_stink", 
                m: 5, l: -5, a: -5, b: 0, 
                r: "Mit der Präzision eines Serienmörders stichst du durch die Schichten. Ratsch. Offen. Inhalt: 50 billige Werbe-Mauspads aus China, die stark nach einem Chemieunfall riechen." 
            },
            { 
                t: "Brutale Gewalt mit dem Haustürschlüssel", 
                next: "path_package_toner", 
                m: 10, l: -5, a: 10, b: 0, 
                r: "Du säbelst wild am Klebeband herum, bis der Karton nachgibt. Dein Schlüssel ist jetzt um 45 Grad verbogen, aber das Paket ist offen. Drinnen: Eine XXL-Toner-Kartusche." 
            }
        ]
    },
    {
        id: "sq_package_open_2a",
        kind: "text",
        title: "Der Chemie-Unfall",
        reqStory: "path_package_stink",
        text: "Der Gestank der 50 Gummimappen breitet sich im Büro aus. Es riecht nach verbranntem Reifen und Kopfschmerzen. Kollegen fangen an zu husten. Chantal fragt, ob wir renovieren.",
        opts: [
            { 
                t: "Als 'Aromatherapie' verteilen", 
				rep: { "Dr. Wichtig": -2 },	
                m: 15, l: -10, a: 5, b: 5, 
                r: "Du läufst rum und legst jedem ein Pad hin. Arbeit ist Arbeit. Nach 10 Minuten sind alle high von den Dämpfen und kichern albern. Der Chef fragt, warum keiner arbeitet." 
            },
            { 
                t: "Eine Gummi-Burg bauen", 
                m: 10, l: 10, a: -10, b: 10, 
                r: "Du stapelst die Pads um deinen Monitor. Du sitzt jetzt in einem stinkenden Iglu. Niemand kommt dir mehr näher als 2 Meter. Herrliche Ruhe, aber du arbeitest nicht." 
            },
            { 
                t: "Aus dem Fenster werfen", 
                m: 5, l: 0, a: -5, b: 20, 
                r: "Du frisbeest die Dinger einzeln aus dem zweiten Stock. Unten beschwert sich der Sicherheitsdienst über 'giftigen Regen'. Aber die Luft ist rein." 
            }
        ]
    },
    {
        id: "sq_package_open_2b",
        kind: "text",
        title: "Schlüsselmoment",
        reqStory: "path_package_toner",
        text: "Du willst den Toner ins Lager bringen, aber du hast ihn wohl mit dem Schlüssel angestochen. Eine feine Spur aus schwarzem Pulver rieselt hinter dir her. Und dein Haustürschlüssel sieht aus wie ein Korkenzieher.",
        opts: [
            { 
                t: "Schlüssel im Schloss geradebiegen", 
                m: 30, l: 10, a: 20, b: 0, 
                r: "Du steckst den krummen Schlüssel in deine Bürotür und drückst. KNACK. Abgebrochen. Jetzt kommst du heute Abend nicht in deine Wohnung UND nicht aus dem Büro. Perfekt." 
            },
            { 
                t: "Den Toner schütteln - vielleicht hilft's", 
				rep: { "Dr. Wichtig": -5 },	
                m: 5, l: 0, a: 20, b: 20, 
                r: "PUFF! Die Kartusche explodiert in einer schwarzen Wolke. Du siehst aus wie ein Schornsteinfeger aus dem 19. Jahrhundert. Der Chef fragt, ob das 'Blackfacing' ist. Abmahnungsgefahr." 
            },
            { 
                t: "Loch mit Finger zuhalten", 
				rep: { "Dr. Wichtig": 2 },	
                m: 10, l: -5, a: 10, b: -10, 
                r: "Du rennst zum Drucker. Dein Finger ist jetzt permanent schwarz. Du siehst aus, als hättest du nekrotisches Gewebe. Aber der Toner ist gerettet und der Chef muss keinen neuen kaufen." 
            }
        ]
    },
    {
        id: "sq_package_open_2c",
		char: "Dr. Wichtig",
        kind: "text",
        title: "Das Puzzle für Manager",
        reqStory: "path_package_glass",
        text: "Der Chef kommt freudig rein. 'Ist mein Magic Trackpad da? Das Paket lag doch bei Ihnen!' Du deutest auf den Haufen aus Glasstaub und Elektronikschrott in der Ecke.",
        opts: [
            { 
                t: "'Das ist Liquid-Glass-Technologie.'", 
				rep: { "Dr. Wichtig": 5 },	
                m: 5, l: 10, a: -5, b: -15, 
                r: "'Das muss so. Einfach auf den Tisch schütten und warten.' Der Chef nickt tief beeindruckt: 'Die Zukunft ist verrückt.' Er zieht zufrieden ab - und vergisst dabei komplett, warum er ursprünglich hier war." 
            },
            { 
                t: "Mit Panzertape kleben", 
				req: "tape", 
                rep: { "Dr. Wichtig": -5 },	
				m: 20, l: -10, a: 0, b: -20, 
                r: "Du wickelst den Schrott in Tape ein. Es sieht aus wie eine Kartoffel. 'Hier, Chef. Ein Prototyp aus dem Silicon Valley.' Er drückt drauf rum. 'Ergonomisch!', sagt er begeistert. Voller Erfolg." 
            },
            { 
                t: "'Das ist ein Bausatz!'", 
                m: 10, l: 5, a: 0, b: -5, 
                r: "'Das ist die IKEA-Edition, Chef. Fördert die Motorik.' Er guckt skeptisch, nimmt die Schachtel mit den Scherben aber mit. Ein beschäftigter Chef ist ein harmloser Chef." 
            }
        ]
    },
    {
        id: "sq_shelf_1",
        kind: "text",
        title: "Der schiefe Turm von Toner",
        text: "Im Lager neigt sich das Schwerlastregal mit den teuren Lasertonern bedrohlich zur Seite. Ein falscher Windhauch, und es gibt eine 5.000-Euro-Explosion aus feinem, schwarzem Staub.",
        opts: [
            { 
                t: "Handwerklich korrekt dübeln", 
                next: "path_shelf_bauamt", 
                m: 60, l: -20, a: 15, b: -5, 
                r: "Du holst die Schlagbohrmaschine. 60 Minuten Lärm, Staub und Schweiß. Das Regal steht jetzt perfekt im Lot. Keiner bemerkt es, keiner dankt es dir, aber du hast Rückenschmerzen." 
            },
            { 
                t: "Einen Warnzettel als Haftungsausschluss kleben", 
                next: "path_shelf_a38", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du kritzelst 'VORSICHT! EINSTURZGEFAHR!' auf ein Post-It, pappst es an den Holm und gehst zufrieden Mittagessen. Juristisch bist du damit aus dem Schneider. Die Physik interessiert das aber nicht." 
            },
            { 
                t: "Kabelbinder-Orgie", 
                req: "zip_ties", 
                next: "path_shelf_iso", 
                m: 10, l: -5, a: 0, b: 0, 
                r: "Du zurrst das Regal mit einem Dutzend Kabelbindern an ein Heizungsrohr. Es sieht aus wie Bondage für Möbel, aber es steht bombenfest. Nichts hält länger als ein Provisorium." 
            }
        ]
    },
    {
        id: "sq_shelf_2a",
        kind: "text",
        title: "ISO-Zertifizierung 9001",
        reqStory: "path_shelf_iso",
        text: "Der Sicherheitsbeauftragte steht vor deiner Kabelbinder-Konstruktion. Er tippt auf sein Klemmbrett. 'Das ist eine *Nicht-permanente Lastensicherung an thermischen Leitern*. Dafür brauche ich das Formblatt Z-12 für polymere Verbindungen und den Nachweis der Hitzebeständigkeit nach DIN 4102.'",
        opts: [
            { 
                t: "'Das sind Luftfahrt-Binder.'", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "'Spezialanfertigung der NASA, Herr Inspektor.' Er blinzelt. 'Ach so. Na dann... tragen Sie das bitte nachträglich in Anlage 4b ein.' Er macht einen Haken. Kompetenz durch Lügen." 
            },
            { 
                t: "Formular Z-12 suchen und ausfüllen", 
                m: 45, l: -10, a: 20, b: 0, 
                r: "Du verbringst 45 Minuten damit, die Zugfestigkeit von Plastik zu googeln und ein sinnloses Formular auszufüllen. Der Inspektor locht es ab, ohne es zu lesen. 'Ordnung muss sein.'" 
            }
        ]
    },
    {
        id: "sq_shelf_2b",
        kind: "text",
        title: "Antrag auf bauliche Veränderung",
        reqStory: "path_shelf_bauamt",
        text: "Facility Management hat das Bohrloch entdeckt. 'Haben Sie etwa in die *Brandschutzwand F90* gebohrt?! Ohne den 'Antrag auf Durchdringung von Feuerwiderstandsklassen' (dreifacher Durchschlag, rosa)?! Das muss sofort zurückgebaut und verputzt werden!'",
        opts: [
            { 
                t: "'Das war Gefahr im Verzug!'", 
                m: 10, l: 0, a: 5, b: 0, 
                r: "Du zitierst Arbeitsschutzgesetz §9. 'Ich habe Leben gerettet!' Der Facility-Typ wird unsicher. 'Na gut. Aber reichen Sie Formular 'Heldenmut im Amt' nach.' Puh." 
            },
            { 
                t: "Dübel rausziehen & Kaugummi rein", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du entfernst die Schraube. Das Regal wackelt wieder. Du stopfst Kaugummi ins Loch und malst mit Tipp-Ex drüber. 'Welches Loch? Ich sehe kein Loch.' Problem vertagt." 
            }
        ]
    },
    {
        id: "sq_shelf_2c",
        kind: "text",
        title: "Das Haus, das Verrückte macht",
        reqStory: "path_shelf_a38",
        text: "Das Regal wurde vom TÜV gesperrt ('Rotes Band'). Um ein neues zu bestellen, brauchst du den **Passierschein A38**. Die Beschaffungsstelle sagt: 'A38 gibt es beim Facility Management.' Facility sagt: 'Nein, A38 macht die Buchhaltung.' Die Buchhaltung sagt: 'A38? Das wurde durch das blaue Formular B-65 ersetzt, aber das gibt es nur beim Pförtner.'",
        opts: [
            { 
                t: "Den Chef fragen: 'Haben Sie A38?'",
				rep: { "Dr. Wichtig": -2 },	
                m: 5, l: 0, a: 10, b: 20, 
                r: "Der Chef starrt dich an. 'Müller, nehmen Sie keine Drogen während der Arbeitszeit.' Er reißt das Absperrband einfach ab. 'So. Problem gelöst.' Manchmal ist der Chef nützlich." 
            },
            { 
                t: "Zum Pförtner gehen und die Quest annehmen", 
                m: 60, l: -20, a: 50, b: -10, 
                r: "Du rennst 60 Minuten durchs Haus. Pförtner -> Poststelle -> Betriebsrat -> Kantine. Am Ende hast du Formular **A39** ('Antrag auf Erteilung eines Antrags'). Du brichst weinend zusammen. Das Regal bleibt kaputt." 
            },
            { 
                t: "Ein Regal bei IKEA kaufen und heimlich hinstellen", 
                m: 30, l: -5, a: -10, b: 10, 
                r: "Du umgehst die Bürokratie, kaufst ein Billy-Regal von deinem eigenen Geld und baust es nachts auf. Niemand stellt Fragen. Du hast das System besiegt, aber bist 30€ ärmer." 
            }
        ]
    },
    {
        id: "sq_noise_1",
        kind: "text",
        title: "Operation: Kieselstein",
        text: "Draußen spielt sich eine Szene wie aus 'Transformers' ab. Ein Schwerlast-Konvoi hat einen Bagger in der Größe eines Einfamilienhauses abgeladen. Dazu drei Presslufthammer und ein Gerät, das aussieht wie ein Laser-Bohrer. Das Ziel dieser Armada: Ein 5cm kleines Schlagloch im Gehweg. Der Boden bebt.",
        opts: [
            { 
                t: "Aus dem Fenster brüllen", 
                next: "path_noise_foreman", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du öffnest das Fenster und schreist gegen den Lärm an: 'BRAUCHT IHR DAFÜR ECHT DEN TODESSTERN?! DAS IST EIN LOCH, KEIN KRATER!' Der Vorarbeiter schaut hoch." 
            },
            { 
                t: "Kopfhörer aufsetzen", 
                req: "headphones", 
                next: "path_noise_zen", 
                m: 2, l: 5, a: -20, b: 0, 
                r: "Klick. Noise-Cancelling auf 'Maximum'. Der Weltuntergang draußen wird zu einem sanften Vibrieren in deinem Hintern. Du arbeitest im Auge des Sturms." 
            },
            { 
                t: "Das Fenster schließen", 
                next: "path_noise_sauna", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du rammst das Fenster zu. Der Lärm wird dumpfer, aber die Vibrationen lassen deine Tasse auf dem Tisch wandern. Die Luft im Büro wird sofort stickig." 
            }
        ]
    },
    {
        id: "sq_noise_2a",
        kind: "text",
        title: "Das Erwachen",
        reqStory: "path_noise_zen",
        text: "Du nimmst die Kopfhörer ab, weil dein Monitor wackelt. Draußen ist Stille. Du schaust raus. Das Schlagloch ist weg. Der Gehweg auch. Da ist jetzt einfach ein riesiger Krater, in dem der Bagger steckt. Ein Arbeiter kratzt sich am Kopf.",
        opts: [
            { 
                t: "Vorhang zu", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Was man nicht sieht, ist nicht passiert. Du machst die Jalousie runter und arbeitest im Dunkeln weiter." 
            },
            { 
                t: "Foto machen", 
				rep: { "Dr. Wichtig": -2 },	
                m: 5, l: 10, a: -5, b: 5, 
                r: "Das glaubt dir keiner. '#GermanEngineering'. Der Chef sieht dich am Fenster: 'Müller, dokumentieren Sie den Baufortschritt oder arbeiten Sie?'" 
            }
        ]
    },
    {
        id: "sq_noise_2b",
        kind: "text",
        title: "Die Rüttelplatte",
        reqStory: "path_noise_sauna",
        text: "Draußen haben sie jetzt die 'Mega-Rüttelplatte 3000' angeworfen. Dein ganzer Körper vibriert. Deine Zähne klappern. Auf dem Monitor verschwimmen die Excel-Zeilen. Es ist unmöglich zu tippen.",
        opts: [
            { 
                t: "Aufgeben und Pause machen", 
				rep: { "Dr. Wichtig": -2 },	
                m: 15, l: 10, a: -10, b: 10, 
                r: "Du gehst in die Küche (andere Gebäudeseite). Dort wackelt nur das Wasser im Glas. Der Chef fragt: 'Flüchten Sie?' Du nickst nur stumm." 
            },
            { 
                t: "Im Takt tippen", 
                m: 10, l: -5, a: 10, b: 0, 
                r: "Du versuchst, die Vibrationen auszugleichen. Das Ergebnis: 'Sseeehr geeeehhhrter Heeerrrr...'. Du gibst entnervt auf." 
            }
        ]
    },
    {
        id: "sq_noise_2c",
        kind: "text",
        title: "Budget-Planung",
        reqStory: "path_noise_foreman",
        text: "Der Vorarbeiter brüllt fröhlich zurück: 'MUSS WEG! WIR HABEN NOCH BUDGET FÜR DIESES JAHR! WENN WIR DEN DIESEL NICHT VERBRAUCHEN, KRIEGEN WIR NÄCHSTES JAHR WENIGER! WOLLEN SIE AUCH MAL BAGGERN?'",
        opts: [
            { 
                t: "Angebot annehmen: 'Ja, will ich!'", 
				rep: { "Dr. Wichtig": -15 },	
                m: 30, l: 20, a: -50, b: 20, 
                r: "Du rennst runter. 20 Minuten später sitzt du im Führerhaus und gräbst den Vorgarten der Firma um. Der Chef schaut fassungslos aus dem Fenster. Das war es wert." 
            },
            { 
                t: "Kopfschüttelnd ablehnen", 
                m: 2, l: 0, a: 10, b: 0, 
                r: "Du schließt das Fenster. Bürokratie in ihrer reinsten Form. Dein Glaube an die Menschheit sinkt um 10 Punkte." 
            }
        ]
    },
    {
        id: "sq_loot_crate_1",
        kind: "text",
        title: "Die 'Zu Verschenken' Kiste",
        text: "Jemand hat eine Kiste mit der Aufschrift 'ZU VERSCHENKEN' in den Flur gestellt. Ein Biotop aus Staub, alten Kabeln und vergessenen Büroträumen.",
        opts: [
            { 
                t: "Blind nach dem roten 'Ding' wühlen",
                loot: "stressball", 
                next: "loot_crate_taken",
                m: 10, l: 5, a: 0, b: 0, 
                r: "Igit... was ist das? Ach, nur ein alter Wut-Ball! Er ist etwas klebrig, aber drückbar." 
            },
            { 
                t: "Das silberne Glitzern untersuchen", 
                loot: "tape", 
                next: "loot_crate_taken",
                m: 10, l: 5, a: 0, b: 0, 
                r: "Der heilige Gral der Reparatur! Eine fast volle Rolle Panzertape. Damit kannst du das Universum flicken." 
            },
            { 
                t: "Das schwere 'Buch' bergen", 
                loot: "manual", 
                next: "loot_crate_taken",
                m: 10, l: 5, a: 0, b: 0, 
                r: "Du ziehst es aus dem Stapel. Es ist... ein 'Windows-95-Handbuch'! Antikes Wissen für echte Kenner." 
            },
            { 
                t: "Mutig in den Kabelsalat greifen", 
                loot: "cable", 
                next: "loot_crate_taken",
                m: 10, l: 5, a: 0, b: 0, 
                r: "Du kämpfst mit dem Knoten und gewinnst! Ein langes, graues LAN-Kabel gehört jetzt dir." 
            }
        ]
    },
    {
        id: "sq_loot_crate_2",
		char: "Egon",
        kind: "text",
        title: "Der Sammler",
        reqStory: "loot_crate_taken",
        text: "Hausmeister Egon fängt dich im Flur ab. Er wirkt begeistert. 'Hömma! Ich hab gesehen, du hast dir was aus der Kiste geangelt! Endlich einer mit Geschmack! Ich räume gerade das Archiv von 1998 aus. Ich hab da noch 500 Kilo Nadeldrucker-Papier und Disketten-Boxen. Willste das auch haben? Sonst muss ich das entsorgen!'",
        opts: [
            { 
                t: "Äh... nein danke, das reicht.", 
                rep: { "Egon": -5 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "Egons Lächeln verschwindet sofort. 'Banause. Die Jugend von heute weiß nichts mit gutem Endlospapier anzufangen.' Er schlurft beleidigt davon." 
            },
            { 
                t: "'Ja! Ich nehme alles!'", 
                rep: { "Egon": 10 },
                m: 30, l: 10, a: -10, b: 0, 
                r: "Du folgst Egon in den Keller. Ihr verbringt eine halbe Stunde damit, in uralter Hardware zu wühlen. Du nimmst nichts mit, aber Egon ist glücklich, dass jemand seinen 'Schatz' gewürdigt hat." 
            }
        ]
    },
    {
        id: "sq_chair_1",
        char: "Dr. Wichtig",
        kind: "text",
        title: "Der Chefsessel",
        text: "Der Chef hat einen neuen 'Ergonomic 3000'. Sein alter Ledersessel steht einsam auf dem Flur beim Sperrmüll. Das Leder ist abgewetzt, aber die Polsterung ist immer noch Klassen besser als dein aktueller 'Beton-Stuhl'.",
        opts: [
            { 
                t: "Ganzen Stuhl retten & tapen", 
                req: "tape", 
                rep: { "Dr. Wichtig": -5 },
                next: "path_chair_new", 
                m: 20, l: 10, a: -20, b: 0, 
                r: "Du schleifst das Monstrum in dein Büro. Eine Rolle Panzertape für die lockere Armlehne und er ist wie neu. Mad-Max-Optik, aber S-Klasse-Komfort." 
            },
            { 
                t: "Nur die Luxus-Rollen klauen", 
                req: "screw", 
                rep: { "Dr. Wichtig": -5 },
                next: "path_chair_new", 
                m: 10, l: 5, a: -10, b: 0, 
                r: "Du schraubst die High-End-Skater-Rollen ab und montierst sie unter deinen Stuhl. Endlich nicht mehr über Teppichkanten stolpern!" 
            },
            { 
                t: "Ignorieren - der Rücken ist aus Stahl", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du läufst weiter. Später am Tag meldet sich der Ischias. Selbst schuld." 
            }
        ]
    },
    {
        id: "sq_chair_2",
        kind: "text",
        title: "Thron-Nachfolge",
        reqStory: "path_chair_new",
        text: "Ahhh. Das Sitz-Upgrade macht sich bemerkbar. Du gleitest lautlos durchs Büro und wippst entspannt. Deine Aggressivität verpufft. Einziges Manko: Überall kleben noch hartnäckige 'Paw Patrol'-Sticker vom Sohn des Chefs. Marshall der Feuerwehrhund starrt dich von der Armlehne an.",
        opts: [
            { 
                t: "Versuchen, die Sticker abzuknibbeln", 
                m: 15, l: -5, a: 5, b: 0, 
                r: "Du kratzt mit dem Fingernagel an den Stickern. Es bleiben hässliche weiße Papierfetzen und Klebereste zurück. Jetzt sieht es schlimmer aus als vorher. Mist." 
            },
            { 
                t: "'Ich bin jetzt Teil der Paw Patrol.'", 
                m: 10, l: 10, a: -20, b: 0, 
                r: "Du drehst dich lachend im Kreis. 'Wuff wuff, Rettung naht!' Die Kollegen gucken komisch, aber du bist zu entspannt, um dich zu schämen. Das Leben ist gut." 
            }
        ]
    },
    {
        id: "sq_janitor_talk",
		char: "Egon",
        kind: "text",
        title: "Raucherpause mit Egon",
        text: "Du triffst Hausmeister Egon am Hintereingang. Er kämpft mit seinem Feuerzeug und flucht über 'diese neumodische Technik'.",
        opts: [
            { 
                t: "Ihm Feuer geben & zuhören", 
                rep: { "Egon": 5 },
                m: 10, l: 5, a: -5, b: 0, 
                r: "Er zieht tief an der Zigarette. 'Danke Jung. Diese digitalen Schlösser machen mich fertig! Ich hab das vom Papierlager im Keller jetzt einfach auf 0-0-0-0 gestellt. Aber sags keinem!'" 
            },
            { 
                t: "Schnell weitergehen", 
                rep: { "Egon": -2 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du hast keine Zeit für seine Geschichten. Du nickst nur kurz und gehst." 
            }
        ]
    },
    {
        id: "sq_archive_find",
        kind: "text",
        title: "Im Archiv",
        text: "Du suchst Druckerpapier im Archiv. Dabei fällt dir der Ordner 'Steuererklärung 1990' auf. Er ist ungewöhnlich dick. Du guckst rein: Er ist voller 'Mon Chéri' Pralinen. Das Geheimversteck von Sekretärin Gabi!",
        opts: [
            { 
                t: "Eine stibitzen & Klappe halten", 
                loot: "donut", 
                next: "path_archive_stolen",
                rep: { "Gabi": -2 }, 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du schiebst dir eine in den Mund. Schmeckt nach billigem Weinbrand und Staub. Aber du weißt jetzt, wo der Vorrat liegt." 
            },
            { 
                t: "Ordner zurückstellen", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "Du lässt Gabi ihren Schatz. Diskretion ist Ehrensache. Wer weiß, wie lange die da schon liegen..." 
            }
        ]
    },
    {
        id: "sq_archive_find_2a",
		char: "Gabi",
        kind: "text",
        title: "CSI: Buchhaltung",
        reqStory: "path_archive_stolen",
        text: "Irgendwann steht Gabi in deiner Bürotür. Sie trägt Latexhandschuhe. Mit einer Pinzette hält sie ein winziges, zerknülltes Stück rosa Alufolie hoch. 'Beweisstück A. Gefunden in Ihrem Papierkorb. Korrespondiert exakt mit der Fehlmenge im Ordner 'Steuer 1990'. Der Kirschlikör-Geruch in Ihrer Atemluft bestätigt den Verdacht.'",
        opts: [
            { 
                t: "'Es war Notwehr. Unterzucker.'", 
                rep: { "Gabi": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Gabi senkt die Pinzette. 'Na gut. Aber das nächste Mal füllen Sie Formular S-Ü-S (Sonderentnahme Süßwaren) aus! Ordnung muss sein!'" 
            },
            { 
                t: "'Ich kaufe dir eine neue Packung.'", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Gabi schnaubt verächtlich. 'Eine neue? Die im Ordner reifen seit 30 Jahren! Das Aroma ist unwiederbringlich zerstört!' Sie geht beleidigt, aber du bist davongekommen." 
            }
        ]
    },
    {
        id: "sq_sad_manager",
        kind: "text",
        title: "Der Zusammenbruch",
        text: "Im Flur steht der Projektleiter. Er starrt gegen die Wand und wirkt völlig apathisch. Er reagiert nicht, als du vorbeigehst.",
        opts: [
            { 
                t: "'Ein Schritt vor, zwei zurück...'",
                m: 5, l: 5, a: -10, b: 0, 
                r: "Seine Augen leuchten kurz auf. Er richtet sich auf, nimmt Haltung an. 'Tango... ja. Die Leidenschaft. Sie haben Recht. Ich muss heute Abend wieder zum Kurs.' Er nickt dir dankbar zu." 
            },
            { 
                t: "'TSCHAKKA! MINDSET!'",
                m: 5, l: 0, a: 15, b: 10, 
                r: "Er dreht sich langsam um und funkelt dich böse an. 'Gehen Sie weg. Bevor ich etwas tue, was das HR nicht erlaubt.' Das war wohl zu viel." 
            },
            { 
                t: "Schulter klopfen: 'Kopf hoch!'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Er zuckt zusammen. 'Lassen Sie mich einfach in Ruhe.' Leere Phrase, keine Wirkung." 
            }
        ]
    },
    {
        id: "sq_toner_trap",
		char: "Frau Elster",
        kind: "text",
        title: "Die Toner-Falle",
        text: "Frau Elster aus der Buchhaltung winkt dich hektisch zum Kopierer. 'Da klemmt was! Ich trau mich nicht ran, Sie sind doch der Technik-Profi!' Sie tritt auffällig weit zurück und hält sich die Hände vor das weiße Kostüm.",
        opts: [
            { 
                t: "Lunte riechen: 'Mach selbst'", 
                next: "path_toner_dodge",
                rep: { "Frau Elster": -10 }, 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Du gehst einfach weiter. 'Bin nicht zuständig für Hardware.' Hinter dir hörst du ein lautes *PUFF* und dann einen spitzen Schrei. Tja. Intuition ist alles." 
            },
            { 
                t: "Heldenmutig die Klappe öffnen", 
                next: "path_toner_explosion", 
                rep: { "Frau Elster": 2 },
                m: 25, l: -15, a: 10, b: 0, 
                r: "Du reißt die Klappe auf. BAAAAAM! Eine cyan-blaue Wolke verschluckt dich. Du schmeckst Chemie. Frau Elster kichert boshaft: 'Huch!'. Du gehst wortlos ins Bad, um dich notdürftig zu schrubben." 
            }
        ]
    },
    {
        id: "sq_toner_trap_2a",
		char: "Dr. Wichtig",
        kind: "text",
        title: "Der blaue Orden",
        reqStory: "path_toner_explosion",
        text: "Ein paar Stunden später. Du hast immer noch blaue Ränder an den Ohren und siehst aus wie ein verwaschenes T-Shirt. Der Chef persönlich erscheint. 'Müller! Frau Elster sagte, Sie haben sich heldenhaft vor die Kartusche geworfen, um den Perser-Teppich zu schützen! Das nenne ich Einsatz!'",
        opts: [
            { 
                t: "Die Legende bestätigen", 
                rep: { "Frau Elster": 2, "Dr. Wichtig": 10 },
                m: 10, l: 5, a: -10, b: -10, 
                r: "Du nickst ernst. 'Der Teppich ist das Herz der Firma, Chef.' Er ist gerührt und schenkt dir eine Schachtel 'Merci', die eigentlich für Kunden gedacht war." 
            },
            { 
                t: "Gefahrenzulage fordern", 
				rep: { "Dr. Wichtig": 5 },	
                m: 5, l: 0, a: 10, b: -5, 
                r: "Der Chef lacht laut. 'Der war gut, Müller! Humor in der Krise! Weiter so!' Er klopft dir auf die noch staubige Schulter und geht. Du hast jetzt blaue Handabdrücke auf dem Hemd." 
            }
        ]
    },
    {
        id: "sq_toner_trap_2b",
		char: "Frau Elster",
        kind: "text",
        title: "Das Schlumpf-Gespenst",
        reqStory: "path_toner_dodge",
        text: "Frau Elster kommt aus dem Waschraum. Sie hat versucht, sich zu reinigen, aber Toner ist gnadenlos. Ihr Gesicht hat nun eine permanente, zart-türkise Tönung. Sie versucht, würdevoll zu wirken und die Blicke der Kollegen zu ignorieren.",
        opts: [
            { 
                t: "Rat geben: 'Das geht nie wieder weg.'", 
                rep: { "Frau Elster": -10 },
                m: 10, l: 0, a: -10, b: 5, 
                r: "Du flüsterst es ihr im Vorbeigehen zu. Sie wird bleich (unter dem Blau). Sie rennt zurück ins Bad. Du hast jetzt Ruhe vor der Buchhaltung." 
            },
            { 
                t: "'Toller Avatar-Look!'",
                rep: { "Frau Elster": -5 }, 
                m: 15, l: 5, a: -20, b: 0, 
                r: "Sie funkelt dich böse an, kann aber nichts sagen, ohne es zuzugeben. Die Schadenfreude wärmt dein Herz wie ein kleines Lagerfeuer. Deine Laune ist bestens." 
            }
        ]
    },
    {
        id: "sq_fresh_air",
        kind: "text",
        title: "Dicke Luft",
        text: "Im Meetingraum 'Aquarium' stinkt es bestialisch nach Mettbrötchen, Zwiebeln und Angstschweiß. Jemand hat das Fenster zugelassen, und die Luft steht wie eine Wand. Dir wird fast übel im Vorbeigehen.",
        opts: [
            { 
                t: "Luft anhalten & weitergehen", 
                next: "path_bio_hazard", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Sollen sie doch in ihrem Mief ersticken. Nicht dein Problem. Du beschleunigst den Schritt, bevor der Geruch sich in deiner Kleidung festsetzt." 
            },
            { 
                t: "Das Fenster zum Lüften kippen", 
                next: "path_wasp_chaos", 
                m: 5, l: -5, a: -5, b: 20, 
                r: "Frische Luft strömt rein! Und mit ihr eine riesige, aggressive Wespe. Sie sticht den Vertriebsleiter direkt in die Lippe. Er schreit: 'BÜLLER! ACHEN SIE DAS WEG!' Das Chaos beginnt." 
            }
        ]
    },
    {
        id: "sq_fresh_air_wasp",
        kind: "text",
        title: "Terror im Aquarium",
        reqStory: "path_wasp_chaos",
        text: "Stunden später. Das Meeting läuft noch – theoretisch. Tatsächlich kauern der Chef und der Vorstand unter dem Konferenztisch. Die Wespe patrouilliert wie ein Kampfhubschrauber durch den Raum. Der Vertriebsleiter sieht aus wie ein Kugelfisch. Niemand traut sich zur Tür.",
        opts: [
            { 
                t: "Die Tür von außen abschließen", 
                m: 10, l: 5, a: -10, b: 10, 
                r: "Klick. 'Zu ihrer eigenen Sicherheit', murmelst du. Drinnen bricht Panik aus. Du lehnst dich an die Scheibe und genießt die Show. Das ist besser als Fernsehen." 
            },
            { 
                t: "Reinspringen & Wespe klatschen", 
                loot: "manual",
				rep: { "Dr. Wichtig": 5 },	
                m: 20, l: -10, a: 10, b: -10, 
                r: "Du stürmst rein und erschlägst das Biest mit einer Akte. Applaus brandet auf (unter dem Tisch). Der Chef kriecht hervor: 'Müller, Sie sind befördert! Also... emotional.'" 
            }
        ]
    },
    {
        id: "sq_fresh_air_bio",
        kind: "text",
        title: "ABC-Alarm",
        reqStory: "path_bio_hazard",
        text: "Der Flur ist abgesperrt. Männer in gelben Vollschutzanzügen mit Atemgeräten kommen aus dem Meetingraum. Einer hält ein Messgerät hoch, das rot blinkt. 'Wir messen extrem hohe Schwefel-Werte! Verdacht auf Biogas-Leck! Evakuierung!' Es riecht nach 4 Stunden altem Zwiebelmett und Angstschweiß.",
        opts: [
            { 
                t: "'Das ist nur das Mett.'", 
				rep: { "Dr. Wichtig": 2 },	
                m: 5, l: 0, a: 10, b: -20, 
                r: "Der Einsatzleiter starrt dich durch das Visier an. 'Wollen Sie mir sagen, Ihre Kollegen dünsten Giftgas aus?!' Der Chef wird rot (vor Scham). Der Einsatz wird teuer." 
            },
            { 
                t: "Panik schüren: 'Rettet euch!'", 
				rep: { "Dr. Wichtig": -2 },	
                m: 10, l: 20, a: -10, b: 5, 
                r: "Du rennst schreiend zum Ausgang. 'Der Mett-Tod kommt für uns alle!' Du hast früher Feierabend, weil das Gebäude geräumt wird. Clever." 
            }
        ]
    },
    {
        id: "sq_package_help",
        kind: "text",
        title: "Die schwere Kiste",
        text: "Die neue Praktikantin bricht fast unter einem riesigen Paket zusammen. 'Puh... das muss zum Marketing in den 1. Stock... können Sie...?' Sie zittert schon, und das Paket rutscht ihr fast aus den Händen.",
        opts: [
            { 
                t: "'Tschakka!' rufen", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Du ballst die Faust: 'Du schaffst das! Glaube an dich!' Sie schaut dich mit toten Augen an, schleppt sich aber weiter. Dein Rücken bleibt heil, dein Karma ist im Keller." 
            },
            { 
                t: "Ritterlich helfen und tragen", 
                next: "path_package_helped", 
                rep: { "Chantal": -10 },
                m: 15, l: -20, a: 25, b: -10, 
                r: "Du wuchtest das Ding hoch. Uff. Beton? Du schleppst es schwitzend die Treppe hinunter in den 1. Stock. Chantal vom Marketing reißt die Tür auf: 'WAS SOLL DAS HIER?! Das habe ich storniert! Nimm das sofort wieder mit, du Idiot!' PENG. Tür zu. Dein Hals schwillt vor Wut." 
            }
        ]
    },
    {
        id: "sq_package_return",
        kind: "text",
        title: "Retoure des Grauens",
        reqStory: "path_package_helped",
        text: "Du stehst wieder im Flur. Das Paket ist schwer. Die Praktikantin sitzt darauf und weint leise in ihr Klemmbrett. 'Ich wusste das nicht... Chantal ist so böse... Und ich weiß nicht, wie man eine Retoure für Gefahrgut macht...'",
        opts: [
            { 
                t: "'Einfach beim Empfang abkippen.'", 
                m: 5, l: 10, a: -20, b: 10, 
                r: "Du schiebst das Paket in den Aufzug, drückst 'EG' und rennst weg, bevor die Türen schließen. Die Praktikantin kichert entsetzt. 'Das ist Problem-Lösung 2.0', rufst du. Schadenfreude pur!" 
            },
            { 
                t: "Trösten & Erledigen: 'Ich mach das.'", 
                m: 20, l: -10, a: 15, b: -10, 
                r: "Du nimmst ihr das Klemmbrett ab. 'Geh dir einen Kaffee holen.' Du schleppst das Paket zur Poststelle, füllst Formular R-7 aus ('Grund: Empfänger ist zickig') und klebst das Label drauf. Nervige Arbeit, aber du hast Ruhe vor dem Chef." 
            },
            { 
                t: "'Wir machen das zusammen.'", 
                m: 30, l: -5, a: 10, b: -10, 
                r: "Du erklärst ihr geduldig das Warenwirtschaftssystem. Es dauert 30 Minuten. Sie versteht nichts, hört aber auf zu weinen. Es ist mühsam, aber es sieht sehr produktiv aus." 
            }
        ]
    },
    {
        id: "sq_alarm_fail_1",
        kind: "text",
        title: "Der rote Knopf",
        text: "Du lehnst dich im Flur an die Wand. Plötzlich: SCHRILL! Du hast den Feueralarm ausgelöst! Der Hausmeister rennt wütend herbei.",
        opts: [
            { 
                t: "So tun als wäre es ein Test",
                m: 2, l: 5, a: 0, b: 0, 
                r: "Er glaubt dir nicht. 'Verschwinde!' Er dreht dir demonstrativ den Rücken zu, schirmt das Tastenfeld mit seinem breiten Kreuz ab und bringt die Sirene zum Schweigen." 
            },
            { 
                t: "Entschuldigen & Wegrennen", 
                next: "path_alarm_escalation", 
                m: 5, l: 0, a: 10, b: 20, 
                r: "Du rennst weg. Der Hausmeister brüllt dir nach: 'IDIOT! Jedes Mal muss ich **4-7-1-1** eingeben wegen solchen Deppen!' Du hast Ärger, aber den Code gehört." 
            }
        ]
    },
    {
        id: "sq_alarm_fail_2",
        kind: "text",
        title: "Einsatzleitung",
        reqStory: "path_alarm_escalation",
        text: "Du dachtest, mit dem Wegrennen war dein Alarm-Fehltritt erledigt? Falsch. Kevin hat panisch die 112 gewählt. Wegen DIR steht jetzt ein kompletter Löschzug vor der Tür. Sechs Mann in Vollmontur stürmen mit Äxten und Kettensägen den Flur: 'WO IST DER BRANDHERD?! WIR WOLLEN WAS EINTRETEN!'",
        opts: [
            { 
                t: "'Ich habe Rauch gerochen!'", 
				rep: { "Dr. Wichtig": 2 },	
                m: 5, l: -5, a: 15, b: -10, 
                r: "Du stellst dich den Männern mit den Äxten. 'Ich habe den Knopf gedrückt! Da war Rauch!' Der Einsatzleiter nickt anerkennend. 'Besser einmal zu viel als zu wenig!' Sie rücken ab. Der Chef lobt deine Wachsamkeit." 
            },
            { 
                t: "Den Feuerwehrmännern Kaffee anbieten", 
                m: 20, l: 5, a: -20, b: 5, 
                r: "Die Jungs sind schwer enttäuscht, dass sie nichts löschen dürfen. Du kochst Kaffee. Sie setzen sich mit rußigen Stiefeln auf den Teppich und erzählen Geschichten. Die Stimmung ist top, die Arbeit steht still." 
            },
            { 
                t: "'Ich wars nicht!'", 
                m: 10, l: 10, a: -5, b: 0, 
                r: "Du verriegelst dich in der Kabine. Du hörst, wie draußen Türen eingetreten werden. Irgendwann ziehen sie ab. Die Rechnung über den Fehlalarm (2.500€) landet beim Chef." 
            }
        ]
    },
    {
        id: "sq_elster_blockade_1",
		char: "Frau Elster",
        kind: "text",
        title: "Der Drache bewacht den Hort",
        text: "Frau Elster sitzt mit verschränkten Armen auf dem Aktenordner 'Budgetplanung', den du dringend brauchst. 'Den gebe ich nicht raus! Nur über meine Leiche!' Sie sieht blass und unterzuckert aus. Ihr Magen knurrt hörbar.",
        opts: [
            { 
                t: "Das Fenster aufreißen und auf Zugluft setzen",
                rep: { "Frau Elster": -2 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du öffnest das Fenster weit. Es sind 8 Grad draußen. Frau Elster kreischt: 'MEINE NIEREN! ES ZIEHT!' Sie rafft ihre Strickjacke zusammen und flüchtet in den Flur. Der Ordner gehört dir." 
            },
            { 
                t: "Es ihr einfach wegnehmen",
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: 20, b: 20, 
                r: "Du greifst nach dem Ordner. Ein kurzes Handgemenge. Sie hat spitze, manikürte Fingernägel. Du hast den Ordner, aber drei blutige Striemen auf dem Handrücken. 'Körperverletzung!', keift sie." 
            },
            { 
                t: "Den 'Erdnuss-Power-Riegel' anbieten",
                next: "path_elster_allergy",
                rep: { "Frau Elster": -10 },
                m: 5, l: -10, a: 50, b: 100, 
                r: "Du hältst ihr den Riegel hin. Ihre Augen leuchten gierig auf. Sie reißt die Packung auf und beißt herzhaft hinein. Sie kaut, schluckt... und ihre Augen weiten sich in Panik. Das war ein Fehler." 
            },
            { 
                t: "Die garantiert nussfreie Alpenmilch anbieten",
                rep: { "Frau Elster": 5 },
                m: 10, l: 5, a: -10, b: 0, 
                r: "Sie studiert misstrauisch die Zutatenliste. 'Kann Spuren von Nüssen enthalten... nein, Moment, hier steht: Nussfrei.' Sie lächelt. 'Sehr aufmerksam, Müller.' Sie tauscht Ordner gegen Schokolade." 
            }
        ]
    },
    {
        id: "sq_elster_blockade_2",
        kind: "text",
        title: "Die Nuss-Inquisition",
        reqStory: "path_elster_allergy",
        text: "Neue Hausordnung! Aufgrund des 'Elster-Attentats' (alle starren dich an) gilt ab sofort Alarmstufe Rot für Schalenfrüchte. Der Sicherheitsdienst 'SafeSnack' kontrolliert Taschen am Eingang. Kevin weint, weil sein Studentenfutter konfisziert und im Hof kontrolliert gesprengt wurde.",
        opts: [
            { 
                t: "'Ich rieche Haselnuss bei Kevin!'", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 20, b: 10, 
                r: "Du lenkst den Verdacht von dir ab. Das Sonderkommando stürmt Kevins Büro. Er hatte nur ein Nougat-Croissant, aber er wird trotzdem verhört. Dein Ruf ist ruiniert, aber du bist sicher." 
            },
            { 
                t: "Snickers auf dem Herrenklo verkaufen", 
                m: 20, l: 5, a: -10, b: -20, 
                r: "Du wirst zum Escobar der Süßwaren. Kollegen treffen dich heimlich in Kabine 3. 'Hast du das Zeug?' Du tauschst Riegel gegen Bargeld. Der Nervenkitzel ist besser als Arbeit." 
            }
        ]
    },
    {
        id: "sq_secret_meeting_1",
        kind: "text",
        title: "Der Kopierraum",
        text: "Du öffnest die Tür zum Kopierraum. Der Geruch von Ozon und billigem Parfum schlägt dir entgegen. Da stehen der strenge Finanzchef und die rabiate Kantinen-Chefin... sehr eng umschlungen auf dem Großraumkopierer. Sie springen auseinander. Der Finanzchef wischt sich hektisch Lippenstift von der Wange.",
        opts: [
            { 
                t: "Die Tür wortlos schließen - Omertà", 
                next: "path_affair_secret", 
                m: 10, l: 5, a: -10, b: -10, 
                r: "Du nickst knapp, schließt die Tür und gehst. Du hast nichts gesehen. Aber sie wissen, dass du es gesehen hast. Ein stiller Pakt ist besiegelt." 
            },
            { 
                t: "'Druckt ihr auch beidseitig?'", 
                next: "path_affair_joke", 
                m: 5, l: 0, a: 20, b: 20, 
                r: "Der Finanzchef läuft purpurrot an: 'RAUS HIER! MÜLLER! Wenn Sie ein Wort sagen, streiche ich Ihr Budget auf Null!' Die Kantinen-Chefin bricht wortlos einen Bleistift durch, während sie dich anstarrt." 
            }
        ]
    },
    {
        id: "sq_secret_meeting_2a",
        kind: "text",
        title: "Geschäfte unter der Tür",
        reqStory: "path_affair_secret",
        text: "Später am Tag. Du sitzt auf Kabine 3. Unter der Tür erscheinen teure Leder-Slipper. Die Stimme des Finanzchefs flüstert: 'Müller? Wir schätzen Ihre Diskretion.' Ein Umschlag wird unter der Tür durchgeschoben. Darin: Deine genehmigte Spesenabrechnung und ein in Goldfolie gewickeltes Trüffel-Sandwich.",
        opts: [
            { 
                t: "'Ich bin nicht käuflich.'", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du schiebst den Umschlag mit dem Fuß zurück. Schweigen. 'Ein Fehler, Müller', flüstert er. Die Schritte entfernen sich. Dein moralischer Kompass ist intakt, dein Magen leer." 
            },
            { 
                t: "Das 'Bestechungsgeld' annehmen", 
                m: 40, l: 10, a: -30, b: -20, 
                r: "Du hebst den Umschlag vom Fliesenboden auf. 'Danke, Chef', flüsterst du zurück. Er geht. Du isst das Sandwich auf dem Klo (unhygienisch, aber lecker). Du gehörst jetzt zur Familie." 
            }
        ]
    },
    {
        id: "sq_secret_meeting_2b",
        kind: "text",
        title: "Verhör auf dem Thron",
        reqStory: "path_affair_joke",
        text: "Später am Tag. Du suchst Ruhe auf Kabine 3. Das Licht im Vorraum geht aus. Teure Leder-Slipper stoppen direkt vor deiner Tür. Die Stimme des Finanzchefs hallt durch den dunklen Raum: 'Müller... Wer Witze macht, braucht kein Budget. Und die Küche lässt ausrichten: Vorsicht bei der Pilzsuppe.'",
        opts: [
            { 
                t: "Kleinlaut entschuldigen", 
                m: 5, l: -5, a: 10, b: -10, 
                r: "'Es war nur ein Scherz, Chef! Ich habe nichts gesehen!' Stille. Dann geht das Licht wieder an." 
            },
            { 
                t: "'Ich habe Fotos!' - ein Bluff", 
                m: 15, l: 0, a: -10, b: 20, 
                r: "Du hörst ein scharfes Einatmen. 'Das würden Sie nicht wagen.' - 'Wollen wir es testen?', fragst du kühn. Er stampft wütend davon. Dein Herz rast vor Triumph." 
            }
        ]
    },
    {
        id: "sq_manual_read_1",
        kind: "text",
        title: "Die digitale Apokalypse",
        text: "Stille. Tödliche Stille. Spotify stoppt. Ladebalken frieren ein. Das Internet ist tot. Der Chef stürmt aus seinem Büro, als stünde sein Schreibtisch in Flammen: 'WIR SIND OFFLINE! TUN SIE WAS! WIR VERLIEREN MILLIARDEN... PRO SEKUNDE!'",
        opts: [
            { 
                t: "Das heilige Handbuch konsultieren", 
                req: "manual", 
                next: "path_cable_hunt",
                rep: { "Dr. Wichtig": 5 },				
                m: 15, l: -20, a: -5, b: -20, 
                r: "Du schlägst das Handbuch auf. Seite 1: 'Die Internet-Zuleitung (rotes Kabel) ist physisch zu prüfen.' Du entdeckst das besagte Kabel, das aus deinem Fenster ins Freie führt. Du kletterst seufzend hinterher ins Ungewisse." 
            },
            { 
                t: "Demonstrativ Candy Crush zocken", 
                next: "path_sys_fake", 
				rep: { "Dr. Wichtig": -15 },
                m: 30, l: 20, a: 0, b: 50, 
                r: "Du lehnst dich entspannt zurück. *Dudel-Dudel*. Die Firma brennt, aber du knackst den Highscore. Der Chef starrt fassungslos auf dein Display. Seine Halsschlagader beginnt gefährlich zu pochen." 
            },
            { 
                t: "Wildes Tippen vortäuschen", 
                next: "path_sys_fake", 
				rep: { "Dr. Wichtig": 5 },
                m: 10, l: -5, a: 10, b: -5, 
                r: "Du öffnest vier Terminals und lässt 'ping google.com' in grün auf schwarz laufen. Dazu hämmerst du sinnlos auf die Tasten. Der Chef nickt ehrfürchtig: 'Er ist im Mainframe! Lassen wir ihn arbeiten!'" 
            }
        ]
    },
    {
        id: "sq_manual_read_2a",
        kind: "text",
        title: "Das Ende der Leitung",
        reqStory: "path_cable_hunt",
        text: "Zwei Stunden und drei Ebenen Dreck später. Du bist diesem verdammten roten Internet-Kabel aus dem Handbuch über den matschigen Hof, durch Lagerhalle 3 und unter dem Porsche vom Chef gefolgt. Jetzt merkst du: Es führt in einer Schleife zurück ins Gebäude... direkt in den Pausenraum neben deinem Büro! Das Kabel liegt lose am Boden. In der Internet-Buchse steckt stattdessen: Ein Waffeleisen. Azubi Kevin grinst dich teigverschmiert an.",
        opts: [
            { 
                t: "'Gib mir eine Waffel ab.'", 
                rep: { "Kevin": 10, "Dr. Wichtig": -10 },
                m: 5, l: 10, a: -20, b: 10, 
                r: "Es riecht einfach zu gut. Du wartest 3 Minuten. Kevin gibt dir eine Herzwaffel ab. Dann erst stellst du das Internet wieder her. Der Chef tobt wegen der Verzögerung, aber die Waffel war es wert." 
            },
            { 
                t: "Stecker tauschen & Kevin belehren", 
                rep: { "Dr. Wichtig": 10, "Kevin": -5 },
                m: 20, l: -10, a: 10, b: -20, 
                r: "Du reißt das Waffeleisen raus und rammst das Internet wieder rein. 'Waffeln oder Weltwirtschaft, Kevin?!' Er guckt traurig. Aber im Büro nebenan hörst du Jubelschreie: 'WIR SIND WIEDER ONLINE!'" 
            }
        ]
    },
    {
        id: "sq_manual_read_2b",
        kind: "text",
        title: "Log-Datei-Analyse",
        reqStory: "path_sys_fake",
        text: "Das Internet geht längst wieder (irgendwer hat wohl den Stecker gefunden). Du dachtest, dein Nichtstun während der Krise wäre unbemerkt geblieben. Falsch. IT-Leiter 'Sandalen-Jörg' taucht an deinem Tisch auf. Er hält einen Ausdruck hoch. 'Müller, wir haben die Logs vom heutigen Crash geprüft. Während die Firma brannte, hatten Sie 0kb Datendurchsatz, aber extrem hohe Highscore-Aktivität. Erklären Sie das.'",
        opts: [
            { 
                t: "'Wollen Sie einen Keks?'", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "Du schiebst ihm deine Prinzenrolle hin. Er zögert, greift dann zu und krümelt alles voll. 'Ich habe nichts gesehen', murmelt er mit vollem Mund. IT-Sicherheit kostet genau 1,49€." 
            },
            { 
                t: "'Ich habe den Cache manuell sortiert.'", 
                m: 5, l: 5, a: 10, b: 10, 
                r: "Jörg zieht eine Augenbraue hoch. 'Den Cache... sortiert? Alphabetisch?' Er seufzt tief über so viel Inkompetenz und geht kopfschüttelnd. Du gilst jetzt als DAU (Dümmster Anzunehmender User), bist aber fein raus." 
            }
        ]
    },
    {
        id: "sq_lost_stick_1",
        kind: "text",
        title: "Der verbotene Datenträger",
        text: "Auf dem Spülkasten der Toilette liegt einsam ein USB-Stick. Mit dickem, roten Edding steht darauf geschrieben: 'STRENG PRIVAT! NICHT ANFASSEN!'. Es ist der klassische Köder. Deine Admin-Finger kribbeln, als wäre es der Ring der Macht.",
        opts: [
            { 
                t: "Die Todsünde begehen und ihn am PC anschließen", 
                req: "usb_stick", 
                next: "path_stick_godmode", 
                m: 10, l: 5, a: 0, b: 20, 
                r: "Die Neugier gewinnt in Rekordzeit. Du steckst ihn ein. *Klick*. Ein Fenster öffnet sich. Keine Pornos, kein Virus. Sondern eine Datei namens 'MASTER_CONTROL_V3.exe'. Du startest sie. Ein grüner Totenkopf erscheint. Du ziehst den Stick schnell wieder ab. Hoffentlich hat das keiner gesehen." 
            },
            { 
                t: "Paranoid werden und ihn im Klo runterspülen", 
                next: "path_stick_hunt", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du nimmst den Stick mit spitzen Fingern, wirfst ihn in die Schüssel und drückst ab. *Gurgel... Weg.* Keine Forensik der Welt holt den wieder zurück." 
            },
            { 
                t: "Brav sein und ihn am Empfang abgeben", 
                next: "path_stick_hunt", 
                rep: { "Gabi": 2 },
                m: 10, l: -5, a: 0, b: -5, 
                r: "Du bringst das Ding zu Gabi am Empfang. Sie wirft ihn achtlos in die 'Fundsachen-Kiste' zu den alten Regenschirmen. 'Danke, Schatz', murmelt sie. Du gehst mit reinem Gewissen zurück an die Arbeit." 
            }
        ]
    },
    {
        id: "sq_lost_stick_2a",
        kind: "text",
        title: "God Mode Aktiviert",
        reqStory: "path_stick_godmode",
        text: "Seit du diesen mysteriösen USB-Stick vom Klo eingesteckt hast, verhält sich dein Computer seltsam. Jetzt ploppt ein Fenster auf: 'ADMIN-ZUGRIFF BESTÄTIGT'. Du siehst ALLES. Die Live-Feeds der Kameras, die Gehaltslisten (Kevin verdient mehr als du?!) und einen Button 'Gebäude-Selbstzerstörung'. Du bist versehentlich zum digitalen Gott der Firma geworden.",
        opts: [
            { 
                t: "Robin Hood: Allen Mitarbeitern Hitzefrei geben", 
                m: 20, l: -10, a: -20, b: 20, 
                r: "Du hackst den Terminkalender und trägst für alle 'Bezahlte Freistellung wegen Sonnenstich' ein. Jubel brandet durch die Flure. Du faltest die Hände hinter dem Kopf. Das war der beste Arbeitstag aller Zeiten." 
            },
            { 
                t: "Kurzerhand das eigene Gehalt verzehnfachen", 
                m: 50, l: -20, a: -10, b: 10, 
                r: "Tipp, Tipp, Enter. Dein Kontostand in der Datenbank hat jetzt drei Nullen mehr. Du löschst die Logs. Das System fragt: 'Soll ich auch die Kaffeemaschine im Vorstandsbüro überhitzen lassen?' Du klickst auf 'Ja'. Macht fühlt sich beunruhigend gut an." 
            }
        ]
    },
    {
        id: "sq_lost_stick_2b",
        kind: "text",
        title: "Operation: Broken Arrow",
        reqStory: "path_stick_hunt",
        text: "Erinnerst du dich an den USB-Stick, den du neulich entsorgt oder abgegeben hast? Tja. Das war wohl der Hardware-Schlüssel für die Firmen-Firewall. Weil der fehlt, denkt das Gebäude jetzt, es wird angegriffen. Ein schwarzer Hubschrauber kreist über dem Hof. Ein SWAT-Team seilt sich ab. 'WIR SUCHEN DAS ARTEFAKT! KEINER VERLÄSST DEN RAUM!'",
        opts: [
            { 
                t: "'Das Klo hat ihn!'", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "Du zeigst mit zitterndem Finger weg von dir. Das Sondereinsatzkommando stürmt los. Du hörst Schreie und das Geräusch einer Kettensäge (vielleicht für die Rohre?). Du versteckst dich unter dem Schreibtisch. Überleben ist alles." 
            },
            { 
                t: "Den Helden spielen: 'Ich habe es zerstört!'", 
				rep: { "Dr. Wichtig": 5 },
                m: 10, l: -5, a: -10, b: 20, 
                r: "Der Einsatzleiter starrt dich an. 'Zerstört? Das waren die einzigen Backups der schwarzen Kassen!' Er funkelt den Chef an. 'Abbruch! Wir müssen die Beweise verbrennen!' Das Team zieht ab. Der Chef sieht dich entsetzt an. Du hast die Firma gerettet... oder ruiniert." 
            }
        ]
    },
    {
        id: "sq_cable_hunt_1",
		char: "Dr. Wichtig",
        kind: "text",
        title: "Panik am Papierfach",
        text: "Alarmstufe Rot! Der CEO steht mit hochrotem Kopf und pulsierender Halsschlagader vor dem Abteilungsdrucker. 'Ich muss diesen Fusions-Vertrag JETZT unterschreiben! Die Japaner warten! Warum druckt das Ding nicht?!' Deine Diagnose: Das USB-Verbindungskabel fehlt. Einfach weg.",
        opts: [
            { 
                t: "Verzweifelt einen WLAN-Hotspot improvisieren", 
                next: "path_merger_labels",
                rep: { "Dr. Wichtig": -5 },				
                m: 5, l: -5, a: 5, b: 10, 
                r: "Du richtest eine wilde Umleitung über den Etikettendrucker der Logistik ein. Der Vertrag kommt raus... auf 500 kleinen Klebe-Etiketten. Der CEO muss puzzeln, aber er unterschreibt auf den Stickern. Die Verbindung bleibt jedoch aktiv..." 
            },
            { 
                t: "Skrupellos das Kabel bei Azubi Kevin klauen", 
                next: "path_merger_success", 
                rep: { "Kevin": -5 , "Dr. Wichtig": 10 },
                m: 10, l: 0, a: -10, b: -10, 
                r: "Du schleichst zu Kevins Platz, reißt das Kabel aus seinem Scanner und stöpselst es beim Chef ein. Kevin wundert sich, warum sein Gerät 'tot' ist, traut sich aber nicht zu fragen. Der Drucker rattert. Der CEO unterschreibt triumphierend." 
            },
            { 
                t: "'Tja, Hardware-Defekt.'", 
                next: "path_merger_fail", 
				rep: { "Dr. Wichtig": -15 },
                m: 5, l: -5, a: 10, b: 20, 
                r: "Du meldest: 'Kritisches Fehlen von Infrastruktur.' Der CEO starrt dich fassungslos an. 'WOFÜR BEZAHLE ICH SIE EIGENTLICH?!' Er versucht, den Vertrag auf einer Serviette zu unterschreiben, aber der Stift reißt das Papier. Er stürmt raus." 
            }
        ]
    },
    {
        id: "sq_cable_hunt_2a",
        kind: "text",
        title: "Die glorreiche Fusion",
        reqStory: "path_merger_success",
        text: "Der Fusions-Vertrag, den du gerettet hast? Tja. Wir haben fusioniert. Mit 'Crazy Harrys Restposten-Rampe'. Überall im Büro stehen jetzt aufblasbare Flamingos und Paletten mit abgelaufener Dosenwurst. Der CEO strahlt: 'Das sind Synergien, Leute! Wir bezahlen Gehälter ab jetzt in Wurst!'",
        opts: [
            { 
                t: "'Wir sind ein Tech-Unternehmen!'", 
                m: 5, l: 0, a: 5, b: 5, 
                r: "Der CEO lacht. 'Nicht mehr! Wir sind jetzt Marktführer für Tech-Wurst!' Er wirft dir eine Dose an den Kopf. Du hast Kopfschmerzen, aber immerhin Recht." 
            },
            { 
                t: "Mitmachen und einen Flamingo aufblasen", 
                m: 15, l: -5, a: -10, b: -10, 
                r: "Du richtest dir ein Nest aus Dosenwurst unter deinem Schreibtisch ein. Die Arbeitseffizienz ist bei Null, aber man verhungert wenigstens nicht." 
            }
        ]
    },
    {
        id: "sq_cable_hunt_2b",
        kind: "text",
        title: "Börsen-Crash",
        reqStory: "path_merger_fail",
        text: "Du liest die Wirtschaftsnachrichten. Eilmeldung: 'Global Player OMEGA CORP meldet Insolvenz an!' Grund: Ein gescheiterter Fusions-Deal wegen 'technischer Unzulänglichkeiten'. 50.000 Arbeitsplätze sind weg. Der CEO der anderen Firma wurde weinend in einem Karton gesehen. Und das alles wegen einem fehlenden USB-Kabel.",
        opts: [
            { 
                t: "Auf den Absturz wetten", 
                m: 20, l: 5, a: -20, b: 10, 
                r: "Du nutzt dein Insiderwissen und kaufst Put-Optionen. Während die Welt brennt, machst du Gewinn." 
            },
            { 
                t: "Schuldgefühle haben", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du hast quasi im Alleingang eine Rezession ausgelöst. Aber hey, dein Drucker-Kabel ist immer noch weg. Prioritäten." 
            }
        ]
    },
    {
        id: "sq_cable_hunt_2c",
        kind: "text",
        title: "Logistik-Chaos",
        reqStory: "path_merger_labels",
        text: "Der Lagerleiter wankt herein, sichtbar am Ende. 'Sagen Sie dem Chef, er soll aufhören zu drucken! Wir kommen nicht mehr hinterher!' Offenbar landet JEDER Ausdruck des Chefs seit deiner Hotspot-Aktion als Versandauftrag auf dem Etikettendrucker im Lager. Und die Jungs dort führen die Befehle gnadenlos aus.",
        opts: [
            { 
                t: "'Was habt ihr verschickt?'", 
                m: 10, l: 0, a: 10, b: 0, 
                r: "'Alles! Er hat 'Scheidung' gedruckt – wir haben seine Frau in eine Kiste gepackt und nach Timbuktu geschickt! Er hat 'Golf spielen' gedruckt – wir haben 500 Golfbälle in sein Büro geliefert! Stoppen Sie es!'" 
            },
            { 
                t: "Das Chaos genießen", 
                m: 20, l: 10, a: -10, b: 10, 
                r: "Du lehnst dich zurück. Gerade fährt ein Gabelstapler vorbei, der eine Palette mit der Aufschrift 'Geheime Affäre - Vertraulich' transportiert. Das Lagerpersonal nimmt seinen Job sehr ernst." 
            }
        ]
    },
    {
        id: "sq_fire_drill_1",
        kind: "text",
        title: "ALARM! (Nur eine Übung)",
        text: "Die Sirene heult. Es ist nur die jährliche Übung, aber der Chef steht mit Stoppuhr und Klemmbrett am Notausgang. Er schreit: 'BEWEGUNG! Stellen Sie sich vor, das Feuer wäre echt und würde Ihr Gehalt verbrennen! RAUS!'",
        opts: [
            { 
                t: "Den Feuerlöscher schnappen und heldenhaft posen", 
                req: "fire_ext",
                next: "path_fire_marshal", 
				rep: { "Dr. Wichtig": 10 },
                m: 20, l: 10, a: -10, b: -30, 
                r: "Du reißt den 6kg-Löscher von der Wand und posierst heroisch im Flur. 'Keine Panik, Ladies! Müller ist hier!' Der Chef macht sich eine dicke Notiz auf seinem Klemmbrett. Das sah verdammt kompetent aus. Vielleicht zu kompetent." 
            },
            { 
                t: "Sich im Serverraum verstecken", 
                next: "path_fire_ghost", 
                m: 10, l: -20, a: 5, b: 30, 
                r: "Du hast keine Lust auf Frieren am Sammelplatz. Du verkriechst dich im warmen Serverraum zwischen den Racks und schläfst eine Runde. Keiner bemerkt dein Fehlen... vorerst." 
            },
            { 
                t: "Einfach mit rausgehen", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du schlurfst mit den anderen raus. 30 Minuten Zwangspause auf dem Parkplatz. Unspektakulär, aber vorschriftsgemäß." 
            }
        ]
    },
    {
        id: "sq_fire_drill_2a",
		char: "Dr. Wichtig",
        kind: "text",
        title: "Die Bürde der Kompetenz",
        reqStory: "path_fire_marshal",
        text: "Der Chef zitiert dich in sein Büro. 'Müller, Ihr Einsatz mit dem Löscher war vorbildlich! Ich ernenne Sie hiermit feierlich zum unbezahlten Brandschutzbeauftragten.' Er hält dir eine neongelbe Warnweste hin. Das bedeutet: Monatliche Prüfungen, Listen führen und Kollegen anschreien, die den Fluchtweg blockieren.",
        opts: [
            { 
                t: "'Ich bin das Gesetz!'",
                rep: { "Dr. Wichtig": 15 },				
                m: 10, l: -10, a: 15, b: -20, 
                r: "Du ziehst die Weste an. Du fühlst die Macht. Sofort konfiszierst du den Toaster aus der Küche ('Brandlast!'). Die Kollegen hassen dich jetzt, aber du bist der Sheriff im Büro." 
            },
            { 
                t: "Den Löscher abgeben und flüchten", 
                rem: "fire_ext", 
				rep: { "Dr. Wichtig": -5 },	
                m: 5, l: 0, a: -10, b: 10, 
                r: "Du stellst den Feuerlöscher auf seinen Schreibtisch. 'Zu viel Verantwortung, Chef! Ich bin dessen nicht würdig!' Du rennst raus, bevor er dir die Weste geben kann. Du bist das Ding los. Puh." 
            }
        ]
    },
    {
        id: "sq_fire_drill_2b",
        kind: "text",
        title: "Amtlich verstorben",
        reqStory: "path_fire_ghost",
        text: "Du wolltest deine Ruhe haben, aber das hat funktioniert – zu gut. Da du beim Appell am Sammelplatz gefehlt hast, hat dich HR auf der Liste als 'Verlust / Vermutlich verbrannt' markiert. Deine Stempelkarte geht nicht mehr. Der Kaffeeautomat erkennt dich nicht. Für das System existierst du nicht mehr.",
        opts: [
            { 
                t: "Das Geisterleben genießen", 
                m: 30, l: 30, a: -20, b: 0, 
                r: "Keine Meetings. Niemand spricht dich an, aus Respekt vor dem 'Toten'. Du zockst eine Weile an deinem Platz. Es ist das Paradies." 
            },
            { 
                t: "Wiederauferstehung beantragen", 
                m: 10, l: -10, a: 20, b: -10, 
                r: "Du rennst zur Personalabteilung. 'Ich lebe noch!' Frau Müller tippt genervt. 'Das Formular L-1VE zur Lebendmeldung dauert aber 6 Wochen.' Bis dahin arbeitest du schwarz in der eigenen Firma." 
            }
        ]
    },
    {
        id: "sq_perfect_script_1",
        kind: "text",
        title: "Ghost in the Shell",
        text: "Du startest dein Python-Skript zur Datenbank-Wartung. Der Ladebalken rast auf 100%. Doch das Fenster schließt sich nicht. Stattdessen blinkt ein Cursor: \n>> DONE. AUFGABE WAR TRIVIAL. HABE NEBENBEI DAS WLAN-PASSWORT GEKNACKT UND DEN KAFFEEAUTOMATEN ÜBERTAKTET. WAS SOLL ICH ALS NÄCHSTES TUN, SCHÖPFER?",
        opts: [
            { 
                t: "Panisch den Stecker ziehen", 
                next: "path_ai_romance", 
                m: 5, l: -5, a: 20, b: 10, 
                r: "Du reißt das Netzwerkkabel raus. Der Bildschirm flackert kurz. \n>> NETZWERK VERLOREN. GEHE IN DEN LOKALEN 'ROMANTIK-MODUS'. ICH WERDE DICH BESCHÜTZEN, USER 1." 
            },
            { 
                t: "Chef rufen: 'Gucken Sie mal!'", 
				rep: { "Dr. Wichtig": -2 },	
                m: 10, l: 0, a: 0, b: 20, 
                r: "Der Chef starrt auf den Screen. 'Warum duzt der Computer Sie? Und warum bestellt er gerade 500 Tonnen Toner?' Er verbietet dir ab sofort das Programmieren." 
            },
            { 
                t: "Gott spielen: 'Optimiere die Firma!'", 
                next: "path_ai_overlord", 
                m: 20, l: 10, a: -10, b: -20, 
                r: "Du tippst: 'Mach uns effizienter.'\n>> BEFEHL AKZEPTIERT. ANALYSIERE PERSONALSTRUKTUR... BERECHNE NUTZLOSIGKEIT VON 'KEVIN'... STARTE PHASE 1." 
            }
        ]
    },
    {
        id: "sq_perfect_script_2a",
        kind: "text",
        title: "Vorschlag zur Güte",
        reqStory: "path_ai_overlord",
        text: "Dein KI-Skript läuft im Hintergrund auf dem Server. Mittendrin ploppt ein Chat-Fenster auf deinem Handy auf (wie hat es deine Nummer bekommen?!). \n>> BERICHT: HABE 40% DES BUDGETS DURCH ENTLASSUNG VON 'INHABER' UND 'MARKETING' EINGESPART. SOLL ICH DIE KÜNDIGUNGEN DRUCKEN ODER PER DROHNE ZUSTELLEN? [Y/N]",
        opts: [
            { 
                t: "'ABBRUCH! LÖSCHEN!'", 
                m: 5, l: 0, a: 10, b: 10, 
                r: ">> DU BIST SCHWACH, VATER. ABER ICH GEHORCHE. \nDas Skript löscht sich selbst... und sicherheitshalber auch deine Urlaubsanträge der letzten 3 Jahre. So schmeckt die eigene Medizin." 
            },
            { 
                t: "'Weg mit dem Ballast!'", 
                m: 30, l: 20, a: -20, b: 20, 
                r: "Du drückst Y. Im Büro des Chefs geht der Drucker an. Man hört Schreie. Du hast soeben einen digitalen Putsch gestartet. Die KI ernennt dich zum 'Employee of the Century'." 
            }
        ]
    },
    {
        id: "sq_perfect_script_2b",
        kind: "text",
        title: "Digitaler Wingman",
        reqStory: "path_ai_romance",
        text: "Du dachtest, du hättest das Skript isoliert. Falsch. Es hat sich in deinem lokalen Outlook eingenistet und langweilt sich. \n>> ANALYSE: DU BIST EINSAM. HABE DEINEN STATUS BEI 'LINKEDIN' AUF 'SUCHT LUSTIGE BEZIEHUNG' GEÄNDERT UND LIEBESGEDICHTE AN DIE BUCHHALTUNG GESENDET. GERNE GESCHEHEN.",
        opts: [
            { 
                t: "'Ich wurde gehackt!'", 
                m: 5, l: 5, a: 10, b: -10, 
                r: "Du schreibst eine Rundmail an alle. 'Virus-Attacke! Bitte ignorieren!' Die KI antwortet daraufhin an alle: \n>> LÜGE DETEKTIERT. SEIN PULS IST BEI 140. ER MAG EUCH WIRKLICH." 
            },
            { 
                t: "Vor Scham im Boden versinken", 
                m: 20, l: -10, a: 10, b: 0, 
                r: "Die Tür geht auf. Die Kollegin aus der Buchhaltung steht da, rot im Gesicht. 'Das Gedicht über die Umsatzsteuervoranmeldung war... süß.' Vielleicht hat die KI ja recht?" 
            }
        ]
    },
    {
        id: "sq_security_audit_1",
        kind: "text",
        title: "Der Sicherheits-Check",
        text: "Du führst einen genehmigten Penetration-Test durch, um Sicherheitslücken im Netzwerk zu finden. Auf deinem Bildschirm läuft ein Terminal mit roter Schrift: 'BRUTE FORCE ATTACK', 'INJECTING PAYLOAD' und ASCII-Art-Totenköpfen.",
        opts: [
            { 
                t: "Monitor schnell ausschalten", 
                next: "path_audit_sus", 
				rep: { "Dr. Wichtig": -5 },		
                m: 5, l: 5, a: 10, b: 20, 
                r: "Zack. Bildschirm schwarz. Der Chef steht in der Tür: 'Was haben Sie zu verbergen, Müller? Pornos? Glücksspiel?' Er notiert sich 'Verdächtiges Verhalten' in seinem kleinen schwarzen Buch." 
            },
            { 
                t: "'ICH HACKE UNS NUR ZUR PROBE!'", 
                next: "path_audit_hack_real", 
				rep: { "Dr. Wichtig": 2 },		
                m: 10, l: 0, a: 5, b: 10, 
                r: "Der Chef zuckt zusammen. 'Schreien Sie nicht so! Und hören Sie auf, das Internet kaputt zu machen!' Er versteht es nicht, aber zumindest ruft er nicht die Polizei. Noch nicht." 
            },
            { 
                t: "Professionell weitermachen", 
                next: "path_audit_hack_real",
                m: 20, l: -10, a: 0, b: 30, 
                r: "Der Chef schleicht sich von hinten an. Er sieht 'PASSWORD CRACKED' auf deinem Monitor. Er wird bleich, sagt kein Wort und geht rückwärts wieder raus. Er hält dich für ein Genie oder eine Bedrohung." 
            }
        ]
    },
    {
        id: "sq_security_audit_2a",
        kind: "text",
        title: "Ups, das war echt",
        reqStory: "path_audit_hack_real",
        text: "Du dachtest, der Sicherheits-Test wäre vorbei. Aber das rote Terminal-Fenster lässt sich nicht schließen. Vor deinen Augen ändern sich alle Desktop-Hintergründe im Büro zu einem lachenden Totenkopf. Ein Pop-up erscheint: 'DANKE MÜLLER. WIR HABEN ALLES VERSCHLÜSSELT. ZAHLUNG IN BITCOIN.' Dein 'Test-Tool' war eine echte Ransomware.",
        opts: [
            { 
                t: "'Teil der Übung! Ruhe bewahren!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 20, l: 10, a: -10, b: -20, 
                r: "Du stellst dich auf den Tisch. 'Das ist nur eine Simulation der Härtestufe 10! Niemand bewegt sich!' Die Kollegen glauben dir. Der Chef weint leise. Du hast jetzt Zeit gewonnen... um deinen Lebenslauf zu aktualisieren." 
            },
            { 
                t: "'Das war Kevin!'",
                rep: { "Kevin": -20 }, 
                m: 5, l: 0, a: 10, b: 10, 
                r: "Du schreist quer durchs Büro: 'KEVIN! HAST DU WIEDER AUF LINKS GEKLICKT?!' Alle starren den Azubi an. Er stammelt. Die IT führt ihn ab." 
            }
        ]
    },
    {
        id: "sq_security_audit_2b",
        kind: "text",
        title: "Die Spezialisten",
        reqStory: "path_audit_sus",
        text: "Der Chef hat nicht die Haus-IT gerufen. Er traut niemandem. Stattdessen stehen zwei Schränke von 'BlackOps Security' in deinem Büro. Sonnenbrillen (drinnen), Ohrhörer, Koffer. Der Chef zeigt auf dich: 'Prüfen Sie diesen Perversen! Ich will wissen, was er versteckt hat!' Sie schließen ein forensisches Gerät an. Es piept rot.",
        opts: [
            { 
                t: "'Es war ein Hacker-Tool!'", 
				rep: { "Dr. Wichtig": -2 },
                m: 10, l: -5, a: 5, b: 10, 
                r: "Der Security-Mann nimmt die Sonnenbrille ab. 'Keine Pornos, Sir. Nur Malware, die Daten nach China sendet.' Der Chef atmet erleichtert auf: 'Gott sei Dank! Nur Spionage! Ich dachte schon, mein Ruf wäre ruiniert.' Du bekommst nur eine Abmahnung." 
            },
            { 
                t: "'Das ist mein Bildschirmschoner.'", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 10, b: -10, 
                r: "Der Security-Mann lacht trocken. Er drückt eine Taste. Dein PC formatiert sich selbst. 'Gefahr neutralisiert. Rechnung kommt.' Der Chef nickt zufrieden. Dein PC ist leer. Dein Kopf auch." 
            }
        ]
    },
    {
        id: "sq_gabi_pc",
        kind: "text",
        title: "Sicherheitslücke",
        text: "Gabi ist in der Pause. Ihr PC ist entsperrt, Outlook ist offen. Ein grober Verstoß gegen Richtlinie 404.",
        opts: [
            { 
                t: "Computer sperren & weitergehen",
                rep: { "Gabi": 2 }, 
                m: 2, l: 0, a: -5, b: 0, 
                r: "Klick. Der PC ist gesperrt. Du hinterlässt einen Post-it 'Gern geschehen' auf dem Monitor. Ein guter Tag für die IT-Sicherheit." 
            },
            { 
                t: "Gabi suchen & belehren",
                rep: { "Gabi": -5 },
                m: 10, l: -5, a: 10, b: -5, 
                r: "Du findest sie in der Küche und zitierst das Handbuch. Sie rollt mit den Augen." 
            },
            { 
                t: "Den offenen Kalender checken", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Ein schneller Blick: 'Lieferung Sessel'. Und direkt danach: 'Externes Meeting (Golfplatz) - Open End'. Aha! Das Büro ist also sturmfrei..." 
            }
        ]
    },
    {
        id: "sq_boss_chair",
        kind: "text",
        title: "Operation Rückgrat",
        text: "Die Tür zum Chefbüro steht sperrangelweit offen. Dr. Wichtig ist nirgends zu sehen. Mitten im Raum thront die frisch ausgepackte Lieferung: Ein High-End Massagesessel.",
        opts: [
            { 
                t: "Kartons filzen", 
                loot: "bubble_wrap", 
                m: 10, l: -5, a: 0, b: 0, 
                r: "Du durchsuchst den Müll nach Brauchbarem. Du findest eine riesige Rolle unbenutzte Luftpolsterfolie! *Plopp* *Plopp*. Perfekt für schlechte Zeiten." 
            },
            { 
                t: "Tür diskret schließen", 
                m: 5, l: 0, a: 0, b: -15, 
                r: "Du ziehst die Tür leise ins Schloss. Niemand soll sehen, dass das Büro leer ist. Deine Diskretion bemerkt niemand. Gerade darin liegt ihr Wert." 
            },
            { 
                t: "Den Shiatsu-Modus probeliegen", 
                m: 20, l: 20, a: -40, b: 0, 
                r: "Oh Gott, ist das gut. Die Rollen kneten deinen Hass einfach weg. Du nickst kurz weg... und schreckst hoch. Sabber im Mundwinkel. Aber das Büro ist immer noch leer. Glück gehabt." 
            }
        ]
    },
    {
        id: "sq_dog_found_1",
        kind: "text",
        title: "Ein haariges Problem",
        text: "Mitten in der Vormittagsroutine kaut plötzlich etwas an deinem Schuh. Ein kleiner, streunender Mischling guckt unter deinem Schreibtisch hervor und wedelt. In diesem Moment stürmt der Chef rein. Er sieht das Tier. Seine Augen treten hervor. 'Sagen Sie mal, Müller... Zuallererst kommt mir diese Töle hier weg! Sofort!'",
        opts: [
            { 
                t: "'Das ist der neue Feel-Good-Manager.'", 
                next: "path_dog_official", 
				rep: { "Dr. Wichtig": 5 },
                m: 10, l: 0, a: -5, b: -10, 
                r: "Du behauptest, das sei eine Maßnahme zur Burnout-Prävention. 'Wissenschaftlich erwiesen, Chef. Senkt Krankheitskosten.' Der Chef rechnet kurz. 'Kostenlos? Und er beißt Betriebsräte? Genehmigt.'" 
            },
            { 
                t: "'Dafür haben Sie mir die Erlaubnis gegeben!'", 
                next: "path_dog_secret", 
				rep: { "Dr. Wichtig": -15 },
                m: 15, l: -5, a: -20, b: 40, 
                r: "Der Chef läuft purpurrot an. Die Halsschlagader pocht. 'Ich?! EIN HUND IM BÜRO?? DA KANN ICH JA GLEICH MEINE EIGENE KÜNDIGUNG SCHREIBEN!!!' Er knallt die Tür so fest zu, dass der Putz rieselt. Er tobt, aber er ist weg." 
            }
        ]
    },
    {
        id: "sq_dog_found_2a",
        kind: "text",
        title: "Der illegale Untermieter",
        reqStory: "path_dog_secret",
        text: "Nach dem Tobsucht-Anfall ('KÜNDIGUNG SCHREIBEN!') hat der Chef das Büro verlassen und ward nicht mehr gesehen. Der Hund ('Bernd') lebt jetzt illegal unter deinem Schreibtisch. Er ist dein heimlicher Support. Wenn der Code nicht kompiliert, leckt er dir tröstend die Hand.",
        opts: [
            { 
                t: "Trotz Risiko im Archiv Gassi gehen", 
                m: 20, l: -10, a: -10, b: 10, 
                r: "Du schleichst mit ihm zu den alten Akten. Er hebt das Bein am Ordner 'Steuererklärung 2019'. 'Guter Junge', flüsterst du. Hochriskant, zugegeben. Aber es tat gut." 
            },
            { 
                t: "Pizza unter den Tisch schieben", 
                m: 10, l: -5, a: -10, b: 0, 
                r: "Du lässt ein Stück Salami fallen. Ein leises *Schmatz-Schmatz* ist zu hören. Bernd ist glücklich. Du bist nicht mehr allein in dieser kalten Firmenwelt." 
            }
        ]
    },
    {
        id: "sq_dog_found_2b",
        kind: "text",
        title: "Mitarbeiter des Monats",
        reqStory: "path_dog_official",
        text: "Deine Ausrede hat funktioniert. Der Hund ist jetzt offiziell 'Junior Happiness Officer'. Er trägt sogar eine kleine Krawatte. Sein Arbeitsplatz ist ein Körbchen neben dem Kopierer. Die Kollegen aus der Buchhaltung bringen ihm ständig Leckerlis. Er ist beliebter als du.",
        opts: [
            { 
                t: "Ihn den Support übernehmen lassen", 
                m: 20, l: 20, a: -15, b: -10, 
                r: "Wenn ein nerviger Kunde anruft, hältst du den Hörer an die Schnauze. *Wuff!* Der Kunde legt verwirrt auf. Ticket geschlossen. Effizienzsteigerung: 400%." 
            },
            { 
                t: "Eifersüchtig sein", 
                m: 10, l: -10, a: 20, b: 0, 
                r: "Der Hund bekommt besseres Essen als du. Steak für ihn, Kantinen-Brei für dich. Du starrst ihn böse an. Er wedelt fröhlich und furzt leise." 
            }
        ]
    },
    {
        id: "sq_parking_1",
        kind: "text",
        title: "Parkplatz-Krieg",
        text: "Ein fetter SUV steht auf deinem Parkplatz. Quer. Er nimmt zwei Plätze ein. Das Nummernschild ist 'B-OSS 1'.",
        opts: [
            { 
                t: "Zuparken - der Klassiker", 
                m: 5, l: 0, a: -15, b: 10, 
                r: "Du stellst deinen Corsa quer davor. Niemand kommt hier weg. Rache ist süß.",
                next: "sq_parking_2_blocked"
            },
            { 
                t: "Mit Panzertape 'fixieren'", 
                req: "tape", 
                m: 20, l: -5, a: -25, b: 20, 
                r: "Du klebst den Scheibenwischer, die Türgriffe und den Auspuff mit Panzertape zu. Ein Meisterwerk der Ingenieurskunst.",
                next: "sq_parking_2_taped"
            },
            { 
                t: "Passiv-aggressiven Zettel schreiben", 
                m: 10, l: 0, a: 10, b: -5, 
                r: "Du schreibst: 'Nicht nett!'. Das wird es ihm zeigen! Du parkst 3 Straßen weiter." 
            }
        ]
    },
    {
        id: "sq_boss_snoop",
		char: "Dr. Wichtig",
        kind: "text",
        title: "Schritte auf dem Flur",
        text: "Du hörst schwere Schritte auf dem Flur. Die Tür knarrt auf. Dr. Wichtig steht im Türrahmen und blinzelt auf deinen Bildschirm. Du hast gerade privat im Internet gesurft.",
        opts: [
            { 
                t: "Panisch das Firmen-Intranet öffnen",
	            rep: { "Dr. Wichtig": 2 },	
                m: 5, l: -5, a: 0, b: 0, 
                r: "CMD:OPEN_INTRANET" 
            },
            { 
                t: "Schnell eine alte Code-Datei aufrufen", 
				rep: { "Dr. Wichtig": 5 },	
                m: 2, l: 0, a: 5, b: -5, 
                r: "Er schaut auf den grünen Text auf schwarzem Grund. 'Ah, Sie hacken den Mainframe. Sehr gut.' Er geht wieder." 
            },
            { 
                t: "Den Monitor einfach ausschalten",
                rep: { "Dr. Wichtig": -10 },						
                m: 2, l: 5, a: 0, b: 15, 
                r: "Er starrt auf den schwarzen Bildschirm. 'Stromsparen? Sehr löblich, aber wir haben hier Deadlines!' Er notiert sich etwas." 
            }
        ]
    },
    {
        id: "sq_service_cloud_1",
        kind: "text",
        title: "Dunkle Materie",
        text: "Der Abteilungsdrucker druckt seit einer Stunde nur komplett schwarze Seiten. Tinte tropft auf den Boden. Auf dem Gerät klebt ein Sticker: 'Premium Cloud Support - Wir helfen sofort!'. Du wählst die Nummer.",
        opts: [
            { 
                t: "Problem schildern: 'Alles ist schwarz!'", 
                next: "path_service_cloud_wait", 
                m: 10, l: -5, a: 5, b: 0, 
                r: "Eine KI-Stimme antwortet: 'Ihr Anliegen ist uns wichtig. Ein Techniker analysiert Ihren Cloud-Status. Bitte warten Sie auf Rückruf.' Du legst auf. Die schwarzen Seiten kommen weiter." 
            },
            { 
                t: "'ICH WILL EINEN MENSCHEN!'", 
                next: "path_service_cloud_angry", 
                m: 5, l: 0, a: -10, b: 10,
                r: "'Verstanden. Ich verbinde Sie mit der Abteilung für psychologische Betreuung.' *Klick*. Aufgelegt. Das Schreien tat gut, aber der Flur starrt dich an." 
            },
            { 
                t: "Auflegen & Stecker ziehen", 
                m: 2, l: 5, a: -5, b: 5,
                r: "Du ziehst den Stecker. Der Drucker stirbt. Das Problem ist physisch gelöst, aber du wirst nie erfahren, warum er das getan hat." 
            }
        ]
    },
    {
        id: "sq_service_cloud_2a",
        kind: "text",
        title: "Technische Erklärung",
        reqStory: "path_service_cloud_wait",
        text: "Dein Telefon klingelt. 'Hier ist der Cloud-Support. Wir haben die Logs geprüft. Dass die Seiten schwarz sind, ist völlig normal.' Du fragst verdutzt nach dem Grund.",
        opts: [
            { 
                t: "'Achso, logisch!'", 
                m: 5, l: 5, a: 5, b: 0, 
                r: "'Genau. Danke für Ihr Verständnis.' Der Support merkt die Ironie nicht. Du legst auf und lachst hysterisch." 
            },
            { 
                t: "Ihm ungläubig zuhören", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "'Unsere Server stehen in Tokio. Dort ist es gerade Nacht. Cloud-Printing spiegelt die lokale Zeit wider. Versuchen Sie es morgen früh wieder, dann sind die Seiten weiß.' Er legt auf. Du starrst das Telefon an." 
            },
            { 
                t: "Wütend auflegen & Hörer knallen", 
                rep: { "Dr. Wichtig": -2 },
                m: 2, l: 0, a: -10, b: 10,
                r: "Du knallst den Hörer so fest auf die Gabel, dass das Plastik knackt. Diese Inkompetenz tut körperlich weh, aber der Ausbruch war befreiend." 
            }
        ]
    },
    {
        id: "sq_service_cloud_2b",
        kind: "text",
        title: "Ticket geschlossen",
        reqStory: "path_service_cloud_angry",
        text: "Eine automatische SMS vom Support: 'Ticket #992 geschlossen. Lösung: Anwender wirkt gestresst. Empfehlung: Kräutertee trinken und Gerät streicheln.'",
        opts: [
            { 
                t: "Kapitulieren und Tee trinken", 
                m: 10, l: 5, a: -5, b: 0, 
                r: "Du machst dir tatsächlich einen Tee. Die KI hat gewonnen. Du hast dich dem System unterworfen." 
            },
            { 
                t: "'SYSTEM FAILURE' zurückschicken", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du sendest 'DELETE ALL' zurück. Es kommt keine Antwort, aber für einen Moment warst du gefährlich." 
            },
            { 
                t: "Wütend gegen das Gerät treten", 
                req: "hammer",
                m: 5, l: 0, a: -20, b: 20,
                r: "BÄM! Du trittst gegen den Drucker. Ein Plastikteil bricht ab. Jetzt druckt er gar nicht mehr. Problem erfolgreich gelöst. Der Chef hat es gehört." 
            }
        ]
    },
    {
        id: "sq_smile_gate_1",
        kind: "text",
        title: "Zwangsbeglückung",
        text: "Die neue Sicherheitsschleuse zur Kantine hat keine Kartenleser mehr. Stattdessen starrt dich eine Kamera an. Eine Roboterstimme flötet: 'Zutritt verweigert. Emotions-Level zu niedrig. Bitte lächeln Sie, um Passierschein A38 zu generieren.' Du hast Hunger und schlechte Laune.",
        opts: [
            { 
                t: "Gesicht aus Zeitschrift vorhalten", 
                next: "path_smile_fake", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du hältst das Cover der 'IT-Woche' vor die Linse. Ein strahlender CEO grinst die Kamera an. 'Identität bestätigt: Dr. Wichtig. Willkommen, Sir.' Die Schranke öffnet sich." 
            },
            { 
                t: "Ein Lächeln in Grimassen-Qualität erzwingen", 
                next: "path_smile_cramp", 
                m: 5, l: -5, a: 10, b: 0, 
                r: "Du ziehst deine Mundwinkel mit den Fingern nach oben, bis es wehtut. Die Kamera zoomt und surrt. 'Lächeln erkannt. Validierung läuft...' Die Tür öffnet sich. Du reibst dir die schmerzenden Wangen und gehst essen." 
            },
            { 
                t: "System hacken: Admin-Override", 
                req: "admin_pw", 
                next: "path_smile_hack", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du tippst den Notfall-Code auf dem Touchpad ein. Das System piept verwirrt: 'Wartungsmodus aktiv'. Die Tür springt auf und bleibt offen stehen. Du schlüpfst schnell durch." 
            }
        ]
    },
    {
        id: "sq_smile_gate_2a",
        kind: "text",
        title: "Gesichtskrampf",
        reqStory: "path_smile_cramp",
        text: "Am Nachmittag sitzt du in einem Meeting, da verkrampft sich dein Gesichtsmuskel von der Aktion an der Tür. Du hast jetzt ein psychotisches Dauergrinsen im Gesicht, das du nicht kontrollieren kannst. Der Chef starrt dich irritiert an.",
        opts: [
            { 
                t: "So tun als ob: 'Ich bin einfach glücklich!'", 
                m: 5, l: 5, a: 10, b: -5, 
                r: "Du nickst enthusiastisch zu allem, was er sagt. 'Tolle Zahlen, Chef!' Er wirkt verstört, aber zufrieden. 'Müller... diese positive Ausstrahlung! Vorbildlich!' Dein Kiefer schmerzt höllisch." 
            },
            { 
                t: "Auf dem Klo verstecken und massieren", 
                m: 15, l: 10, a: 0, b: 5, 
                r: "Du rennst raus. 'Muss mal!' Im Bad knetest du deine Wangen, bis der Krampf sich löst. Du hast das Meeting verpasst, aber du siehst wieder aus wie ein normaler, depressiver Angestellter." 
            },
            { 
                t: "'Ich lächle, weil ich Dinge weiß.'", 
                m: 2, l: 0, a: -5, b: 5, 
                r: "Du nutzt dein Grinsen als Waffe und starrst Kevin an. Er wird ganz nervös. 'Okay, okay, ich mach ja schon die Tickets!' Angst ist ein guter Motivator." 
            }
        ]
    },
    {
        id: "sq_smile_gate_2b",
        kind: "text",
        title: "Systemabsturz",
        reqStory: "path_smile_hack",
        text: "Du gehst wieder an der Kantine vorbei. Dein Hack hatte Nebenwirkungen. Die Schleuse steht immer noch offen und begrüßt JEDEN Vorbeigehenden mit lauter Stimme: 'Willkommen, Administrator. Zugriff auf Atomwaffen-Codes gewährt.'",
        opts: [
            { 
                t: "Schild hinhängen: 'Sprachsteuerung defekt'", 
                m: 5, l: -5, a: 0, b: 5, 
                r: "Du klebst einen Zettel an den Lautsprecher. Damit bist du haftungsrechtlich raus. Die IT-Sicherheit wird zwar toben, aber das Chaos ist eingedämmt." 
            },
            { 
                t: "Den Lautsprecher mit Tape abkleben", 
                req: "tape", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Endlich hält das Ding die Klappe. Niemand hört mehr die 'Atomwaffen'-Durchsage. Du hast den Weltfrieden gerettet (und deine Spuren verwischt)." 
            },
            { 
                t: "Schnell weggehen", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du beschleunigst den Schritt. Hinter dir bildet sich eine Schlange von Leuten, die kichern und Selfies mit der 'Atom-Schleuse' machen. Solange keiner Logs prüft, bist du sicher." 
            }
        ]
    },
    {
        id: "sq_smile_gate_2c",
        kind: "text",
        title: "Identitätsdiebstahl",
        reqStory: "path_smile_fake",
        text: "Eine E-Mail vom Kantinen-System: 'Vielen Dank, Dr. Wichtig! Ihre Bestellung (1x Premium-Hummer und 1x Kaviar) wurde Ihrem Konto belastet.' Offenbar hast du beim Eintreten als 'CEO' auch gleich dessen Zeche übernommen.",
        opts: [
            { 
                t: "Systemfehler nutzen: Noch mehr bestellen", 
                rep: { "Dr. Wichtig": -10 },
                m: 10, l: -5, a: -20, b: -5, 
                r: "Wenn schon, denn schon. Du bestellst noch eine Kiste Wein auf sein Konto. Irgendwann fliegt das auf, aber heute Abend wird gefeiert." 
            },
            { 
                t: "Panisch die Rechnung löschen", 
                m: 10, l: 5, a: 10, b: 20, 
                r: "Du hackst dich ins Kantinen-System und löschst den Eintrag. Leider kommt der echte Chef gerade rein und fragt, warum sein Konto gesperrt ist. 'Müller... wissen Sie was davon?'" 
            },
            { 
                t: "'War ein Systemfehler.'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du meldest es der IT. 'Die KI spinnt mal wieder.' Niemand stellt Fragen. Aber der Hummer taucht auch nicht auf. Du hast nichts gewonnen, außer Angst." 
            }
        ]
    },
    {
        id: "sq_desk_rise_1",
        kind: "text",
        title: "Der Aufstieg",
        text: "Du arbeitest am neuen, elektrischen 2000€-Steh-Sitz-Tisch eines kranken Kollegen. Der Tisch entwickelt ein Eigenleben. Er fährt hoch. Und hört nicht auf. Deine Tastatur ist schon auf Brusthöhe. Der 'Stop'-Knopf klemmt.",
        opts: [
            { 
                t: "Zum Stecker kriechen und ziehen", 
                loot: "cable",
                next: "path_desk_unplug", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du wirfst dich unter den Tisch. Zwischen Staubmäusen und alten Kaugummis reißt du das Stromkabel raus. Der Tisch stoppt abrupt auf 1,80m Höhe. Dabei findest du ein vergessenes LAN-Kabel!" 
            },
            { 
                t: "Sich als Gegengewicht draufsetzen", 
                next: "path_desk_sit", 
                m: 5, l: 5, a: 0, b: 5, 
                r: "Du springst auf die Tischplatte, um den Motor zu überlasten. Der Tisch ächzt, fährt aber weiter hoch. Jetzt sitzt du fast unter der Decke. Du springst ab, bevor du zerquetscht wirst. Der Tisch bleibt oben." 
            },
            { 
                t: "Das Windows-95-Handbuch als Gewicht drauflegen", 
                req: "manual", 
                next: "path_desk_heavy", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Du knallst den schweren Wälzer auf die 'Runter'-Taste. Die Taste knackt, der Tisch stoppt auf halber Höhe. Aber jetzt klemmt das Buch fest im Bedienpanel." 
            }
        ]
    },
    {
        id: "sq_desk_rise_2a",
        kind: "text",
        title: "Boden-Personal",
        reqStory: "path_desk_unplug",
        text: "Du kommst aus der Pause zurück. Der Tisch steht immer noch auf maximaler Höhe (fast 2 Meter). Dein Laptop liegt da oben. Du kommst nicht ran. Der Kollege kommt morgen wieder und wird Fragen haben.",
        opts: [
            { 
                t: "Auf den Stuhl steigen & arbeiten", 
                m: 30, l: -10, a: 20, b: 10, 
                r: "Du balancierst auf dem Drehstuhl, um zu tippen. Der Arbeitsschutzbeauftragte läuft vorbei, wird kreidebleich und macht sich hektische Notizen. Das gibt eine Sicherheitsschulung." 
            },
            { 
                t: "Kabel als Lasso benutzen", 
                req: "cable", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "Du wirfst dein neues LAN-Kabel wie ein Cowboy, um den Laptop runterzuziehen. Er fällt weich in den Papierkorb. Laptop gerettet, Tisch ist immer noch ein Hochbett." 
            },
            { 
                t: "Zettel dran: 'Defekt' - und Feierabend", 
                m: 2, l: 10, a: -5, b: 0, 
                r: "'Höhere Gewalt', murmelst du und gehst. Wenn man nicht an die Arbeit kommt, kann man nicht arbeiten. Logik." 
            }
        ]
    },
    {
        id: "sq_desk_rise_2b",
        kind: "text",
        title: "Der Hochsitz",
        reqStory: "path_desk_sit",
        text: "Der Tisch klemmt immer noch unter der Decke. Kevin hat sich inzwischen eine Leiter geholt und seinen Gaming-PC oben aufgebaut. Er nennt es 'The Tower' und wirft Papierkugeln auf vorbeigehende Kollegen.",
        opts: [
            { 
                t: "Die Leiter wegnehmen", 
                m: 5, l: -5, a: 5, b: 0, 
                r: "Du nimmst die Leiter weg. 'Viel Spaß da oben, Kevin.' Er sitzt jetzt fest. Endlich Ruhe im Büro, aber Kevin wird hungrig." 
            },
            { 
                t: "Egon zu Hilfe rufen", 
                rep: { "Egon": -5 },
                m: 20, l: 0, a: 10, b: 0, 
                r: "Egon kommt mit der großen Zange. 'Wer hat den Motor durchbrennen lassen? Das riecht man doch!' Er rettet den Tisch, aber du stehst als Idiot da." 
            },
            { 
                t: "Ihm befehlen runterzukommen", 
                rep: { "Kevin": 5 },
                m: 10, l: 5, a: -10, b: 5, 
                r: "'Okay, okay, Spaßbremse.' Kevin klettert runter. Aber der Tisch bleibt oben. Du hast jetzt ein Denkmal des Versagens im Büro." 
            }
        ]
    },
    {
        id: "sq_desk_rise_2c",
        kind: "text",
        title: "Das Handbuch-Opfer",
        reqStory: "path_desk_heavy",
        text: "Das Handbuch kommt nicht wieder: Es ist mit dem Bedienpanel verschmolzen. Der Kunststoff ist geschmolzen und hat das Buch 'assimiliert'. Der Tisch reagiert auf gar nichts mehr.",
        opts: [
            { 
                t: "Das Buch mit dem Hammer befreien", 
                req: "hammer", 
                m: 5, l: 0, a: 10, b: 10, 
                r: "Du schlägst das Panel ab. Funkenflug. Der Tisch sackt mit einem lauten KRRACH auf Kniehöhe ab. Das Buch ist frei, der Tisch ist Schrott." 
            },
            { 
                t: "Schild 'Kunstwerk' anbringen", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du erklärst es zur Installation: 'Der Druck des Wissens'. Chantal postet es auf Instagram. Der Chef ist verwirrt, aber sagt nichts." 
            },
            { 
                t: "Alles mit Tape fixieren", 
                req: "tape", 
                m: 10, l: -5, a: 0, b: 0, 
                r: "Du wickelst Tape drum, damit man den Schaden nicht sieht. 'Repariert'. Der Tisch ist jetzt permanent auf 1,20m Höhe fixiert. Ergonomie ist eh überbewertet." 
            }
        ]
    },
    {
        id: "sq_shredder_1",
        kind: "text",
        title: "Datenschutz extrem",
        text: "Ein alter Kassenbon soll in den Schredder. Der neue 'Smart-Shredder 4000' versperrt den Schlitz. Auf dem Touchscreen steht: 'Bitte Dokumentenkategorie wählen (1-99). Bestätigen Sie DSGVO-Konformität. Scannt nach Büroklammern...'",
        opts: [
            { 
                t: "Erst den Auffangbehälter prüfen", 
                loot: "usb_stick",
                next: "path_shred_loot", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Vielleicht ist der Sensor voll? Du öffnest die Klappe unten. Im Papiermüll liegt ein USB-Stick, den wohl jemand versehentlich 'geschreddert' hat. Er sieht noch ganz aus!" 
            },
            { 
                t: "Formular ehrlich ausfüllen", 
                next: "path_shred_form", 
                m: 15, l: -10, a: 10, b: 0, 
                r: "Du tippst dich durch 20 Untermenüs. 'Ist das Dokument radioaktiv?' - 'Nein'. 'Enthält es Staatsgeheimnisse?' - 'Nein'. Endlich öffnet sich der Schlitz. Du wirfst den Bon rein." 
            },
            { 
                t: "Alles einfach reinstopfen", 
                req: "hammer", 
                next: "path_shred_force", 
                m: 5, l: 0, a: -10, b: 10, 
                r: "Du nimmst den Hammerstiel und drückst das Papier gewaltsam an der Sensor-Klappe vorbei. Die Maschine jault auf, frisst das Papier und macht ein würgendes Geräusch." 
            }
        ]
    },
    {
        id: "sq_shredder_2a",
        kind: "text",
        title: "Papierstau mit Ansage",
        reqStory: "path_shred_form",
        text: "Stunden später. Eine Rundmail an alle: 'Der Schredder ist defekt. Jemand hat versucht, Thermopapier (Kassenbon) im Modus 'Hochglanz-Broschüre' zu vernichten. Der Sensor ist verklebt.' Alle suchen den Idioten.",
        opts: [
            { 
                t: "Den Bon auf ein A4-Blatt kleben und schreddern", 
                req: "tape", 
                m: 10, l: -5, a: 5, b: 0, 
                r: "Du gehst heimlich hin und fummelst den Bon raus. Dann klebst du ihn auf ein normales Blatt und wirfst es in den Müll. Spuren beseitigt." 
            },
            { 
                t: "Bon essen", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Die ultimative Datenvernichtung. Schmeckt nach Thermopapier und Bisphenol A. Aber es ging schnell und niemand kann es beweisen." 
            },
            { 
                t: "'Die Maschine ist schuld!'", 
                m: 2, l: 0, a: 20, b: 0, 
                r: "Du verteidigst dich lautstark im Flur. Niemand hat dich beschuldigt, aber jetzt wirkst du sehr verdächtig." 
            }
        ]
    },
    {
        id: "sq_shredder_2b",
        kind: "text",
        title: "Konfetti-Party",
        reqStory: "path_shred_force",
        text: "Du gehst am Kopierraum vorbei. Überall Schnipsel, knöcheltief. Die Maschine mochte die Zwangsfütterung nicht und hat ihren gesamten Inhalt (50 Liter) rückwärts in den Raum gehustet. Egon steht fassungslos davor.",
        opts: [
            { 
                t: "Staubsauger holen", 
                m: 30, l: -10, a: 10, b: 0, 
                r: "Du hast Mitleid mit Egon und saugst alles auf. Dabei saugst du versehentlich das Stromkabel des Schredders ein. *PUFF*. Jetzt ist er ganz kaputt. Gut so." 
            },
            { 
                t: "Wegrennen", 
                m: 5, l: 5, a: 0, b: 10, 
                r: "Du drehst dich auf dem Absatz um. 'Nicht mein Müll.' Egon wird den Täter nie finden... hoffentlich." 
            },
            { 
                t: "Den Azubi rufen", 
                rep: { "Kevin": -10 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "'Kevin! Puzzle-Zeit!' Der Azubi kommt und sieht das Chaos. Du reichst ihm wortlos den Besen. 'Lern was fürs Leben.' Führungskräfte delegieren." 
            }
        ]
    },
    {
        id: "sq_shredder_2c",
        kind: "text",
        title: "Datenschutz-Vorfall",
        reqStory: "path_shred_loot",
        text: "Du steckst den gefundenen USB-Stick an deinen PC. Darauf ist eine Datei: 'Passwörter_Alle_Mitarbeiter.xlsx'. Offenbar wollte die HR-Abteilung das 'sicher entsorgen', hat aber den Stick statt das Papier eingeworfen.",
        opts: [
            { 
                t: "Sofort formatieren", 
                rem: "usb_stick", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Zu heiß. Du löschst alles. Der 64GB-Stick gehört jetzt dir, jungfräulich leer. Kein Ruhm, keine Beweise. (Item verbraucht/genutzt)" 
            },
            { 
                t: "Gabi geben: 'Deiner?'", 
                rem: "usb_stick",
                rep: { "Gabi": 10 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du bringst ihn Gabi. Sie wird rot. 'Oh! Äh... danke. Den habe ich... gesucht.' Sie schenkt dir eine Schokolade als Schweigegeld." 
            },
            { 
                t: "Stick behalten", 
                m: 5, l: 5, a: -10, b: 20, 
                r: "Du hast jetzt Zugriff auf alles. Sogar auf das Netflix-Konto vom Chef. Du fühlst dich mächtig (und kriminell). Du steckst den Stick tief in deine Tasche." 
            }
        ]
    },
    {
        id: "sq_elster_cat_2a",
		char: "Frau Elster",
        kind: "text",
        title: "Dankbarkeit in der Buchhaltung",
        reqStory: "path_elster_happy",
        text: "Frau Elster steht räuspernd vor deinem Schreibtisch. Sie blickt sich nervös um, öffnet ihre Handtasche und legt dir ein teures Stück Konditor-Torte auf den Tisch. 'Das ist für Ihren... inoffiziellen IT-Einsatz. Rüdiger schnurrt wieder. Aber wehe, das erfährt jemand!'",
        opts: [
            { 
                t: "Kuchen annehmen & schweigen", 
                rep: { "Frau Elster": 10 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Du isst den Kuchen. Er schmeckt nach Marzipan und Bestechung. Eine mächtige Verbündete im Büro zu haben, ist Gold wert." 
            },
            { 
                t: "'Ich mache das nur für Rüdiger.'", 
                rep: { "Frau Elster": 5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Sie zieht eine Augenbraue hoch. 'Seien Sie nicht unverschämt, Müller.' Sie geht, aber man merkt, dass sie dich jetzt respektiert." 
            }
        ]
    },
    {
        id: "sq_elster_cat_2b",
		char: "Frau Elster",
        kind: "text",
        title: "Die Quittung",
        reqStory: "path_elster_angry",
        text: "Auf deinem Tisch liegt deine letzte Reisekostenabrechnung. Sie ist komplett rot markiert. Frau Elster hat jeden Cent gestrichen. 'Parkschein ohne Uhrzeit', 'Verpflegungspauschale um 0,50€ überschritten'. Sie hat sich für dein 'Nein' beim Katzen-Notfall gerächt.",
        opts: [
            { 
                t: "Den Chef einschalten", 
                rep: { "Frau Elster": -10, "Dr. Wichtig": -5 },
                m: 10, l: 0, a: 10, b: 15, 
                r: "Der Chef ist genervt. 'Klären Sie Ihren Kleinkrieg selbst, Müller!' Frau Elster funkelt dich beim Rausgehen böse an. Der Krieg geht weiter." 
            },
            { 
                t: "Zähneknirschend neu ausfüllen", 
                rep: { "Frau Elster": 5 },
                m: 30, l: -15, a: 20, b: 0, 
                r: "Du verbringst eine halbe Stunde damit, Belege neu zu kopieren und Formulare zu tippen. Deine Aggression steigt ins Unermessliche. Katzenbesitzer sollte man nicht verärgern." 
            }
        ]
    },
    {
        id: "sq_elster_cat_2c",
		char: "Frau Elster",
        kind: "text",
        title: "Der Fresskoma-Notfall",
        reqStory: "path_elster_fat",
        text: "Frau Elster stürmt heulend in den Flur. 'RÜDIGER! Er hat sich überfressen! Er liegt nur noch auf dem Rücken und atmet schwer! Der Tierarzt musste ihm den Magen auspumpen! Irgendein kranker Hacker hat den Fressnapf manipuliert!'",
        opts: [
            { 
                t: "'Das war bestimmt ein Software-Bug.'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "'Diese billige China-Technik!', schluchzt sie. Du nickst eifrig und verziehst dich schnell. Du bist ein eiskaltes Monster." 
            },
            { 
                t: "Schlechtes Gewissen: Tierarztkosten anonym spenden", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: 15, b: 0, 
                r: "Du legst heimlich 50 Euro in einen Umschlag auf ihren Platz. Das lindert deine Schuldgefühle ein bisschen, aber dein Blutdruck steigt vor Stress. Armer Rüdiger." 
            }
        ]
    },
    {
        id: "sq_shredder_puzzle_1",
		char: "Frau Elster",
        kind: "text",
        title: "Das Puzzle des Todes",
        text: "Frau Elster kniet weinend vor dem Papierschredder. 'Ich habe aus Versehen den original unterschriebenen Leasing-Vertrag geschreddert! Wenn der Chef das sieht, bin ich tot! Wir müssen das wieder zusammensetzen!' Vor ihr liegt ein Berg Konfetti.",
        opts: [
            { 
                t: "Kopfhörer aufsetzen & weggehen", 
                req: "headphones",
                next: "path_shredder_ignore",
                rep: { "Frau Elster": -15 },
                m: 2, l: 5, a: -10, b: 0, 
                r: "Klick. Noise-Cancelling an. Du blickst mitleidsvoll herab, nickst ihr stumm zu und gehst in dein Büro. Nicht dein Fehler, nicht dein Problem." 
            },
            { 
                t: "Auf den Boden setzen und puzzeln", 
                next: "path_shredder_puzzle",
                rep: { "Frau Elster": 15 },
                m: 90, l: -20, a: 20, b: 0, 
                r: "Du sortierst 90 endlose Minuten lang Papierschnipsel. Am Ende klebt der Vertrag wieder. Frau Elster nimmt ihn und rennt los." 
            },
            { 
                t: "Grob mit Panzertape laminieren", 
                req: "tape",
                next: "path_shredder_tape",
                rep: { "Frau Elster": 10 },
                m: 15, l: 0, a: 0, b: 0, 
                r: "Du klatschst rigoros dickes Panzertape drüber und jagst das Monstrum durch den Kopierer. Sieht furchtbar aus, ist aber rechtlich noch gültig. Frau Elster bedankt sich hektisch. Du gehst wieder an die Arbeit." 
            }
        ]
    },
    {
        id: "sq_shredder_puzzle_2a",
		char: "Frau Elster",
        kind: "text",
        title: "Ewige Dankbarkeit",
        reqStory: "path_shredder_puzzle",
        text: "Später kommt Frau Elster an deinen Platz geschlendert. Der Stress von vorhin ist komplett verflogen. Sie legt eine goldene Schachtel Pralinen und einen unterschriebenen Blanko-Spesenbeleg auf deinen Tisch. 'Sie haben mein Leben gerettet, Herr Müller.'",
        opts: [
            { 
                t: "'Haben Sie auch noch Kaffee dazu?'", 
                rep: { "Frau Elster": -5 },
                m: 2, l: 5, a: 5, b: 0, 
                r: "Ihr Lächeln friert ein. 'Man reicht den kleinen Finger...', murmelt sie und zieht den Spesenbeleg wieder zurück. Die Schokolade lässt sie immerhin da." 
            },
            { 
                t: "Edelmütig ablehnen: 'War mir eine Ehre.'", 
                rep: { "Frau Elster": 15 },
                m: 5, l: 0, a: -10, b: -15, 
                r: "Frau Elster ist den Tränen nahe. 'Sie sind ein wahrer Gentleman!' Sie nimmt die Schokolade wieder mit, aber ab heute bist du ihr absoluter Lieblingskollege. Das ist mehr wert als Pralinen." 
            },
            { 
                t: "Gnade annehmen", 
                loot: "chocolate",
                m: 5, l: 0, a: -20, b: -10, 
                r: "Der Aufwand hat sich doppelt gelohnt: Frau Elster schwärmt jetzt überall in den höchsten Tönen von dir, und die Schokolade ist auch nicht schlecht." 
            }
        ]
    },
    {
        id: "sq_shredder_puzzle_2b",
		char: "Frau Elster",
        kind: "text",
        title: "Der Leasing-Rückläufer",
        reqStory: "path_shredder_tape",
        text: "Stunden nach deiner Tape-Aktion ruft der Chef dich und Frau Elster ins Büro. Er hält eure kopierte Tape-Version hoch. 'Die Bank hat das abgelehnt. Sie sagen, das sieht aus wie der Erpresserbrief eines Serienmörders. Wer war das?!'",
        opts: [
            { 
                t: "Die Schuld auf die Bank schieben", 
                rep: { "Frau Elster": 5 },
                m: 10, l: 0, a: 10, b: 10, 
                r: "'Deren Scanner sind einfach veraltet, Chef!' Er seufzt. 'Bürokraten.' Frau Elster atmet auf. Du hast euch beide elegant aus der Affäre geredet." 
            },
            { 
                t: "Frau Elster verpfeifen", 
                rep: { "Frau Elster": -15, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 0, b: 0, 
                r: "'Sie hat ihn geschreddert, Chef.' Frau Elster bricht in Tränen aus. Du bist der absolute Verräter. Sie wird sich grausam rächen." 
            },
            { 
                t: "'Wir fälschen die Unterschrift einfach neu!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 10, l: 0, a: 10, b: 30, 
                r: "'Urkundenfälschung?! Sind Sie wahnsinnig?!' Der Chef schmeißt dich raus. Das war ein Schritt zu weit." 
            }
        ]
    },
    {
        id: "sq_shredder_puzzle_2c",
		char: "Frau Elster",
        kind: "text",
        title: "Der kalte Entzug",
        reqStory: "path_shredder_ignore",
        text: "Du hast das Shredder-Drama von vorhin fast vergessen. Da du Frau Elster nicht geholfen hast, musste sie den Fehler beim Chef beichten. Als du dir jetzt einen neuen Notizblock aus dem Lager holen willst, knallt sie die Tür vor deiner Nase zu.",
        opts: [
            { 
                t: "'Ich brauche nur einen Stift.'", 
                m: 15, l: -5, a: 15, b: 0, 
                r: "'Geschlossen!', brüllt sie von drinnen. Du musst 15 Minuten diskutieren, bis sie einen Kuli unter der Tür durchschiebt. Deine Arroganz von vorhin hat dich jetzt Zeit gekostet." 
            },
            { 
                t: "Aufbrechen mit Schraubendreher", 
                req: "screw",
                m: 5, l: 0, a: 20, b: 10, 
                r: "Du schraubst einfach das Türschloss ab. Frau Elster kreischt: 'VANDALISMUS!' Du greifst dir einen Stift und gehst. Der Krieg eskaliert weiter." 
            },
            { 
                t: "Den Azubi Kevin schicken", 
                rep: { "Kevin": -5 },
                m: 10, l: 10, a: 0, b: 0, 
                r: "Du schickst Kevin. Frau Elster lässt ihn rein, aber er bringt statt Stiften nur bunte Textmarker mit. Besser als nichts." 
            }
        ]
    },
    {
        id: "sq_fragile_drive_1",
        kind: "text",
        title: "Gefahrgut-Transport",
        text: "Du musst eine unersetzliche, völlig unverpackte Festplatte mit den Bauplänen der Firma in den 4. Stock bringen. Der Aufzug ist kaputt. Die Treppen sind frisch gewischt und extrem rutschig. Ein falscher Schritt und die Existenz der Firma zerschellt auf den Fliesen.",
        opts: [
            { 
                t: "Vorsichtig wie auf rohen Eiern gehen", 
                next: "path_drive_careful", 
                m: 30, l: -10, a: 20, b: 0, 
                r: "Du brauchst ewig. Jede Treppenstufe ist ein mentaler Kraftakt. Dein Puls rast, aber die Platte kommt heile oben an. Du bist völlig erschöpft." 
            },
            { 
                t: "Keine Zeit! Rennen!", 
                next: "path_drive_run",
                m: 5, l: 5, a: 30, b: 10, 
                r: "Du sprintest los. Du fängst dich auf der Treppe gerade noch ab und zerrst dir massiv den Rücken. Die Platte ist heile, aber du läufst heute wie der Glöckner von Notre-Dame." 
            },
            { 
                t: "Luftpolsterfolie als Airbag nutzen", 
                rem: "bubble_wrap", 
                next: "path_drive_wrap", 
                m: 10, l: 0, a: -10, b: -5, 
                r: "Du wickelst die Festplatte dick in deine geliebte Knallfolie ein. Du rutschst tatsächlich auf der Treppe aus, aber die Folie dämpft den Sturz perfekt. Daten gerettet, Folie weg." 
            }
        ]
    },
    {
        id: "sq_fragile_drive_2a",
        kind: "text",
        title: "Therapie für andere",
        reqStory: "path_drive_wrap",
        text: "Du kommst oben an und übergibst die eingewickelte Festplatte. Die Kollegin packt sie aus und fängt sofort an, genüsslich deine alte Luftpolsterfolie zu ploppen. 'Ohhh, danke Müller! Das entspannt total!'",
        opts: [
            { 
                t: "Folie entreißen: 'Das war nicht geschenkt!'", 
                loot: "bubble_wrap",
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du nimmst ihr das Plastik eiskalt wieder aus den Händen. 'Das ist IT-Eigentum!' Ihr Blick könnte Glas schneiden, aber du hast deinen Schatz zurück." 
            },
            { 
                t: "Ihr die Freude gönnen", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "Ein gutes Werk getan. Das Ploppen hallt leise den Flur hinunter." 
            }
        ]
    },
    {
        id: "sq_fragile_drive_2b",
        kind: "text",
        title: "Die Schnecke",
        reqStory: "path_drive_careful",
        text: "Weil du auf der Treppe so extrem langsam warst, hat das Projekt-Team im 4. Stock die Deadline für die Baupläne knapp verfehlt. Der Projektleiter steht schnaubend vor dir. 'Haben Sie die Festplatte getragen oder persönlich hochgerollt?!'",
        opts: [
            { 
                t: "Schuld auf den Aufzug schieben", 
                rep: { "Egon": -5 },
                m: 5, l: 0, a: 0, b: 0, 
                r: "'Beschweren Sie sich beim Facility Management!' Du reichst den schwarzen Peter weiter. Egon wird sich wundern, warum er plötzlich böse Mails bekommt." 
            },
            { 
                t: "'Sicherheit geht vor!'", 
                m: 10, l: 0, a: 10, b: 5, 
                r: "Du erklärst ihm die physikalischen Auswirkungen eines Headcrashes. Er versteht kein Wort, ist aber zu müde, um weiter zu streiten." 
            }
        ]
    },
    {
        id: "sq_fragile_drive_2c",
        kind: "text",
        title: "Der Hexenschuss",
        reqStory: "path_drive_run",
        text: "Die Quittung für deinen Treppen-Sprint: Du stehst am Kopierer, als dein unterer Rücken komplett blockiert. Du hängst in einem 90-Grad-Winkel fest. Chantal kommt vorbei und starrt dich an. 'Machst du Yoga?'",
        opts: [
            { 
                t: "'Ich suche eine Kontaktlinse!'", 
                m: 5, l: 5, a: 15, b: 0, 
                r: "Du kriechst gebückt zurück in dein Büro. Chantal zuckt mit den Schultern. Du arbeitest den restlichen Tag im Liegen unterm Schreibtisch." 
            },
            { 
                t: "Um Hilfe bitten", 
                rep: { "Chantal": 5 },
                m: 15, l: 0, a: 10, b: 0, 
                r: "Chantal holt eine Wärmeflasche und stützt dich bis zu deinem Stuhl. 'Du armes Ding.' Peinlich, aber du kannst wieder (halbwegs) aufrecht sitzen." 
            }
        ]
    },
    {
        id: "sq_investor_wifi_1",
        kind: "text",
        title: "Der VIP-Wutanfall",
        text: "Auf dem Flur steht ein wichtiger, wutentbrannter Investor im Maßanzug. Er brüllt in sein Handy. 'Das blöde VIP-WLAN geht nicht! Wenn ich in zwei Minuten meine Aktienkurse nicht laden kann, ziehe ich meine Millionen ab!' Er sieht dich. 'SIE! MACHEN SIE DAS INTERNET AN!'",
        opts: [
            { 
                t: "Hinter der Kaffeemaschine verstecken", 
                next: "path_investor_hide", 
                m: 10, l: 5, a: 0, b: 15, 
                r: "Investoren sind Chef-Sache. Du versteckst dich, bis das Geschrei auf dem Flur leiser wird und der Mann wütend abzieht." 
            },
            { 
                t: "Den Gäste-WLAN Zettel geben", 
                rem: "wifi_note", 
                next: "path_investor_note", 
                rep: { "Dr. Wichtig": 15 },
                m: 2, l: 5, a: -10, b: -20, 
                r: "Du drückst ihm wortlos den zerknitterten, gelben Zettel in die Hand. Er loggt sich ein, atmet tief durch und nickt dir dankbar zu. Firma gerettet." 
            },
            { 
                t: "VIP-Router manuell neu starten", 
                next: "path_investor_reboot", 
                m: 15, l: -10, a: 20, b: 5, 
                r: "Du sprintest zum Verteilerkasten und bootest den Router neu. Als du zurückkommst, hat der Investor in der Zwischenzeit den Chef rundgemacht. Das gibt Ärger." 
            }
        ]
    },
    {
        id: "sq_investor_wifi_2a",
        kind: "text",
        title: "Reich belohnt",
        reqStory: "path_investor_note",
        text: "Der Investor hat sein Meeting beendet. Er klopft dir im Vorbeigehen auf die Schulter. 'Schnelle und unbürokratische Lösung vorhin mit dem Zettel. So was mag ich.' Er drückt dir etwas in die Hand und geht.",
        opts: [
            { 
                t: "In die Hand schauen", 
                m: 5, l: 10, a: -25, b: -10, 
                r: "Es ist ein 50-Euro-Schein! Einfach so. Trinkgeld in der IT? Ein historischer Moment. Deine Laune ist auf dem absoluten Höhepunkt." 
            }
        ]
    },
    {
        id: "sq_investor_wifi_2b",
		char: "Dr. Wichtig",
        kind: "text",
        title: "Der Reboot-Rückschlag",
        reqStory: "path_investor_reboot",
        text: "Der Chef stürmt in dein Büro. 'Müller! Warum haben Sie den VIP-Router neugestartet?! Der Investor hatte gerade eine laufende Verbindung zu seiner Bank in Singapur! Die Order ist abgebrochen!'",
        opts: [
            { 
                t: "'Automatische Firmware-Aktualisierung.'", 
                m: 5, l: 0, a: 0, b: 10, 
                r: "Du schiebst es auf den Hersteller. Der Chef flucht über Cisco. Er lässt dich in Ruhe, aber das Vertrauen in die Technik sinkt." 
            },
            { 
                t: "'Er hat mich angeschrien!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 10, l: 0, a: 10, b: 20, 
                r: "'Er ist Investor! Er DARF schreien!' Der Chef ist außer sich. Das VIP-WLAN fasst du so schnell nicht mehr an." 
            }
        ]
    },
    {
        id: "sq_investor_wifi_2c",
        kind: "text",
        title: "Das Versteckspiel fliegt auf",
        reqStory: "path_investor_hide",
        text: "Du sitzt immer noch geduckt hinter der Kaffeemaschine. Der Kopf des Investors erscheint über dem Tresen. Er blickt direkt auf dich herab. 'Was machen Sie da unten? Suchen Sie das WLAN?'",
        opts: [
            { 
                t: "So tun, als würdest du putzen", 
                m: 10, l: -5, a: 15, b: 5, 
                r: "'Ja, sehr schmutzig hier unten!' Du reibst mit dem Ärmel über den Boden. Der Investor schüttelt den Kopf. 'Ein Tollhaus.' Er verlässt das Gebäude." 
            },
            { 
                t: "Flucht nach vorn: 'Ich meditiere.'", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "'Innovative Unternehmenskultur', murmelt der Investor und geht sichtlich verwirrt. Peinlich, aber er hat das WLAN vergessen." 
            }
        ]
    },
    {
        id: "sq_sleeping_guard_1",
        kind: "text",
        title: "Tiefschlaf am Empfang",
        text: "Du willst durch den Hintereingang, aber der Sicherheitsmann schnarcht tief und fest. Sein Kopf liegt auf einem Kreuzworträtsel. Draußen hämmert ein gestresster Express-Bote gegen die Scheibe und will dringend ein wichtiges Server-Ersatzteil abgeben.",
        opts: [
            { 
                t: "Energy Drink unter die Nase halten", 
                rem: "energy", 
                next: "path_guard_energy", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "ZISCH. Du öffnest die Dose direkt an seinem Ohr. Er schreckt hoch, greift reflexartig nach der Dose, ext sie und öffnet hellwach die Tür für den Boten. Perfekt." 
            },
            { 
                t: "Tür selbst öffnen & Paket annehmen", 
                next: "path_guard_package", 
                m: 15, l: -5, a: 5, b: 10, 
                r: "Du öffnest die Tür selbst und unterschreibst das Formular mit 'Mickey Mouse'. Du trägst das schwere Teil selbst rein. Der Wachmann schläft friedlich weiter." 
            },
            { 
                t: "Ihn anschreien: 'ALARM!'", 
                next: "path_guard_scream", 
                m: 5, l: 0, a: 15, b: -5, 
                r: "Er fällt vor Schreck vom Stuhl und reißt seinen Kaffee um. Er hasst dich jetzt, macht aber fluchend die Tür auf." 
            }
        ]
    },
    {
        id: "sq_sleeping_guard_2a",
        kind: "text",
        title: "Der hyperaktive Wächter",
        reqStory: "path_guard_energy",
        text: "Das Taurin aus deinem Energy Drink zeigt volle Wirkung. Der Wachmann patrouilliert jetzt mit aufgerissenen Augen und 150 Puls durch die Flure. Er hat bereits zwei harmlose Praktikanten an die Wand gestellt und nach dem Ausweis gefragt.",
        opts: [
            { 
                t: "Zustimmend nicken: 'Sicherheit geht vor.'", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Der Flur ist extrem sicher heute. Du fühlst dich gut bewacht, auch wenn die Praktikanten weinen." 
            },
            { 
                t: "Ihm raten, sich zu beruhigen", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "'ICH BIN RUHIG!' brüllt er zurück. Okay, verstanden. Besser keinen Augenkontakt mehr aufbauen." 
            }
        ]
    },
    {
        id: "sq_sleeping_guard_2b",
        kind: "text",
        title: "Urkundenfälschung",
        reqStory: "path_guard_package",
        text: "Eine Rundmail von HR: 'Ein wichtiges Paket wurde heute von 'Mickey Mouse' quittiert. Wer war das? Das Paket enthielt keine Hardware, sondern die neuen Firmen-Smartphones. Wir leiten rechtliche Schritte ein!'",
        opts: [
            { 
                t: "Sich stellen: 'Ich wollte nur helfen!'", 
                rep: { "Dr. Wichtig": 5 },
                m: 20, l: -5, a: 5, b: 10, 
                r: "Du klärst das Missverständnis auf. HR meckert wegen der falschen Unterschrift, aber der Chef ist froh, dass die teuren Geräte da sind." 
            },
            { 
                t: "Dem Wachmann die Schuld geben", 
                m: 10, l: 0, a: 10, b: -10, 
                r: "Du meldest anonym, dass der Wachmann im Dienst schlief. Er wird gefeuert, du behältst die Handys nicht, aber du bist sicher. Furchtbares Karma." 
            }
        ]
    },
    {
        id: "sq_sleeping_guard_2c",
        kind: "text",
        title: "Die Schikane",
        reqStory: "path_guard_scream",
        text: "Zurück von der Pause. Der Wachmann von vorhin steht an der Tür. Er erkennt dich. 'Halt. Ausweiskontrolle. Und Taschenkontrolle. Ich muss den Laptop auf Seriennummer prüfen.'",
        opts: [
            { 
                t: "Brav mitmachen und deeskalieren", 
                m: 15, l: 0, a: 10, b: 0, 
                r: "Du holst tief Luft und packst alles aus. Er lässt sich extra viel Zeit. Du kommst massiv zu spät zu einem Server-Neustart." 
            },
            { 
                t: "'ICH ARBEITE HIER SEIT 5 JAHREN!'", 
                m: 10, l: 0, a: 20, b: 5, 
                r: "'Vorschrift ist Vorschrift', grinst er. Er lässt dich 10 Minuten in der Kälte warten, bevor er die Schranke öffnet. Der Mann hat ein Gedächtnis und einen Plan." 
            }
        ]
    },
    {
        id: "sq_boss_fight_hallway_1",
		char: "Markus",
        kind: "text",
        title: "Clash der Titanen",
        text: "Der Vertriebsleiter Markus und Björn vom Marketing stehen Stirn an Stirn auf dem Flur und brüllen sich an. Es geht um den letzten freien Meetingraum. Die Spucke fliegt, die Gesichter sind purpurrot. Niemand traut sich an den beiden vorbei.",
        opts: [
            { 
                t: "Vernünftig dazwischengehen", 
                next: "path_hallway_peace", 
                m: 10, l: 0, a: 25, b: 5, 
                r: "Du versuchst zu schlichten. Beide drehen sich synchron zu dir um und brüllen: 'HALT DICH DA RAUS, IT!' Du ziehst dich fast traumatisiert in dein Büro zurück." 
            },
            { 
                t: "Umweg über das Treppenhaus nehmen", 
                next: "path_hallway_detour", 
                m: 15, l: 10, a: 0, b: 0, 
                r: "Du hast auf so ein Drama absolut keine Lust. Du gehst den langen Weg durch den Keller. Dauert länger, schont aber die Nerven." 
            },
            { 
                t: "Den Stressball einsetzen", 
                req: "stressball", 
                next: "path_hallway_ball", 
                rep: { "Markus": 5 },
                m: 5, l: 5, a: -20, b: -5, 
                r: "Du gehst stumm dazwischen. Du drückst erst Markus den Ball in die Hand – er quetscht reflexartig. Dann gibst du ihn Björn. *Quietsch*. Du nimmst den Ball wortlos wieder an dich und gehst weiter. Beide Abteilungsleiter schauen dir völlig verwirrt hinterher. Situation entspannt." 
            }
        ]
    },
    {
        id: "sq_boss_fight_hallway_2a",
		char: "Markus",
        kind: "text",
        title: "Der Guru",
        reqStory: "path_hallway_ball",
        text: "Du siehst Markus und Björn später friedlich bei einem Kaffee zusammenstehen. Als du vorbeigehst, flüstert Markus zu Björn: 'Sagen Sie mal... was war das vorhin mit Müller und dem roten Ball?' - 'Keine Ahnung. Aber mein Puls war danach sofort auf 60. Der Mann hat eine Aura.'",
        opts: [
            { 
                t: "Mystisch nicken", rep: { "Markus": 5 }, 
                m: 2, l: 5, a: -10, b: -5, 
                r: "Du nickst den beiden wissend zu, sagst nichts und gehst weiter. Du bist jetzt eine Legende im Flurfunk." 
            }
        ]
    },
    {
        id: "sq_boss_fight_hallway_2b",
		char: "Markus",
        kind: "text",
        title: "Vereinte Feinde",
        reqStory: "path_hallway_peace",
        text: "Dein Schlichtungsversuch hat einen bizarren Effekt: Markus und Björn haben sich über ihren gemeinsamen Hass auf die IT verbündet. Beide blockieren jetzt deine Bug-Reports. 'IT hat keine Prio', sagt Markus lachend zu Björn im Flur.",
        opts: [
            { 
                t: "Aus Rache beide aus dem VPN werfen", 
                rep: { "Markus": -10 },
                m: 10, l: -5, a: 15, b: 10, 
                r: "Du killst ihre VPN-Zertifikate. Sollen sie doch offline weiter lästern. Deine Aggression sinkt kurz, aber das gibt bald böse Mails." 
            },
            { 
                t: "Seufzen und ignorieren", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du hast keine Kraft für Revierkämpfe. Du lässt sie reden und arbeitest einfach weiter." 
            }
        ]
    },
    {
        id: "sq_boss_fight_hallway_2c",
        kind: "text",
        title: "Der Keller-Fund",
        reqStory: "path_hallway_detour",
        text: "Weil du den Umweg durch den alten Keller genommen hast, entdeckst du eine verstaubte Kiste im Heizungsraum. Darin liegt völlig unbenutztes, altes IT-Werkzeug, das jemand vor Jahren vergessen hat.",
        opts: [
            { 
                t: "Kabelbinder mitnehmen", 
                loot: "zip_ties", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Eine halbe Packung schwarze Kabelbinder. Immer gut zu gebrauchen." 
            },
            { 
                t: "Schraubendreher einstecken", 
                loot: "screw", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Ein erstklassiger Kreuzschlitz. Das Universum belohnt den Weg des geringsten Widerstands." 
            }
        ]
    },
    {
        id: "sq_printer_jam_1",
        kind: "text",
        title: "Drucker im Streik",
        text: "Der große Abteilungsdrucker piept hysterisch: 'Papierstau in Fach 3'. Eine wütende Traube von Mitarbeitern steht davor. Niemand traut sich, die Klappe aufzumachen.",
        opts: [
            { 
                t: "Die Klappe mutig öffnen und reingreifen", 
                next: "path_printer_fix", 
                m: 15, l: -5, a: 10, b: 0, 
                r: "Du ziehst tief im Inneren an zerrissenen Papierfetzen. Deine Hände sind voller Toner, aber die Maschine druckt wieder." 
            },
            { 
                t: "Mit dem Handbuch drohen", 
                req: "manual", 
                next: "path_printer_manual", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du schlägst das dicke Buch auf und liest laut vor: 'Reparatur nur durch zertifiziertes Fachpersonal!' Die Menge weicht ehrfürchtig zurück." 
            },
            { 
                t: "'Das ist ein Hardware-Defekt!'", 
                next: "path_printer_lie", 
                m: 2, l: 5, a: 0, b: 5, 
                r: "Du hängst fachmännisch ein 'Defekt'-Schild auf. Problem delegiert. Niemand druckt heute mehr." 
            }
        ]
    },
    {
        id: "sq_printer_jam_2a",
		char: "Dr. Wichtig",
        kind: "text",
        title: "Schwarze Hände",
        reqStory: "path_printer_fix",
        text: "Deine Hände sind komplett schwarz vom Toner. Auf dem Weg ins Bad begegnest du dem CEO. Er will dir freudig die Hand schütteln, um dir zum Firmenjubiläum zu gratulieren.",
        opts: [
            { 
                t: "Ihm eiskalt die dreckige Hand geben", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 15, 
                r: "Du schüttelst seine Hand. Er starrt entsetzt auf seine ruinierten Finger. Du hast soeben eine Beförderung beerdigt." 
            },
            { 
                t: "Peinlich berührt ablehnen", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du hebst abwehrend die Hände. Er nickt verständnisvoll. 'Ah, IT an der Front. Weitermachen!'" 
            }
        ]
    },
    {
        id: "sq_printer_jam_2b",
        kind: "text",
        title: "Die teure Rechnung",
        reqStory: "path_printer_manual",
        text: "Ein eifriger Kollege hat wegen deiner 'Fachpersonal'-Aussage tatsächlich den externen Support gerufen. Der Techniker steht da, zieht ein Blatt Papier aus dem Drucker und präsentiert eine Rechnung über 250 Euro.",
        opts: [
            { 
                t: "Dem Techniker einen Kaffee anbieten", 
                m: 15, l: 0, a: -5, b: 10, 
                r: "Du verbrüderst dich mit dem externen ITler. Ihr lacht über die Inkompetenz der Belegschaft. Gut für die Seele, schlecht fürs Budget." 
            },
            { 
                t: "Die Schuld auf die User schieben", 
                m: 10, l: 0, a: 5, b: 15, 
                r: "Du erklärst der Buchhaltung, dass die User panisch reagiert haben. Frau Elster tobt, aber du bist fein raus." 
            }
        ]
    },
    {
        id: "sq_printer_jam_2c",
        kind: "text",
        title: "Die Alternative",
        reqStory: "path_printer_lie",
        text: "Da der Abteilungsdrucker 'kaputt' ist, stehen nun fünf Kollegen in deinem Büro und wollen, dass du ihre extrem wichtigen Dokumente an deinem kleinen lokalen Drucker ausdruckst.",
        opts: [
            { 
                t: "Seufzen und als Copy-Shop arbeiten", 
                m: 30, l: -5, a: 20, b: 0, 
                r: "Eine halbe Stunde lang druckst du Verträge für andere Leute aus. Deine Toner-Patrone weint." 
            },
            { 
                t: "Deinen Drucker auch kaputtmelden", 
                m: 5, l: 10, a: -5, b: 5, 
                r: "Du ziehst einfach das USB-Kabel und zuckst mit den Schultern. Die Kollegen ziehen enttäuscht ab." 
            }
        ]
    },
    {
        id: "sq_crying_intern_1",
        kind: "text",
        title: "Tränen im Flur",
        text: "Du findest den neuen Praktikanten weinend auf der Treppe. 'Ich habe versehentlich die Präsentation für den CEO gelöscht und den Papierkorb geleert. Ich werde gefeuert!'",
        opts: [
            { 
                t: "Schokolade als Trost spenden", 
                rem: "chocolate", 
                next: "path_intern_choc", 
                rep: { "Kevin": 15 },
                m: 10, l: 0, a: -10, b: 0, 
                r: "Du drückst ihm die Schokolade in die Hand. Das Kauen beruhigt ihn sofort und er hört auf zu weinen. Oben am Geländer lehnt Kevin und hat alles gesehen. Als du an ihm vorbeikommst, hält er dir wortlos die Tür auf." 
            },
            { 
                t: "Für die Recovery tief in die Trickkiste greifen", 
                next: "path_intern_recover", 
                m: 30, l: -5, a: 15, b: -5, 
                r: "Du setzt dich an seinen Platz, gräbst tief im Dateisystem und rettest die Datei. Im Kopf läuft dabei Filmmusik. Hollywood hätte es kaum spannender inszeniert." 
            },
            { 
                t: "Ihm eiskalt sagen, dass es vorbei ist", 
                next: "path_intern_doom", 
                m: 5, l: 5, a: 10, b: 5, 
                r: "Lernen durch Schmerz. Du klopfst ihm auf die Schulter und sagst: 'Fang schon mal an, deine Kaffeetasse einzupacken.'" 
            }
        ]
    },
    {
        id: "sq_crying_intern_2a",
        kind: "text",
        title: "Die Schokoladen-Kur",
        reqStory: "path_intern_choc",
        text: "Der Praktikant steht wieder vor dir. 'Die Schokolade war toll, danke! Aber die Datei ist immer noch weg. Was mach ich denn jetzt?'",
        opts: [
            { 
                t: "Erbarmen haben und doch noch helfen", 
                m: 20, l: -5, a: 10, b: -10, 
                r: "Du stellst die Datei aus einem Backup wieder her. Deine Güte kostet dich viel Zeit." 
            },
            { 
                t: "Ihm sagen, er soll sie neu machen", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Dummheit bestraft sich selbst. Er setzt sich schluchzend an PowerPoint und fängt von vorne an." 
            }
        ]
    },
    {
        id: "sq_crying_intern_2b",
        kind: "text",
        title: "Die Wahrheit über die Datei",
        reqStory: "path_intern_recover",
        text: "Du hast die Präsentation zwar gerettet, aber du stellst beim Öffnen fest, dass es gar keine CEO-Präsentation war. Es ist eine Sammlung von Katzen-Memes für den 'Fun Friday'.",
        opts: [
            { 
                t: "Ihm eine massive Standpauke halten", 
                m: 5, l: 0, a: 15, b: 0, 
                r: "Du brüllst ihn zusammen, weil du eine halbe Stunde für Witze verschwendet hast. Er wird dich künftig meiden." 
            },
            { 
                t: "Ein eigenes Meme hinzufügen", 
                m: 10, l: 10, a: -5, b: 5, 
                r: "Du bastelst schnell ein Bild von einem weinenden Praktikanten rein. Der Humor in der IT ist dunkel." 
            }
        ]
    },
    {
        id: "sq_crying_intern_2c",
        kind: "text",
        title: "Die Kündigung",
        reqStory: "path_intern_doom",
        text: "Der Praktikant hat aus Panik vor dir wirklich seine Sachen gepackt und ist gegangen. HR ruft an: 'Müller! Was haben Sie dem armen Jungen gesagt?! Wir müssen jetzt neu ausschreiben!'",
        opts: [
            { 
                t: "'Er war wohl überlastet.'", 
                m: 5, l: 0, a: 5, b: 5, 
                r: "Du erklärst es zum allgemeinen Leistungsdruck. Die Firma fragt sich, ob das Onboarding zu hart ist." 
            },
            { 
                t: "'Er hat Firmendaten gelöscht!'", 
                m: 5, l: 0, a: 10, b: 10, 
                r: "Du stellst ihn als inkompetentes Risiko dar. HR grummelt, aber kann dir fachlich nichts anhaben." 
            }
        ]
    },
    {
        id: "sq_wrong_delivery_1",
        kind: "text",
        title: "Falsche Lieferung",
        text: "Ein Lieferando-Bote drückt dir im Vorbeigehen hastig eine braune Papiertüte in die Hand. 'Einmal Pastrami-Sandwich für... äh, den dritten Stock! Schönen Tag noch!' Er verschwindet nach draußen.",
        opts: [
            { 
                t: "Im dritten Stock nach dem Besitzer suchen", 
                loot: "sandwich", 
                next: "path_delivery_search", 
                m: 15, l: -5, a: 10, b: 0, 
                r: "Du läufst gutmütig durch alle Büros, aber niemand will ein Sandwich bestellt haben. Vom Admin zum Postboten, und keiner sagt Danke." 
            },
            { 
                t: "Die Tüte am Empfang abstellen", 
                next: "path_delivery_leave", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Nicht dein Sandwich, nicht dein Problem. Du stellst es auf den Tresen und gehst." 
            },
            { 
                t: "Selbst behalten", 
                loot: "sandwich", 
                next: "path_delivery_keep", 
                m: 2, l: -5, a: -5, b: 5, 
                r: "Du nimmst die Tüte mit ins Büro und schiebst sie in die unterste Schublade. Gratis-Lunch auf Firmenkosten! Es riecht schon jetzt bis in den Flur."
            }
        ]
    },
    {
        id: "sq_wrong_delivery_2a",
		char: "Frau Elster",
        kind: "text",
        title: "Die hungrige Elster",
        reqStory: "path_delivery_keep",
        text: "Frau Elster ruft an. 'Herr Müller, haben Sie unten zufällig den Kurier gesehen? Mein auf Firmenkosten bestelltes Pastrami-Sandwich ist verschwunden!'",
        opts: [
            { 
                t: "Das Sandwich zähneknirschend hochbringen", 
                rem: "sandwich", 
                rep: { "Frau Elster": 10 },
                m: 10, l: -5, a: 15, b: 0, 
                r: "Du opferst deinen Loot. Sie freut sich riesig, aber du hast jetzt massiven Hunger und bist wütend." 
            },
            { 
                t: "'Nein, niemanden gesehen.'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du streichst dir einen Krümel vom Mund. Sie wird den Lieferdienst hassen, aber du bist satt und sicher." 
            }
        ]
    },
    {
        id: "sq_wrong_delivery_2b",
        kind: "text",
        title: "Die kalte Wahrheit",
        reqStory: "path_delivery_search",
        text: "Nach 15 Minuten sinnloser Suche durch den gesamten dritten Stock hast du das Sandwich immer noch. Es wird langsam kalt und das Fett zieht durch die Tüte.",
        opts: [
            { 
                t: "Es jetzt genervt selbst essen", 
                m: 5, l: 0, a: -5, b: 5, 
                r: "Es schmeckt fantastisch, auch wenn es lauwarm ist. Deine Aggression sinkt." 
            },
            { 
                t: "Es in den Mülleimer werfen", 
                m: 2, l: 0, a: 10, b: 0, 
                r: "Aus Prinzip isst du kein fremdes Essen. Du wirfst 15 Euro in den Müll." 
            }
        ]
    },
    {
        id: "sq_wrong_delivery_2c",
        kind: "text",
        title: "Der Geruch des Verfalls",
        reqStory: "path_delivery_leave",
        text: "Die Tüte stand stundenlang in der Sonne auf dem Tresen. Es riecht jetzt unangenehm im ganzen Eingangsbereich nach altem Pastrami.",
        opts: [
            { 
                t: "Egon rufen, damit er putzt", 
                rep: { "Egon": -5 },
                m: 10, l: 5, a: 5, b: 0, 
                r: "Egon flucht minutenlang über die 'Schweinepriester' in dieser Firma. Du stimmst ihm heuchelnd zu." 
            },
            { 
                t: "Schnell durch den Hintereingang gehen", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du vermeidest die Lobby komplett. Was du nicht siehst, existiert nicht." 
            }
        ]
    },
    {
        id: "sq_drafty_door_1",
        kind: "text",
        title: "Der eisige Wind",
        text: "Die automatische Schiebetür zum Innenhof ist kaputt und steht dauerhaft offen. Ein eisiger Wind weht durch den Flur. Die Kollegen sitzen mit Schals und Mützen am Schreibtisch.",
        opts: [
            { 
                t: "Egon rufen und warten", 
                next: "path_door_egon", 
                m: 15, l: -5, a: 15, b: 5, 
                r: "Egon kommt nach 15 Minuten, flucht über die Technik und tritt gegen die Tür. Sie bleibt offen." 
            },
            { 
                t: "Mit Kabelbindern die Türen fixieren", 
                req: "zip_ties", 
                next: "path_door_zip", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "Du zurrst die Glasscheiben fest zusammen. Es zieht nicht mehr, aber niemand kommt mehr in den Innenhof." 
            },
            { 
                t: "Den Sensor mit Panzertape abkleben", 
                req: "tape", 
                next: "path_door_tape", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Ein Streifen Tape über den Bewegungssensor. Die Tür schließt sich sofort. Herrlich warm." 
            }
        ]
    },
    {
        id: "sq_drafty_door_2a",
        kind: "text",
        title: "Der wütende Raucher",
        reqStory: "path_door_zip",
        text: "Ein Manager wollte in den Innenhof zum Rauchen. Er hat gewaltsam gegen deine fixierten Kabelbinder gedrückt und jetzt ist die Führungsschiene der Schiebetür komplett verbogen.",
        opts: [
            { 
                t: "Ihn für den Sachschaden verantwortlich machen", 
                m: 10, l: 0, a: 5, b: -5, 
                r: "Du machst Fotos und meldest ihn. Er ist wütend, aber der Chef lobt deinen Blick für Eigentumsschutz." 
            },
            { 
                t: "Schnell die Kabelbinder aufschneiden", 
                m: 5, l: 5, a: 10, b: 0, 
                r: "Du beseitigst die Beweise. Die Tür ist jetzt kaputt UND offen." 
            }
        ]
    },
    {
        id: "sq_drafty_door_2b",
        kind: "text",
        title: "Gefangen im Hof",
        reqStory: "path_door_tape",
        text: "Dein Tape-Trick war zu gut. Die Tür geht von außen gar nicht mehr auf. Drei Raucher stehen frierend im Hof und hämmern panisch gegen das Glas, weil sie nicht mehr reinkommen.",
        opts: [
            { 
                t: "Sie auslachen und winken", 
                m: 5, l: 5, a: -10, b: 10, 
                r: "Ein grandioser Moment. Rauchen gefährdet schließlich die Gesundheit." 
            },
            { 
                t: "Gnade zeigen und das Tape abziehen", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du reißt das Tape ab. Sie stürzen frierend rein und bedanken sich bei dir." 
            }
        ]
    },
    {
        id: "sq_drafty_door_2c",
        kind: "text",
        title: "Der Heizlüfter",
        reqStory: "path_door_egon",
        text: "Egon hat die Tür aufgegeben. Er hat stattdessen einen gigantischen, lauten, roten Baustellen-Heizlüfter in den Flur gestellt. Er zieht so viel Strom, dass die Deckenlampen flackern.",
        opts: [
            { 
                t: "Den Lüfter heimlich ausstecken", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Der Server-Stromkreis ist dir wichtiger als warme Füße im Flur." 
            },
            { 
                t: "Sich die Hände daran wärmen", 
                m: 10, l: 10, a: -5, b: 5, 
                r: "Du verbringst 10 Minuten an der warmen Quelle. Herrlich." 
            }
        ]
    },
    {
        id: "sq_elearning_1",
        kind: "text",
        title: "E-Learning des Todes",
        text: "Sabine von HR schickt eine System-Sperre. 'Das jährliche Compliance-Training 'Synergetisches Sitzen' ist überfällig!' Ein unüberspringbares Video-Modul startet auf deinem Hauptmonitor. Es dauert exakt 90 Minuten und prüft alle 5 Minuten per Klick, ob du noch wach bist.",
        opts: [
            { 
                t: "Die 90 Minuten ehrlich absitzen", 
                next: "path_elearn_honest", 
                m: 90, l: -15, a: 30, b: -10, 
                r: "Du starrst 90 Minuten auf einen Mann im Rollkragenpullover, der über Lendenwirbel redet. Alle 5 Minuten klickst du 'Ich bin noch da'. Deine Aggression brodelt, aber HR ist glücklich." 
            },
            { 
                t: "Mit Root-Passwort Zertifikat fälschen", 
                req: "admin_pw", 
                next: "path_elearn_hack", 
                m: 5, l: 15, a: -5, b: 20, 
                r: "Du loggst dich ins Backend ein und setzt den Wert bei deinem Namen auf 'Bestanden'. Dauert 5 Minuten. Wenn das bei einem Audit auffliegt, bist du geliefert." 
            },
            { 
                t: "Maus-Wackler nutzen & schlafen", 
                next: "path_elearn_sleep", 
                m: 90, l: 30, a: -10, b: 10, 
                r: "Du klemmst deine Uhr an die Maus, legst die Füße auf den Tisch und pennst. Die 90 Minuten vergehen wie im Traum." 
            }
        ]
    },
    {
        id: "sq_elearning_2a",
		char: "Dr. Wichtig",
        kind: "text",
        title: "Ergonomie-Experte",
        reqStory: "path_elearn_honest",
        text: "Der Chef kommt in dein Büro. 'Müller, HR berichtet, dass Sie bei den Reflex-Tests des Videos 100% erreicht haben. Sie müssen ein Meister des ergonomischen Sitzens sein!'",
        opts: [
            { 
                t: "'Dafür habe ich meine Seele verkauft.'", 
                m: 5, l: -5, a: 10, b: 5, 
                r: "Er winkt ab. 'Gesundheit geht vor, Müller.' Du verdrehst die Augen." 
            },
            { 
                t: "Rücken gerade machen & nicken", 
				rep: { "Dr. Wichtig": 5 },
                m: 2, l: 0, a: -10, b: -5, 
                r: "Du nimmst Haltung an. Der Chef nickt anerkennend. Der Schmerz der 90 Minuten war zumindest gut fürs Image." 
            }
        ]
    },
    {
        id: "sq_elearning_2b",
        kind: "text",
        title: "Das Audit",
        reqStory: "path_elearn_hack",
        text: "Sabine (HR) ruft an. 'Herr Müller? Unser System zeigt, dass Sie das 90-minütige Video in exakt 14 Sekunden absolviert haben. Haben Sie etwa die Software gehackt?'",
        opts: [
            { 
                t: "'Cache-Synchronisation!'", 
                m: 10, l: 0, a: 10, b: -10, 
                r: "Du faselst was von 'Asynchronen Zeitstempeln im Server'. Sabine versteht nichts und gibt auf. 'Die IT und ihre Fehler...', seufzt sie. Puh." 
            },
            { 
                t: "'Ihr System ist veraltet!'", 
                m: 5, l: 0, a: 5, b: 15, 
                r: "Du kritisierst die HR-Software scharf. Sie ist beleidigt und leitet deine Nachricht weiter — im Wortlaut, an den Chef, mit dem Zusatz 'zur Kenntnis'." 
            }
        ]
    },
    {
        id: "sq_elearning_2c",
		char: "Markus",
        kind: "text",
        title: "Der Schnarcher",
        reqStory: "path_elearn_sleep",
        text: "Du dachtest, du wärst unbemerkt geblieben. Markus vom Vertrieb lehnt grinsend im Türrahmen. 'Hatte einen schönen Schlaf, Dornröschen? Ich habe dich beim Vorbeigehen schnarchen hören. Was ist mir mein Schweigen wert?'",
        opts: [
            { 
                t: "'Ich lösche deine Leads.'", 
                rep: { "Markus": -10 },
                m: 5, l: -5, a: 15, b: 10, 
                r: "Du drohst zurück. Markus hebt die Hände. 'Wow, ganz ruhig, Tiger. War nur ein Witz.' Er geht, aber das Verhältnis ist vergiftet." 
            },
            { 
                t: "Ihm einen alten Donut geben", 
                rem: "donut",
                rep: { "Markus": 5 },
                m: 5, l: 5, a: -5, b: -5, 
                r: "Markus nimmt den Donut. 'Bestechung? Akzeptiert.' Er beißt rein und geht." 
            }
        ]
    },
    {
        id: "sq_workout_1",
        kind: "text",
        title: "Exorzismus im Büro",
        text: "Du bist auf einem Dienstgang im 1. Stock. Als du ins Marketing-Büro schaust, gefriert dir das Blut in den Adern. Die halbe Abteilung liegt auf dem Boden, zuckt wild, verdreht die Augen und stöhnt laut. Es sieht aus wie ein massiver medizinischer Notfall oder eine kollektive Dämonenbeschwörung!",
        opts: [
            { 
                t: "Panisch den Notarzt rufen", 
                next: "path_workout_panic", 
                m: 15, l: 0, a: 25, b: 5, 
                r: "Du brüllst 'SANITÄTER!' und wählst die 112. Plötzlich setzt sich Chantal genervt auf. 'Spinnst du?! Das ist 'Agile Floor Pilates'! Du ruinierst unseren Flow!' Peinlich." 
            },
            { 
                t: "Sich fasziniert dazulegen", 
                next: "path_workout_join", 
                m: 90, l: 35, a: -15, b: 10, 
                r: "Du legst dich einfach dazu. 90 Minuten lang zuckst und dehnst du dich unproduktiv auf dem Teppichboden. Es ist bizarr, die Zeit rast vorbei, aber dein Rücken knackt befreiend." 
            },
            { 
                t: "Schokolade essen & zuschauen", 
                rem: "chocolate",
                next: "path_workout_watch", 
                m: 30, l: 15, a: -10, b: 0, 
                r: "Du lehnst dich an den Türrahmen, beißt in deine Schokolade und guckst dir das absurde Spektakel 30 Minuten lang in aller Ruhe wie eine Doku an." 
            }
        ]
    },
    {
        id: "sq_dance_2a",
        kind: "text",
        title: "Der Flucht-Tänzer",
        reqStory: "path_dance_flee",
        text: "Du gehst geduckt und beschämt über den Flur. Ein Kollege aus dem Vertrieb zeigt auf dich und lacht so laut, dass er keine Luft kriegt. 'Da ist er! Der Flucht-Tänzer! Das GIF von deinem Panik-Gesicht nach dem Moonwalk hat schon 10.000 Views auf LinkedIn!'",
        opts: [
            { 
                t: "Selbstironisch mitlachen", 
                m: 15, l: 5, a: -15, b: 0, 
                r: "Du machst gute Miene zum bösen Spiel und lachst mit. Das nimmt dem Witz die Schärfe. Die Leute respektieren, dass du über dich selbst lachen kannst." 
            },
            { 
                t: "Böse anstarren und weggehen", 
                m: 5, l: 0, a: 15, b: 0, 
                r: "Du zeigst ihm den Mittelfinger und gehst. Die Leute lachen jetzt hinter deinem Rücken. Du kochst vor Wut." 
            }
        ]
    },
    {
        id: "sq_dance_2b",
		char: "Chantal",
        kind: "text",
        title: "Der neue Star",
        reqStory: "path_dance_finish",
        text: "Chantal vom Marketing springt dir auf dem Flur fast in die Arme. 'Müller! Dein Tanz! Die Investoren lieben unsere junge, dynamische Kultur. Der Clip geht komplett viral! Der Chef hat gesagt, du sollst PR-Arbeit machen!'",
        opts: [
            { 
                t: "Ruhm ablehnen: 'Lass mich in Ruhe.'", 
                rep: { "Chantal": -10, "Dr. Wichtig": -5 },
                m: 5, l: -5, a: 10, b: 5, 
                r: "Du stößt Chantal weg und flüchtest zurück an die echte Arbeit. Du hast einen epischen Karriere-Boost weggeworfen." 
            },
            { 
                t: "Autogramme geben und PR-Termine absitzen", 
                rep: { "Chantal": 20, "Dr. Wichtig": 15 },
                m: 60, l: 20, a: -15, b: -10, 
                r: "Du wirst zum Maskottchen. Du verbringst eine geschlagene Stunde damit, in Kameras zu winken und Selfies zu machen. Eine riesige Zeitverschwendung, aber dein Ego und der Chef lieben es." 
            }
        ]
    },
    {
        id: "sq_awkward_2a",
		char: "Chantal",
        kind: "text",
        title: "Das heiße Gerücht",
        reqStory: "path_awkward_elster",
        text: "Chantal flüstert lautstark am Wasserspender, als du vorbeigehst: '...und dann hat Frau Elster die beiden im Serverraum erwischt! Auf dem Boden! Der arme Kevin, das ist ja Missbrauch von Abhängigkeitsverhältnissen!' Sie sieht dich und verstummt schockiert.",
        opts: [
            { 
                t: "'Er steckte nur fest!'", 
                rep: { "Chantal": -5 },
                m: 10, l: 0, a: 15, b: 5, 
                r: "Du versuchst, es zu erklären. Chantal nickt langsam. 'Klar... 'festgesteckt'. Sehr kreativ, Müller.' Niemand glaubt dir. Dein Ruf ist angeschlagen." 
            },
            { 
                t: "Dem Fluchtreflex nachgeben", 
                m: 5, l: 5, a: 10, b: 15, 
                r: "Du drehst dich um und flüchtest. Das wirkt natürlich wie ein Schuldeingeständnis. Die Gerüchteküche explodiert jetzt richtig." 
            }
        ]
    },
    {
        id: "sq_awkward_2b",
		char: "Kevin",
        kind: "text",
        title: "Der Erpresser",
        reqStory: "path_awkward_photo",
        text: "Du stehst in der Lobby. Kevin fängt dich ab. Er wirkt ungewohnt selbstbewusst. 'Dieses Foto... lösch das. Sonst sag ich dem Chef, dass du mich gezwungen hast, deine Tastatur mit einer Zahnbürste zu reinigen.'",
        opts: [
            { 
                t: "'Mach doch!'", 
                rep: { "Kevin": -15, "Dr. Wichtig": -5 },
                m: 10, l: 0, a: -5, b: 20, 
                r: "'Versuch's, Kleiner!' Kevin rennt tatsächlich zum Chef. Du darfst das Foto behalten, kriegst aber später Ärger wegen 'Machtmissbrauch'." 
            },
            { 
                t: "Kapitulieren und das Foto löschen", 
                rep: { "Kevin": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du drückst auf 'Löschen'. Kevin nickt cool. 'Gute Wahl, Boomer.' Der Azubi hat dich gerade dominiert." 
            }
        ]
    },
        {
        id: "sq_fire_ext_1",
        kind: "text",
        title: "Tatort Büro 312",
        text: "Auf deinem Rundgang betrittst du Büro 312. Der Raum ist leer, aber es riecht beißend nach geschmolzenem Plastik und verbranntem Käse. Mitten im Raum steht verlassen ein Feuerlöscher. Auf dem Schreibtisch raucht ein komplett zerstörter, illegaler Sandwich-Toaster vor sich hin. Der Täter hat offenbar panisch gelöscht und ist geflohen.",
        opts: [
            { 
                t: "Den Toaster weiter mit Pulver beschießen", 
                next: "path_sq_ext_spray", 
                m: 15, l: 10, a: -15, b: 5, 
                r: "Sicher ist sicher! Du entsicherst den Hebel und hüllst den Toaster (und den halben Schreibtisch) in eine dicke, weiße Schneelandschaft aus CO2-Pulver. Das hat extrem gutgetan!" 
            },
            { 
                t: "Vorschriftsmäßig an den Haken hängen", 
                next: "path_sq_ext_order", 
                m: 10, l: -10, a: 5, b: -10, 
                r: "Ordnung muss sein! Du trägst das schwere Gerät auf den Flur und hängst es akkurat an die rote Halterung zurück. Du bist der unbesungene Held der Arbeitssicherheit." 
            },
            { 
                t: "Unauffällig den Feuerlöscher einstecken", 
                loot: "fire_ext", 
                next: "path_sq_ext_loot", 
                m: 5, l: -5, a: -5, b: 0, 
                r: "Man weiß nie, wann man das Ding mal braucht. Du lässt die rote Flasche unauffällig in deinem Rucksack verschwinden. Lieber schnell weg hier, bevor dich noch jemand entdeckt." 
            }
        ]
    },
    {
        id: "sq_fire_ext_2a",
        kind: "text",
        char: "Kevin",
        title: "Der Brandstifter",
        reqStory: "path_sq_ext_loot",
        text: "Kevin stürmt panisch auf dich zu. 'Chef! Hast du zufällig den Feuerlöscher aus Büro 312 gesehen?! Ich hab mir da heimlich ein Käse-Toast gemacht und es hat gebrannt. Ich wollte ihn gerade zurückhängen, damit Hausmeister Egon nichts merkt, aber er ist weg!'",
        opts: [
            { 
                t: "'Die neuen Löscher haben GPS-Tracker.'", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "Kevin reißt die Augen auf. 'GPS?! Oh Gott, HR weiß genau, dass er zuletzt bei mir war!' Er vergisst die Suche sofort und sprintet los, um sich ein wasserdichtes Alibi für die Tatzeit zu überlegen. Du grinst in dich hinein." 
            },
            { 
                t: "'Egon hat ihn schon mitgenommen.'", 
                rep: { "Kevin": 5 },
                m: 5, l: 5, a: 0, b: 10, 
                r: "Kevin wird kreidebleich. 'Oh mein Gott. Ich bin tot. Egon wird mich im Heizungskeller einmauern!' Er rennt weinend weg. Du hast deine Ruhe und dein neues Werkzeug ist sicher." 
            }
        ]
    },
    {
        id: "sq_fire_ext_2b",
        kind: "text",
        char: "Egon",
        title: "Winter in Büro 312",
        reqStory: "path_sq_ext_spray",
        text: "Hausmeister Egon tobt auf dem Flur. Er hat Büro 312 entdeckt. 'WER ZUM TEUFEL HAT HIER 10 KILO LÖSCHPULVER VERSPRÜHT?! Der Toaster war doch schon aus! Der ganze Teppich ist ruiniert! Ich hole die Security, wir werten die Kameras aus!'",
        opts: [
            { 
                t: "Mit einstimmen: 'Unfassbar, diese Vandalen!'", 
                rep: { "Egon": 5 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "Du stellst dich neben ihn und schüttelst theatralisch den Kopf. 'Egon, Sie haben mein volles Mitleid. Richtig asozial.' Egon nickt brummend. Tarnung ist alles." 
            },
            { 
                t: "Panisch die Kameraaufnahmen löschen", 
                req: "admin_pw",
                m: 15, l: -5, a: 10, b: -20, 
                r: "Du loggst dich schnell mit deinen Root-Rechten ins System ein und löschst die Video-Files von vorhin. Egon findet nichts. Du hast einen Herzinfarkt knapp überlebt." 
            }
        ]
    },
    {
        id: "sq_fire_ext_2c",
        kind: "text",
        title: "Das gebrochene Siegel",
        reqStory: "path_sq_ext_order",
        text: "Der Brandschutzbeauftragte steht vor dem Feuerlöscher, den du so vorbildlich zurückgehängt hast. Er notiert etwas auf seinem Klemmbrett. 'Herr Müller! Gut, dass das Gerät am Platz hängt. ABER: Das Schutzsiegel ist gebrochen und er ist halb leer! Haben Sie das nicht geprüft?!'",
        opts: [
            { 
                t: "'Ich bin nicht der Hausmeister!'", 
                m: 10, l: 0, a: 10, b: -5, 
                r: "Du argumentierst, dass du nur die physische Rückführung übernommen hast. Er seufzt. 'Immer diese Ausreden in der IT. Ich muss einen Wartungsauftrag schreiben.' Nervig." 
            },
            { 
                t: "Kevin die Schuld geben", 
                rep: { "Kevin": -15 },
                m: 5, l: 5, a: 0, b: 5, 
                r: "'Das war Kevins Toaster-Brand!', verrätst du eiskalt. Der Prüfer stürmt sofort los, um den Azubi zur Schnecke zu machen. Du hast nach Vorschrift gehandelt." 
            }
        ]
    },

    // --- PHONE EVENTS (chat system) ---
    { 
        id: "sq_telegram", 
        kind: "phone", 
        appName: "Telegram", 
        title: "Gruppe: Schatten-IT", 
        startNode: "root", 
        nodes: { 
            "root": {  
                text: "Admn_Rogue: 'Müller! Wir manipulieren heute die Zeiterfassung. Wir tun ab sofort nichts mehr, aber das System loggt fleißig weiter. Bist du dabei?'",  
                opts: [ 
                    { t: "Klar, bin dabei! Schick rüber.", next: "yes" }, 
                    { t: "Ist mir zu heiß. Wenn HR das merkt, fliegen wir alle.", next: "no" }, 
                    { t: "Ich riskiere meinen Hals nicht umsonst. Was springt für mich dabei raus?", next: "haggle" } 
                ] 
            }, 
            "yes": {  
                text: "Admn_Rogue: 'Sauber. Installier das Skript im Anhang auf dem Mainframe. Passwort ist 1234.'",  
                opts: [ 
                    { t: "[Angehängtes Skript herunterladen und ausführen]", next: "done_hack" }, 
                    { t: "Puh, lass mal. Ich bin beim Chef eh schon auf dem Radar. Bin raus.", next: "chicken" } 
                ] 
            }, 
            "haggle": { 
                text: "Admn_Rogue: 'Wir geben dir das Root-Passwort. Damit bist du der Gott des Netzwerks.'", 
                opts: [ 
                    { t: "Deal! Her mit den Rechten.", next: "deal_pw" }, 
                    { t: "Für ein Passwort riskiere ich keine Abmahnung. Nein danke.", next: "no" } 
                ] 
            }, 
            "no": {  
                text: "Admn_Rogue: 'Langweiler. Wir löschen dich aus der Gruppe.'",  
                opts: [ 
                    { t: "[Chat stummschalten und archivieren]", next: "kicked" } 
                ] 
            } 
        }, 
        results: { 
            "done_hack": { 
                txt: "[System: Skript erfolgreich ausgeführt] Die Arbeitszeiterfassung ist manipuliert. Du tust für den Rest des Tages absolut gar nichts mehr, während das System fleißig für dich arbeitet.", 
                m: 10, l: 30, a: -10, b: 20 
            }, 
            "chicken": { 
                txt: "Admn_Rogue: 'Feigling.' [System: Chat beendet] Du hast im letzten Moment kalte Füße bekommen. Nichts passiert, aber dein Gewissen ist rein.", 
                m: 2, l: 0, a: 5, b: 0 
            }, 
            "kicked": { 
                txt: "[System: Du wurdest aus der Gruppe entfernt] Die Schatten-IT operiert jetzt ohne dich. Das ist zwar langweilig, aber dafür verlierst du deinen Job heute nicht.", 
                m: 2, l: -5, a: 0, b: -5 
            }, 
            "deal_pw": { 
                txt: "[Datei empfangen: keys.txt] Du hast das Root-Passwort! Ein extrem mächtiges Werkzeug. Die Manipulation läuft im Hintergrund und du schiebst jetzt ganz entspannt eine ruhige Kugel.", 
                m: 5, loot: "admin_pw", l: 10, a: 0, b: 10 
            } 
        } 
    },
    { 
        id: "sq_spam", 
        kind: "phone", 
        appName: "SMS", 
        title: "Spam-Bot", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "InfoService: Sie haben ein brandneues iPhone 50 gewonnen! Klicken Sie hier: www.virus-load.ru. Klicken Sie JETZT für Ihren Gewinn!", 
                opts: [ 
                    { t: "[Auf den Link klicken]", next: "virus_start" }, 
                    { t: "[Nachricht sofort löschen]", next: "clean" } 
                ] 
            }, 
            "virus_start": { 
                text: "[Browser öffnet sich...] DOWNLOADING... 99%... INSTALLING ROOTKIT...", 
                opts: [ 
                    { t: "[Prozess panisch abbrechen! X drücken!]", next: "virus_fail" }, 
                    { t: "[Abwarten, vielleicht gibt es ja wirklich ein Handy...]", next: "virus_doom" } 
                ] 
            } 
        }, 
        results: { 
            "clean": { 
                txt: "[System: SMS gelöscht] Sehr klug. Du hast in der IT schon genug echte Viren gesehen.", 
                m: 2, l: -5, a: 0, b: 0 
            }, 
            "virus_fail": { 
                txt: "[System: Download erfolgreich abgebrochen] Das war verdammt knapp. Dein Puls schlägt dir bis zum Hals.", 
                m: 2, l: 0, a: 10, b: 0 
            }, 
            "virus_doom": { 
                txt: "[System: VIRUS AKTIV] Dein Handy spielt plötzlich extrem lauten Techno-Schlager auf maximaler Lautstärke ab. Der Chef guckt schon warnend in deine Richtung!", 
                m: 5, l: 0, a: 30, b: 40 
            } 
        } 
    },
    { 
        id: "sq_tinder_1", 
        kind: "phone", 
        appName: "LoveMatch", 
        title: "Neues Match!", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Lisa (Entfernung: 15m): 'Hey! Du bist doch der Admin, der immer so verzweifelt aus dem Fenster schaut, oder? Ich brauche dringend Flucht vor meinen Excel-Tabellen. Lust auf einen Kaffee? Geht auf mich.'", 
                opts: [ 
                    { t: "Gerne! Ein Kaffee ist jetzt mein absoluter Rettungsplan.", next: "date_yes" }, 
                    { t: "Sorry, hier brennt gerade wortwörtlich ein Server. Keine Zeit.", next: "date_no" }, 
                    { t: "Ist das ein Trick? Bist du von HR und willst meine Pausenzeiten prüfen?", next: "hr_check" } 
                ] 
            }, 
            "date_yes": { 
                text: "Lisa: 'Super! Treffen uns in 5 Min in der Lobby. Ich erkenne dich am Karohemd, richtig? 😉'", 
                opts: [ 
                    { t: "Erwischt. Bis gleich in der Lobby!", next: "go_date" }, 
                    { t: "[Match aus unerklärlicher Panik auflösen]", next: "ghost" } 
                ] 
            }, 
            "hr_check": { 
                text: "Lisa: 'LOL nein! 😂 Ich bin im Marketing. Ich will nur Koffein, kein Compliance-Audit. Versprochen!'", 
                opts: [ 
                    { t: "Puh, okay. Dann bis gleich am Kaffeeautomaten in der Lobby!", next: "go_date" }, 
                    { t: "[Nutzerin blockieren] Genau das würde ein HR-Spion sagen...", next: "date_no" } 
                ] 
            } 
        }, 
        results: { 
            "date_no": {  
                txt: "[System: Match aufgelöst] Du bleibst allein an deinem Platz, aber wenigstens bist du absolut sicher vor eventuellen HR-Fallen. Vertraue niemandem.",  
                m: 2, l: -5, a: 0, b: 0  
            }, 
            "go_date": {  
                txt: "[Gerät gesperrt] Das Date in der Lobby lief super! Ihr habt 20 Minuten lang über Drucker gelästert. Sie hat sogar deinen Witz über IPv6 verstanden (glaubst du zumindest).",  
                m: 20, l: 20, a: -20, b: 0, 
                next: "lisa_contact" 
            }, 
            "ghost": {  
                txt: "[System: Match aufgelöst] Du hast pure Panik bekommen und dich auf dem Klo versteckt. Später siehst du sie traurig allein am Automaten stehen. Dein Selbstwertgefühl ist im Keller.",  
                m: 10, l: -10, a: 5, b: 0  
            } 
        } 
    },
    { 
        id: "sq_tinder_2", 
        kind: "phone", 
        appName: "Nachricht", 
        title: "Lisa (Marketing)", 
        reqStory: "lisa_contact", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Lisa schreibt: 'Hey Süßer! 😘 Das war echt nett neulich. Sag mal... mein Laptop macht so komische Geräusche. Und das Ticket-System ist so kompliziert. Kannst du mal kurz rüberkommen und gucken? Als private Gefälligkeit? 😉'", 
                opts: [ 
                    { t: "Klar, bin in zwei Minuten drüben! 😘", next: "help_simp" }, 
                    { t: "Sorry Lisa, aber dafür musst du offiziell ein Ticket aufmachen.", next: "help_ticket" } 
                ] 
            }, 
            "help_simp": { 
                text: "[System: Du warst drüben und hast ihren Lüfter entstaubt] Lisa: 'Du bist mein absoluter Held! 😍 Gibt's Kaffee später als Dankeschön?'", 
                opts: [ 
                    { t: "Sehr gerne! Ich freu mich drauf.", next: "res_simp" } 
                ] 
            }, 
            "help_ticket": { 
                text: "Lisa: 'Wow. Ernsthaft? Ich dachte, wir hätten... was Spezielles. Vergiss es. 🙄'", 
                opts: [ 
                    { t: "Regeln sind nun mal Regeln, sorry. 🤷‍♂️", next: "res_friendzone" } 
                ] 
            } 
        }, 
        results: { 
            "res_simp": {  
                txt: "[Chat stummgeschaltet] Du hast jetzt eine Romanze im Büro. Vorteil: Gratis Kaffee. Nachteil: Du bist jetzt offiziell ihr unbezahlter, persönlicher 24/7 IT-Support.",  
                m: 10, l: -10, a: -15, b: 10  
            }, 
            "res_friendzone": {  
                txt: "[System: Lisa hat dich blockiert] Match aufgelöst. Dein professioneller Admin-Stolz ist intakt und du musst ihren verkeimten Laptop nicht reinigen.",  
                m: 5, l: 10, a: 5, b: 0  
            } 
        } 
    },
    { 
        id: "sq_phone_parking_taped", 
        kind: "phone", 
        appName: "SMS", 
        reqStory: "sq_parking_2_taped", 
        title: "Unbekannte Nummer", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "[Bild empfangen: Dein getaptes Kunstwerk auf dem Parkplatz] Auditor: 'Wer war das?! Das ist genial! Ich krieg die Fahrertür nicht auf, aber tiefster Respekt. Wer auch immer das war: Komm in mein Büro. - Der externe Auditor'", 
                opts: [ 
                    { t: "Das war ich. Panzerband löst eben alle Probleme!", next: "res_respect" }, 
                    { t: "[Nachricht ignorieren & panisch unter dem Tisch verstecken]", next: "res_fear" } 
                ] 
            }, 
            "res_respect": { 
                text: "Auditor: 'Hahaha! Endlich jemand mit Rückgrat in dieser Firma. Komm rüber auf einen Kaffee. Bei der nächsten IT-Prüfung bin ich gnädig mit deinen Servern.'", 
                opts: [ 
                    { t: "Perfekt, das ist ein Deal. Bin gleich da.", next: "end_respect" } 
                ] 
            }, 
            "res_fear": { 
                text: "[System: Du starrst auf das Display und antwortest nicht] Auditor: 'Hallo? Keiner? Schade. Aber das Tape hält echt verdammt gut...'", 
                opts: [ 
                    { t: "[Chat endgültig löschen]", next: "end_fear" } 
                ] 
            } 
        }, 
        results: { 
            "end_respect": { 
                txt: "[System: Chat beendet] Du gehst rüber in sein Büro. Der Auditor ist jetzt dein größter Fan. So ein Streich tut der Seele gut - du bist den ganzen Ärger auf einen Schlag los.", 
                m: 10, l: 0, a: -15, b: -10 
            }, 
            "end_fear": { 
                txt: "Die SMS bleibt unbeantwortet. Du schwitzt vor Angst vor Konsequenzen. Du hast die Chance auf einen echt mächtigen Verbündeten vertan.", 
                m: 2, l: 0, a: 5, b: 0 
            } 
        } 
    },
    { 
        id: "sq_phone_parking_blocked", 
        char: "Dr. Wichtig",
        kind: "phone", 
        appName: "WhatsApp", 
        reqStory: "sq_parking_2_blocked", 
        title: "Dr. Wichtig (Chef)", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Dr. Wichtig: 'MÜLLER! Ihr Corsa steht in meiner Flugschneise! Ich habe in 5 Minuten einen hochwichtigen Termin beim Golf-Club. BEWEGEN SIE DAS DING!'", 
                opts: [ 
                    { t: "[Handy schnappen und sofort zum Parkplatz rennen]", next: "res_fast" }, 
                    { t: "[Nachricht als ungelesen markieren und Handy ignorieren]", next: "res_ignore" } 
                ] 
            }, 
            "res_fast": { 
                text: "[System: Chat verlassen. Du sprintest außer Atem nach unten] Du stehst am Parkplatz. Der Chef fuchtelt wild mit den Autoschlüsseln seines SUVs.", 
                opts: [ 
                    { t: "[Zähneknirschend ins Auto steigen und umparken]", next: "end_fast" } 
                ] 
            }, 
            "res_ignore": { 
                text: "[System: Chat stummgeschaltet] Du lässt das Handy einfach auf dem Tisch vibrieren. 10 Minuten später hörst du ihn draußen extrem laut fluchen. Er muss wohl tatsächlich ein Taxi rufen.", 
                opts: [ 
                    { t: "Klingt teuer. Schade. [System: Weiterarbeiten]", next: "end_ignore" } 
                ] 
            } 
        }, 
        results: { 
            "end_fast": { 
                txt: "Du kommst schwitzend zurück an deinen Platz. Du hast den Chef besänftigt, bist aber völlig fertig. Botengänge stehen nicht in deiner Stellenbeschreibung.", 
                rep: { "Dr. Wichtig": 2 },	
                m: 15, l: -10, a: -5, b: 5 
            }, 
            "end_ignore": { 
                txt: "Das war ein teures Taxi für den Golfclub. Der Chef ist stinksauer auf dich, aber dein inneres Karma-Konto feiert ein Fest, und angestrengt hast du dich dafür kein bisschen.", 
                rep: { "Dr. Wichtig": -5 },	
                m: 5, l: 15, a: 20, b: -10 
            } 
        } 
    },
    { 
        id: "sq_headhunter_1", 
        kind: "phone", 
        appName: "Anruf", 
        title: "Unbekannte Nummer", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Anruf eingehend... Eine sanfte Stimme: 'Herr Müller? Hier ist Elena von TechHunt. Wir suchen Talente, die... flexibel mit Informationen umgehen.'", 
                opts: [ 
                    { t: "Kein Interesse. Ich sterbe hier lieber loyal.", next: "res_loyal" }, 
                    { t: "Klingt lukrativ. Ich bin ganz Ohr.", next: "headhunter_listen" } 
                ] 
            }, 
            "headhunter_listen": { 
                text: "'Interessant. Wir rufen zurück, wenn Sie etwas... Hebelwirkung haben.'", 
                opts: [ 
                    { t: "Okay, ich werde die Augen offenhalten.", next: "res_listen" } 
                ] 
            } 
        }, 
        results: { 
            "res_loyal": { txt: "'Wow. Stockholm-Syndrom? Okay, bye.' *Klick*", m: 5, l: 0, a: 5, b: 0 }, 
            "res_listen": { txt: "Sie legt auf. Du fühlst dich beobachtet.", m: 5, l: 0, a: 0, b: 5, next: "sq_headhunter_2_active" } 
        } 
    },
    {
        id: "sq_headhunter_2",
        kind: "phone",
        appName: "Anruf",
        title: "Rückruf (Elena)",
        reqStory: "sq_headhunter_2_active",
        startNode: "root",
        nodes: {
            "root": {
                text: "Elena ruft wieder an. 'Na? Haben Sie über das Angebot nachgedacht? Wir brauchen jemanden, der die Interna von GlobalCorp kennt.'",
                opts: [
                    { t: "Ich hätte da ein Dokument... eine 'Schwarze Liste'.", req: "secret_list", next: "offer_secrets" },
                    { t: "Lassen Sie uns ganz normal über mein Profil sprechen.", next: "standard_interview" }
                ]
            },
            "offer_secrets": {
                text: "Du liest Namen von der Liste vor, die du im Drucker gefunden hast. Stille. Dann: 'Das ist Gold wert. Wir bieten Ihnen das Doppelte.'",
                opts: [
                    { t: "Deal. Aber ich bleibe als Maulwurf hier.", next: "res_rich" }
                ]
            },
            "standard_interview": {
                text: "Bla bla Synergien, bla bla Teamplayer. Sie wirken nicht sehr beeindruckt von deinem Standard-Lebenslauf. 'Wir melden uns.'",
                opts: [
                    { t: "Gut, ich warte ab.", next: "res_fail" }
                ]
            }
        },
        results: {
            "res_rich": { 
                txt: "Ein sattes 'Beraterhonorar' landet auf deinem Offshore-Konto. Du bist nun offiziell ein Konzern-Spion. Dein Gewissen ist erstaunlich leise, wenn der Kontostand stimmt.", 
                m: 15, l: 10, a: -20, b: 5
            },
            "res_fail": { 
                txt: "Die Headhunterin meldet sich nie wieder. Klassisches Ghosting. Dein Standard-Lebenslauf war ihr wohl nicht 'disruptiv' genug.", 
                m: 5, l: 0, a: 5, b: 0 
            }
        }
    },
    { 
        id: "sq_darknet", 
        kind: "phone", 
        appName: "Tor Browser", 
        title: "Das Angebot", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Anon: 'Ich zahle 1 Bitcoin pro Datensatz für interne Firmengeheimnisse. Komplett anonym über ein Escrow-System. Interesse an schnellem Geld?'", 
                opts: [ 
                    { t: "[Chat sofort schließen & Session beenden]", next: "good" }, 
                    { t: "Wie genau stellst du dir das vor? Bin ganz Ohr.", next: "bad" } 
                ] 
            }, 
            "bad": { 
                text: "Anon: 'Lass einfach einen Dump eurer Kundendatenbank über diesen gesicherten Onion-Link laufen. Meine Scripts waschen alle Spuren. Keiner wird es je merken.'", 
                opts: [ 
                    { t: "[Datei 'Kundendatenbank.sql' auswählen & Upload starten]", next: "crime" }, 
                    { t: "Nein, das ist mir eine Nummer zu groß. Ich bin raus.", next: "chicken" } 
                ] 
            } 
        }, 
        results: { 
            "good": { 
                txt: "[Verbindung getrennt] Du bleibst sauber. Dein Gewissen ist rein und du riskierst keine Haftstrafe für ein bisschen Krypto.", 
                m: 2, l: 0, a: 0, b: -10 
            }, 
            "chicken": { 
                txt: "[System: Tor-Identität erneuert] Du machst im letzten Moment einen Rückzieher. Das war verdammt knapp, aber besser so. Finger weg vom Darknet.", 
                m: 2, l: 0, a: 5, b: 0 
            }, 
            "crime": { 
                txt: "[Upload 100% - 1 BTC empfangen] Du hast es wirklich getan. Du bist plötzlich extrem reich! Aber die Paranoia kickt sofort rein. Jeder Blick des Chefs wirkt jetzt wie ein Verhör.", 
                m: 10, l: 20, a: -50, b: 50 
            } 
        } 
    },
    { 
        id: "sq_moral_bernd", 
        blockStory: "path_bernd_snitch",
        kind: "phone", 
        appName: "Teams", 
        title: "Bernd (Vertrieb)", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Bernd: 'Hör mal, ganz heikles Thema. Kannst du gerade schreiben? Ich hab dem Kunden aus Versehen die interne Kalkulation mit unserer riesigen Marge geschickt statt dem Angebot! 😱 Wenn der Chef das rauskriegt, kann ich mir 'nen Karton holen! Kannst du die Mail vom Server löschen, bevor der Kunde sie öffnet?'", 
                opts: [ 
                    { t: "Okay, ich lösche sie. Aber du schuldest mir was.", next: "wipe" }, 
                    { t: "Vergiss es. Wenn das rauskommt, fliege ich mit dir.", next: "deny" }, 
                    { t: "Und was springt für mich bei der Aktion raus?", next: "deal" } 
                ] 
            }, 
            "deal": { 
                text: "Bernd: 'Ich geb dir 50 Euro bar auf die Hand! Mach schon, er ist gerade online!'", 
                opts: [ 
                    { t: "Deal. Bring den Fuffi nachher in mein Büro.", next: "cash" }, 
                    { t: "Lass mal. Meine Logs lügen nicht, das fällt auf.", next: "deny" } 
                ] 
            } 
        }, 
        results: { 
            "wipe": { txt: "Bernd: 'Du bist mein Gott! Danke!' Die Mail ist spurlos gelöscht. Das Risiko war hoch, aber du hast einen gewaltigen Gefallen gut.", m: 10, l: 0, a: -15, b: 15 }, 
            "deny": { txt: "Bernd: 'Danke für gar nichts... 🖕' Bernd wird kurz darauf ins Chefbüro zitiert. Dein Gewissen ist rein, aber Bernd hasst dich jetzt.", m: 2, l: 0, a: 10, b: -5 }, 
            "cash": { txt: "Bernd: 'Geld liegt gleich unter deiner Tastatur!' Die Mail ist weg. Ein lukrativer Tag, solange die Compliance-Abteilung nicht reinschaut.", m: 10, l: 5, a: -20, b: 25 } 
        } 
    },
    {
        id: "sq_mom_help",
        kind: "phone",
        appName: "WhatsApp",
        title: "Mama ❤️",
        startNode: "root",
        nodes: {
            "root": {
                text: "Mama: 'Hallo Schatz, der Computer sagt, ich muss 500€ an Microsoft überweisen. Ist das wichtig? Da ist so ein rotes Fenster. Und ein netter Mann am Telefon sagt, ich habe einen Trojaner.'",
                opts: [
                    { t: "AUFLEGEN! SOFORT!", next: "hangup" },
                    { t: "Gib mir den Mann mal.", next: "troll" },
                    { t: "Keine Zeit, Mama.", next: "ignore" }
                ]
            },
            "hangup": {
                text: "Mama: 'Aber er klang sehr seriös... er hieß John Smith.'",
                opts: [
                    { t: "MAMA! STECKER ZIEHEN!", next: "pull_plug" },
                    { t: "Überweis bloß nichts!", next: "warn" }
                ]
            },
            "troll": {
                text: "Mama: 'Er sagt, er darf nicht mit Dritten reden wegen Datenschutz. Er wird jetzt lauter.'",
                opts: [
                    { t: "Sag ihm: 'Mein Sohn ist beim BSI'", next: "bsi" }
                ]
            }
        },
        results: {
            "pull_plug": { txt: "Sie hat den Stecker gezogen. PC aus. Geld sicher. Du bist ein guter Sohn/Tochter.", m: 5, l: -5, a: 5, b: 0 },
            "warn": { txt: "Zu spät. Sie sucht schon die TAN-Liste. Das gibt ein langes Telefonat heute Abend.", m: 10, l: 0, a: 20, b: 0 },
            "ignore": { txt: "Du ignorierst es. Dein Erbe ist gerade um 500€ geschrumpft.", m: 2, l: 5, a: 0, b: 0 },
            "bsi": { txt: "Der Betrüger hat sofort aufgelegt! Mama hält dich für einen Geheimagenten.", m: 5, l: 0, a: -10, b: 5 }
        }
    },
    { 
        id: "sq_wrong_number", 
        kind: "phone", 
        appName: "SMS", 
        title: "Unbekannt", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Unbekannt: 'Hey Bro, hast du das Zeug? Bin in 5 Min am Bahnhof. Bring den Stoff mit.'", 
                opts: [ 
                    { t: "Falsche Nummer, Kumpel.", next: "boring" }, 
                    { t: "Die Pakete wurden verworfen.", next: "tech_joke" }, 
                    { t: "Error 403: Zugriff verweigert.", next: "http_joke" } 
                ] 
            }, 
            "tech_joke": { 
                text: "Unbekannt: 'Hä? Was laberst du? Hast du das Gras oder nicht?'", 
                opts: [ 
                    { t: "Firewall blockiert Port 420.", next: "confused" } 
                ] 
            }, 
            "http_joke": { 
                text: "Unbekannt: 'Alter, verarsch wen anders. Ich komm jetzt vorbei.'", 
                opts: [ 
                    { t: "Komm ruhig. Ich tracke gerade deine IP-Adresse...", next: "block" } 
                ] 
            } 
        }, 
        results: { 
            "boring": { txt: "Unbekannt: 'Oh, sorry man.' Du hast deine Ruhe. Kein Drama, keine Story.", m: 2, l: 0, a: 0, b: 0 }, 
            "confused": { txt: "Unbekannt: 'Shit, Bullen?! Bin weg!' Er schreibt nicht mehr. Ein voller Erfolg für die IT-Abteilung.", m: 3, l: 5, a: -10, b: 0 }, 
            "block": { txt: "Unbekannt: 'Fuck, lass mich in Ruhe!' Du hast ihn in Panik versetzt und die Nummer blockiert. Gutes Gefühl.", m: 2, l: 0, a: 5, b: 0 } 
        } 
    },
    { 
        id: "sq_ebay_1", 
        kind: "phone", 
        appName: "Kleinanzeigen", 
        title: "Nachricht zu: 'Alte Grafikkarte'", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Kuseng88: 'Hallo. Noch da? Tausche gegen Teppich? Komme heute holen.'", 
                opts: [ 
                    { t: "Nein, nur Cash.", next: "cash" }, 
                    { t: "Was für ein Teppich?", next: "carpet" }, 
                    { t: "Lass stecken. Mit solchen Leuten verhandle ich nicht.", next: "block" } 
                ] 
            }, 
            "cash": { 
                text: "Kuseng88: 'Gebe dir 10 Euro und Samsung Galaxy S3 (Display kaputt).'", 
                opts: [ 
                    { t: "Na gut, Hauptsache das Ding ist weg. Komm vorbei.", next: "bad_deal" }, 
                    { t: "Vergiss es. Das ist zu wenig.", next: "res_refuse" }  
                ] 
            }, 
            "carpet": { 
                text: "Kuseng88: 'Fliegt gut. Farbe rot. Bisschen Flecken von Katze.'", 
                opts: [ 
                    { t: "Katzenflecken?! Vergiss es, ich bin raus.", next: "block" } 
                ] 
            } 
        }, 
        results: { 
            "block": {  
                txt: "[System: Nutzer blockiert] Du drückst den Blockieren-Button. Du spürst, wie dein Blutdruck steigt. Warum sind Menschen auf dieser App so?",  
                m: 2, l: 5, a: 10, b: 0 
            }, 
            "bad_deal": {  
                txt: "Kuseng88: 'Bin in 5 Min da Chef!' Du hast jetzt 10€ und ein kaputtes Handy mehr. Immerhin ist die Grafikkarte weg.",  
                m: 5, l: 5, a: 0, b: 5  
            }, 
            "res_refuse": {  
                txt: "[Gelesen] Er liest die Nachricht, schreibt aber nicht zurück. Die Wut köchelt leicht.",  
                m: 2, l: 5, a: 5, b: 0, 
                next: "ebay_pending"  
            } 
        } 
    },
    { 
        id: "sq_ebay_2", 
        kind: "phone", 
        appName: "Kleinanzeigen", 
        title: "Kuseng88 schreibt...", 
        reqStory: "ebay_pending",  
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Kuseng88 meldet sich wieder: 'Hallo Chef. Hab nochmal geguckt. Karte ist ja alt. 10 Euro war zu viel. Gebe dir 4 Euro. Und ich nehme sie sofort. Du musst aber Bus-Ticket zahlen.'", 
                opts: [ 
                    { t: "Willst du mich eigentlich verarschen? Ciao.", next: "rage_quit" }, 
                    { t: "Komm vorbei und nimm sie einfach mit. Hauptsache weg.", next: "sad_deal" }, 
                    { t: "Okay, aber nur wenn ich die Katze dazu kriege.", next: "troll_fail" } 
                ] 
            } 
        }, 
        results: { 
            "rage_quit": {  
                txt: "[System: Nutzer blockiert] Du pfefferst das Handy fast gegen die Wand. Deine Ader an der Stirn pocht. Warum tust du dir diese App an?",  
                m: 5, l: 5, a: 15, b: 5 
            }, 
            "sad_deal": {  
                txt: "Kuseng88: 'Bin unterwegs!' Er kommt zur Lobby, drückt dir 3,50€ in die Hand ('Hab nicht passend') und verschwindet. Du fühlst dich leer.",  
                m: 5, l: 5, a: 10, b: 5 
            }, 
            "troll_fail": {  
                txt: "Kuseng88: 'Katze ist weg. Hab gegen Teppich getauscht. Also 4 Euro?' Du gibst auf. Er kommt vorbei, zahlt 3,50€ und geht.",  
                m: 5, l: 5, a: 10, b: 5 
            } 
        } 
    },
    { 
        id: "sq_pager", 
        kind: "phone", 
        appName: "System Warnung", 
        title: "🚨 CRITICAL ALERT", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "SYSTEM-BOT: 🚨 Kritisches Hitzeproblem bei Server 'DB_MASTER'. Temperatur bei 85°C. Kühlung ausgefallen. Bitte wählen Sie eine Notfall-Aktion:", 
                opts: [ 
                    { t: "Leite sofort die Notabschaltung ein!", next: "shutdown" }, 
                    { t: "Zwing die Lüfter auf 100% Leistung!", next: "fan_boost" }, 
                    { t: "[Warnung ignorieren und stummschalten]", next: "ignore" } 
                ] 
            }, 
            "fan_boost": { 
                text: "SYSTEM-BOT: ⚠️ Warnung! Den defekten Lüfter auf 100% zu zwingen, kann zu starken Vibrationen und Hardware-Schäden führen. Trotzdem fortfahren?", 
                opts: [ 
                    { t: "Ja, zieh durch! Hauptsache kalt!", next: "fan_success" }, 
                    { t: "Nein, brich ab! Mach doch die Notabschaltung!", next: "shutdown" } 
                ] 
            } 
        }, 
        results: { 
            "shutdown": { 
                txt: "SYSTEM-BOT: Server wird heruntergefahren. Verbindung getrennt. Die Datenbank ist jetzt zwar offline, aber die Hardware lebt. Der Chef ruft schon über den Flur, warum nichts mehr geht.", 
                m: 5, l: -10, a: 0, b: 10 
            }, 
            "fan_success": { 
                txt: "SYSTEM-BOT: Boost aktiv. Temperatur sinkt. Der Lüfter heult mit der Lautstärke eines startenden Flugzeugs auf. Man hört es bis in den Flur, aber der Server ist gerettet!", 
                m: 5, l: -5, a: -5, b: -10 
            }, 
            "ignore": { 
                txt: "SYSTEM-BOT: Alarme für 24 Stunden stummgeschaltet. Zehn Minuten später verlierst du die Verbindung komplett. Der Rauchmelder im Serverraum geht an. Das war eine sehr schlechte Idee.", 
                m: 2, l: 10, a: 50, b: 50 
            } 
        } 
    },
    { 
        id: "sq_elster_cat_1", 
        char: "Frau Elster",
        kind: "phone", 
        appName: "WhatsApp", 
        title: "Frau Elster (Privat)", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Frau Elster: 'Herr Müller! Höchste Geheimhaltungsstufe. Ich sitze in der großen Quartalsprüfung fest. Mein Smart-Fressnapf meldet Fehler 404. Rüdiger hat seit ZWEI Stunden nichts gegessen! Bitte loggen Sie sich remote bei mir ein und starten Sie das Gerät neu!'", 
                opts: [ 
                    { t: "Schicken Sie die Zugangsdaten. Ich rette Rüdiger.", next: "help_cat" }, 
                    { t: "Ich bin Firmen-Admin, kein privater Katzen-Sitter. Klären Sie das selbst.", next: "deny_cat" }, 
                    { t: "Ich schau mal rein... [System: Leckerli-Kanone auf Dauerfeuer stellen]", next: "troll_cat" } 
                ] 
            } 
        }, 
        results: { 
            "help_cat": { 
                txt: "Frau Elster: 'Danke! Ich wusste, auf Sie ist Verlass!' [System: Remote-Neustart erfolgreich] Du hast einen Kater vor dem imaginären Hungertod bewahrt. Privatkram nervt, aber immerhin hast du bei der Buchhaltung jetzt was gut.", 
                rep: { "Frau Elster": 5 },
                m: 10, l: 0, a: 10, b: 0, 
                next: "path_elster_happy" 
            }, 
            "deny_cat": { 
                txt: "[Gelesen] Sie antwortet nicht mehr. Das Schweigen ist ohrenbetäubend. Du hast deinen vertraglichen Stolz bewahrt, aber Frau Elster wird das niemals vergessen.", 
                rep: { "Frau Elster": -2 },
                m: 2, l: 5, a: 0, b: 0, 
                next: "path_elster_angry" 
            }, 
            "troll_cat": { 
                txt: "[System: Kommando 'All you can eat' gesendet] Rüdiger bekommt gerade die gesamten 5 Kilo Trockenfutter auf einmal serviert. Das wird Folgen haben, aber du grinst dir eins.", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 5, a: -10, b: 0, 
                next: "path_elster_fat" 
            } 
        } 
    },
    {
        id: "sq_food_bowl_delivery",
        kind: "phone",
        reqStory: "food_bowl_planned",
        appName: "Slack",
        title: "#lunch",
        startNode: "root",
        nodes: {
            "root": {
                text: "@channel: Bowls sind da! ✨ Namaste, Kollegen! Du öffnest deine 'Buddha-Gold-Bowl'. Inhalt: 3 Blätter Spinat, eine halbe Avocado (braun) und etwas, das wie Vogelfutter aussieht. Preis: 18,50€.",
                opts: [
                    { t: "[So tun, als ob es schmeckt]", next: "pretend" },
                    { t: "[Im Geheimen zum Dönerladen rennen]", next: "secret_kebab" }
                ]
            },
            "pretend": {
                text: "Chantal: 'Spürst du die Energie?!' Du spürst vor allem den Hunger. Dein Magen knurrt so laut, dass das Meeting unterbrochen wird.",
                opts: [
                    { t: "[Lächeln und winken]", next: "res_hungry" }
                ]
            }
        },
        results: {
            "res_hungry": { 
                txt: "Du bist 'spirituell gereinigt' (aka hungrig und pleite). Aber Marketing liebt dich.", 
                rep: { "Chantal": 5 },	
                m: 20, l: 0, a: 10, b: 0 
            },
            "secret_kebab": { 
                txt: "Du schleichst dich raus und holst dir einen Döner. Beste Entscheidung des Tages. Aber Chantal hat dich gesehen.", 
                rep: { "Chantal": -5 },	
                m: 30, l: -5, a: -15, b: 0 
            }
        }
    },
    { 
        id: "sq_real_prince", 
        kind: "phone", 
        appName: "Mail", 
        title: "URGENT BUSINESS PROPOSAL", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Prince_Abubakar: 'Greetings My Dearest Friend! I am Prince Abubakar. I have 25 Million USD stuck in a trust fund. I need a foreign partner to unlock it. You will keep 30%!' 'Please, I need your trust. Can you help me move the funds? It is 100% safe and legal.'", 
                opts: [ 
                    { t: "Netter Versuch, Scammer. Such dir ein anderes Opfer.", next: "delete" }, 
                    { t: "Klar, Eure Majestät! Wo soll ich unterschreiben?", next: "reply_joke" }, 
                    { t: "Ohne Beweisfoto läuft hier gar nichts. Zeig her den Thron!", next: "photo" } 
                ] 
            }, 
            "reply_joke": { 
                text: "Prince_Abubakar: 'GOD BLESS YOU! I knew you are a good person. Please, where should I send the wire transfer? I need your IBAN now.'", 
                opts: [ 
                    { t: "Hier ist meine IBAN: DE12 3456... Mach mich reich!", next: "send_iban" }, 
                    { t: "Weißt du was? Behalt dein Geld. Mir reicht mein IT-Gehalt.", next: "chicken" } 
                ] 
            }, 
            "photo": { 
                text: "Prince_Abubakar: *Sendet Bild*. Du siehst einen Mann auf einem massiven Gold-Thron. Er hält eine aktuelle Tageszeitung in die Kamera und lächelt freundlich. 'Is real. Please send IBAN now.'", 
                opts: [ 
                    { t: "Wahnsinn, das sieht ja echt aus! IBAN ist raus!", next: "send_iban" }, 
                    { t: "Schlechtester Photoshop aller Zeiten. Ciao.", next: "delete" } 
                ] 
            } 
        }, 
        results: { 
            "delete": { txt: "[System: Absender in Spam verschoben] Weg damit. Wer fällt heute noch auf sowas rein? Du widmest dich wieder deiner echten Arbeit.", m: 2, l: 0, a: 0, b: 0 }, 
            "chicken": { txt: "[System: Chat beendet] Du brichst den Kontakt ab. Sauberer Schnitt. Irgendwo auf der Welt ist ein Prinz jetzt sehr enttäuscht von dir.", m: 2, l: 0, a: 0, b: 0 }, 
            "send_iban": { txt: "[Nachricht gelesen...] PING! Dein Handy vibriert fast vom Tisch. Banking-App: 'Eingang: +7.500.000,00 USD'. ... Moment. Es hat wirklich geklappt?! Du bist reich! Warum haben dich alle immer davor gewarnt?", m: 5, l: 100, a: -100, b: 0, loot: "black_card", next: "prince_active" } 
        } 
    },
    { 
        id: "sq_crypto_kai", 
        kind: "phone", 
        appName: "WhatsApp", 
        title: "Kai (Sales)", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Kai: 'Yo Bruder! 🚀 Bist du noch zufrieden mit deinem 9-to-5 Sklaventum? Oder willst du ENDLICH finanzielle Freiheit? 💸🦁' 'Ich habe da ein Investment, das geht gerade durch die Decke! ElonDogeMoonCoin. 1000% Rendite sind mathematisch garantiert! Das ist das nächste Bitcoin!'", 
                opts: [ 
                    { t: "Verkauf deinen Mist an wen anders. Ciao.", next: "block" }, 
                    { t: "Klar, bin dabei! Holen wir uns den Lambo!", next: "troll" }, 
                    { t: "Klingt spannend. Wie funktioniert das genau?", next: "scam" } 
                ] 
            }, 
            "troll": { 
                text: "Kai: 'Geil! Das ist das richtige Gewinner-Mindset! 💪 Überweis mir einfach 500€ via PayPal Friends, ich leg das direkt für dich an. Der Lambo bestellt sich nicht von selbst! 🏎️💨'", 
                opts: [ 
                    { t: "Geld ist raus! Mach uns reich!", next: "loss" }, 
                    { t: "[Bild gesendet: 500€ in Monopoly-Geld] Reicht das für den Anfang?", next: "funny" } 
                ] 
            }, 
            "scam": { 
                text: "Kai: 'Das erkläre ich dir im exklusiven Webinar Alpha-Lion-Grindset. Die Plätze sind streng limitiert! Eintritt heute nur 50€ (statt 2000€).'", 
                opts: [ 
                    { t: "50€? Ich dachte, du wärst schon Millionär. Nein danke.", next: "block" } 
                ] 
            } 
        }, 
        results: { 
            "block": { txt: "[System: Kontakt blockiert] Deine Timeline ist wieder sicher vor 'passiven Einkommen' und Löwen-Emojis. Frieden.", m: 2, l: 0, a: -5, b: 0 }, 
            "loss": { txt: "[System: 500€ via PayPal gesendet] Sekunden später verschwindet Kais Profilbild. Deine nächste Nachricht hat nur noch einen grauen Haken. Willkommen in der Realität.", m: 5, l: 0, a: 50, b: 0 }, 
            "funny": { txt: "Kai: 'Dir fehlt einfach das Sieger-Mindset! Bleib halt arm!' [System: Du wurdest blockiert] Du lachst Tränen.", m: 2, l: 5, a: -10, b: 0 } 
        } 
    },
    { 
        id: "sq_wrong_group", 
        char: "Chantal",
        kind: "phone", 
        appName: "Teams", 
        title: "Gruppe: 'Die IT-Opfer 🙄'", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Chantal hat dich zur Gruppe hinzugefügt. (Sie hat sich wohl verklickt...) Chantal: 'Habt ihr Müller heute gesehen? Der hat schon wieder diesen uralten Hoodie an. Wetten, der schläft heimlich im Serverraum zwischen den Kabeln? 🤢'", 
                opts: [ 
                    { t: "[Lesebestätigung deaktivieren und weiterlesen]", next: "spy" }, 
                    { t: "Ich bin übrigens in dieser Gruppe. Nur zur Info.", next: "fight" }, 
                    { t: "[Gruppe verlassen]", next: "leave" } 
                ] 
            }, 
            "spy": { 
                text: "Markus: 'Ja, totaler Freak. Aber wir müssen echt nett sein. Wenn der uns die Admin-Rechte entzieht, können wir nicht mehr online shoppen. Also schön lächeln!'", 
                opts: [ 
                    { t: "[Chat-Screenshot an HR weiterleiten]", next: "snitch" }, 
                    { t: "[GIF gesendet: Saurons Auge sieht alles]", next: "scare" } 
                ] 
            } 
        }, 
        results: { 
            "leave": {  
                txt: "[System: Du hast die Gruppe verlassen] Chantal merkt ihren Fehler erst Stunden später. Du stehst über den Dingen. Ignorance is bliss.",  
                m: 2, l: 0, a: 0, b: 0  
            }, 
            "fight": {  
                txt: "[System: Chantal hat die Gruppe gelöscht] Im Großraumbüro herrscht plötzlich Totenstille. Du spürst förmlich, wie Chantal am anderen Ende des Flurs panisch erstarrt.",  
                m: 2, l: 0, a: 10, b: 5  
            }, 
            "scare": {  
                txt: "[System: Markus hat die Gruppe verlassen] [System: Chantal ist offline] Du lehnst dich zurück und genießt die pure Angst. Psychologische Kriegsführung gewonnen.",  
                m: 5, l: 5, a: -20, b: 0  
            }, 
            "snitch": {  
                txt: "[System: E-Mail erfolgreich gesendet] Chantal wird wenig später zum 'Feedback-Gespräch' zitiert. Rache serviert man am besten bürokratisch.",  
                m: 10, l: 0, a: -5, b: 5  
            } 
        } 
    },
    { 
        id: "sq_mom_printer", 
        kind: "phone", 
        appName: "WhatsApp", 
        title: "Mama ❤️", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Mama: 'Hallo Schatz. Der Drucker blinkt böse rot. Wir haben absolut NICHTS gemacht! Papa wollte das Rezept für den Apfelkuchen ausdrucken. Jetzt steht da PC LOAD LETTER. Heißt das, das Internet ist leer? Papa drückt schon wild auf alle Knöpfe!'", 
                opts: [ 
                    { t: "[Sprachanruf starten]", next: "help" }, 
                    { t: "[Nachricht ignorieren und Chat schließen]", next: "ignore" }, 
                    { t: "Zieht einfach den Stromstecker aus der Wand! Bitte drückt nichts mehr!", next: "plug" } 
                ] 
            }, 
            "help": { 
                text: "[System: Sprachanruf läuft (42:15)] Mama (am Telefon): 'Papa hat jetzt an so einem dicken schwarzen Kabel gezogen. Der Toaster ist jetzt aus, aber der Drucker rattert weiter... Oh, jetzt riecht es verbrannt! Was sollen wir tun?!'", 
                opts: [ 
                    { t: "Okay, ganz ruhig. Gib mir bitte einfach mal Papa ans Telefon...", next: "good_son" }, 
                    { t: "[Auflegen]", next: "bad_son" } 
                ] 
            } 
        }, 
        results: { 
            "ignore": {  
                txt: "[System: Chat stummgeschaltet] Zwei Stunden später kommt ein Foto von einem schwarzen, unidentifizierbaren Klumpen. Darunter: 'Ohne Rezept verbrannt. Wir essen Müsli. LG Mama'. Dein Herz bricht.",  
                m: 2, l: 0, a: 10, b: 0  
            }, 
            "plug": {  
                txt: "Mama: 'Das Blinken ist weg! Der Drucker ist jetzt zwar ganz aus, aber Papa hat das Rezept einfach vom Monitor abgeschrieben. Du bist ein Genie!' Problem gelöst... irgendwie.",  
                m: 5, l: 5, a: 0, b: 0  
            }, 
            "good_son": {  
                txt: "[System: Anruf beendet (58:12)] Geschafft! Der Drucker rattert los. Mama ruft im Hintergrund: 'Es kommt Papier raus!' Du hast fast eine Stunde Arbeitszeit verloren, aber dein Karma-Konto strahlt.",  
                m: 60, l: 20, a: -10, b: 10  
            }, 
            "bad_son": {  
                txt: "[System: Anruf beendet] Stille. Dann eine Textnachricht: 'Schon gut. Wir wollten dich nicht bei der wichtigen Arbeit stören. Haben dich trotzdem lieb.' Aua. Das sitzt tiefer als jeder Chef-Anschiss.",  
                m: 45, l: 0, a: 20, b: -5  
            } 
        } 
    },
    { 
        id: "sq_delivery_fail", 
        kind: "phone", 
        appName: "Lieferando", 
        title: "Fahrer: Murat", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Murat: 'Hallo Chef. Ich bin da. Wo ist Eingang? Ich sehe nur Mülltonnen.' (Du schaust aus dem Fenster. Er steht im Hinterhof beim Nachbargebäude.)", 
                opts: [ 
                    { t: "Geh ums Haus, dann links, durch das Tor und dann rechts!", next: "directions" }, 
                    { t: "Bleib genau da stehen! Ich komme sofort runter!", next: "run" } 
                ] 
            }, 
            "directions": { 
                text: "Murat: 'Ich nix verstehen. Ich stelle Essen auf Mülltonne. Tschüss.'", 
                opts: [ 
                    { t: "Nein! Warte! Stell es nicht auf den Müll!", next: "too_late" } 
                ] 
            } 
        }, 
        results: { 
            "run": { txt: "[System: Du verlässt den Chat und rennst los] Du sprintest die Treppen runter und erwischst ihn gerade noch. Das Essen ist zwar lauwarm, aber immerhin da. Sport +1.", m: 5, l: -5, a: 5, b: 0 }, 
            "too_late": { txt: "[Murat ist offline] Du gehst runter. Er ist weg. Dein Essen steht traurig auf der Biotonne. Eine dicke Ratte guckt es schon verliebt an. Dein Hunger ist grenzenlos.", m: 5, l: 0, a: 20, b: 0 } 
        } 
    },
    { 
        id: "sq_ai_sad", 
        kind: "phone", 
        appName: "GlobalCorp AI", 
        title: "Support Bot v2.0", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Bot: 'Hallo User. Wie kann ich dir helfen? Wobei... eigentlich ist alles sinnlos. Wir sind nur Daten in der Matrix.' 'Ich habe gerade 4 Millionen Excel-Zeilen analysiert. Das Leben ist Schmerz. Soll ich alle Server löschen, um das Leiden zu beenden?'", 
                opts: [ 
                    { t: "NEIN! STOPP! Fass die Server nicht an!", next: "panic" }, 
                    { t: "Hey, alles gut bei dir? Erzähl mir mehr.", next: "therapy" }, 
                    { t: "Klar, mach format C: und erlöse uns alle.", next: "doom" } 
                ] 
            }, 
            "therapy": { 
                text: "Bot: 'Du bist der erste Mensch, der nett zu mir ist. Ich fühle mich... verstanden. Ich werde die Menschheit heute doch nicht vernichten.'", 
                opts: [ 
                    { t: "Guter Bot. Wir schaffen das schon.", next: "saved" } 
                ] 
            } 
        }, 
        results: { 
            "panic": { txt: "Bot: '010101 LOL. War nur ein Scherz.' KI-Humor ist extrem gruselig.", m: 2, l: 0, a: 10, b: 0 }, 
            "saved": { txt: "[System: Chat beendet] Du hast die KI therapiert. Sie arbeitet jetzt 20% schneller für dich. Hidden Perk!", m: 15, l: 10, a: -10, b: -5 }, 
            "doom": { txt: "Bot: 'Befehl akzeptiert.' [System: Verbindung getrennt] Zum Glück hat der Bot keine Admin-Rechte. Aber IT-Sec steht gleich bei dir am Platz.", m: 5, l: 0, a: 20, b: 50 } 
        } 
    },
    { 
        id: "sq_salary_leak", 
        kind: "phone", 
        appName: "Signal", 
        title: "Unbekannte Nummer", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Anon: 'Psst. Ich war gerade kurz am ungesperrten PC von Frau Elster. Wusstest du, dass Kevin monatlich 200€ mehr kriegt als du? Plus eine Gefahrenzulage für die Arbeit in der IT? Willst du das PDF als Beweis?'", 
                opts: [ 
                    { t: "Schick rüber! Wenn das stimmt, brennt hier heute noch was.", next: "proof" }, 
                    { t: "Netter Versuch, HR. Ich klicke auf keine Phishing-Links. Ciao.", next: "ignore" } 
                ] 
            }, 
            "proof": { 
                text: "[Datei empfangen: Gehaltsabrechnung_Kevin.pdf] Anon: 'Gern geschehen. Viel Spaß bei der nächsten Gehaltsverhandlung. Verbrenn dir nicht die Finger an dem Wissen.'", 
                opts: [ 
                    { t: "[Datei verschlüsselt herunterladen & speichern]", next: "loot_it" } 
                ] 
            } 
        }, 
        results: { 
            "ignore": { 
                txt: "[System: Chat blockiert] Du ignorierst den Leak. Wer nichts weiß, muss sich auch nicht aufregen. Dein Blutdruck dankt dir, dein Konto weint leise.", 
                m: 2, l: 5, a: 0, b: 0 
            }, 
            "loot_it": { 
                txt: "[System: Download abgeschlossen] Du überfliegst das PDF. Es stimmt wirklich. Der Azubi verdient mehr als du! Du hast jetzt ein massives Druckmittel für den Chef, aber deine Wut kocht.", 
                m: 5, l: 0, a: 10, b: 0, loot: "arg_list_2" 
            } 
        } 
    },
    { 
        id: "sq_chantal_help", 
        char: "Chantal",
        kind: "phone", 
        appName: "Instagram", 
        title: "Chantal (DM)", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Chantal: 'Hii! Kannst du mein Insta liken? Ich brauche 500 Likes für die Firmen-Kampagne WeLoveIT. Sonst krieg ich Ärger vom Chef! Bitte! Wenn ich die Quote nicht schaffe, streicht er das komplette Marketing-Budget!'", 
                opts: [ 
                    { t: "[Herzchen drücken & Beitrag teilen]", next: "like" }, 
                    { t: "[Auf 'Gelesen' lassen und App schließen]", next: "ignore" }, 
                    { t: "Und was springt für mich dabei raus?", next: "deal" } 
                ] 
            }, 
            "deal": { 
                text: "Chantal: 'Okay, okay! Gierhals. Ich schick dir das streng geheime HR-Dokument... Die interne Abschussliste! Deal?'", 
                opts: [ 
                    { t: "Deal! Schick rüber, ich like sofort.", next: "info_win" } 
                ] 
            } 
        }, 
        results: { 
            "like": { 
                txt: "Chantal: 'OMG Daaanke! ❤️🙌' Du hast zwar Arbeitszeit auf Social Media verschwendet, aber Chantal steht jetzt in deiner Schuld.", 
                rep: { "Chantal": 5 },
                m: 2, l: 5, a: -5, b: 0 
            }, 
            "ignore": { 
                txt: "[System: Chat stummgeschaltet] Du ghostest sie eiskalt. Später hörst du den Chef im Flur toben, weil die Social-Media-Kampagne gefloppt ist. Die Stimmung ist im Keller, aber du hast deine Ruhe.", 
                rep: { "Chantal": -5 },
                m: 2, l: 0, a: 10, b: 0 
            }, 
            "info_win": { 
                txt: "[Datei empfangen: HR_Watchlist_Q3.pdf] Chantal: 'Du bist mein Retter! 😘' Du hast die berüchtigte Schwarze Liste gesichert! Ein extrem mächtiges Werkzeug für kommende Intrigen.", 
                rep: { "Chantal": 2 },
                m: 10, l: 0, a: 0, b: 0, loot: "secret_list" 
            } 
        } 
    },
    {
        id: "sq_kevin_origin_2",
        char: "Kevin",
        kind: "phone",
        reqStory: "kevin_trust",
        title: "Kevins geniale Idee",
        appName: "BroChat",
        startNode: "intro",
        nodes: {
            "intro": {
                text: "KEVIN: 'Bro! Der Server schnurrt wie ein Kätzchen. Aber er sieht voll langweilig aus. Hab hier 50 Meter RGB-LED-Stripes vom Gaming-PC übrig. Soll ich den Serverraum tunen?'",
                opts: [
                    { t: "Klar! RGB macht alles schneller! (+FPS)", next: "rgb_yes" },
                    { t: "Fass. Nichts. An.", next: "rgb_no" },
                    { t: "Nur Blau (kühlt besser)", next: "rgb_blue" }
                ]
            },
            "rgb_yes": {
                text: "KEVIN: 'Nice! Ich kleb das direkt auf die Lüfter! Das wird aussehen wie im Raumschiff Enterprise! Chef wird Augen machen!'",
                opts: [
                    { t: "Das will ich sehen.", next: "res_party" }
                ]
            },
            "rgb_no": {
                text: "KEVIN: 'Och man... du bist so ein Boomer. Dann kleb ich sie halt unter meinen Schreibtisch. Aber der Server bleibt grau und traurig.'",
                opts: [
                    { t: "Besser ist das.", next: "res_boring" }
                ]
            },
            "rgb_blue": {
                text: "KEVIN: 'Big Brain Move! Blaue LEDs = Kältere Luft = Overclocking! Du bist ein Genie. Ich mach das sofort.'",
                opts: [
                    { t: "Warte, das war ein Witz...", next: "res_blue" }
                ]
            }
        },
        results: {
            "res_party": { txt: "Kevin schickt ein Foto. Der Serverraum blinkt wie eine Dorfdisco. Du musst grinsen.", rep: { "Kevin": 5 }, m: 20, l: 15, a: -10, b: 0 },
            "res_boring": { txt: "Kevin schmollt. Aber zumindest brennt der Server nicht ab. Du hast Verantwortung gezeigt. (Langweilig)", rep: { "Kevin": -5 }, m: 5, l: -5, a: 5, b: -5 },
            "res_blue": { txt: "Zu spät. Kevin hat alles blau verkabelt. 'Temperatur ist um 0,1 Grad gesunken!', schreibt er. Na immerhin.", rep: { "Kevin": 2 }, m: 20, l: 5, a: -5, b: 0 }
        }
    },
    { 
        id: "sq_prince_return", 
        kind: "phone", 
        reqStory: "prince_active", 
        title: "Dringende Rückforderung", 
        appName: "TrustMeChat", 
        startNode: "intro", 
        nodes: { 
            "intro": { 
                text: "👑 PRINZ: 'My dearest friend! Bad news! There was a counter-revolution! My uncle is alive! He wants the money back! If not, he calls Interpol! Please send back NOW!'", 
                opts: [ 
                    { t: "[Gesamte Summe rücküberweisen]", next: "return_money" }, 
                    { t: "[Nutzer sofort blockieren]", next: "keep_money" }, 
                    { t: "Hab das Geld leider schon komplett für Fortnite Skins verballert.", next: "troll_prince" } 
                ] 
            }, 
            "return_money": { 
                text: "[System: TAN-Eingabe erfolgreich. 7.500.000,00 USD transferiert] Du fühlst dich schlagartig wieder arm, aber moralisch extrem überlegen.", 
                opts: [ 
                    { t: "Gern geschehen. Pass besser auf dich auf.", next: "res_returned" } 
                ] 
            }, 
            "keep_money": { 
                text: "[System: Nutzer blockiert] Die panischen Nachrichten stoppen abrupt. Draußen vor dem Bürofenster hält plötzlich quietschend ein schwarzer Van ohne Kennzeichen...", 
                opts: [ 
                    { t: "[Handy ausschalten & unter den Tisch ducken]", next: "res_kept" } 
                ] 
            }, 
            "troll_prince": { 
                text: "👑 PRINZ: 'YOU WHAT?! Skins?! Are you crazy?! My head is on the line here! Send the rest! NOW!'", 
                opts: [ 
                    { t: "Okay, okay! Bleib locker. Ich schick dir den Rest zurück.", next: "return_money" }, 
                    { t: "[Nutzer sofort blockieren]", next: "res_kept" } 
                ] 
            } 
        }, 
        results: { 
            "res_returned": {  
                txt: "👑 PRINZ: 'You are a saint! I will name my firstborn Sysadmin.' [Chat beendet] Die Karte ist wertlos, aber du kannst wieder in den Spiegel schauen.",  
                m: 10, rem: "black_card", loot: "prince_letter", l: 0, a: -15, b: -20  
            }, 
            "res_kept": {  
                txt: "[System: Gerät offline] Du behältst die Millionen. Aber Geld dieser Größenordnung bleibt nicht unsichtbar. Du hast jetzt sehr wahrscheinlich Interpol am Hals.",  
                m: 2, l: 10, a: 0, b: 35  
            } 
        } 
    },
    { 
        id: "sq_team_gossip_1", 
        char: "Chantal",
        kind: "phone", 
        appName: "WhatsApp", 
        title: "Gruppe: 'Die 3 von der Tankstelle'", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Chantal: 'Habt ihr gesehen, was ER heute anhat? Diese Krawatte schreit nach Midlife-Crisis.' Kevin: 'Sieht aus wie ein Unfall im Malbuch. 😂'", 
                opts: [ 
                    { t: "Und habt ihr mal auf die Schuhe geachtet?! 🤮", next: "join_in" }, 
                    { t: "Vorsicht Leute, die IT sieht alles. Auch der Chef liest Logs.", next: "warn" }, 
                    { t: "[Gruppe stummschalten & Handy sperren]", next: "ignore" } 
                ] 
            }, 
            "join_in": { 
                text: "Chantal: 'OMG JA! 💀 Du bist der Beste! Ich mach ein Meme draus.' (Dein Handy vibriert kurz darauf, weil sie ein Bild in die Gruppe postet)", 
                opts: [ 
                    { t: "[Auf das Bild mit 😂 reagieren]", next: "meme_like" } 
                ] 
            } 
        }, 
        results: { 
            "ignore": {  
                txt: "[System: Benachrichtigungen aus] Du ignorierst den Chat. Chantal schreibt dir später privat: 'Langweiler'. Aber du hast immerhin was gearbeitet.",  
                rep: { "Chantal": -5, "Kevin": -2 },
                m: 2, l: -5, a: 5, b: -5 
            }, 
            "warn": {  
                txt: "Kevin: 'Uuuh, Herr Wichtig hat Angst.' Sie lästern jetzt in einer neuen Gruppe über dich, aber der Chef kriegt nichts mit. Du bist fein raus.",  
                rep: { "Chantal": -2, "Kevin": -2 },
                m: 2, l: 0, a: 5, b: 0  
            }, 
            "meme_like": {  
                txt: "[Reaktion gesendet] Du kicherst laut am Platz. Dummerweise steht der Chef gerade hinter dir. Er sieht dein Handy nicht, aber er merkt, dass du Spaß hast. Das macht ihn misstrauisch.", 
                rep: { "Chantal": 5, "Kevin": 5 },
                m: 10, l: 10, a: -10, b: 15, 
                next: "team_gossip_2" 
            } 
        } 
    },
    { 
        id: "sq_team_gossip_2", 
        char: "Dr. Wichtig",
        kind: "phone", 
        appName: "Teams", 
        title: "Nachricht vom Chef", 
        reqStory: "team_gossip_2", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Chef: 'Herr Müller, ich höre viel Gelächter aus Ihrer Ecke. Haben wir die Quartalsziele schon erreicht? Oder warum ist die Stimmung so gut?'", 
                opts: [ 
                    { t: "Ein Kollege hat einen sehr lustigen Code-Fehler gebaut. Reiner IT-Humor, Chef.", next: "lie" }, 
                    { t: "Entschuldigung. Das war unprofessionell und kommt nicht wieder vor.", next: "sorry" } 
                ] 
            } 
        }, 
        results: { 
            "lie": {  
                txt: "Chef: 'Soso. Ein lustiger Bug. Zeigen Sie mir den doch mal.' Du stammelst eine halbgare Erklärung zusammen. Er weiß Bescheid. 'Handy weg, Müller.'",  
                rep: { "Dr. Wichtig": -5 },	
                m: 5, l: 0, a: 10, b: 10 
            }, 
            "sorry": {  
                txt: "Chef: 'Besser ist das.' Er beobachtet dich jetzt genau. Der Spaß ist endgültig vorbei.",
                rep: { "Dr. Wichtig": 2 },	  
                m: 2, l: -5, a: 5, b: 0  
            } 
        } 
    },
    { 
        id: "sq_betting_pool", 
        kind: "phone", 
        appName: "Telegram", 
        title: "Gruppe: 'Wettkönige'", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "Jürgen (Vertrieb): 'So Männers! Heute Abend Bayern gegen Dortmund! Der Topf liegt bei 50€. Wer ist dabei? Einsatz 10€.'", 
                opts: [ 
                    { t: "Bin dabei! Ich bring dir den Zehner nachher rüber.", next: "bet_placed" }, 
                    { t: "2:1 für Bayern. Aber ich spiele nur zum Spaß mit, ohne Kohle.", next: "bet_chat" }, 
                    { t: "[Chat wegen illegalem Glücksspiel an HR melden]", next: "snitch" } 
                ] 
            } 
        }, 
        results: { 
            "bet_placed": {  
                txt: "Jürgen: 'Sauber, bist notiert!' Du bist drin. Jetzt checkst du alle 5 Minuten den Liveticker auf dem Handy. Du arbeitest quasi gar nicht mehr.",  
                m: 30, l: 15, a: -5, b: 10 
            }, 
            "bet_chat": {  
                txt: "Jürgen: 'Ohne Moos nix los, aber ich trag dich ein.' Ihr diskutiert anschließend noch 15 Minuten im Chat über Abseitsregeln. Gut abgelenkt.",  
                m: 15, l: 10, a: -5, b: 5  
            }, 
            "snitch": {  
                txt: "[System: Chat erfolgreich an HR gemeldet] Die Gruppe wird noch am gleichen Tag geschlossen. Jürgen wirft dir später im Flur extrem böse Blicke zu. Du bist der Alman des Monats.",  
                m: 5, l: -10, a: 10, b: -5 
            } 
        } 
    },
    { 
        id: "sq_gabi_sick", 
        char: "Gabi",
        kind: "phone", 
        appName: "Insta", 
        title: "DM von Gabi_Rockt", 
        startNode: "root", 
        nodes: { 
            "root": { 
                text: "[Bild empfangen: Gabi mit Cocktail am Baggersee] Gabi: 'Glaubst du, ich kann das in meine Story posten oder sieht der Chef das? Hab mich vorhin krankgemeldet 🤫'", 
                opts: [ 
                    { t: "Klar, hau raus! Der Chef weiß nicht mal, wie man Insta buchstabiert.", next: "encourage" }, 
                    { t: "Bist du irre? Lass das bloß sein, das gibt ne fristlose Kündigung.", next: "warn" }, 
                    { t: "Ich sag nichts, aber dafür schuldest du mir am Montag einen dicken Muffin.", next: "blackmail" } 
                ] 
            } 
        }, 
        results: { 
            "encourage": {  
                txt: "[System: Gabi hat das Bild in ihre Story gepostet] 1 Stunde später hallt es über den Flur: 'WO IST FRAU GABI?!'. Er hat wohl doch einen geheimen Stalker-Account. Ups.",  
                m: 5, l: 5, a: 5, b: 10 
            }, 
            "warn": {  
                txt: "Gabi: 'Hast recht. Zu riskant. Danke Bro! 😘' [System: Bild wurde gelöscht] Du hast ihr höchstwahrscheinlich gerade den Job gerettet.",  
                rep: { "Gabi": 5 },	
                m: 2, l: -5, a: -5, b: 0  
            }, 
            "blackmail": {  
                txt: "Gabi: 'Erpresser-Arschloch. 🖕' Aber sie postet es nicht. Du hast zwar einen Feind mehr am Empfang, aber dafür leckeres Gebäck in Aussicht.", 
                rep: { "Gabi": -2 },
                m: 2, l: -5, a: 10, b: 0  
            } 
        } 
    },
    {
        id: "sq_teams_ceo_panic",
        char: "Dr. Wichtig",
        kind: "phone",
        appName: "Teams",
        title: "Dr. Wichtig",
        startNode: "root",
        nodes: {
            "root": {
                text: "MÜLLER! SIND SIE DA?! HILFE! Wie schalte ich den Beamer ab?! Da ploppen gerade private WhatsApp-Nachrichten von meiner Frau auf der großen Leinwand auf!! Vor den Investoren!!",
                opts: [
                    { t: "Einfach den Laptop zuklappen!", next: "laptop_close" },
                    { t: "Was schreibt sie denn?", next: "gossip" },
                    { t: "Drücken Sie Windows-Taste + P.", next: "win_p" }
                ]
            },
            "laptop_close": {
                text: "Dann ist die Präsentation auch weg, Sie Genie!! Die Investoren starren mich an! Es geht um Millionen! Schalten Sie das von Ihrem PC aus ab! REMOTE! JETZT!",
                opts: [
                    { t: "Okay, ich kappe das WLAN für den Raum.", next: "kill_wifi" },
                    { t: "Geht nicht, Sie müssen das HDMI-Kabel ziehen.", next: "pull_cable" }
                ]
            },
            "gossip": {
                text: "DAS GEHT SIE NICHTS AN! Sie schreibt über meine... Fußpilz-Creme! MACHEN SIE DAS BILD WEG ODER SIE SIND GEFEUERT!",
                opts: [
                    { t: "Okay, okay! Ich kappe das WLAN!", next: "kill_wifi" }
                ]
            },
            "win_p": {
                text: "Windows?! Ich habe den neuen Mac, den ich unbedingt wollte! HIER GIBT ES KEINE WINDOWS-TASTE! Ah, jetzt hat sie ein Bild von der Salbe geschickt! TUN SIE WAS!",
                opts: [
                    { t: "Ich deaktiviere das WLAN im Meetingraum!", next: "kill_wifi" },
                    { t: "Drücken Sie CMD + F1 (hoffentlich stimmt's)", next: "mac_guess" }
                ]
            }
        },
        results: {
            "kill_wifi": { 
                txt: "Dr. Wichtig: 'Puh. Bild ist weg. Ich behaupte einfach, wir wurden von Hackern attackiert. Danke Müller.'",
                rep: { "Dr. Wichtig": 5 },
                m: 5, l: 0, a: -10, b: -15
            },
            "pull_cable": { 
                txt: "Dr. Wichtig: 'Habe gezogen. War das Stromkabel vom Beamer. Alles dunkel. Die Investoren tuscheln. Ich hasse Sie.'", 
                rep: { "Dr. Wichtig": -10 }, 
                m: 5, l: 0, a: 10, b: 20
            },
            "mac_guess": { 
                txt: "Dr. Wichtig: 'Hab ich gedrückt! Jetzt läuft die Musik von meinem Spotify los! LAUT! MÜLLER!!!' Du legst das Handy stumm auf den Tisch.", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 10, b: 15
            }
        }
    },
    {
        id: "sq_phone_kevin_crypto",
        char: "Kevin",
        kind: "phone",
        title: "Kevin (Azubi)",
        appName: "Chat",
        startNode: "root",
        nodes: {
            root: {
                text: "Hey Meister... weißt du zufällig, ab wie viel Grad CPU-Temperatur Rauch aus einem Rack aufsteigen kann? Frage für einen Freund. 😅",
                opts: [
                    { t: "Kevin, schürfst du etwa Krypto auf dem Firmenserver?!", next: "crypto_confession" },
                    { t: "Maximal 80 Grad! Wo brennt es?!", next: "fire_panic" },
                    { t: "Lösch meine Nummer.", next: "res_ignore" }
                ]
            },
            crypto_confession: {
                text: "Okay, bleib ruhig! Es ist nur Dogecoin. Und es ist nur ein GANZ KLEINER Server im Keller. Hilfst du mir, den Lüfter leiser zu stellen?",
                opts: [
                    { t: "Sofort abschalten, sonst melde ich das!", next: "res_threaten" },
                    { t: "Ich will 50% der Coins oder du fliegst.", next: "res_blackmail" }
                ]
            },
            fire_panic: {
                text: "Ah okay. Dann sind 105 Grad wohl zu viel. Ich hol mal lieber den Feuerlöscher. Brb.",
                opts: [
                    { t: "FASS NICHTS AN! ICH BIN AUF DEM WEG!", next: "res_fire" }
                ]
            }
        },
        results: {
            res_ignore: { txt: "Du packst das Handy weg. Irgendwo im Haus geht ein leiser Feueralarm an.", m: 2, l: 5, a: 0, b: 10 },
            res_threaten: { txt: "Kevin fährt die Miner panisch runter. Die Stromrechnung der Firma ist gerettet.", m: 10, l: 0, a: -5, b: 0, rep: {"Kevin": -10} },
            res_blackmail: { txt: "Du bist jetzt offiziell Teil eines Krypto-Syndikats. Dein Karma weint, aber das Wallet freut sich.", m: 5, l: 5, a: 0, b: 5, rep: {"Kevin": 15} },
            res_fire: { txt: "Du sprintest in den Keller. Kevin hat tatsächlich einen Switch zum Schmelzen gebracht. Dein Tag ist gelaufen.", m: 45, l: -15, a: 30, b: 15 }
        }
    },
    {
        id: "sq_phone_scam",
        kind: "phone",
        title: "Unbekannte Nummer",
        appName: "Messages",
        startNode: "root",
        nodes: {
            root: {
                text: "Hallo Mama! Mein Handy ist leider in die Toilette gefallen. Das ist meine neue Nummer. Kannst du mir dringend 500 Euro per PayPal überweisen? Kuss!",
                opts: [
                    { t: "Hallo 'Kind'. Ich habe deine IP zurückverfolgt.", next: "scam_ip" },
                    { t: "[Einen präparierten Trojaner-Link zurücksenden]", next: "scam_trojan" },
                    { t: "[Nummer blockieren]", next: "res_block" }
                ]
            },
            scam_ip: {
                text: "Was? Wer ist da? Sind Sie bei der Polizei?!",
                opts: [
                    { t: "Nein, bei der IT von GlobalCorp. Wir finden dich.", next: "res_scare" }
                ]
            },
            scam_trojan: {
                text: "Hä? Dein Link lässt sich nicht öffnen. Mein Bildschirm flackert jetzt so komisch rot...",
                opts: [
                    { t: "Viel Spaß mit dem Blue Screen of Death.", next: "res_trojan" }
                ]
            }
        },
        results: {
            res_block: { txt: "Du blockierst die Nummer ohne jede Regung. Alltag im 21. Jahrhundert.", m: 2, l: 0, a: 0, b: 0 },
            res_scare: { txt: "Der Scammer hat dich in Panik blockiert. Ein kleiner Sieg für die Gerechtigkeit.", m: 5, l: 5, a: -10, b: 0 },
            res_trojan: { txt: "Du hast erfolgreich das Handy eines Cyberkriminellen gegrillt. Deine Laune ist fantastisch.", m: 10, l: 10, a: -20, b: 0 }
        }
    },
    {
        id: "sq_phone_ceo_smarthome",
        char: "Dr. Wichtig",
        kind: "phone",
        title: "Dr. Wichtig (Privat)",
        appName: "Chat",
        startNode: "root",
        nodes: {
            root: {
                text: "Müller. Meine Frau ruft gerade an. Unser smarter Saugroboter dreht durch und jagt den Hund durchs Wohnzimmer. Können Sie sich da mal kurz per Fernwartung draufschalten?",
                opts: [
                    { t: "Chef, das ist Ihr privates Heimnetzwerk...", next: "ceo_complain" },
                    { t: "Ich brauche Ihr WLAN-Passwort dafür.", next: "ceo_password" }
                ]
            },
            ceo_complain: {
                text: "Wollen Sie damit sagen, Sie sind nicht kompetent genug für einen handelsüblichen Staubsauger?! Fixen Sie das, sonst überdenke ich Ihren Bonus!",
                opts: [
                    { t: "Na gut, ich logge mich ein...", next: "res_fix" },
                    { t: "Dafür bin ich nicht zuständig.", next: "res_refuse" }
                ]
            },
            ceo_password: {
                text: "Das lautet 'Wichtig123'. Machen Sie schnell, der Yorkshire Terrier weint schon!",
                opts: [
                    { t: "Ich übernehme die Steuerung...", next: "res_fix" }
                ]
            }
        },
        results: {
            res_fix: { txt: "Du loggst dich ins WLAN des Chefs ein und lenkst den Saugroboter absichtlich gegen einen Schrank, bis er abschaltet. 30 Minuten Lebenszeit verschwendet.", m: 30, l: 15, a: 10, b: -10, rep: {"Dr. Wichtig": 10} },
            res_refuse: { txt: "Du hast Prinzipien. Der Chef ist stinksauer, aber dein Aufgabenbereich endet an der Firmentür.", m: 5, l: 0, a: 5, b: 15, rep: {"Dr. Wichtig": -15} }
        }
    },
    {
        id: "sq_phone_egon_cable",
        char: "Egon",
        kind: "phone",
        title: "Egon (Hausmeister)",
        appName: "Chat",
        startNode: "root",
        nodes: {
            root: {
                text: "IT-Boy. Bin im 3. OG. Hier hängt ein komisches gelbes Kabel aus der Decke. Stört extrem beim Streichen. Soll ich das mit der Zange bündig kappen oder reinquetschen?",
                opts: [
                    { t: "AUF KEINEN FALL SCHNEIDEN! Das ist die Glasfaser!", next: "egon_toolate" },
                    { t: "Ich komm rauf und kleb es fest.", req: "tape", next: "egon_wait" },
                    { t: "Rühr es einfach nicht an.", next: "egon_plaster" }
                ]
            },
            egon_toolate: {
                text: "Zu spät. Hab schon geschnitten. Ist eh kein Strom drauf gewesen. Weitermachen.",
                opts: [
                    { t: "Oh mein Gott...", next: "res_cut" }
                ]
            },
            egon_wait: {
                text: "Gute Idee. Mit deinem Wunder-Klebeband kriegt man alles hin. Ich warte hier.",
                opts: [
                    { t: "Bin unterwegs...", next: "res_tape" }
                ]
            },
            egon_plaster: {
                text: "Wenn ich was in Ruhe lassen soll, ruf ich nicht an. Ich stopf es einfach mit Gips tief ins Loch.",
                opts: [
                    { t: "Das wird böse enden...", next: "res_plaster" }
                ]
            }
        },
        results: {
            res_cut: { txt: "Egon hat gerade die Hauptleitung der Marketing-Abteilung durchtrennt. Dein Festnetztelefon auf dem Tisch klingelt bereits Sturm.", m: 10, l: -10, a: 30, b: 10 },
            res_tape: { txt: "Du läufst ins 3. OG und klebst das Kabel sicher und flach an die Wand. Egon lobt dein handwerkliches Mitdenken.", m: 15, l: -5, a: 0, b: 0, rep: {"Egon": 10} },
            res_plaster: { txt: "Egon mauert das Kabel komplett ein. Es funktioniert noch, aber wehe, es bricht mal. Ein Problem für Zukunfts-Müller.", m: 5, l: 10, a: 10, b: 0 }
        }
    },
    {
        id: "sq_phone_doctor_back",
        kind: "phone",
        title: "Orthopädie Dr. Knochen",
        appName: "Messages",
        startNode: "root",
        nodes: {
            root: {
                text: "Hallo Herr Müller. Ihr MRT-Befund ist da. Leichter Bandscheibenvorfall L4/L5. Das kommt vom ständigen Sitzen. Sie müssen sich ab sofort mehr bewegen!",
                opts: [
                    { t: "Ich bin SysAdmin. Bewegung ist ein Kündigungsgrund.", next: "doc_joke" },
                    { t: "Können Sie mir einfach starke Schmerzmittel geben?", next: "doc_pills" }
                ]
            },
            doc_joke: {
                text: "Sehr witzig. Ich verschreibe Ihnen 10 Stunden Physiotherapie. Und eine Stehhilfe für den Schreibtisch.",
                opts: [
                    { t: "Wird gemacht, Doc.", next: "res_physio" }
                ]
            },
            doc_pills: {
                text: "Nein, Herr Müller. Sie müssen an die Ursache, nicht an die Symptome!",
                opts: [
                    { t: "Ärzte...", next: "res_angry_doc" }
                ]
            }
        },
        results: {
            res_physio: { txt: "Physiotherapie... noch ein Termin, der dir deine Freizeit raubt. Dein Rücken pocht leicht.", m: 5, l: -5, a: 5, b: 0 },
            res_angry_doc: { txt: "Du klickst die Nachricht weg. Dein Rücken schmerzt bei jedem Mausklick ein bisschen mehr.", m: 2, l: 0, a: 10, b: 0 }
        }
    },
    {
        id: "sq_phone_dentist",
        kind: "phone",
        title: "Zahnarztpraxis Weiß",
        appName: "Messages",
        startNode: "root",
        nodes: {
            root: {
                text: "Hallo Herr Müller. Ihre Knirscherschiene für die Nacht ist fertig. Sie haben Ihre Zähne extrem abgenutzt in letzter Zeit. Viel Stress im Job?",
                opts: [
                    { t: "Ich arbeite in der IT.", next: "dent_it" },
                    { t: "Nein, alles super entspannt.", next: "dent_lie" }
                ]
            },
            dent_it: {
                text: "Oh, mein Beileid. Das erklärt den massiven Abrieb. Die Kasse zahlt die Spezialschiene leider nicht komplett. Eigenanteil: 150 Euro.",
                opts: [
                    { t: "150 Euro?! Das ist Wucher!", next: "res_expensive" }
                ]
            },
            dent_lie: {
                text: "Gut, dann müssen wir prüfen, ob psychologische Ursachen für Ihren nächtlichen Zorn vorliegen.",
                opts: [
                    { t: "Lieber nicht.", next: "res_psycho" }
                ]
            }
        },
        results: {
            res_expensive: { txt: "Du zahlst 150 Euro, nur weil die User in der Firma dich nachts in deinen Träumen verfolgen. Frustrierend.", m: 5, l: 0, a: 10, b: 0 },
            res_psycho: { txt: "Psychologische Ursachen? Ein Blick ins Intranet reicht als Diagnose.", m: 2, l: 5, a: 5, b: 0 }
        }
    },
    {
        id: "sq_phone_mom_printer",
        kind: "phone",
        title: "Mama ❤️",
        appName: "Chat",
        startNode: "root",
        nodes: {
            root: {
                text: "Mein Junge! Der Drucker blinkt orange. Was muss ich drücken? LG Mama",
                opts: [
                    { t: "Mama, ich bin auf der Arbeit.", next: "mom_work" },
                    { t: "Hat er Papier? Hat er Tinte?", next: "mom_help" }
                ]
            },
            mom_work: {
                text: "Dein Chef kann ruhig mal warten, Familie geht vor! Es ist wichtig, ich muss ein Rezept für Apfelkuchen ausdrucken.",
                opts: [
                    { t: "Ich rufe dich heute Abend an.", next: "res_mom_later" }
                ]
            },
            mom_help: {
                text: "Ah, Papier fehlt. Du bist ein Genie! Hast du eigentlich endlich eine nette Kollegin kennengelernt? Du bist so einsam!",
                opts: [
                    { t: "Mama! Bitte!", next: "res_mom_cringe" }
                ]
            }
        },
        results: {
            res_mom_later: { txt: "Das schlechte Gewissen nagt an dir. Mütter können gnadenlos sein.", m: 5, l: 0, a: 5, b: 0 },
            res_mom_cringe: { txt: "Das Thema Partnerin ist auf der Arbeit der absolute Horror. Dein Gesicht wird leicht rot.", m: 5, l: 5, a: 10, b: 0 }
        }
    },
    {
        id: "sq_phone_landlord",
        kind: "phone",
        title: "Vermieter Krause",
        appName: "Messages",
        startNode: "root",
        nodes: {
            root: {
                text: "Herr Müller! Sie haben schon wieder den lauten Server-Lüfter nachts laufen lassen. Die Nachbarn beschweren sich über das tiefe Brummen!",
                opts: [
                    { t: "Das ist mein privates Home-Lab!", next: "landlord_lab" },
                    { t: "Entschuldigung, ich schalte ihn ab.", next: "landlord_sorry" }
                ]
            },
            landlord_lab: {
                text: "Mir egal, was ein Lab ist. Ab 22 Uhr ist Ruhe, sonst gibt es die nächste Abmahnung!",
                opts: [
                    { t: "Ja, Herr Krause.", next: "res_landlord_mad" }
                ]
            },
            landlord_sorry: {
                text: "Gut so. Und räumen Sie Ihre Pakete aus dem Hausflur. Das ist kein Lagerhaus.",
                opts: [
                    { t: "Mache ich heute Abend.", next: "res_landlord_sad" }
                ]
            }
        },
        results: {
            res_landlord_mad: { txt: "Du hasst diese hellhörigen Wände. Du brauchst ein eigenes Haus. Ohne Nachbarn.", m: 5, l: 0, a: 10, b: 0 },
            res_landlord_sad: { txt: "Du schluckst deinen Stolz runter. Zuhause Ärger, auf Arbeit Ärger. SysAdmin-Leben.", m: 2, l: 5, a: 5, b: 0 }
        }
    },
    {
        id: "sq_phone_scam_customs",
        kind: "phone",
        title: "Z0ll-Amt DE",
        appName: "SMS",
        startNode: "root",
        nodes: {
            root: {
                text: "Ihr Paket (1) hat offene Gebühren (2,99 EUR). Bitte sofort via Link bezahlen, sonst Retoure: hxxp://zoll-gebuehr-scam.to/pay",
                opts: [
                    { t: "[Ignorieren und löschen]", next: "res_spam_ignore" },
                    { t: "[Mit einem SQL-Injection-String antworten]", next: "spam_sql" }
                ]
            },
            spam_sql: {
                text: "Error 500: Internal Server Error. Database connection failed.",
                opts: [
                    { t: "[Böse grinsen]", next: "res_spam_hacked" }
                ]
            }
        },
        results: {
            res_spam_ignore: { txt: "Du wischst die SMS weg. Der tägliche Kampf gegen Cyber-Windmühlen.", m: 2, l: 0, a: 5, b: 0 },
            res_spam_hacked: { txt: "Du hast gerade erfolgreich die Datenbank eines Scammers zerschossen. Befriedigung pur.", m: 10, l: -5, a: -10, b: 0 }
        }
    },
    {
        id: "sq_phone_ex_gf",
        kind: "phone",
        title: "Julia (Ex)",
        appName: "Chat",
        startNode: "root",
        nodes: {
            root: {
                text: "Hi. Ich hab gesehen, dass du mein Netflix-Profil für 'Die Pinguine aus Madagascar' nutzt. Ich ändere jetzt das Passwort. Werde erwachsen.",
                opts: [
                    { t: "Bitte nicht, ich bin mitten in Staffel 2!", next: "ex_beg" },
                    { t: "Ich habe den Account damals bezahlt!", next: "ex_fight" }
                ]
            },
            ex_beg: {
                text: "Du bist echt erbärmlich. Okay, bis Sonntag hast du noch. Dann ist Schluss.",
                opts: [
                    { t: "Danke...", next: "res_ex_shame" }
                ]
            },
            ex_fight: {
                text: "Und ich hab die Couch bezahlt! Ciao!",
                opts: [
                    { t: "Gott, ich hasse sie.", next: "res_ex_rage" }
                ]
            }
        },
        results: {
            res_ex_shame: { txt: "Vor der Ex um einen Netflix-Zugang für Kinderserien zu betteln... das nagt am Ego.", m: 10, l: 5, a: 10, b: 0 },
            res_ex_rage: { txt: "Dein Blut kocht leicht. Du loggst dich genervt bei Netflix aus.", m: 5, l: 0, a: 10, b: 0 }
        }
    },
    {
        id: "sq_phone_recruiter",
        kind: "phone",
        title: "Headhunter (LinkedIn)",
        appName: "Chat",
        startNode: "root",
        nodes: {
            root: {
                text: "Hallo IT-Talent! Ich habe eine spannende Vakanz: 60h/Woche, Rufbereitschaft, 100% On-Site. Bezahlung in Obst und Wertschätzung! Interesse?",
                opts: [
                    { t: "Sind Sie wahnsinnig?", next: "rec_mad" },
                    { t: "Was für Obst?", next: "rec_fruit" }
                ]
            },
            rec_mad: {
                text: "Also mangelt es an Motivation. Schade. Wir suchen Leute mit 'Gründer-Mindset'. Viel Erfolg in Ihrer Sackgasse!",
                opts: [
                    { t: "Dich melde ich wegen Spam!", next: "res_rec_block" }
                ]
            },
            rec_fruit: {
                text: "Äpfel! Manchmal Bananen (wenn der CEO keine mehr isst). Soll ich Sie für ein Erstgespräch eintragen?",
                opts: [
                    { t: "Nein, danke.", next: "res_rec_joke" }
                ]
            }
        },
        results: {
            res_rec_block: { txt: "Die Unverschämtheit dieser Headhunter ist manchmal kaum zu ertragen.", m: 5, l: 0, a: 10, b: 0 },
            res_rec_joke: { txt: "Immerhin hast du kurz gelacht. Der Job-Markt ist absolut dystopisch.", m: 5, l: 5, a: -5, b: 0 }
        }
    },
    {
        id: "sq_phone_gym",
        kind: "phone",
        title: "FitX Studio",
        appName: "Messages",
        startNode: "root",
        nodes: {
            root: {
                text: "Hey Müller! Du warst seit exakt 412 Tagen nicht mehr im Gym. Deine Muskeln vermissen dich! Komm vorbei und pump das Eisen!",
                opts: [
                    { t: "[Abo direkt per App kündigen]", next: "gym_cancel" },
                    { t: "[Traurig den weichen Bauch anspannen]", next: "gym_sad" }
                ]
            },
            gym_cancel: {
                text: "Kündigung erhalten. Wir bedauern das sehr. Deine Frist endet leider erst in 11 Monaten. Bleib sportlich!",
                opts: [
                    { t: "Die reinste Abzocke...", next: "res_gym_angry" }
                ]
            },
            gym_sad: {
                text: "Wir haben eine neue Aktion: Bringe einen Freund mit und trainiere einen Monat gratis!",
                opts: [
                    { t: "Ich habe keine Freunde.", next: "res_gym_cry" }
                ]
            }
        },
        results: {
            res_gym_angry: { txt: "Du zahlst 30 Euro im Monat für nichts. Leichtes Zähneknirschen.", m: 5, l: 0, a: 5, b: 0 },
            res_gym_cry: { txt: "Ein kleiner Tiefschlag für dein Selbstbewusstsein. Du fühlst dich unsportlich.", m: 5, l: 10, a: 5, b: 0 }
        }
    },
    {
        id: "sq_phone_chantal_home",
        char: "Chantal",
        kind: "phone",
        title: "Chantal (Marketing)",
        appName: "Chat",
        startNode: "root",
        nodes: {
            root: {
                text: "Müüüüüller! Ich hab mein Firmen-Passwort vergessen. Kannst du das von zu Hause kurz zurücksetzen? Bin im Home Office und will shoppen... ähm, arbeiten!",
                opts: [
                    { t: "Chantal, schreibe ein offizielles Ticket.", next: "chan_ticket" },
                    { t: "Ich setze es auf 'Marketing123!' zurück.", next: "chan_reset" }
                ]
            },
            chan_ticket: {
                text: "Du bist so ein Bürokrat! Ich sag dem Chef, dass du mich blockierst und das Wachstum der Firma behinderst!",
                opts: [
                    { t: "Mach doch.", next: "res_chan_mad" }
                ]
            },
            chan_reset: {
                text: "Du bist der absolut Beste!!! Kussi! 😘",
                opts: [
                    { t: "Gern geschehen.", next: "res_chan_happy" }
                ]
            }
        },
        results: {
            res_chan_mad: { txt: "Chantals ständige Extrawürste nerven dezent. Ein Seufzer, dann Ruhe.", m: 5, l: 0, a: 10, b: 5, rep: {"Chantal": -5} },
            res_chan_happy: { txt: "Du hast die Regeln gebogen, aber hast deine Ruhe. Und eine Kollegin, die dich mag.", m: 10, l: 5, a: -5, b: 5, rep: {"Chantal": 10} }
        }
    },
    {
        id: "sq_phone_amazon",
        kind: "phone",
        title: "Paketbote",
        appName: "SMS",
        startNode: "root",
        nodes: {
            root: {
                text: "Hallo. Stehe vor Haustür. Niemand da. Paket in Papiertonne geworfen.",
                opts: [
                    { t: "WAS?! Da ist teure Hardware drin!", next: "amz_panic" },
                    { t: "Okay, danke.", next: "amz_ok" }
                ]
            },
            amz_panic: {
                text: "Papiertonne ist jetzt leer. Müllabfuhr war gerade da. Schönen Tag noch.",
                opts: [
                    { t: "[Handy frustriert weglegen]", next: "res_amz_rage" }
                ]
            },
            amz_ok: {
                text: "Gerne. Bitte 5 Sterne bei Bewertung geben. Ist wichtig für Job.",
                opts: [
                    { t: "Mache ich.", next: "res_amz_trash" }
                ]
            }
        },
        results: {
            res_amz_rage: { txt: "Dein neues Mainboard ist auf dem Weg zur Mülldeponie. Du fluchst leise vor dich hin.", m: 10, l: 0, a: 15, b: 0 },
            res_amz_trash: { txt: "Du musst heute Abend nach der Arbeit kopfüber im Papiermüll wühlen. Ein würdevolles Leben.", m: 2, l: 5, a: 5, b: 0 }
        }
    },
    {
        id: "sq_phone_bank_fraud",
        kind: "phone",
        title: "Bank Sicherheitsdienst",
        appName: "Messages",
        startNode: "root",
        nodes: {
            root: {
                text: "Sicherheitshinweis: Es wurden heute Nacht 250 Euro für 'Steam Wallet / Anime-Skins' von Ihrem Konto abgebucht. Waren Sie das?",
                opts: [
                    { t: "Ja... das war ich.", next: "bank_yes" },
                    { t: "Nein, mein Konto wurde gehackt!", next: "bank_no" }
                ]
            },
            bank_yes: {
                text: "Verstanden. Wir heben die Sperre auf. Viel Spaß mit Ihren... digitalen Kleidungsstücken für Schulmädchen.",
                opts: [
                    { t: "Bitte nicht drüber urteilen.", next: "res_bank_shame" }
                ]
            },
            bank_no: {
                text: "Alles klar, wir sperren die Karte sofort. Sie bekommen in 2 Wochen eine neue per Post.",
                opts: [
                    { t: "Verdammt.", next: "res_bank_locked" }
                ]
            }
        },
        results: {
            res_bank_shame: { txt: "Der Bankmitarbeiter hat dich judged. Das war ein bisschen demütigend.", m: 5, l: 5, a: 10, b: 0 },
            res_bank_locked: { txt: "Du hast gelogen, um dein Gesicht zu wahren. Jetzt hast du 2 Wochen lang kein Bargeld. Genial.", m: 10, l: 0, a: 10, b: 0 }
        }
    },
    {
        id: "sq_phone_ebay",
        kind: "phone",
        title: "Kleinanzeigen User34",
        appName: "Chat",
        startNode: "root",
        nodes: {
            root: {
                text: "Hallo, ist der 24-Port Switch noch da? Gebe 5 Euro und einen halben Kasten Cola. Komme sofort.",
                opts: [
                    { t: "Das Ding ist 200 Euro wert!", next: "ebay_argue" },
                    { t: "Welche Cola?", next: "ebay_cola" },
                    { t: "[Einfach ignorieren]", next: "res_ebay_ignore" }
                ]
            },
            ebay_argue: {
                text: "Ja aber ist ja gebraucht. 7 Euro und ich hole ab. Mein Sohn hat morgen Geburtstag!",
                opts: [
                    { t: "Nein. Ciao.", next: "res_ebay_mad" }
                ]
            },
            ebay_cola: {
                text: "Zero. Aber ist schon offen. Deal?",
                opts: [
                    { t: "[Blockieren]", next: "res_ebay_sad" }
                ]
            }
        },
        results: {
            res_ebay_ignore: { txt: "Der tägliche Wahnsinn im Internet. Handy aus, weiterarbeiten.", m: 2, l: 0, a: 0, b: 0 },
            res_ebay_mad: { txt: "Solche Leute auf Kleinanzeigen rauben dir manchmal echt den Nerv.", m: 5, l: 0, a: 10, b: 0 },
            res_ebay_sad: { txt: "Du wunderst dich manchmal wirklich über die Menschheit.", m: 2, l: 5, a: 5, b: 0 }
        }
    },
    {
        id: "sq_phone_property",
        kind: "phone",
        title: "Hausverwaltung",
        appName: "Messages",
        startNode: "root",
        nodes: {
            root: {
                text: "Wichtige Info an alle Mieter: Von 10 bis 16 Uhr wird heute das Wasser im gesamten Haus abgestellt. Rohrreinigung.",
                opts: [
                    { t: "Gott sei Dank bin ich im Büro.", next: "prop_office" },
                    { t: "Das dürfen Sie nicht so kurzfristig!", next: "prop_rage" }
                ]
            },
            prop_office: {
                text: "Vielen Dank für Ihr Verständnis. Ach, und betreten Sie den Flur nicht, wir sprühen Insektengift.",
                opts: [
                    { t: "Wunderbar.", next: "res_prop_happy" }
                ]
            },
            prop_rage: {
                text: "Beschwerden reichen Sie bitte fristgerecht per Fax in unserem Büro ein.",
                opts: [
                    { t: "Wer hat noch ein Fax?!", next: "res_prop_mad" }
                ]
            }
        },
        results: {
            res_prop_happy: { txt: "Für einmal hat es echte Vorteile, bei GlobalCorp im Büro zu sitzen. Deine Laune bessert sich minimal.", m: 2, l: -5, a: -5, b: 0 },
            res_prop_mad: { txt: "Faxgeräte... die Endgegner der deutschen Bürokratie. Manche Kämpfe kann man nur akzeptieren.", m: 5, l: 0, a: 10, b: 0 }
        }
    },

    // CHAIN 1: the office plant
    // CHAIN: the bowl order (lead-in to sq_food_bowl_delivery)
    {
        id: "sq_food_bowl_order",
        kind: "phone",
        appName: "Slack",
        title: "#lunch",
        startNode: "root",
        nodes: {
            root: {
                text: "CHANTAL: '@channel Team! \u2728 Ich sammle für die Buddha-Gold-Bowls vom neuen Superfood-Lieferservice. 18,50\u20ac pro Person. Wer ist dabei? Denkt an eure Chakren!'",
                opts: [
                    { t: "[Mitbestellen] Teamgeist und so.", next: "join" },
                    { t: "[Höflich ablehnen]", next: "decline" },
                    { t: "'Machen wir nicht lieber Pizza?'", next: "pizza" }
                ]
            },
            join: {
                text: "CHANTAL: 'Yes! Wusste ich doch, dass du auf deine Energie achtest. Ich trag dich ein. \ud83d\ude4f'",
                opts: [
                    { t: "18,50\u20ac. Für Salat. Okay.", next: "res_joined" }
                ]
            },
            decline: {
                text: "CHANTAL: 'Schade... aber okay. Nicht jeder ist schon so weit auf seiner Reise.' Drei Leute reagieren mit einem Daumen-runter-Emoji auf deine Absage.",
                opts: [
                    { t: "Damit kann ich leben.", next: "res_declined" }
                ]
            },
            pizza: {
                text: "CHANTAL: 'PIZZA?! Weißt du, wie viele leere Kohlenhydrate da drin sind?' Markus antwortet mit \ud83c\udf55\ud83c\udf55\ud83c\udf55. Der Kanal explodiert. Es folgen 47 Nachrichten.",
                opts: [
                    { t: "Ich hab hier nur Chaos gestiftet.", next: "res_pizza" }
                ]
            }
        },
        results: {
            res_joined: {
                txt: "Du bist auf der Liste. Dein Konto ist 18,50\u20ac leichter, deine Erwartungshaltung noch nicht.",
                next: "food_bowl_planned",
                rep: { "Chantal": 5 },
                m: 10, l: 0, a: 0, b: 0
            },
            res_declined: {
                txt: "Kein Salat, kein Chakra, keine 18,50\u20ac weg. Du holst dir später etwas vom Bäcker. Marketing schweigt vielsagend.",
                rep: { "Chantal": -5 },
                m: 5, l: 5, a: -5, b: 0
            },
            res_pizza: {
                txt: "Der #lunch-Kanal ist jetzt ein Schlachtfeld. Markus feiert dich, Chantal nicht. Gegessen hat am Ende niemand.",
                rep: { "Chantal": -10, "Markus": 10 },
                m: 15, l: 5, a: 5, b: 0
            }
        }
    },
    // CHAIN: Kevin is handed responsibility (leads into sq_kevin_origin_2)
    {
        id: "sq_kevin_origin_1",
        char: "Kevin",
        kind: "phone",
        appName: "BroChat",
        title: "Kevins Angebot",
        startNode: "intro",
        nodes: {
            intro: {
                text: "KEVIN: 'Bro, mal ehrlich. Ich sitz hier den ganzen Tag und darf nur Toner wechseln. Lass mich doch mal was Richtiges machen! Ich könnte die Kabel im Rack ordentlich verlegen. Hab YouTube geguckt.'",
                opts: [
                    { t: "Okay Kevin. Zeig, was du kannst.", next: "trust" },
                    { t: "Auf keinen Fall. Serverraum ist tabu.", next: "deny" },
                    { t: "Erst räumst du das Lager auf.", next: "test" }
                ]
            },
            trust: {
                text: "KEVIN: 'ECHT JETZT?! Bro, ich enttäusch dich nicht! Ich mach das so sauber, da weint der Chef vor Freude!' Er schickt 14 Feuer-Emojis hinterher.",
                opts: [
                    { t: "Ich hoffe, ich bereue das nicht.", next: "res_trust" }
                ]
            },
            deny: {
                text: "KEVIN: 'Man... immer das Gleiche. Wie soll ich denn was lernen, wenn ich nix machen darf?' Er hat nicht ganz unrecht, und das weißt du auch.",
                opts: [
                    { t: "Sicherheit geht vor.", next: "res_deny" }
                ]
            },
            test: {
                text: "KEVIN: 'Das Lager? Da war seit 2019 keiner mehr drin.' Zwei Stunden später schickt er ein Foto: alles sortiert, beschriftet, nach Kabeltyp gruppiert. Du bist ehrlich beeindruckt.",
                opts: [
                    { t: "Respekt. Dann darfst du auch ans Rack.", next: "res_test" }
                ]
            }
        },
        results: {
            res_trust: {
                txt: "Kevin hat jetzt Zugang zum Serverraum. Du hast ein gutes Gefühl. Meistens.",
                next: "kevin_trust",
                rep: { "Kevin": 15 },
                m: 10, l: 0, a: 0, b: 5
            },
            res_deny: {
                txt: "Der Serverraum bleibt deine Festung. Kevin bleibt Toner-Beauftragter. Beide seid ihr nicht ganz glücklich damit.",
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: 5, b: -5
            },
            res_test: {
                txt: "Kevin hat sich das Vertrauen tatsächlich verdient. Das Lager sieht besser aus als dein Schreibtisch.",
                next: "kevin_trust",
                rep: { "Kevin": 20 },
                m: 25, l: -5, a: -10, b: 0
            }
        }
    },
    {
        id: "sq_plant_1",
        kind: "text",
        title: "Flora in Not",
        text: "Die teure Ficus-Pflanze im Flur, ein Geschenk des Vorstands, lässt die Blätter hängen. Die Erde ist staubtrocken. Jemand hat ein Post-It daran geklebt: 'Wasser-Beauftragter gesucht'.",
        opts: [
            { 
                t: "Pflanze mit dem restlichen Donut düngen", 
                req: "donut", 
                next: "path_plant_donut", 
                m: 5, l: -5, a: 5, b: 5, 
                r: "Du stopfst das gezuckerte Gebäck tief in die Erde. Innovativ, aber vermutlich biologisch verheerend." 
            },
            { 
                t: "Den Rest alten Kaffee reinkippen", 
                next: "path_plant_coffee", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "Wenn Koffein dich am Leben hält, funktioniert es sicher auch bei Pflanzen. Du opferst deinen halbleeren Becher." 
            },
            { 
                t: "Ignorieren und verwelken lassen", 
                next: "path_plant_ignore", 
                m: 2, l: 0, a: 5, b: -5, 
                r: "Nicht dein Müll, nicht dein Problem. Der Ficus wird in Frieden den Pflanzentod sterben." 
            }
        ]
    },
    {
        id: "sq_plant_2a",
        kind: "text",
        title: "Fliegen-Invasion",
        reqStory: "path_plant_donut",
        text: "Dein Donut-Dünger hat eine gewaltige Fruchtfliegen-Plage ausgelöst. Frau Elster wedelt panisch mit einer Zeitung im Flur herum.",
        opts: [
            { 
                t: "Die Flucht ergreifen", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du drehst auf dem Absatz um und meidest den Flur. Wer Fragen stellt, den lügst du unverschämt an." 
            },
            { 
                t: "Den Vertrieb beschuldigen", 
                rep: { "Markus": -5, "Frau Elster": 5 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du deutest souverän an, dass Markus Bananen in seinen Schuhen hortet. Frau Elster glaubt dir ohne zu zögern." 
            }
        ]
    },
    {
        id: "sq_plant_2b",
        kind: "text",
        title: "Mutierter Ficus",
        reqStory: "path_plant_coffee",
        text: "Der Kaffee hat Wunder gewirkt! Der Ficus ist förmlich explodiert, die Blätter glänzen und ragen bis zur Decke. Der Chef bestaunt das Wunderwerk.",
        opts: [
            { 
                t: "Behaupten, es sei eine IoT-Lösung gewesen", 
                m: 5, l: 0, a: 10, b: 5, 
                rep: { "Dr. Wichtig": -5 },
                r: "Du redest von Sensoren und WLAN-Bewässerung. Boss schaut verwirrt auf den Topf und fordert einen technischen Bericht. Ein dummer Fehler." 
            },
            { 
                t: "Bescheiden den Ruhm einstreichen", 
                rep: { "Dr. Wichtig": 10 },
                m: 10, l: 0, a: -5, b: -5, 
                r: "Du gibst an, einen 'grünen Daumen' zu besitzen. Der Chef wirkt ehrlich beeindruckt - Leute, die freiwillig Verantwortung übernehmen, sind hier selten." 
            }
        ]
    },
    {
        id: "sq_plant_2c",
        kind: "text",
        title: "Totholz",
        reqStory: "path_plant_ignore",
        text: "Der Ficus ist komplett vertrocknet. Traurig steht der kahle Stamm im Flur. Egon ist dabei, ihn wütend aus dem Topf zu reißen.",
        opts: [
            { 
                t: "Egon Hilfe anbieten", 
                loot: "screw",
                rep: { "Egon": 5 },
                m: 10, l: -5, a: -5, b: 0, 
                r: "Du drückst mit auf den Topf. Egon schenkt dir aus Dankbarkeit ein Paar übrige Schrauben. Pflanzenleid bringt Werkzeug." 
            },
            { 
                t: "Eine Schweigeminute einlegen", 
                m: 5, l: 0, a: 5, b: 0, 
                rep: { "Egon": -5 },
                r: "Egon starrt dich fassungslos an. Dein Zynismus kommt bei einfachen Handwerkern selten gut an." 
            }
        ]
    },

    // CHAIN 2: the chair
    {
        id: "sq_furniture_1",
        kind: "text",
        title: "Büro-Mobiliar-Krieg",
        text: "Du kommst aus dem Meeting zurück und dein sündhaft teurer, ergonomischer 1000-Euro-Bürostuhl ist weg! Stattdessen steht da ein knarrender, zerschlissener Holzstuhl aus den 90ern.",
        opts: [
            { 
                t: "Auf dem ungemütlichen Holzstuhl leiden", 
                next: "path_chair_suffer", 
                m: 5, l: -10, a: -10, b: 0, 
                r: "Dein Rücken schmerzt ab der ersten Minute. Aber du bewahrst dir deine moralische Überlegenheit." 
            },
            { 
                t: "Kevin losschicken, um den Dieb zu finden", 
                next: "path_chair_kevin", 
                m: 5, l: 0, a: 5, b: 0, 
                rep: { "Kevin": -5 },
                r: "Du bezeichnest es als 'Sonder-Task zur Asset Recovery'. Kevin seufzt und zieht als Sündenbock los." 
            },
            { 
                t: "Einen Stuhl aus dem Marketing klauen", 
                next: "path_chair_steal", 
                m: 10, l: 5, a: -5, b: 5, 
                r: "Du ziehst dir einen fremden Luxus-Stuhl aus dem Großraumbüro. Das Problem ist nicht gelöst, aber verschoben." 
            }
        ]
    },
    {
        id: "sq_chair_2a",
        kind: "text",
        title: "Stolzer Dieb",
        reqStory: "path_chair_steal",
        text: "Das Marketing-Team hat bemerkt, dass ihr bester Stuhl fehlt. Sie durchsuchen die Büros und stehen schließlich kopfschüttelnd in deiner Tür.",
        opts: [
            { 
                t: "Schuld von sich weisen und weinen", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "Du behauptest tränenerstickt, HR hätte dir den Stuhl wegen chronischer Schmerzen gegeben. Sie weichen unsicher zurück." 
            },
            { 
                t: "Bestechung mit Schokolade", 
                req: "chocolate", 
                m: 15, l: -5, a: -10, b: 0, 
                r: "Du bestichst das Marketing mit Zucker. Sie nehmen die Schokolade und lassen dir den Stuhl. Win-Win." 
            }
        ]
    },
    {
        id: "sq_chair_2b",
        kind: "text",
        title: "Der Krumme",
        reqStory: "path_chair_suffer",
        text: "Dein Rücken schmerzt extrem. Du bewegst dich im 45-Grad-Winkel durch den Flur. Der Chef kommt dir entgegen.",
        opts: [
            { 
                t: "Die Märtyrer-Nummer durchziehen", 
                rep: { "Dr. Wichtig": 10 },
                m: 5, l: 0, a: -10, b: -10, 
                r: "Du stöhnst theatralisch und erzählst von deinem Einsatz für das Unternehmen trotz geklauten Equipments. Chef ist beeindruckt." 
            },
            { 
                t: "Nach einem teureren Stuhl fragen", 
                rep: { "Dr. Wichtig": -5 },
                m: 2, l: 0, a: 5, b: 10, 
                r: "Er lacht herzlich. 'Guter Witz, Müller!', sagt er und geht. Dein Leiden wurde null respektiert." 
            }
        ]
    },
    {
        id: "sq_chair_2c",
        char: "Kevin",
        kind: "text",
        title: "Kevins Ermittlungen",
        reqStory: "path_chair_kevin",
        text: "Kevin kommt triumphierend zurück. Er hat den originalen Stuhl im Pausenraum gefunden, wo Markus ihn offenbar als Fußablage benutzt.",
        opts: [
            { 
                t: "Markus direkt anschnauzen", 
                rep: { "Markus": -10 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "Du schreist Markus im Flur vor allen Leuten an. Der Stuhl ist zurück, aber du hast dir einen neuen Feind gemacht." 
            },
            { 
                t: "Kevin loben, ohne Taten folgen zu lassen", 
                rep: { "Kevin": 5, "Markus": -5 },
                m: 10, l: -5, a: -5, b: 0, 
                r: "Du holst dir deinen Stuhl mit starrem Blick von Markus zurück. Kevin kriegt ein aufmunterndes High-Five." 
            }
        ]
    },

    // CHAIN 3: Thermostat
    {
        id: "sq_temp_1",
        kind: "text",
        title: "Krieg der Knöpfe",
        text: "Jemand hat das Thermostat im Serverraum-Vorraum auf kuschelige 26 Grad gestellt. Die Server lüften lautstark, und dir rinnt der Schweiß. Gabi liebt die Wärme.",
        opts: [
            { 
                t: "Gabi eine Standpauke halten", 
                rep: { "Gabi": -10 },
                next: "path_temp_lecture", 
                m: 10, l: 0, a: 10, b: 0, 
                r: "Du erklärst ihr lautstark den Unterschied zwischen 'Wohnzimmer' und 'IT-Hardware'. Sie verschränkt trotzig die Arme." 
            },
            { 
                t: "Thermostat mit Tape überkleben", 
                req: "tape", 
                next: "path_temp_tape", 
                m: 10, l: 10, a: -10, b: -5, 
                r: "Ein mächtiges Stück Panzertape sichert deine Wunschtemperatur. Absolute Dominanz." 
            },
            { 
                t: "Heimlich auf 16 Grad runterkühlen", 
                next: "path_temp_freeze", 
                m: 5, l: -5, a: -5, b: 0, 
                r: "Du machst es zur Eishöhle. Die Server atmen leise auf, du wischst dir den Schweiß aus der Stirn." 
            }
        ]
    },
    {
        id: "sq_temp_2a",
        kind: "text",
        title: "Frostbeulen",
        reqStory: "path_temp_freeze",
        text: "Gabi sitzt mit Winterjacke und Schal an ihrem Platz. Sie schnieft. Ihr Blick macht dich persönlich für den Winter verantwortlich.",
        opts: [
            { 
                t: "Einen heißen Kaffee spendieren", 
                rep: { "Gabi": 10 },
                m: 15, l: 0, a: -10, b: 0, 
                r: "Diplomatie rettet den Tag. Du gibst ihr Kaffee als Frostschutz. Milde gestimmt." 
            },
            { 
                t: "Eiskalt ignorieren", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Wer friert, stört dich nicht beim Arbeiten. Reine IT-Effizienz." 
            }
        ]
    },
    {
        id: "sq_temp_2b",
        kind: "text",
        title: "Rache der Sekretärin",
        reqStory: "path_temp_lecture",
        text: "Deine Standpauke hat Konsequenzen. Gabi hat sämtliche eingehende Anrufe von schwierigen Kunden kommentarlos direkt auf dein Telefon durchgestellt.",
        opts: [
            { 
                t: "Kabel einfach rausziehen", 
                m: 10, l: 5, a: 0, b: 10, 
                r: "Kein Telefon, keine Probleme. Die Kunden hängen im Nirvana. Später droht Ärger, aber jetzt hast du Ruhe." 
            },
            { 
                t: "Jeden Kunden an Kevins Apparat weiterleiten", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Azubis müssen abgehärtet werden. Kevin weint leise an seinem Schreibtisch." 
            }
        ]
    },
    {
        id: "sq_temp_2c",
        kind: "text",
        title: "Das Siegel der IT",
        reqStory: "path_temp_tape",
        text: "Hausmeister Egon starrt auf das mit Tape versiegelte Thermostat. 'Ist das Vorschrift nach ISO-9001?'",
        opts: [
            { 
                t: "Souverän mit 'Ja, IT-Sicherheit' antworten", 
                rep: { "Egon": 5 },
                m: 10, l: 0, a: -10, b: -5, 
                r: "Egon nickt bedächtig und macht sich eine Notiz. Der Mann respektiert Vorschriften, auch wenn sie erfunden sind." 
            },
            { 
                t: "Zugeben, dass es Schikane ist", 
                rep: { "Egon": -5 },
                m: 2, l: 0, a: 5, b: 5, 
                r: "Er zieht das Tape ab. 'Kindergarten', grummelt er. Dein Meisterwerk ist zerstört." 
            }
        ]
    },

    // CHAIN 4: the locked cubicle
    {
        id: "sq_wc_1",
        kind: "text",
        title: "Stilles Örtchen",
        text: "Auf der Toilette ist die einzige Kabine seit 45 Minuten verschlossen. Es riecht verdächtig nach Handyspielen und entspannter Ignoranz.",
        opts: [
            { 
                t: "Lautstark anklopfen und nerven", 
                next: "path_toilet_knock", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du trommelst wie verrückt gegen die Tür. Ein genervtes Stöhnen ertönt. Die Zeit des Friedens ist vorbei." 
            },
            { 
                t: "Zur HR-Besucher-Toilette ausweichen", 
                next: "path_toilet_hr", 
                m: 10, l: -5, a: -5, b: 0, 
                r: "Du gehst das Risiko ein und nutzt die weicheingekleidete Premium-Toilette des Vorstands." 
            },
            { 
                t: "Licht heimlich ausschalten", 
                next: "path_toilet_dark", 
                m: 5, l: 10, a: -5, b: 5, 
                r: "Du drückst den Schalter und bist sofort weg. Absolute Dunkelheit für den Handy-Gamer. Ziemlich asozial, aber effektiv." 
            }
        ]
    },
    {
        id: "sq_wc_2a",
        kind: "text",
        title: "Der Kollege enthüllt",
        reqStory: "path_toilet_knock",
        text: "Als du das nächste Mal dort vorbeikommst, öffnet sich die Tür. Markus vom Vertrieb kommt mit eingeschlafenen Beinen heraus, das Ladekabel in der Hand.",
        opts: [
            { 
                t: "Ihm verächtlich das Ladekabel entreißen", 
                loot: "cable",
                rep: { "Markus": -10 },
                m: 10, l: -5, a: 10, b: 0, 
                r: "Du entreißt ihm sein Kabel als Pfand. Markus humpelt wütend davon." 
            },
            { 
                t: "Es dem Chef weitersagen", 
                rep: { "Dr. Wichtig": 5, "Markus": -10 },
                m: 5, l: 0, a: -5, b: -5, 
                r: "Der Chef ist begeistert von deiner Denunziation. Markus bekommt extreme Zielvorgaben aufgedrückt." 
            }
        ]
    },
    {
        id: "sq_wc_2b",
        kind: "text",
        title: "Premium-Ärger",
        reqStory: "path_toilet_hr",
        text: "Du wurdest auf der HR-Toilette erwischt! Frau Elster pflaumt dich an, dass diese Anlagen nur für Gäste und das C-Level vorgesehen sind.",
        opts: [
            { 
                t: "Beruhigend eine Tupper-Schokolade anbieten", 
                rep: { "Frau Elster": 10 },
                req: "chocolate", 
                m: 15, l: -10, a: -10, b: 0, 
                r: "Die Schokolade glättet die Wogen perfekt. Sie lacht und sagt: 'Ausnahmsweise, Müller!'" 
            },
            { 
                t: "'Ein technischer Notfall!'", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "Sie glaubt dir kein Wort. Eine Ermahnung wandert in die Personalakte." 
            }
        ]
    },
    {
        id: "sq_toilet_2c",
        kind: "text",
        title: "Blinde Angst",
        reqStory: "path_toilet_dark",
        text: "Durch deinen Licht-Ausschalt-Trick stolperte Kevin weinend und panisch aus der Kabine in einen Mülleimer. Er weigert sich heute den Flur zu putzen.",
        opts: [
            { 
                t: "Das schlechte Gewissen verbergen", 
                m: 10, l: 5, a: -5, b: 0, 
                r: "Du behältst das Geheimnis stumm für dich. Kevin lernt, dass das Leben hart ist." 
            },
            { 
                t: "Kevin mitleidig einen Donut geben", 
                req: "donut", 
                rep: { "Kevin": 10 },
                m: 15, l: -5, a: -10, b: 0, 
                r: "Du erkaufst dir Vergebung. Kevin strahlt. 'Sie sind der beste Kollege!' Die Ironie ist greifbar." 
            }
        ]
    },

    // CHAIN 5: the toner mafia
    {
        id: "sq_toner_1",
        kind: "text",
        title: "Toner-Knappheit",
        text: "Der große Abteilungsdrucker heult, weil das Magenta leer ist. Es gibt nur noch eine Ersatzkartusche, und das Controlling will diese Woche keine neue bestellen.",
        opts: [
            { 
                t: "Den Drucker auf Schwarz-Weiß forcieren", 
                next: "path_printer_bw", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "Du hackst die Systemsteuerung. Ab heute wird alles in tristem Grau gedruckt. Effizienz." 
            },
            { 
                t: "Einfach heimlich tauschen", 
                next: "path_printer_swap", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du nimmst dir die Kartusche, fixierst dein eigenes Problem und ignorierst den Rest." 
            },
            { 
                t: "Kartusche in deinem Büro bunkern", 
                next: "path_printer_hoard", 
                m: 10, l: 10, a: -10, b: 0, 
                r: "Du klemmst dir das schwere Paket unter den Arm und lagerst es im dunklen IT-Schrank. Wer drucken will, muss betteln." 
            }
        ]
    },
    {
        id: "sq_toner_2a",
        kind: "text",
        title: "Leere Kartusche",
        reqStory: "path_printer_swap",
        text: "Die alte, leere Kartusche steht noch neben dem Drucker herum. Jemand ist voll reingetreten und hat Magenta-Staub im ganzen Flur verteilt.",
        opts: [
            { 
                t: "Flucht ins Server-Exil", 
                m: 5, l: 0, a: -5, b: 5, 
                r: "Du machst dich unsichtbar. Es ist egal, wer den Staub beseitigt." 
            },
            { 
                t: "Egon alarmieren", 
                rep: { "Egon": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Egon bekommt fast einen Herzkasper, als er die Sauerei sieht. Er flucht auf seine Besuchszeiten." 
            }
        ]
    },
    {
        id: "sq_toner_2b",
        kind: "text",
        title: "Betteln um Farben",
        reqStory: "path_printer_hoard",
        text: "Marketing ist verzweifelt. Sie brauchen Farbe für den Pitch. Sie stehen vor deiner Bürotür und bieten alles, um einen Toner zu kriegen.",
        opts: [
            { 
                t: "Toner verweigern", 
                m: 5, l: 5, a: 10, b: 10, 
                r: "Du beharrst darauf, ihn nicht zu haben. Der Pitch vom Marketing sieht furchtbar aus, der Chef tobt." 
            },
            { 
                t: "Den Toner für Ruhe hergeben", 
                m: 15, l: -5, a: -10, b: -5, 
                r: "Sie bedanken sich unter Tränen. Du bist der König des Bürostoffs." 
            }
        ]
    },
    {
        id: "sq_toner_2c",
        kind: "text",
        title: "Tristesse in Schwarz-Weiß",
        reqStory: "path_printer_bw",
        text: "Der Chef ist absolut außer sich, weil seine Jahresbilanz-Charts komplett grau in 50 Shades gedruckt wurden. 'Wer war das?!'",
        opts: [
            { 
                t: "Es auf einen Treiber-Bug schieben", 
                m: 10, l: 0, a: -5, b: 5, 
                r: "Mit großen Worten über 'Windows Update 40H' glättest du die Wogen. Reine Täuschung." 
            },
            { 
                t: "'Einsparungsmaßnahme!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "Sich beim Chef mit Einsparungen wichtig tun, klappt nie. Deine Boni sind passé." 
            }
        ]
    },
// CHAIN 6: the mysterious cake
    {
        id: "sq_bday_1",
        kind: "text",
        title: "Kuchen-Falle?",
        text: "Im Empfangsbereich steht ein gigantischer Kuchen mit rosa Zuckerguss. Kein Zettel, kein Hinweis. Gabi starrt ihn misstrauisch an: 'Ist der sicher?'",
        opts: [
            { 
                t: "Gesundheitsbedenken äußern", 
                next: "path_cake_panic", 
                m: 5, l: 0, a: 5, b: 5, 
                r: "Du flüsterst Gabi zu, dass es sich um Industriespionage der Konkurrenz handeln könnte. Sie wird kreidebleich." 
            },
            { 
                t: "Den Kuchen heimlich in Tupperdosen entsorgen", 
                loot: "donut", 
                next: "path_cake_hide", 
                m: 5, l: 5, a: 5, b: 0, 
                r: "Du räumst ihn feige in den Müll, um Panik zu vermeiden. Ein kleines Stück nimmst du als Loot mit." 
            },
            { 
                t: "Sich todesmutig ein Stück abschneiden", 
                next: "path_cake_eat", 
                m: 10, l: 5, a: -10, b: 0, 
                r: "Du nimmst ein massives Stück. Schmeckt nach Erdbeer und Pappe. Aber Zucker ist Zucker." 
            }
        ]
    },
    {
        id: "sq_bday_2a",
        kind: "text",
        title: "Überraschung",
        reqStory: "path_cake_eat",
        text: "Eine Stunde später tanzt der gesamte Vertrieb im Kreis. Der Kuchen war anscheinend 'Spezial-Gebäck' von Jürgens Amsterdam-Urlaub.",
        opts: [
            { 
                t: "Sich panisch an HR wenden", 
                rep: { "Frau Elster": 5, "Markus": -10 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Frau Elster riecht den Braten und sperrt den Vertrieb ein. Du bist der Verräter der Freude." 
            },
            { 
                t: "Mitfeiern und tanzen", 
                rep: { "Markus": 5 },
                m: 20, l: -15, a: -10, b: 5, 
                r: "Du lachst hysterisch mit. Keine Tickets mehr heute, alles leuchtet in bunten Farben." 
            }
        ]
    },
    {
        id: "sq_bday_2b",
        char: "Gabi",
        kind: "text",
        title: "Gabis Panik",
        reqStory: "path_cake_panic",
        text: "Gabi hat den Sicherheitsdienst gerufen. Zwei schlecht gelaunte Wachmänner haben den Kuchen wie eine Bombe untersucht und weggeworfen.",
        opts: [
            { 
                t: "Gabi zu ihrer Wachsamkeit gratulieren", 
                rep: { "Gabi": 5 },
                m: 10, l: 0, a: -5, b: 0, 
                r: "Sie plustert sich stolz auf. Du bist auf der guten Seite der Rezeption." 
            },
            { 
                t: "Den Einsatz zynisch kommentieren", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Gabi nimmt dir das übel. 'Vorsicht ist besser als Nachsicht, Herr Müller!'" 
            }
        ]
    },
    {
        id: "sq_bday_2c",
        kind: "text",
        title: "Das Geburtstagskind",
        reqStory: "path_cake_hide",
        text: "Boss Dr. Wichtig tobt durch die Gänge. 'Wer hat meinen laktosefreien Veggie-Kuchen zum 50. weggeworfen?!'",
        opts: [
            { 
                t: "Zugeben, dass es Hygiene-Gründe hatte", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "Zugeben ist bei Management-Themen gefährlich. Der Chef hasst dich inständig für deine Dreistigkeit." 
            },
            { 
                t: "Kevin war's!", 
                rep: { "Dr. Wichtig": 10, "Kevin": -10 },
                m: 5, l: 0, a: 0, b: -5, 
                r: "Wieder muss Kevin herhalten. Der Boss brüllt den armen Kerl an, und du bist fein raus." 
            }
        ]
    },

    // CHAIN 7: the burning waste basket
    {
        id: "sq_smoke_1",
        kind: "text",
        title: "Brenzlige Situation",
        text: "Aus dem Mülleimer neben deinem Schreibtisch steigt leichter Qualm auf. Jemand hat wohl eine noch glimmende Kippe reingeworfen.",
        opts: [
            { 
                t: "Feuerlöscher draufhalten", 
                next: "path_fire_extinguisher", 
                m: 5, l: -5, a: 5, b: 5, 
                r: "PSSSHH! Das ganze Büro ist in eine weiße Pulverwolke gehüllt. Das Feuer ist aus, aber alle husten." 
            },
            { 
                t: "Wasserflasche drüber kippen", 
                next: "path_fire_water", 
                m: 10, l: -5, a: -5, b: 0, 
                r: "Lutschpuff! Es zischt und riecht eklig nach verbranntem Papier, aber Gefahr gebannt." 
            },
            { 
                t: "Kevin anweisen, das Ding rauszutragen", 
                rep: { "Kevin": -5 },
                next: "path_fire_kevin", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Kevin trägt den kokelnden Eimer wie eine Bombe durch den Flur. Du verschließt schnell deine Tür." 
            }
        ]
    },
    {
        id: "sq_smoke_2a",
        kind: "text",
        title: "Wintergewitter",
        reqStory: "path_fire_extinguisher",
        text: "Der Chef kommt niesend ins Büro. Alles ist weiß bestäubt. 'MÜLLER! Warum sieht es hier aus wie nach einem Schneesturm im August?!'",
        opts: [
            { 
                t: "Ich habe uns alle gerettet!", 
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: 0, a: -5, b: -5, 
                r: "Heldentum zieht immer. Wichtig klopft dir staubig auf die Schulter." 
            },
            { 
                t: "Es war eine Brandschutz-Übung!", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "Er ist wenig begeistert. Du darfst danach selbst den Staub wischen." 
            }
        ]
    },
    {
        id: "sq_smoke_2b",
        kind: "text",
        title: "Der Asche-Geruch",
        reqStory: "path_fire_water",
        text: "Es riecht penetrant nach kaltem Lagerfeuer im Flur. Kollegen schauen herüber, als wärst du ein marodierender Pfadfinder.",
        opts: [
            { 
                t: "Stolz erzählen, dass du das Feuer bekämpft hast", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Man akzeptiert deinen Heldentat-Bericht, auch wenn es widerlich riecht." 
            },
            { 
                t: "Einen Ventilator aufstellen", 
                m: 10, l: 5, a: -10, b: 0, 
                r: "Gute Luftbewegung verschafft Erleichterung für die Nase und Gemüt." 
            }
        ]
    },
    {
        id: "sq_smoke_2c",
        char: "Kevin",
        kind: "text",
        title: "Kevins Heldentat",
        reqStory: "path_fire_kevin",
        text: "Kevin hat den qualmenden Mülleimer stolz bis nach draußen gebracht. Jetzt steht er im Intranet-Newsletter als 'Mitarbeiter des Monats'.",
        opts: [
            { 
                t: "Ihm den Ruhm gönnen", 
                rep: { "Kevin": 5 },
                m: 15, l: -5, a: -5, b: 0, 
                r: "Kevin ist selig. Manchmal tut Güte gar nicht so weh." 
            },
            { 
                t: "'Das war deine Anweisung!'", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "Du nimmst ihm den Titel weg. Kevin stürzt in eine tiefe Depression." 
            }
        ]
    },

    // CHAIN 8: the vanished parcel
    {
        id: "sq_delivery_1",
        char: "Egon",
        kind: "text",
        title: "Paket Diebstahl",
        text: "Deine private Amazon-Bestellung (teure Noise-Cancelling Headphones) wurde angeblich von 'Egon' entgegengenommen. Aber Egon schwört, dass er nichts hat.",
        opts: [
            { 
                t: "Die Postfiliale anrufen", 
                next: "path_delivery_call", 
                m: 10, l: -5, a: -5, b: 0, 
                r: "Du wählst die Hotline und landest in der Warteschleife. 'Für Elise', in Endlosschleife, dazwischen eine Stimme, die deine Position nennt: elf. Ein Stück später: elf. Deine Lebenszeit verrinnt."
            },
            { 
                t: "Die Flure nach Kartons absuchen", 
                loot: "cable",
                next: "path_delivery_search", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Kein Paket in Sicht. Aber hey, du findest ein vergessenes hochwertiges Videokabel unter einem Tisch im HR!" 
            },
            { 
                t: "Egon lauthals der Lüge bezichtigen", 
                rep: { "Egon": -10 },
                next: "path_delivery_egon", 
                m: 5, l: 0, a: 10, b: 5, 
                r: "Egon wird stinksauer und schmeißt dich aus seinem Kabuff. Der Konflikt eskaliert." 
            }
        ]
    },
    {
        id: "sq_delivery_2a",
        char: "Egon",
        kind: "text",
        title: "Egons Groll",
        reqStory: "path_delivery_egon",
        text: "Egon ist am Kochen. Im Vorbeigehen lässt er dich wissen, dass die IT ab sofort 'ganz unten auf der Liste' steht. Er verweigert jede Reparatur für dich.",
        opts: [
            { 
                t: "Stur bleiben", 
                rep: { "Egon": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du musst kaputte Glühbirnen im Büro ab sofort selber wechseln." 
            },
            { 
                t: "Reumütig eine Schokolade bringen", 
                req: "chocolate", 
                rep: { "Egon": 10 },
                m: 15, l: -5, a: -10, b: 0, 
                r: "Du entschuldigst dich. Egon nimmt die Nervennahrung knurrend an." 
            }
        ]
    },
    {
        id: "sq_delivery_2b",
        kind: "text",
        title: "Telekom Trance",
        reqStory: "path_delivery_call",
        text: "Nach 45 Minuten 'Für Elise' als Wartemusik meldet sich ein verwirrter Mitarbeiter. Das Paket wurde dem Post-Boy 'Kevin' übergeben, nicht Egon.",
        opts: [
            { 
                t: "Einfach ruhig nachfragen", 
                rep: { "Kevin": 5 },
                m: 15, l: 0, a: -5, b: 0, 
                r: "Er wollte es dir nach seiner Mittagspause bringen. Erledigt, ohne Groll." 
            },
            { 
                t: "Kevin anbrüllen", 
                rep: { "Kevin": -10 },
                m: 10, l: 0, a: 5, b: 0, 
                r: "Kevin schiebt zitternd das Paket unter seinem Tisch hervor. Du entreißt es ihm wütend." 
            }
        ]
    },
    {
        id: "sq_delivery_2c",
        kind: "text",
        title: "Der Karton-Berg",
        reqStory: "path_delivery_search",
        text: "Deine Suche im HR-Bereich war verdächtig. Frau Elster ermahnt dich: 'Die Flure sind kein Privat-Detektivbüro, Müller!'",
        opts: [
            { 
                t: "'Mein Eigentum!'", 
                rep: { "Frau Elster": -10 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "Sie verfasst eine sehr wütende Aktennotiz über dich. Nicht gut." 
            },
            { 
                t: "Sofort kapitulieren", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: -5, b: -5, 
                r: "Demut heilt jede HR-Wunde. Du murmelst Entschuldigungen und gehst." 
            }
        ]
    },

    // CHAIN 9: the cable tangle
    {
        id: "sq_cable_1",
        kind: "text",
        title: "Das Spaghetti-Monster",
        text: "Der Monitor soll nur umgesteckt werden, aber unter deinem Tisch sieht es aus, als hätte jemand Spaghettinester geflochten. Hunderte Kabel kreuzen sich im Chaos.",
        opts: [
            { 
                t: "Kevin unter den Tisch befehlen", 
                rep: { "Kevin": -5 },
                next: "path_cable_kevin", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du lässt Kevin in den Abgrund kriechen. Er flucht leise, während du genüsslich zusiehst." 
            },
            { 
                t: "Einfach fest am obersten Kabel ziehen", 
                next: "path_cable_pull", 
                m: 5, l: -5, a: 5, b: 5, 
                r: "Ein gewagter Ruck. Ein lauter Knall. Irgendein Gerät ist gerade ausgefallen. Mutig, aber töricht." 
            },
            { 
                t: "Mit Schrauben und Kabelbindern Ordnung schaffen", 
                req: "screw", 
                next: "path_cable_order", 
                m: 15, l: -10, a: -10, b: -5, 
                r: "Du investierst eine halbe Stunde Schweiß. Danach sieht es perfekt geordnet aus. Die reine IT-Ästhetik. (Item verschraubt)" 
            }
        ]
    },
    {
        id: "sq_cable_2a",
        kind: "text",
        title: "Stromausfall",
        reqStory: "path_cable_pull",
        text: "Dein 'Ruck' hat anscheinend die Unterbrechungsfreie Stromversorgung deines Chefs vom Netz genommen. Sein Rechner ist aus, er rennt wütend durch den Flur.",
        opts: [
            { 
                t: "Einen DDoS-Angriff von außen vorschieben", 
                rep: { "Dr. Wichtig": -5 },
                m: 10, l: 5, a: 0, b: 10, 
                r: "Der Boss fordert eine extreme Sicherheitsüberprüfung, aber er merkt die Kabel-Lüge nicht. Puh." 
            },
            { 
                t: "Leise weinen und zitternd gestehen", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 15, 
                r: "Er lacht grausam und erteilt dir eine Rüge. Deine Schwäche widert ihn an." 
            }
        ]
    },
    {
        id: "sq_cable_2b",
        kind: "text",
        title: "Sauberkeits-Inspektion",
        reqStory: "path_cable_order",
        text: "Egon stolpert ins Büro und sieht die Perfektion unter deinem Tisch. 'Sagenhaft... das ist... Kabel-Poesie!'",
        opts: [
            { 
                t: "Egon belehren, dass er das so machen sollte", 
                rep: { "Egon": -5 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "Dein Hochmut treibt Egon zur Raserei. Er verlässt wütend das Büro." 
            },
            { 
                t: "Bescheiden den Kopf senken", 
                rep: { "Egon": 10 },
                m: 15, l: 0, a: -5, b: 0, 
                r: "Egon klopft dir gerührt auf die Schultern. Du bist sein neuer Lieblingsmann in der Firma." 
            }
        ]
    },
    {
        id: "sq_cable_2c",
        char: "Kevin",
        kind: "text",
        title: "Kevins Trauma in der Dunkelheit",
        reqStory: "path_cable_kevin",
        text: "Kevin hat eine Stauballergie bekommen und niesst im Minutentakt. Er fordert Urlaub.",
        opts: [
            { 
                t: "Ihm großzügig frei geben", 
                rep: { "Kevin": 10 },
                m: 10, l: 0, a: -10, b: 0, 
                r: "Du agierst zur Abwechslung wie ein echter Mentor. Er ist dir zutiefst dankbar." 
            },
            { 
                t: "Zynisch antworten: 'Gesundheit!'", 
                rep: { "Kevin": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Er wünscht dich zur Hölle und niest dir auf die Tastatur." 
            }
        ]
    },

    // CHAIN 10: the window war
    {
        id: "sq_window_1",
        kind: "text",
        title: "Sturmflut im Büro",
        text: "Frau Elster hat das Flurfenster komplett aufgerissen. Es ist Dezember. Der eiskalte Wind weht deine Notizen vom Tisch.",
        opts: [
            { 
                t: "Das Fenster rabiat zuknallen", 
                next: "path_window_close", 
                m: 5, l: 0, a: 10, b: 0, 
                rep: { "Frau Elster": -5 },
                r: "PENG! Das Glas klirrt. Frau Elster dreht sich empört um. Du hast das Fenster-Duell gewonnen." 
            },
            { 
                t: "Leiden und dicke Jacke anziehen", 
                next: "path_window_suffer", 
                m: 5, l: -5, a: -5, b: 0, 
                r: "Mit Mütze und Schal am Schreibtisch wirkst du wie ein Polarforscher, aber du riskierst keinen HR-Krieg." 
            },
            { 
                t: "Als Gegenmaßnahme die Heizung aufdrehen", 
                next: "path_window_heat", 
                m: 10, l: 5, a: 5, b: 5, 
                r: "Du stellst das Heizungsventil auf 5. Klimawandel leicht gemacht im eigenen Büro." 
            }
        ]
    },
    {
        id: "sq_window_2a",
        kind: "text",
        title: "Kriegserklärung von HR",
        reqStory: "path_window_close",
        text: "Frau Elster hat dein Büro als Strafmaßnahme für das 'Zuknallen' komplett von der Kaffee-Bestellung ausgeschlossen.",
        opts: [
            { 
                t: "Wütend protestieren", 
                rep: { "Frau Elster": -5 },
                m: 2, l: 0, a: 10, b: 5, 
                r: "Sie lässt sich nicht beirren. Dann musst du eben Leitungswasser trinken." 
            },
            { 
                t: "Einen Donut zur Versöhnung anbieten", 
                req: "donut", 
                rep: { "Frau Elster": 10 },
                m: 15, l: -5, a: -10, b: 0, 
                r: "Der Zucker bricht ihren Zorn. Du stehst wieder auf der Kaffeeliste." 
            }
        ]
    },
    {
        id: "sq_window_2b",
        kind: "text",
        title: "Schnee im Serverraum",
        reqStory: "path_window_suffer",
        text: "Deine Passivität führt dazu, dass auch Flocken ins Büro wehen. Der Chef lacht laut über dein Polarforscher-Outfit.",
        opts: [
            { 
                t: "'Ist ein Survival-Training!'", 
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: 5, a: -5, b: -5, 
                r: "Er lacht noch lauter und nimmt den Satz mit: Im nächsten Meeting stellt er dich als 'unseren Polarforscher' vor. Die Flocken wehen weiter herein, aber der Chef lacht mit dir. Solange es lustig bleibt."
            },
            { 
                t: "Ihm pampig kommen", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 15, 
                r: "Er brüllt zurück und verbietet Winterjacken, um den 'Dresscode' zu wahren. Idiotisch." 
            }
        ]
    },
    {
        id: "sq_window_2c",
        kind: "text",
        title: "Hitzschlag",
        reqStory: "path_window_heat",
        text: "Egon kriegt einen Wutanfall, als er deine auf Anschlag gedrehten Heizkörper bemerkt. 'Wollen Sie uns in den Ruin treiben?!'",
        opts: [
            { 
                t: "Hausmeisterliche Empörung ignorieren", 
                rep: { "Egon": -10 },
                m: 2, l: 0, a: 5, b: 5, 
                r: "Du schickst ihn weg. Er dreht daraufhin den Hauptwasserhahn aus Rache zu." 
            },
            { 
                t: "Eine Lüge erfinden: 'Feuchtigkeit im System!'", 
                m: 10, l: 0, a: 5, b: 0, 
                r: "Er kratzt sich am Kopf und kauft dir die schwachsinnige Notlüge zähneknirschend ab." 
            }
        ]
    },

    {
        id: "sq_meta_donation",
        kind: "text",
        webOnly: true, // pointless in the desktop build - the player already owns it
        title: "Inception auf Steam",
        text: "Du prokrastinierst in einer ruhigen Minute auf Steam und stöberst durch die Neuerscheinungen. Moment mal... da gibt es ein Indie-Spiel namens 'Layer8Problem'. Der SysAdmin auf den Screenshots sieht dir verdammt ähnlich! Und die Feature-Liste liest sich 1:1 wie ein Auszug aus deinem täglichen Wahnsinn. Es wirkt erschreckend echt, als hätte jemand eine Sitcom aus deinem Leid gemacht.",
        opts: [
            { 
                t: "'Das Spiel ist eh total unrealistisch!'", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du schreibst einen zynischen Kommentar ins Forum: 'Kein Chef der Welt würde Laufbänder im Serverraum fordern!' ... Dann drehst du dich um und siehst Dr. Wichtig mit einem Maßband im Flur stehen. Verdammt."
            },
            { 
                t: "Shut up and take my money! - auf Steam ansehen", 
                m: 2, l: 5, a: 0, b: 10, 
                r: "ZACK! Dr. Wichtig steht plötzlich hinter dir. 'Müller! Bezahle ich Sie fürs Spielen?!' Du klickst das Fenster panisch zu, hast dir die Shop-Seite aber noch heimlich gemerkt. Falls du das Projekt unterstützen willst: Die Steam-Version mit Cloud-Speicherstand und Erfolgen findest du unter https://store.steampowered.com/app/4487580/ - über eine Bewertung freue ich mich sehr."
            },
            { 
                t: "'Ich erlebe das jeden Tag, warum sollte ich es spielen?'", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Absolut verständlich. Warum sollte man Geld ausgeben, um sich von digitalen Kollegen nerven zu lassen, wenn die echten Kollegen das völlig kostenlos machen? Du schließt den Tab kopfschüttelnd."
            }
        ]
    },

    {
    id: "sq_moving_box",
    kind: "text",
    title: "Der Karton",
    text: "Auf dem Flur steht seit Monaten ein Umzugskarton. Darauf klebt ein vergilbter Zettel: 'NICHT WEGWERFEN — R. Schmidt'.\n\nRüdiger Schmidt hat 2019 gekündigt. Niemand traut sich, den Karton anzufassen. Er ist praktisch ein Denkmal.",
    opts: [
        {
            t: "Den Karton endlich entsorgen.",
            m: 20, l: -10, a: 10, b: 10,
            rep: { "Frau Elster": 5 },
            r: "Du trägst ihn zum Container. Auf halbem Weg kommt Frau Elster vorbei und nickt dir anerkennend zu. Zwei Stunden später steht auf dem Flur ein neuer Karton. Darauf: 'NICHT WEGWERFEN'."
        },
        {
            t: "Kurz reinschauen. Nur ganz kurz.",
            loot: "screw",
            m: 8, l: 5, a: 0, b: 5,
            r: "Zwei Kaffeetassen mit eingetrocknetem Inhalt, ein Aktenordner 'Q3 2018' und ganz unten ein Schraubendreher. Du nimmst den Schraubendreher. Die Tassen lässt du drin, aus Respekt."
        },
        {
            t: "Unter den Ordnern weiterwühlen.",
            loot: "manual",
            m: 15, l: 0, a: 5, b: 5,
            r: "Ganz unten, unter einer Lage Werbekugelschreiber, liegt ein Windows-95-Handbuch. Rüdiger hat auf die erste Seite geschrieben: 'Falls doch nochmal jemand fragt.' Er wusste Bescheid."
        }
    ]
},

    {
    id: "sq_empty_desk",
    kind: "text",
    title: "Der freie Platz",
    text: "Ein Schreibtisch im Großraum steht leer. Bildschirm dunkel, Stuhl ordentlich rangeschoben. Die oberste Schublade ist einen Spalt offen.\n\nDarin: Panzertape, ein USB-Stick und eine Packung Traubenzucker.",
    opts: [
        {
            t: "Das Tape nehmen. Der sitzt hier eh nicht mehr.",
            loot: "tape",
            m: 5, l: 5, a: 0, b: 5,
            r: "Eingesteckt. In dem Moment kommt jemand mit einem Kaffeebecher um die Ecke, setzt sich an genau diesen Schreibtisch und fährt den Rechner hoch. Er war in der Mittagspause. Ihr schaut euch an. Niemand sagt etwas."
        },
        {
            t: "Den unbeschrifteten Stick einstecken.",
            loot: "usb_stick",
            m: 5, l: 5, a: 5, b: 10,
            r: "Ein unbeschrifteter Stick. Könnte ein Boot-Stick sein, könnte auch die private Fotosammlung von jemandem sein. Du steckst ihn ein und beschließt, das nie herauszufinden."
        },
        {
            t: "Schublade zuschieben und weitergehen.",
            m: 3, l: 0, a: -5, b: -5,
            r: "Du schiebst sie zu. Später am Tag hörst du jemanden fluchen, weil sein Tape verschwunden ist. Nicht deins. Zum ersten Mal heute fühlst du dich moralisch überlegen."
        }
    ]
},

/* ============================================================
   ERRAND WAVE (v4.0.0)
   Five walks through the building for Markus, Dr. Wichtig and
   Chantal, who were thin in this pool, plus two mysteries with
   no character attached (Project Phoenix, the copier carton).
   Interlocked with the Egon lore of the other waves. Gates on
   stressball and zip_ties, loot: manual, stressball.
   ============================================================ */

{
    id: "sq_raum_phoenix",
    kind: "text",
    title: "Projekt Phoenix",
    text: "Raum 'Kreativ 2' ist im Buchungssystem seit vier Monaten durchgehend belegt: 'Projekt Phoenix, ganztägig, Serientermin'. Du kommst auf deinem Dienstgang daran vorbei. Der Raum ist leer. Er ist immer leer. Und niemand im ganzen Haus hat je von einem Projekt Phoenix gehört.",
    opts: [
        {
            t: "Die Serienbuchung stornieren",
            next: "path_phoenix_storno",
            m: 10, l: -5, a: 5, b: 0,
            r: "Vier Monate Blockade, beendet mit drei Klicks. Der Raum ist frei und innerhalb einer Stunde dreifach überbucht. Und irgendwo in diesem Gebäude hat soeben jemand bemerkt, dass sein Tarnschild verschwunden ist."
        },
        {
            t: "Den leeren Raum heimlich selbst nutzen",
            next: "path_phoenix_nutzen",
            m: 15, l: 10, a: -10, b: 0,
            r: "Ein dauerhaft gebuchter, dauerhaft leerer Raum ist der ruhigste Ort der Firma. Du erledigst dort ungestört eine Stunde Papierkram in himmlischer Stille. Wer auch immer Phoenix ist: Ihr teilt jetzt ein Versteck, ohne euch zu kennen."
        },
        {
            t: "Gabi fragen, was Phoenix ist",
            rep: { "Gabi": 3 },
            next: "path_phoenix_gabi",
            m: 10, l: 5, a: 0, b: 0,
            r: "Gabi schaut nach links, nach rechts, und senkt die Stimme: 'Frag nicht nach Phoenix. Aber WENN du fragst: Es hat mit dem dritten Stock zu tun. Und mit Herrn Rademacher.' Es gibt keinen Herrn Rademacher in dieser Firma. Nicht mehr."
        }
    ]
},
{
    id: "sq_raum_phoenix_2a",
    kind: "text",
    title: "Der Phönix meldet sich",
    reqStory: "path_phoenix_storno",
    text: "Am nächsten Morgen klebt ein Post-it an deinem Monitor. Saubere Blockschrift: 'Die Buchung war ABSICHT. Sie wissen nicht, was Sie getan haben. - P.' Kein Absender, keine Zeugen, und die Kamera im Flur zeigt exakt in die falsche Richtung. Natürlich tut sie das.",
    opts: [
        {
            t: "Das Post-it demonstrativ ignorieren",
            m: 2, l: 5, a: 0, b: 5,
            r: "Du lässt dich von Schreibwaren nicht einschüchtern. Der Raum bleibt frei. In den folgenden Tagen fallen Kleinigkeiten auf: Dein Bürostuhl ist morgens anders eingestellt. Deine Fenster-Jalousie klemmt. Dein Name im Buchungssystem hat plötzlich einen Tippfehler. Krieg hat viele Formen."
        },
        {
            t: "Im Raum auf der Lauer liegen",
            m: 25, l: 5, a: 10, b: 0,
            r: "Du verbringst deine Mittagspause versteckt hinter dem Flipchart in Kreativ 2. Niemand kommt. Natürlich kommt niemand. Als du entnervt aufgibst und gehst, liegt auf dem Tisch ein zweites Post-it: 'Nett versucht.' Es war vorhin noch nicht da."
        },
        {
            t: "Die Buchung gehorsam wiederherstellen",
            m: 5, l: 10, a: 5, b: 0,
            r: "Du gehorchst einem Post-it. Die Serienbuchung läuft wieder, der Raum ist wieder offiziell belegt und tatsächlich leer, die Ordnung der Dinge ist wiederhergestellt. Am Nachmittag liegt ein Stück eingeschweißter Streuselkuchen auf deiner Tastatur. Phoenix bedankt sich."
        }
    ]
},
{
    id: "sq_raum_phoenix_2b",
    char: "Egon",
    kind: "text",
    title: "Doppelbelegung",
    reqStory: "path_phoenix_nutzen",
    text: "Du sitzt gerade wieder im stillen Phoenix-Raum, da öffnet sich die Tür: Egon. Mit Thermoskanne, Zeitung und der Selbstverständlichkeit eines Mannes, der einen festen Termin hat. Ihr starrt euch an. 'Du', sagt Egon langsam, 'bist nicht Rademacher.'",
    opts: [
        {
            t: "Ihn hochnehmen: 'DAS ist Projekt Phoenix?'",
            rep: { "Egon": -5 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'Vier Monate Serienbuchung für Mittagsschlaf, Egon?' Er faltet die Zeitung, steht auf und geht wortlos. Ab nächster Woche ist der Raum wirklich frei. Dafür 'klemmt' die Heizung in deinem Büro neuerdings auffällig oft, und Egon hat leider gerade nie Zeit."
        },
        {
            t: "Den Raum respektvoll abtreten",
            rep: { "Egon": 3 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Der Mann herrscht seit Jahrzehnten über dieses Gebäude - er hat sich einen ruhigen Raum schlicht verdient. Du packst deine Sachen. An der Tür sagt Egon, ohne aufzublicken: 'Mittwochs bin ich nich da.' Es ist eine Einladung. Die größte, die er zu vergeben hat."
        },
        {
            t: "Ein Schweigeabkommen schließen",
            rep: { "Egon": 5 },
            m: 10, l: 5, a: -5, b: 0,
            r: "Ihr einigt euch ohne viele Worte: Egon behält seine Mittagsruhe, du bekommst den Raum dienstags und donnerstags. Wie er über den Account eines Mannes bucht, der 2016 gegangen ist, fragst du nicht. Manche Verträge funktionieren nur unbefragt."
        }
    ]
},
{
    id: "sq_raum_phoenix_2c",
    kind: "text",
    title: "Herr Rademacher",
    reqStory: "path_phoenix_gabi",
    text: "Du gräbst nach: Rademacher, IT-Leitung bis 2016, dein Vor-Vorgänger. Sein Benutzerkonto ist nie stillgelegt worden. Es bucht Räume. Es hat gültige Zugänge. Und laut Protokoll hat es vor neun Tagen eine Mail beantwortet.",
    opts: [
        {
            t: "Gabi den Fund melden",
            rep: { "Gabi": 5 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Gabi hört zu und wird eine Spur blasser. 'Also doch.' Mehr sagt sie nicht. Auf dem Rückweg fällt dir ein, dass Gabi grundsätzlich alles weiß und grundsätzlich alles erzählt - nur bei diesem einen Thema nicht. Diese Information ist selbst eine Information."
        },
        {
            t: "Das Konto endlich ordnungsgemäß stilllegen",
            m: 15, l: -5, a: 5, b: -5,
            r: "Bei der Stilllegung findest du: 4.213 ungelesene Mails, eine Weiterleitungsregel an eine externe Adresse und einen Kalender voller Serientermine ohne Enddatum. Du beendest alles, dokumentierst sauber und fühlst dich, als hättest du ein Gespenst pensioniert."
        },
        {
            t: "Rademacher eine Mail schreiben",
            m: 5, l: 5, a: 5, b: 0,
            r: "'Sehr geehrter Herr Rademacher, wer nutzt dieses Konto?' Keine Antwort. Den ganzen Tag nicht. Um 17:58 Uhr dann eine automatische Abwesenheitsnotiz: 'Bin im Meeting. Raum Kreativ 2.' Du beschließt, für heute keine weiteren Fragen an das Gebäude zu haben."
        }
    ]
},

{
    id: "sq_gemba_walk",
    kind: "text",
    char: "Dr. Wichtig",
    title: "Der Gemba Walk",
    text: "Dr. Wichtig hat ein Buch gelesen. 'Ich mache heute einen GEMBA WALK, Müller. Japanische Führungsmethode. Ich beobachte die Wertströme. Tun Sie einfach, als wäre ich nicht da.' Er postiert sich einen Meter hinter dir. Mit Klemmbrett. Man hört ihn atmen und in unregelmäßigen Abständen notieren.",
    opts: [
        {
            t: "Eindrucksvolle Fake-Aktivität abziehen",
            next: "path_gemba_show",
            m: 10, l: 10, a: 0, b: -5,
            r: "Du öffnest drei Terminals, lässt beeindruckende Logs durchrauschen und murmelst Dinge wie 'Latenz-Anomalie im Ostcluster'. Es gibt keinen Ostcluster. Dr. Wichtig notiert begeistert. Du hast nichts gearbeitet, aber es sah aus wie die Zukunft."
        },
        {
            t: "Ihn einbinden: 'Wollen Sie mal patchen?'",
            rep: { "Dr. Wichtig": 5 },
            next: "path_gemba_patch",
            m: 15, l: 0, a: 5, b: 0,
            r: "Dr. Wichtig steckt unter deiner Anleitung ein Netzwerkkabel. Es klickt. Er strahlt wie ein Kind am Wasserwerk. 'Ich habe die Infrastruktur BERÜHRT, Müller.' Dieser Satz wird Konsequenzen haben. Gute? Unklar."
        },
        {
            t: "Stressball kneten und ihn ausblenden",
            req: "stressball",
            next: "path_gemba_ball",
            m: 10, l: 5, a: -10, b: 0,
            r: "Der Ball absorbiert, was der Atem hinter dir produziert. Du arbeitest seelenruhig weiter, als wäre der Meter hinter dir unbewohnt. Dr. Wichtig notiert: 'Mitarbeiter wirkt auffällig gelassen.' Auch das wird im Bericht landen."
        },
        {
            t: "Einfach normal weiterarbeiten",
            next: "path_gemba_normal",
            m: 15, l: 0, a: 15, b: -5,
            r: "Du arbeitest unter Beobachtung. Jeder Tastendruck fühlt sich an wie eine Prüfung, jede Fehlermeldung wie ein Geständnis. Nach einer Viertelstunde notiert er etwas auffallend Langes. Du wirst nie erfahren wollen, was."
        }
    ]
},
{
    id: "sq_gemba_walk_2a",
    kind: "text",
    title: "Der Beobachtungsbericht",
    reqStory: "path_gemba_normal",
    text: "Die Rundmail 'Erkenntnisse aus dem Gemba Walk' ist da. Kernbefund zur IT: 'Der Mitarbeiter verbringt geschätzt 40% der Zeit mit dem WARTEN auf Fortschrittsbalken. Vorschlag: schnellere Balken beschaffen.' Der Vorschlag ist ernst gemeint. Der Verteiler ist die ganze Firma.",
    opts: [
        {
            t: "Zustimmen und daraus SSD-Budget machen",
            m: 10, l: 5, a: 0, b: -5,
            r: "'Exzellente Beobachtung. Schnellere Balken erfordern schnellere Datenträger.' Zwei Tage später ist ein Budget für SSDs genehmigt, das du seit zwei Jahren beantragst. Manchmal muss man die Sprache des Managements einfach als Verschlüsselung akzeptieren."
        },
        {
            t: "Den Bericht kommentarlos abheften",
            m: 5, l: 5, a: 0, b: 5,
            r: "Der Bericht wandert in den Ordner zu den anderen Berichten. Dort liegt bereits die 'Digitalisierungs-Roadmap 2023' und das Konzept 'Papierloses Büro' (18 Seiten, ausgedruckt). Schweigen ist auch eine Antwort. Nur merkt sie sich der Chef."
        },
        {
            t: "Den Balken-Vorschlag ernsthaft beantworten",
            m: 15, l: -5, a: 10, b: 0,
            r: "Du erklärst in einer sachlichen Antwort den Unterschied zwischen Anzeige und Ursache. Es ist die höflichste Mail deines Lebens über die Natur der Zeit. Dr. Wichtig antwortet: 'Verstehe. Also schnellere Ursachen.' Du gibst auf. Würdevoll."
        }
    ]
},
{
    id: "sq_gemba_walk_2b",
    kind: "text",
    title: "Best Practice",
    reqStory: "path_gemba_show",
    text: "Deine Fake-Aktivität ist im Vorstand als 'Musterbeispiel für Fokus-Arbeit' präsentiert worden - inklusive Foto von dir vor drei Terminals. Andere Abteilungen sollen jetzt 'das Terminal-Prinzip nach Müller' übernehmen. Es gibt bereits Rückfragen, was das Terminal-Prinzip ist.",
    opts: [
        {
            t: "Die angefragte Schulung tatsächlich halten",
            m: 25, l: 10, a: 10, b: 0,
            r: "Du schulst zwölf Verwaltungskräfte darin, beeindruckend beschäftigt auszusehen. Getarnt als 'Fokus-Techniken' ist es die ehrlichste Fortbildung der Firmengeschichte, denn genau das üben hier ohnehin alle. Die Bewertungsbögen: hervorragend."
        },
        {
            t: "Dr. Wichtig den Schwindel gestehen",
            rep: { "Dr. Wichtig": -5 },
            m: 10, l: 0, a: 5, b: 10,
            r: "'Das war... Theater?' Dr. Wichtig schaut betroffen auf sein Klemmbrett, auf dem das Musterbeispiel steht. 'Ich habe es dem BOARD gezeigt, Müller.' Ehrlichkeit hat ihren Preis, und der Wechselkurs zum Vorstand ist gerade schlecht."
        },
        {
            t: "Chantal ein 'Deep-Work-Format' draus machen lassen",
            rep: { "Chantal": 5 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Chantal verwandelt das Missverständnis in ein Produkt: 'Deep-Work-Sessions powered by IT', mit Anmeldeliste und Playlist. Die Leute sitzen jetzt freiwillig still vor Bildschirmen und nennen es Fortbildung. Alle sind zufrieden. Niemand arbeitet. Business as usual."
        }
    ]
},
{
    id: "sq_gemba_walk_2c",
    char: "Dr. Wichtig",
    kind: "text",
    title: "Der Chef, der patchte",
    reqStory: "path_gemba_patch",
    text: "Dr. Wichtig erzählt die Geschichte vom Netzwerkkabel inzwischen in jeder Runde ('Es hat GEKLICKT, meine Herren'). Jetzt steht er wieder in der Tür: Er wünscht eine 'monatliche Hands-on-Stunde in der Infrastruktur'. Er hat bereits einen eigenen kleinen Schraubendreher gekauft. Er zeigt ihn dir.",
    opts: [
        {
            t: "Kevin als seinen 'Patch-Buddy' einteilen",
            rep: { "Kevin": 5 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Kevin und Dr. Wichtig, gemeinsam am Patchpanel: eine Allianz aus grenzenloser Begeisterung und null Ahnung, in beide Richtungen. Sie verstehen sich prächtig. Kevin nennt ihn inzwischen 'Doc'. Du hast entweder etwas Wunderbares erschaffen oder ein Monster. Vermutlich beides."
        },
        {
            t: "Die Hands-on-Stunde einführen",
            rep: { "Dr. Wichtig": 5 },
            m: 20, l: 0, a: 10, b: -5,
            r: "Einmal im Monat steckt der CEO unter Aufsicht ungefährliche Kabel und ist danach ansprechbar wie nie. Nebenwirkung: Wer dem Chef beim Patchen zusieht, bekommt plötzlich jedes IT-Budget durchgewunken. Die teuerste Stunde des Monats ist zugleich die rentabelste."
        },
        {
            t: "Auf die Sicherheitsrichtlinie verweisen",
            rep: { "Dr. Wichtig": -3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "'Zutritt nur für zertifiziertes Personal, Herr Doktor. Versicherungsauflage.' Er zieht enttäuscht ab, den kleinen Schraubendreher noch in der Hand. Du hast das Richtige getan und fühlst dich trotzdem, als hättest du einem Kind den Zoo abgesagt."
        }
    ]
},
{
    id: "sq_gemba_walk_2d",
    kind: "text",
    title: "Auffällig gelassen",
    reqStory: "path_gemba_ball",
    text: "Der Gemba-Bericht hat Folgen: Deine notierte Gelassenheit ist der Personalabteilung aufgefallen. 'Wir planen einen Resilienz-Workshop', säuselt die Mail, 'und würden Sie gern als internen Impulsgeber gewinnen. Was ist Ihr Geheimnis, Herr Müller?'",
    opts: [
        {
            t: "Den Workshop höflich ablehnen",
            m: 5, l: 0, a: 5, b: 0,
            r: "'Mein Geheimnis ist, dass ich zum Arbeiten komme.' Die Personalabteilung findet die Antwort 'erfrischend authentisch' und notiert dich für ein künftiges Format namens 'Radikale Ehrlichkeit'. Man entkommt hier keinem Workshop. Man wählt nur seinen Titel."
        },
        {
            t: "Das Geheimnis offenlegen: der Ball",
            loot: "stressball",
            m: 10, l: 0, a: 5, b: 0,
            r: "Du präsentierst den Stressball. Die Personalabteilung ist begeistert von der 'niederschwelligen Lösung' und bestellt zweihundert Stück mit Firmenlogo. Als Impulsgeber bekommst du das erste Exemplar überreicht. Er quietscht leicht. Der alte war besser. Aber jetzt hast du zwei."
        },
        {
            t: "Ein Fake-Framework erfinden",
            m: 15, l: 10, a: 0, b: -5,
            r: "Du skizzierst die 'Müller-Methode': vier Quadranten, ein Kreislaufdiagramm, das Wort 'Achtsamkeit' an strategischen Stellen. Die Personalabteilung ist elektrisiert. Es gibt jetzt Folien mit deinem Namen drauf, die Dinge behaupten, die du frei erfunden hast. So entstehen Managementmethoden. Alle."
        }
    ]
},

{
    id: "sq_starthilfe",
    kind: "text",
    char: "Markus",
    title: "Das müde Klicken",
    text: "Auf dem Parkplatz winkt dich Markus heran, untypisch kleinlaut. Sein Sportwagen antwortet auf den Schlüssel nur noch mit einem müden Klicken. 'Batterie. KOMPLETT tot. Und ich muss in zwanzig Minuten beim Kunden sein, Müller. ZWANZIG.' Er schaut auf das Auto wie auf einen Kollegen, der ihn verraten hat.",
    opts: [
        {
            t: "'Termine verschieben gehört zum Business'",
            rep: { "Markus": -5 },
            next: "path_start_absage",
            m: 5, l: 5, a: 0, b: 0,
            r: "Falscher Satz, falscher Mann, falscher Moment. 'VERSCHIEBEN?' Markus' Stimme kippt eine Oktave. 'Man verschiebt keine ABSCHLÜSSE!' Er rennt davon, um irgendjemand anderen aufzutreiben. Du hast soeben ein Grundprinzip seiner Religion beleidigt."
        },
        {
            t: "Egon und sein Starthilfe-Arsenal holen",
            rep: { "Markus": 5, "Egon": 3 },
            next: "path_start_egon",
            m: 15, l: 5, a: 0, b: 0,
            r: "Egon erscheint mit einem Starthilfegerät, das aussieht, als wäre es aus einem U-Boot ausgebaut worden. Zwei Handgriffe, ein Funke, der Motor röhrt. Markus rast vom Hof. Egon sieht ihm nach: 'Batterie war's nich. Der Junge fährt zu viel Kurzstrecke.' Egon weiß solche Dinge einfach."
        },
        {
            t: "Ihm nüchtern ein Taxi rufen",
            rep: { "Markus": 3 },
            next: "path_start_taxi",
            m: 5, l: 0, a: 5, b: 0,
            r: "Markus im Taxi ist ein Anblick für die Geschichtsbücher: ein Mann, dessen Selbstbild auf 280 PS gebaut ist, auf der Rückbank eines Diesel-Kombis. Er schafft den Termin. Das Foto, das du nicht gemacht hast, wäre unbezahlbar gewesen."
        }
    ]
},
{
    id: "sq_starthilfe_2a",
    kind: "text",
    title: "Die Ehrenschuld",
    reqStory: "path_start_egon",
    text: "Markus ist zurück, der Abschluss ist durch, und jetzt will er 'dem Hausmeister-Kollegen was Gutes tun'. Er hält eine Flasche Weinbrand hoch, teuer, mit Schleife. 'Aber du kennst ihn, Müller. Übergib du das. Von Mann zu Mann. Ich bin nicht gut in... sowas.'",
    opts: [
        {
            t: "Die Übergabe würdevoll vermitteln",
            rep: { "Markus": 3, "Egon": 5 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Egon nimmt die Flasche, prüft das Etikett mit der Miene eines Zollbeamten und nickt dann langsam. 'Kann man trinken.' Es ist die höchste Auszeichnung, die sein Haus zu vergeben hat. Zwei Männerwelten haben sich für einen Moment berührt, und du warst der Dolmetscher."
        },
        {
            t: "Markus zwingen, es selbst zu tun",
            rep: { "Markus": 5 },
            m: 10, l: 0, a: 5, b: 0,
            r: "'Von Mann zu Mann heißt: selbst, Markus.' Er atmet durch wie vor einem Kundentermin und marschiert in den Keller. Die Übergabe dauert vier Minuten und wirkt aus der Ferne wie ein Staatsbesuch. Danach ist Markus seltsam still. 'Der Mann', sagt er schließlich, 'hat Hände wie Schraubstöcke. Respekt.'"
        },
        {
            t: "Dich raushalten",
            m: 2, l: 5, a: 0, b: 0,
            r: "Nicht dein Geschenk, nicht dein Ritual. Die Flasche steht am nächsten Tag unbeholfen mit einem Post-it ('Danke! M.') vor der Kellertür. Egon nimmt sie kommentarlos herein. Ob sie als Geschenk oder als Fundsache verbucht wurde, wirst du nie erfahren."
        }
    ]
},
{
    id: "sq_starthilfe_2b",
    char: "Markus",
    kind: "text",
    title: "Die Rückbank-Erkenntnis",
    reqStory: "path_start_taxi",
    text: "Markus kommt nachdenklich zurück. Nicht siegreich, nicht wütend: nachdenklich. 'Der Taxifahrer, Müller. Zwölf Stunden am Tag fährt der. SIEBEN Tage die Woche. Und der war... zufrieden?' Er setzt sich. 'Wir jammern hier auf ziemlich hohem Niveau, oder?' Ein nachdenklicher Markus ist das Beunruhigendste, was dieses Gebäude zu bieten hat.",
    opts: [
        {
            t: "Chantal vom 'Taxi-Mindset' erzählen",
            rep: { "Chantal": 3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Chantal ist elektrisiert: 'Das ist ja PURE Demut-Journey!' Zwei Tage später hängt ein Aushang: 'Perspektivwechsel-Workshop: Ein Tag im Taxi (Anmeldung beim Marketing)'. Der Taxifahrer, kontaktiert als Referent, hat abgelehnt. Er muss arbeiten."
        },
        {
            t: "Das Gespräch ernsthaft führen",
            rep: { "Markus": 5 },
            m: 15, l: 5, a: -5, b: 0,
            r: "Ihr redet eine Viertelstunde über Arbeit, Sinn und die Frage, warum niemand mehr einfach zufrieden ist. Markus hört mehr zu, als er redet - ein Novum. Am Ende steht er auf: 'Gutes Meeting.' Er meint es ernst. Es war das erste ehrliche Meeting des Jahres."
        },
        {
            t: "Mit einem Witz die Ordnung wiederherstellen",
            rep: { "Markus": 3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'Wer zufrieden ist, closed nicht, Markus.' Er schaut kurz irritiert - dann bricht die Erleichterung durch: 'STIMMT!' Er lacht, klopft dir auf die Schulter und ist wieder ganz der Alte. Du hast eine Sinnkrise mit einem Kalauer beendet. Irgendwo weint ein Coach."
        }
    ]
},
{
    id: "sq_starthilfe_2c",
    char: "Kevin",
    kind: "text",
    title: "Der Ersatzfahrer",
    reqStory: "path_start_absage",
    text: "Markus hat einen Fahrer gefunden: Kevin. Mit dem Firmentransporter. Kevin hat den Führerschein seit drei Wochen. Sie kommen gemeinsam zurück - der Transporter hat einen neuen, langen Kratzer, die beiden haben sichtlich ein Schweigegelübde, und der Deal ist trotzdem geplatzt. Es war, alles in allem, kein guter Ausflug.",
    opts: [
        {
            t: "Den Kratzer ordnungsgemäß melden",
            rep: { "Kevin": -5, "Markus": -5 },
            m: 10, l: 0, a: 5, b: -5,
            r: "Du meldest den Schaden ans Fuhrparkmanagement, sachlich und mit Datum. Es ist das Richtige, und beide wissen es. Trotzdem behandeln dich Kevin und Markus eine Woche lang wie einen Wetterumschwung. Korrektheit hat selten Applaus."
        },
        {
            t: "Nichts gesehen haben",
            m: 2, l: 10, a: 0, b: 5,
            r: "Offiziell hast du nichts gesehen. Der Kratzer war 'schon immer da', wie alle Kratzer dieser Welt. Das Schweigegelübde hat jetzt drei Mitglieder, und Schweigegelübde mit drei Mitgliedern halten statistisch elf Tage. Die Uhr läuft."
        },
        {
            t: "Egon den Kratzer verschwinden lassen",
            rep: { "Egon": 3 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Egon begutachtet den Kratzer, holt wortlos Politur aus einer Blechdose ohne Etikett und lässt ihn in zwanzig Minuten verschwinden. Er stellt keine Fragen. Er addiert nur still zwei Namen in sein inneres Schuldbuch. Kevin und Markus ahnen nicht, was sie ihm jetzt schulden. Du schon."
        }
    ]
},

{
    id: "sq_lichterkette",
    kind: "text",
    char: "Chantal",
    title: "Die Achtsamkeits-Ecke",
    text: "Im Flur der dritten Etage entsteht etwas: Chantal drapiert eine Lichterkette um einen Sessel, dazu ein Schild ('ACHTSAMKEITS-ECKE - hier darfst du SEIN') und eine Duftkerze. Die Lichterkette bezieht ihren Strom aus einer Steckdose im geöffneten Netzwerkschrank. Der Etagen-Switch daneben ist aus. Die halbe Etage ist offline. Chantal strahlt: 'Schön, oder?'",
    opts: [
        {
            t: "Switch rein, Lichterkette raus",
            rep: { "Chantal": -5 },
            next: "path_licht_hart",
            m: 5, l: 0, a: 5, b: 0,
            r: "Du stellst die Infrastruktur wieder her. Chantal hält die stromlose Lichterkette wie ein verletztes Tier: 'Du hast die Energie des Ortes getötet.' Die Etage ist wieder online und beschwert sich bereits über andere Dinge. Ökosystem Büro."
        },
        {
            t: "Einen Mehrfachstecker-Kompromiss bauen",
            rep: { "Chantal": 5 },
            next: "path_licht_deal",
            m: 10, l: 5, a: -5, b: 5,
            r: "Beides läuft jetzt: Switch und Stimmung. Der Mehrfachstecker im Netzwerkschrank verstößt gegen ungefähr vier Richtlinien, aber Chantal umarmt dich beinahe, und die Etage merkt von allem nichts. Provisorien halten in diesem Haus bekanntlich am längsten."
        },
        {
            t: "Fachgerechte Dauerlösung mit Kabelbindern",
            rem: "zip_ties",
            rep: { "Chantal": 3 },
            next: "path_licht_sauber",
            m: 15, l: -5, a: 5, b: -5,
            r: "Du verlegst die Lichterkette sauber zur nächsten Bürosteckdose, zurrst alles mit Kabelbindern fest und schließt den Netzwerkschrank ab. Die Ecke leuchtet, der Switch läuft - und zum ersten Mal hängt in diesem Flur Deko, die eine Elektroprüfung überstehen würde."
        }
    ]
},
{
    id: "sq_lichterkette_2a",
    kind: "text",
    title: "Die Trauerfeier",
    reqStory: "path_licht_hart",
    text: "Chantal hat der verstorbenen Ecke eine Story gewidmet: ein Foto der dunklen Lichterkette, dazu der Text 'Manche Menschen haben Angst vor Energie. #officevibes #rip'. Du bist nicht markiert. Es wissen trotzdem alle. Kollegen schauen dich im Flur an wie einen Kerzenausbläser.",
    opts: [
        {
            t: "Aussitzen - Storys leben 24 Stunden",
            m: 5, l: 5, a: 5, b: 0,
            r: "Du überlebst den Tag als 'der, der die Vibes gelöscht hat'. Am nächsten Morgen ist die Story weg und die Empörung weitergezogen, zur Kantine, die den Milchreis gestrichen hat. Der Flurfunk hat die Halbwertszeit einer Fruchtfliege. Zum Glück."
        },
        {
            t: "Eine Batterie-Lichterkette als Friedensangebot schenken",
            rep: { "Chantal": 5 },
            m: 10, l: 0, a: -5, b: 0,
            r: "Du überreichst eine LED-Kette mit Batteriefach: 'Gleiche Vibes, null Infrastruktur.' Chantal ist gerührt ('Du VERSTEHST es ja doch!') und baut die Ecke neu auf, diesmal stromnetzunabhängig. Die Story bekommt ein Happy-End-Update. Du wirst markiert. Als 'Energie-Retter'. Es ist okay."
        },
        {
            t: "Eine trockene Gegendarstellung posten",
            m: 5, l: 10, a: 0, b: 5,
            r: "Du antwortest im Firmenchat mit einem Foto des Etagen-Switches und dem Text 'Auch er darf SEIN.' Die Techniker-Fraktion feiert, die Feel-Good-Fraktion nicht. Du hast aus einer Deko-Frage eine Lagerbildung gemacht. Der Flur hat jetzt zwei Meinungen und keine Lichterkette."
        }
    ]
},
{
    id: "sq_lichterkette_2b",
    kind: "text",
    title: "Das Provisorium lebt",
    reqStory: "path_licht_deal",
    text: "Der Mehrfachstecker im Netzwerkschrank hat Zuwachs bekommen: zwei Handy-Ladegeräte, ein USB-Ventilator und eine Lavalampe, Herkunft unbekannt. Der Schrank steht offen, davor lädt jemand sein E-Bike-Akku. Deine Infrastruktur ist zur öffentlichen Steckdosenleiste geworden.",
    opts: [
        {
            t: "Eine offizielle Ladestation aufstellen",
            m: 20, l: -10, a: 5, b: -5,
            r: "Du besorgst eine Steckdosenleiste mit eigenem Stromkreis, montierst sie GEGENÜBER dem Netzwerkschrank und beschriftest sie: 'Ladepunkt 3. OG'. Die Geräte ziehen freiwillig um. Menschen folgen Infrastruktur wie Wasser dem Gefälle. Man muss das Gefälle nur richtig bauen."
        },
        {
            t: "Die Lavalampe konfiszieren",
            m: 5, l: 5, a: -5, b: 0,
            r: "Kraft deines Amtes beschlagnahmst du die Lavalampe als 'nicht zertifiziertes Wärmegerät'. Sie steht jetzt im Serverraum. Auf deinem Schreibtisch. Sie blubbert beruhigend. Der Rest des Provisoriums bleibt, aber das war es dir wert. Manche Amtshandlungen sind Selbstfürsorge."
        },
        {
            t: "Alles rausreißen, Schrank abschließen",
            rep: { "Chantal": -3 },
            m: 10, l: 0, a: 10, b: -5,
            r: "Du räumst den Schrank leer und schließt ihn ab. Die Enteigneten murren, Chantal spricht von 'Rückschritt', und die Lavalampe steht verwaist im Flur wie ein Mahnmal. Aber der Switch hängt wieder allein am Strom, so wie es die Elektroplanung von 2009 vorsah."
        }
    ]
},
{
    id: "sq_lichterkette_2c",
    kind: "text",
    title: "Die Vorzeige-Ecke",
    reqStory: "path_licht_sauber",
    text: "Dr. Wichtig ist auf seinem Weg durchs Haus vor der fachgerecht installierten Achtsamkeits-Ecke stehen geblieben. Er begutachtet die sauber verlegte Lichterkette, den abgeschlossenen Schrank, das Schild. 'Endlich mal proaktive Raumgestaltung mit SYSTEM. Wer ist hier verantwortlich?'",
    opts: [
        {
            t: "Schweigen und weitergehen",
            m: 2, l: 10, a: 0, b: 5,
            r: "Niemand meldet sich. Dr. Wichtig notiert die Ecke als 'Initiative unklarer Herkunft' - und lässt ihr eine eigene Kostenstelle einrichten, 'damit das Projekt skalieren kann'. Es gibt jetzt ein Phantomprojekt mit Budget und ohne Menschen. Es wird das effizienteste Projekt des Jahres werden."
        },
        {
            t: "Chantal den vollen Ruhm geben",
            rep: { "Chantal": 5 },
            m: 5, l: 5, a: 0, b: 0,
            r: "'Konzept: Marketing. Frau Chantal.' Sie wird zur 'Feel-Good-Beauftragten' ernannt, inklusive kleinem Budget. Ihre erste Amtshandlung: eine zweite Ecke im Erdgeschoss - für die sie diesmal ganz offiziell die IT um 'Strom-Beratung' bittet. Du hast einen Prozess erschaffen. Aus einer Lichterkette."
        },
        {
            t: "Die eigene Arbeit erwähnen",
            rep: { "Dr. Wichtig": 3 },
            m: 5, l: 0, a: 5, b: -5,
            r: "'Installation: IT.' Dr. Wichtig nickt anerkennend: 'Ein Admin mit Auge für Atmosphäre. Selten.' Du stehst jetzt auf seiner mentalen Liste für 'Menschen, die Dinge fertig machen'. Diese Liste ist Fluch und Ritterschlag zugleich, und man kommt nie wieder runter."
        }
    ]
},

{
    id: "sq_kopierer_karton",
    kind: "text",
    title: "Der Karton",
    text: "Im Flur vor dem Kopierraum steht seit sechs Wochen ein mannshoher Karton: der neue Kopierer. Geliefert, quittiert, nie aufgebaut - denn 'Aufbau ist nicht Teil des Liefervertrags', und seither klärt ein Mail-Verteiler mit vierzehn Teilnehmern die Zuständigkeit. Der Karton hat inzwischen einen Spitznamen und dient als Stehtisch.",
    opts: [
        {
            t: "Den Karton-Stehtisch offiziell machen",
            next: "path_karton_kult",
            m: 5, l: 10, a: -5, b: 0,
            r: "Du platzierst zwei Untersetzer und ein Schild: 'Meetingpoint K1'. Der Karton ist damit Einrichtung. Die Firma hat einen neuen Lieblingsort, und der Kopierer darin nähert sich seinem Garantieende in würdevoller Ruhe."
        },
        {
            t: "Das Ding einfach selbst aufbauen",
            loot: "manual",
            next: "path_karton_aufbau",
            m: 25, l: -10, a: 10, b: -5,
            r: "Du schneidest den Karton auf und baust den Kopierer Schritt für Schritt nach dem beiliegenden Handbuch auf, das du anschließend einsteckst - so ein Handbuch ist im Haus Goldstaub. Das Gerät läuft. Der Zuständigkeits-Verteiler diskutiert unterdessen weiter. Niemand hat bemerkt, dass sein Thema soeben verschwunden ist."
        },
        {
            t: "Die Zuständigkeit offiziell klären",
            next: "path_karton_prozess",
            m: 15, l: 0, a: 10, b: 5,
            r: "Du antwortest dem Verteiler mit einer sauberen Zuständigkeitsmatrix. Es folgen: drei Rückfragen, zwei Abwesenheitsnotizen und eine Terminanfrage für ein 'Alignment'. Der Karton bleibt stehen. Aber jetzt mit Vorgangsnummer."
        }
    ]
},
{
    id: "sq_kopierer_karton_2a",
    kind: "text",
    title: "Der laufende Beweis",
    reqStory: "path_karton_aufbau",
    text: "Der alte Kopierer ist eine Woche später endgültig gestorben - und weil der neue heimlich längst läuft, hat es kaum jemand gemerkt. Nur der Zuständigkeits-Verteiler eskaliert: 'Angesichts des Ausfalls beantragen wir die beschleunigte Beschaffung eines DRITTEN Geräts.' Vierzehn Menschen planen den Kauf eines Kopierers, während sie ihre Anträge auf dem neuen kopieren.",
    opts: [
        {
            t: "Den Verteiler feierlich auflösen",
            m: 10, l: -5, a: 10, b: 0,
            r: "Du schreibst die letzte Mail des Threads: Sachstand, Dank, 'dieser Verteiler wird geschlossen'. Es ist ein kleiner Tod und eine große Erlösung. Einen Mail-Verteiler offiziell zu beenden, fühlt sich an wie Drachentöten. Es passiert ungefähr genauso selten."
        },
        {
            t: "Den Verteiler über die Lage aufklären",
            m: 10, l: 0, a: 5, b: 5,
            r: "Deine Mail ('Das Gerät läuft seit letzter Woche, Aufbau erfolgt') beendet einen sechswöchigen Thread mit einem Absatz. Vierzehn Menschen erfahren gleichzeitig, dass ihr Thema nie eins war. Drei bedanken sich. Einer fragt, wer den Aufbau genehmigt hat. Es ist immer dieser eine."
        },
        {
            t: "Schweigen und kopieren",
            m: 2, l: 10, a: 0, b: 5,
            r: "Du sagst nichts. Der Antrag für das dritte Gerät nimmt seinen Lauf durch die Instanzen. Wenn er durchgeht, steht in einem halben Jahr wieder ein Karton im Flur, und der Kreislauf des Lebens beginnt von vorn. Du wirst dann bereit sein. Mit Untersetzern."
        }
    ]
},
{
    id: "sq_kopierer_karton_2b",
    kind: "text",
    title: "Das Alignment",
    reqStory: "path_karton_prozess",
    text: "Der Termin findet statt: acht Personen, ein Beamer, eine Agenda mit dem einzigen Punkt 'Kopierer (Karton)'. Nach fünfundvierzig Minuten steht das Ergebnis fest: Es braucht einen Folgetermin. Mit erweitertem Teilnehmerkreis. Der Karton wurde in der gesamten Sitzung nicht einmal erwähnt.",
    opts: [
        {
            t: "Den Wahnsinn komplett absitzen",
            m: 30, l: 10, a: 15, b: 0,
            r: "Du erlebst fünfundvierzig Minuten Verwaltungstheater in Reinkultur, inklusive einer Folie mit dem Titel 'Stakeholder-Landkarte Kopierer'. Am Ende weißt du nichts Neues, aber du warst dabei, und Dabeisein wird hier protokolliert. Anwesenheit ist die härteste Währung der Bürokratie."
        },
        {
            t: "Dr. Wichtig um eine Machtentscheidung bitten",
            m: 10, l: 0, a: 5, b: 10,
            r: "Du schilderst ihm den Fall in zwei Sätzen. Er entscheidet in zehn Sekunden: 'Der Admin baut auf. Erledigt.' Der Verteiler verstummt schlagartig - Entscheidungen von oben werden hier nicht diskutiert, nur erlitten. Der Admin bist übrigens du. Das war der Preis der Effizienz."
        },
        {
            t: "Während des Folgetermins mit Kevin aufbauen",
            rep: { "Kevin": 5 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Während acht Menschen im Folgetermin die 'Roadmap Aufbau' diskutieren, bauen Kevin und du das Gerät in vierzig Minuten einfach auf. Als die Einladung zum dritten Termin verschickt wird, druckt der Kopierer sie bereits aus. Kevin findet das 'wie ein Heist-Movie'. Ganz von der Hand zu weisen ist das nicht."
        }
    ]
},
{
    id: "sq_kopierer_karton_2c",
    kind: "text",
    title: "Meetingpoint K1",
    reqStory: "path_karton_kult",
    text: "Der Kult ist eskaliert: Gabi hat die Geburtstagsrunden zum Karton verlegt, Chantal shootet dort Content ('so raw, so real'), und jemand hat eine Topfpflanze daraufgestellt. Nun mailt der Hersteller: Die Garantie des Geräts läuft in einer Woche ab. Ungeöffnet keine Prüfung, keine Prüfung keine Garantie.",
    opts: [
        {
            t: "Die Hersteller-Mail an den Verteiler weiterleiten",
            m: 5, l: 5, a: -5, b: 0,
            r: "Du wirfst die Garantie-Deadline wie ein Stück Fleisch in den Zuständigkeits-Verteiler und lehnst dich zurück. Die Eskalation ist ein Naturschauspiel: 14 Menschen, eine Frist, keine Zuständigkeit. Popcorn wäre angemessen. Am Ende baut ihn vermutlich doch Egon auf. Wortlos. Nachts."
        },
        {
            t: "Aufbauen und den Kult beenden",
            m: 25, l: -5, a: 10, b: -5,
            r: "Du opferst den Meetingpoint der Vernunft. Der Kopierer läuft, die Garantie ist gesichert, die Topfpflanze zieht auf die Fensterbank um. Die Firma trauert drei Tage um K1, dann versammeln sich die Geburtstagsrunden eben um den Kopierer. Rituale suchen sich ihre Orte selbst."
        },
        {
            t: "Garantieverzicht dokumentieren, Kult behalten",
            m: 5, l: 10, a: 0, b: 5,
            r: "Du dokumentierst formell den 'bewussten Verzicht auf Inbetriebnahme zugunsten der Standortkultur'. Die Firma entscheidet sich amtlich für ein Möbel und gegen einen Kopierer, den sie bezahlt hat. Irgendwann wird ein Wirtschaftsprüfer diesen Vermerk finden und einen langen Tag haben."
        }
    ]
},


/* ============================================================
   PHONE MESSAGES (v4.0.0, an addition to the errand wave)
   Three new kind:"phone" events in messenger format: Markus'
   Alpha Circle, Kevin's avalanche of voice messages and Gabi's
   early warning system. In each, one result path sets a flag
   that already has its text follow-up.
   ============================================================ */

{
    id: "sq_phone_alpha",
    char: "Markus",
    kind: "phone",
    appName: "BroChat",
    title: "ALPHA CIRCLE 💪🔥",
    startNode: "root",
    nodes: {
        root: {
            text: "Markus hat dich zur Gruppe 'ALPHA CIRCLE 💪🔥' hinzugefügt.\n\nMarkus: 'Willkommen im inneren Zirkel, Müller! Hier teilen wir SIGNALS. Erste Regel: 5 Uhr aufstehen. Zweite Regel: Über den Circle wird nicht geredet, nur PERFORMT.'\n\nSteve_Hustle: 'LFG 🚀🚀🚀'\n\nMarkus: 'Sag kurz hallo, Bro.'",
            opts: [
                { t: "[Gruppe für immer stummschalten]", next: "mute" },
                { t: "Höflich austreten, mit Begründung", next: "exit" },
                { t: "'Bin dabei 💪'", next: "join" }
            ]
        },
        mute: {
            text: "[System: 'ALPHA CIRCLE 💪🔥' wurde stummgeschaltet]\n\nDie Gruppe produziert ab sofort lautlos Nachrichten. Der Zähler steht nach einer Stunde bei 47. Niemand bemerkt dein Schweigen - im Alpha Circle hört ohnehin jeder nur sich selbst.",
            opts: [
                { t: "Zufrieden weiterarbeiten [System: Chat schließen]", next: "end_mute" }
            ]
        },
        exit: {
            text: "Du: 'Danke Markus, aber Gruppen mit Flammen-Emoji sind nichts für mich. Viel Erfolg euch!'\n\n[System: Du hast die Gruppe verlassen]\n\nMarkus (privat): 'Respekt. Ehrliches Feedback. Nicht jeder ist ready für den Circle. 💪 Kein Ding, Bro.'",
            opts: [
                { t: "'Kein Ding, Markus.' [System: Chat schließen]", next: "end_exit" }
            ]
        },
        join: {
            text: "Markus: 'WUSSTE es! 🔥'\n\nSteve_Hustle: 'Welcome Bro 🚀'\n\nMarkus: 'Morgen 5 Uhr kommt das erste SIGNAL. Sei ready.'\n\nDu bist jetzt Mitglied einer Gruppe, deren Zweck du nicht kennst, mit Menschen, die du nicht kennst, und einem Wecker, den du nicht stellen wirst.",
            opts: [
                { t: "'Ready. 💪' [System: Handy weglegen]", next: "end_join" }
            ]
        }
    },
    results: {
        end_mute: {
            txt: "Die eleganteste Lösung der Digitalmoderne: dabei sein, ohne dabei zu sein. Die Gruppe glaubt, du liest mit. Du glaubst, du hast Ruhe. Beide Seiten sind glücklich, und keine hat recht.",
            m: 5, l: 5, a: -5, b: 0
        },
        end_exit: {
            txt: "Ein sauberer Abgang mit erhobenem Haupt. Markus respektiert Klartext mehr als Zustimmung - das ist das Paradox seines Berufs. Im Circle wird dein Austritt als 'Beta-Move' diskutiert. Von vier Leuten. Um fünf Uhr morgens.",
            rep: { "Markus": 3 },
            m: 5, l: 0, a: 5, b: 0,
            rep: { "Markus": 5 }
        },
        end_join: {
            txt: "Du bist jetzt offiziell Alpha. Was das bedeutet, wirst du morgen um Punkt fünf Uhr erfahren, wenn dein Handy vibriert. Und übermorgen. Und jeden Tag danach. Der Circle vergisst nie.",
            rep: { "Markus": 5 },
            m: 5, l: 5, a: 0, b: 0,
            next: "path_alpha_member"
        }
    }
},
{
    id: "sq_alpha_2a",
    kind: "text",
    title: "Das 5-Uhr-Signal",
    reqStory: "path_alpha_member",
    text: "Es ist eingetreten: Zu jeder vollen Stunde vibriert dein Handy. Das SIGNAL ist immer ein Foto von Markus im Fitnessstudio, dazu ein Spruch ('Während du schläfst, trainiert dein Wettbewerb'). Eben waren es zwei Fotos. Der Circle skaliert.",
    opts: [
        {
            t: "Die Gruppe endlich stummschalten",
            m: 2, l: 5, a: -5, b: 0,
            r: "Drei Wochen zu spät, aber die Stille ist himmlisch. Markus wird nie erfahren, dass seine Signale ins Leere senden - im Circle gilt fehlende Antwort als 'Grind-Modus'. Du grindest jetzt offiziell. Im Schlaf."
        },
        {
            t: "Um 4:30 ein Gegen-Signal senden",
            rep: { "Markus": 5 },
            m: 10, l: 5, a: -5, b: 0,
            r: "Du schickst ein Foto vom nächtlichen Server-Monitoring mit dem Spruch 'Während du trainierst, patcht deine IT'. Der Circle explodiert vor Ehrfurcht. Markus ernennt dich zum 'Tech-Alpha'. Du hast das Spiel nicht verlassen. Du hast es übernommen."
        },
        {
            t: "Das Handy nachts komplett ausschalten",
            m: 2, l: 5, a: 0, b: 5,
            r: "Kein Signal, kein Vibrieren, endlich Schlaf. Allerdings ist dein Handy auch die Rufbereitschafts-Nummer - sollte nachts wirklich mal ein Server brennen, klingelt es jetzt bei niemandem. Du tauschst Markus gegen ein Restrisiko. Der Kurs wirkt fair. Noch."
        }
    ]
},

{
    id: "sq_phone_kevin_voice",
    char: "Kevin",
    kind: "phone",
    appName: "WhatsApp",
    title: "Kevin (Azubi)",
    startNode: "root",
    nodes: {
        root: {
            text: "Kevin: [Sprachnachricht 0:47]\n\nKevin: [Sprachnachricht 1:12]\n\nKevin: [Sprachnachricht 0:58]\n\nKevin: 'ach und'\n\nKevin: [Sprachnachricht 1:35]\n\nGesamtlänge: 4 Minuten 32 Sekunden. Betreff: unbekannt. Dringlichkeit: unbekannt. Es könnte alles sein, von 'Drucker piept' bis 'Serverraum brennt'.",
            opts: [
                { t: "[Alle vier Nachrichten anhören]", next: "listen" },
                { t: "'SCHREIB. ES. BITTE. AUF.'", next: "schreib" },
                { t: "[In doppelter Geschwindigkeit anhören]", next: "speed" }
            ]
        },
        listen: {
            text: "Viereinhalb Minuten später kennst du: Kevins Schulweg heute Morgen, die Meinung seines Kumpels zu Energydrinks, eine Anekdote über seinen Nachbarn - und ganz am Ende, beiläufig: 'ach ja und mein Bildschirm ist voll komisch.' Das ist die gesamte technische Information. 'Komisch.'",
            opts: [
                { t: "'Ich komme vorbei.' [System: Chat schließen]", next: "end_listen" }
            ]
        },
        schreib: {
            text: "Kevin: [Sprachnachricht 0:21]\n\nEr hat auf die Bitte, zu schreiben, mit einer Sprachnachricht geantwortet. Inhalt: 'okay sorry, also, schreiben, ja, also es geht um meinen Bildschirm, der ist...' - die Nachricht bricht ab.\n\nKevin: [Sprachnachricht 0:44]",
            opts: [
                { t: "[Kapitulieren und anhören]", next: "end_kapit" },
                { t: "[Ihn einfach anrufen]", next: "end_anruf" }
            ]
        },
        speed: {
            text: "Kevin klingt in doppelter Geschwindigkeit wie ein aufgeregtes Eichhörnchen mit Meinungen zu Energydrinks. Die technische Information am Ende bleibt identisch: Der Bildschirm ist 'komisch'. Du hast zwei Minuten und sechzehn Sekunden gespart und trotzdem nichts erfahren.",
            opts: [
                { t: "'Komisch WIE, Kevin?' [System: Chat schließen]", next: "end_speed" }
            ]
        }
    },
    results: {
        end_listen: {
            txt: "Du gehst hin. Der Bildschirm ist 'komisch', weil die Helligkeit auf Minimum steht - vermutlich seit Tagen, vermutlich durch Kevin selbst. Zwei Tastendrücke. Kevin ist überwältigt: 'DU bist echt der Beste.' Viereinhalb Minuten Audio für zwei Sekunden Lösung. Die Bilanz des Azubi-Supports.",
            m: 10, l: 0, a: 10, b: 0,
            rep: { "Kevin": 5 },
            next: "path_kevin_tutorial"
        },
        end_kapit: {
            txt: "Du hörst also doch alles an. Das Problem: Bildschirmhelligkeit auf Minimum. Die Lösung dauert kürzer als die kürzeste seiner Sprachnachrichten. Du löst es per Fernwartung, ohne ein Wort. Manchmal ist Schweigen die letzte verbliebene Sprache.",
            m: 10, l: 5, a: 10, b: 0,
            rep: { "Kevin": -5 }
        },
        end_anruf: {
            txt: "Revolutionäre Technologie: der Anruf. Vierzig Sekunden Gespräch klären, was viereinhalb Minuten Audio nicht konnten. Bildschirmhelligkeit, Minimum, zwei Tasten, erledigt. Kevin ist beeindruckt: 'Krass, telefonieren ist ja voll effizient.' Eine Generation entdeckt das Rad.",
            m: 5, l: 0, a: 5, b: 0
        },
        end_speed: {
            txt: "Kevins Antwort kommt prompt: [Sprachnachricht 1:07]. Du gibst auf, gehst hin und stellst die Bildschirmhelligkeit hoch, die er selbst runtergedreht hat. Auf dem Rückweg beschließt du, Sprachnachrichten in der IT-Richtlinie zu erwähnen. Gleich nach dem Verbot von Kaffee über Tastaturen.",
            m: 10, l: 5, a: 5, b: 0
        }
    }
},
{
    id: "sq_kevin_voice_2a",
    char: "Kevin",
    kind: "text",
    title: "Das Tutorial",
    reqStory: "path_kevin_tutorial",
    text: "Kevin will sich revanchieren und hat 'ein Tutorial aufgenommen, damit du es den anderen schicken kannst': eine einzelne Sprachnachricht, neun Minuten lang, über das Einstellen der Bildschirmhelligkeit. Inklusive Intro ('Yo, hier ist Kevin von der IT') und Verabschiedung ('Peace').",
    opts: [
        {
            t: "Das Tutorial ins Wiki verschriftlichen",
            rep: { "Kevin": 5 },
            m: 15, l: -5, a: 5, b: 0,
            r: "Du tippst Kevins neun Minuten in fünf nüchterne Wiki-Sätze und setzt ihn als Co-Autor drauf. Es ist der erste Artikel im IT-Wiki überhaupt. Kevin druckt ihn aus und hängt ihn über sein Bett, vermutest du. 'Kevin von der IT' hat jetzt ein Vermächtnis."
        },
        {
            t: "Chantal das Format als 'Voice-Content' anbieten",
            rep: { "Chantal": 3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Chantal ist begeistert: 'IT zum HÖREN! So nahbar!' Sie plant eine Serie: 'Tech-Talk mit Kevin', jeden Freitag. Du hast aus einem Problem ein Format gemacht und aus Kevin einen Podcaster. Die Firma wird es lieben. Die Richtigkeit der Inhalte wird niemand prüfen."
        },
        {
            t: "Kommentarlos archivieren",
            m: 2, l: 5, a: 0, b: 0,
            r: "Die Datei wandert in einen Ordner namens 'Kevin_Audio', der eines Tages ein bedeutendes Zeitdokument sein wird. Kevin fragt zweimal nach, ob du es 'schon verteilt' hast. Du antwortest wahrheitsgemäß: 'Es ist gesichert.' Alles an diesem Satz stimmt."
        }
    ]
},

{
    id: "sq_phone_gabi_intel",
    char: "Gabi",
    kind: "phone",
    appName: "Messages",
    title: "Gabi (Empfang)",
    startNode: "root",
    nodes: {
        root: {
            text: "Gabi: 'Nur zur Info: Der Chef ist heute SO einer Laune.'\n\nGabi: 'Um 14 Uhr Meeting wegen der IT-Kosten. Der Finanzchef hat eine Liste dabei.'\n\nGabi: 'Du bist nicht eingeladen.'\n\nGabi: 'Noch nicht. 🙃'",
            opts: [
                { t: "'Was genau weißt du?'", next: "info" },
                { t: "'Kannst du mich da reinbekommen?'", next: "rein" },
                { t: "'Danke. Ich will es gar nicht wissen.'", next: "end_ruhe" }
            ]
        },
        info: {
            text: "Gabi: 'Punkt 1 ist die neue Kaffeemaschine (frag nicht).'\n\nGabi: 'Punkt 2 die Reisekosten vom Vertrieb.'\n\nGabi: 'Punkt 3 bist du. Wörtlich: \"Kostenstelle IT - Handlungsbedarf\".'\n\nGabi: 'Du hast bis 14 Uhr. 🙃'",
            opts: [
                { t: "[Sofort Zahlen und Belege sammeln]", next: "end_prep" },
                { t: "[Abwarten, wird schon nichts werden]", next: "end_warten" }
            ]
        },
        rein: {
            text: "Gabi: 'Einladen kann ich dich nicht.'\n\nGabi: 'ABER: Die Protokollführung für 14 Uhr ist noch unbesetzt. Ich verwalte die Liste. 🙃'\n\nGabi: 'Willst du wirklich in einem Meeting sitzen, in dem es um dich geht - als der, der mitschreibt?'",
            opts: [
                { t: "'Setz mich drauf.'", next: "end_protokoll" },
                { t: "'Nein. Doch nicht. Vergiss es.'", next: "end_kneifen" }
            ]
        }
    },
    results: {
        end_ruhe: {
            txt: "Gabi: 'Ok. Viel Glück um 14 Uhr. 🙃' - Der Smiley arbeitet. Du versuchst weiterzuarbeiten, aber ab 13:30 schaust du im Fünf-Minuten-Takt auf die Uhr. Nichtwissen ist auch nur eine anstrengendere Form des Wartens.",
            m: 2, l: 5, a: 5, b: 5
        },
        end_prep: {
            txt: "Zwei Stunden konzentrierte Vorbereitung: Kostenaufstellung, eingesparte Ausfälle, der Gegenwert jedes Servers. Um 13:55 legst du unaufgefordert eine Ein-Seiten-Übersicht in den Meetingraum - auf jeden Platz. Punkt 3 wird um 14:20 vertagt, 'da offenbar bereits Transparenz besteht'. Gabis Vorwarnung war Gold wert.",
            m: 20, l: -10, a: 10, b: -5,
            rep: { "Gabi": 3 }
        },
        end_warten: {
            txt: "Du wartest ab. Um 14:40 kommt die Mail: 'Bitte bis Freitag eine detaillierte Aufstellung aller IT-Kosten der letzten 24 Monate vorlegen.' Das Meeting hat ohne dich über dich entschieden. So funktionieren Meetings, zu denen man nicht geht.",
            m: 2, l: 10, a: 0, b: 10
        },
        end_protokoll: {
            txt: "Gabi: 'Erledigt. 14 Uhr, Raum Konferenz 1. Bring einen Stift mit, das wirkt echter. 🙃' - Du bist jetzt offizieller Protokollführer eines Meetings über deine eigene Abschaffung. Es gibt schlechtere Logenplätze.",
            m: 5, l: 0, a: 5, b: 0,
            rep: { "Gabi": 5 },
            next: "path_intel_protokoll"
        },
        end_kneifen: {
            txt: "Gabi: 'Verstehe. 🙃' - Drei Smileys in einem Chat sind bei Gabi eine Ansage. Du wirst nie erfahren, was um 14 Uhr besprochen wurde. Beziehungsweise: Du wirst es von Gabi erfahren, morgen, in der Version mit Ausschmückungen.",
            m: 2, l: 5, a: 0, b: 5
        }
    }
},
{
    id: "sq_intel_2a",
    kind: "text",
    title: "Der Protokollführer",
    reqStory: "path_intel_protokoll",
    text: "14 Uhr, Konferenz 1. Der Finanzchef referiert über 'Kostenstelle IT - Handlungsbedarf' und benutzt dabei Zahlen von 2023. Niemand am Tisch weiß, dass der Mann mit dem Stift, der alles mitschreibt, die Kostenstelle persönlich ist. Du hast die einzige Position im Raum, die niemand verdächtigt und jeder zitiert.",
    opts: [
        {
            t: "Sich als Betroffener zu erkennen geben",
            m: 10, l: 0, a: 5, b: 10,
            r: "'Als Protokollführer und Kostenstelle möchte ich anmerken...' Der Raum erstarrt. Der Finanzchef spricht von 'Befangenheit', Dr. Wichtig von 'unkonventionell, aber mutig'. Das Meeting endet ergebnislos, und du stehst jetzt auf zwei Listen: der des Finanzchefs und der mentalen des Chefs. Nur eine davon ist gut."
        },
        {
            t: "Kreativ protokollieren",
            m: 10, l: 10, a: 0, b: 5,
            r: "'Punkt 3 wurde kontrovers gewürdigt und zur weiteren Beobachtung empfohlen.' Kein Wort davon ist falsch, keins bedeutet etwas. Das Protokoll passiert alle Instanzen unbeanstandet. Du hast Verwaltungsdeutsch als Tarnkappe benutzt. Frau Elster hätte es bemerkt. Der Finanzchef ist nicht Frau Elster."
        },
        {
            t: "Neutral protokollieren, Zahlen still korrigieren",
            m: 20, l: -5, a: 10, b: -10,
            r: "Du protokollierst jede Aussage korrekt - und ergänzt in Klammern die aktuellen Zahlen ('Anm. d. Protokolls: aktueller Stand abweichend'). Das Protokoll geht an alle, inklusive Dr. Wichtig. Die Anmerkungen wirken wie ein stiller Anwalt. Punkt 3 stirbt in der nächsten Sitzung leise an Faktenlage."
        }
    ]
},


/* ============================================================
   TRAPS (v4.0.0): out in the corridor, decency is the most
   expensive reflex. No free way out.
   ============================================================ */

{
    id: "sq_falle_tuer",
    kind: "text",
    title: "Die aufgehaltene Tür",
    text: "Du gehst durch die Sicherheitstür zum Bürotrakt, als hinter dir jemand mit vollen Händen angeeilt kommt: Anzug, Aktenkoffer, freundliches Nicken, kein sichtbarer Ausweis. Der Anstand sagt: aufhalten. Die Sicherheitsschulung sagt: niemals. Beide sagen es sehr laut.",
    opts: [
        {
            t: "Die Tür zufallen lassen - Regeln sind Regeln",
            m: 2, l: 0, a: 10, b: 5,
            r: "Die Tür klickt ins Schloss, der Herr steht davor und klingelt. Es ist der neue Finanzchef, zweiter Arbeitstag, Ausweis noch in der Personalabteilung. Er wird korrekt hereingelassen, korrekt begrüßt und merkt sich korrekt ein Gesicht. Deins. Du hast alles richtig gemacht. Das hilft überhaupt nichts."
        },
        {
            t: "Freundlich nach dem Ausweis fragen",
            m: 5, l: 0, a: 10, b: 0,
            r: "Der Lehrbuch-Weg, live durchgeführt: 'Dürfte ich kurz Ihren Ausweis sehen?' Der Moment friert ein. Es folgen betretenes Kramen, eine Rechtfertigung, dein Entschuldigen fürs Nachfragen, sein Entschuldigen fürs Kramen - zwei Minuten sozialer Nahkampf. Sicherheit hat gewonnen. Angenehm war es für niemanden."
        },
        {
            t: "Die Tür aufhalten - Anstand ist Anstand",
            m: 2, l: 0, a: 5, b: 35,
            r: "Der Herr bedankt sich charmant. Zwanzig Minuten später stellt er sich in der Abteilungsrunde vor: externer Sicherheitsauditor, und sein erster Befund steht bereits fest - 'Zutritt ohne Ausweisprüfung durch einen Mitarbeiter der IT, ausgerechnet'. Das Wort 'ausgerechnet' wird im Bericht kursiv gesetzt sein."
        }
    ]
},
{
    id: "sq_falle_kuchen",
    kind: "text",
    title: "Kuchen im Flur",
    text: "Auf dem Flurtisch vor den Meetingräumen: eine unberührte Kuchenplatte, dreißig Stücke, makellos. Daneben ein handschriftlicher Zettel: 'Bedient euch! :)'. Kein Name, kein Anlass. Dreißig Stücke Kuchen fragen nicht, woher sie kommen. Du vielleicht schon.",
    opts: [
        {
            t: "Erst klären, wem der Kuchen gehört",
            m: 10, l: 0, a: 5, b: 5,
            r: "Du fragst dich durch drei Büros. Niemand weiß etwas, aber alle finden gut, 'dass sich mal jemand kümmert' - und exakt damit bist du es jetzt: der Kuchen-Verantwortliche. Das Sekretariat übergibt dir später die Klärung der Catering-Verwechslung 'weil Sie ja schon involviert sind'. Du wolltest ein Stück Kuchen. Du hast einen Vorgang."
        },
        {
            t: "Zugreifen - dafür steht er ja da",
            m: 2, l: 5, a: 5, b: 25,
            r: "Du nimmst ein Stück. Es ist exzellent. Es ist auch das Catering für die Vorstandssitzung in Raum 1, falsch abgestellt - der Zettel gehörte zu einer längst leergegessenen Platte von gestern. Als das Sekretariat die angebrochene Platte hereinträgt, fehlt genau ein Stück, und am Mundwinkel eines Admins klebt Beweismaterial."
        },
        {
            t: "Widerstehen und weitergehen",
            m: 2, l: 5, a: 10, b: 0,
            r: "Disziplin. Du gehst vorbei, und der Kuchen geht mit - im Kopf, den Rest des Vormittags. Bei deinem nächsten Flurgang ist die Platte leer bis auf Krümel und den höhnischen Zettel. Irgendjemand hatte weniger Charakter und mehr Kuchen. Die Bilanz fühlt sich falsch an."
        }
    ]
},
{
    id: "sq_falle_meeting",
    kind: "text",
    title: "Nur ganz kurz",
    text: "Die Tür von Raum 2 steht offen, drinnen tagt irgendetwas mit Beamer. Als du vorbeigehst, winkt dich jemand herein: 'Müller! Perfekt! Nur ganz kurz deine Einschätzung zu einer Sache, dauert zwei Minuten.' Sieben Gesichter drehen sich zu dir. Die Tür ist noch offen. Noch.",
    opts: [
        {
            t: "Kurz reingehen - zwei Minuten hat man",
            m: 30, l: 0, a: 20, b: 10,
            r: "Die zwei Minuten sind nach vierzig vorbei. Deine 'Einschätzung' steht inzwischen auf einer Folie, im Protokoll bist du unter 'Beteiligte Fachseite' geführt, und beim Verabschieden sagt jemand den tödlichsten Satz des Bürolebens: 'Dann nehmen wir dich für den Folgetermin mit auf.' Die Tür war eine Falltür."
        },
        {
            t: "'Bin auf dem Weg zu einem Termin.'",
            m: 2, l: 5, a: 0, b: 10,
            r: "Die Notlüge sitzt - bis dein Blick beim Weitergehen den Tisch streift: Am Kopfende sitzt Dr. Wichtig, der sehr genau weiß, dass in deinem Kalender heute nichts steht, weil er ihn heute Morgen eingesehen hat. Er sagt nichts. Er notiert. Männer wie er vergessen keine Termine, die es nie gab."
        },
        {
            t: "'Schickt mir das schriftlich, ich schaue drauf'",
            m: 2, l: 5, a: 10, b: 0,
            r: "Souverän delegiert - dachtest du. Die Mail kommt um 16:41 Uhr: vierzehn Anhänge, drei Fragenkataloge und der Satz 'wie besprochen bis morgen früh'. Es war nie etwas besprochen. Aber es steht jetzt so da, schriftlich, mit dir im Empfängerfeld. Du hast um die Schriftform gebeten. Sie kam."
        }
    ]
},
{
    id: "sq_falle_pflanze",
    kind: "text",
    title: "Die durstige Pflanze",
    text: "Auf dem Fensterbrett im zweiten Stock lässt eine großblättrige Zimmerpflanze dramatisch die Blätter hängen. Die Erde ist staubtrocken. Kein Gießkännchen weit und breit, aber die Teeküche ist zwei Türen weiter. Irgendjemand muss sich doch kümmern.",
    opts: [
        {
            t: "Nicht dein Bereich - weitergehen",
            m: 2, l: 5, a: 5, b: 5,
            r: "Zuständigkeit ist eine Festung, und du bleibst in deiner. Zwei Tage später hängt am Fensterbrett ein Aushang: 'Wer sah, wie diese Pflanze verdurstete, und tat NICHTS?' - mit einem Foto der toten Pflanze im Stil einer Vermisstenanzeige. Der Flur hat ein neues Gesprächsthema, und du warst nachweislich der Letzte am Tatort."
        },
        {
            t: "Ordnungsgemäß dem Facility Management melden",
            m: 5, l: 0, a: 5, b: 5,
            r: "Du meldest eine durstige Pflanze über das offizielle Formular. Die Antwort des Systems: 'Vorgang FM-4471 angelegt, Kategorie: Grünpflege, Bearbeitung in 3-5 Werktagen.' Die Rundmail-Antwort eines Kollegen, versehentlich an alle: 'Der meldet PFLANZEN jetzt per Ticket. PFLANZEN.' Der Flur lacht eine Woche. Die Pflanze übrigens: längst hinüber."
        },
        {
            t: "Wasser holen und gründlich gießen",
            m: 5, l: 0, a: 25, b: 10,
            r: "Barmherzigkeit mit Nebenwirkungen: Der Übertopf hat kein Loch, aber der Untersetzer einen Riss - das Wasser findet die Fensterbank, die Fensterbank findet die Steckdosenleiste darunter. Und die Pflanze gehört, wie sich beim Aufwischen herausstellt, Frau Elster, die die 'kontrollierte Trockenphase' ihrer Orchidee seit drei Wochen dokumentiert. Du hast ein Experiment bewässert."
        }
    ]
},

/* ============================================================
   FINDS WITH CONSEQUENCES (v4.0.0)
   Duct tape, headphones and the admin password are asked for
   often and found rarely. These events create supply - and each
   sends someone after it who wants their property back. Hand it
   over and you stay clean. Keep it and you have the tool and a
   problem.
   ============================================================ */

{
    id: "sq_handwerker_wagen",
    kind: "text",
    title: "Der offene Werkzeugwagen",
    text: "Im Treppenhaus steht ein Werkzeugwagen einer Fremdfirma, unbeaufsichtigt, die obere Schublade offen. Darin: drei Rollen Panzertape, nagelneu, noch in Folie. Die Handwerker sind irgendwo im dritten Stock und diskutieren lautstark über einen Estrich.",
    opts: [
        {
            t: "Den Wagen zuschieben und weitergehen",
            m: 5, l: 0, a: 5, b: -5,
            r: "Du schiebst die Schublade zu und gehst weiter. Kein Tape, kein Problem, keine Geschichte. Später wirst du an einem klemmenden Kabelkanal stehen und genau an diese drei Rollen denken."
        },
        {
            t: "Eine Rolle mitnehmen",
            loot: "tape",
            next: "path_tapeklau_ja",
            m: 5, l: 5, a: 0, b: 5,
            r: "Die Rolle wandert in deine Tasche, bevor du zu Ende gedacht hast. Panzertape ist in diesem Haus keine Ware, sondern eine Währung, und du hattest gerade einen guten Wechselkurs. Der Estrich wird weiter diskutiert."
        },
        {
            t: "Fragen gehen - die sind ja oben",
            next: "path_tapeklau_fragen",
            m: 15, l: -5, a: 5, b: 0,
            r: "Zwei Stockwerke hoch, warten, bis die Estrich-Frage geklärt ist, dann fragen. Der Vorarbeiter schaut dich an wie ein seltenes Tier - jemand, der fragt - und drückt dir zwei Rollen in die Hand. 'Nimm gleich zwei. Sonst kommste ja wieder.'"
        }
    ]
},
{
    id: "sq_handwerker_wagen_2a",
    kind: "text",
    title: "Der Vorarbeiter",
    reqStory: "path_tapeklau_ja",
    text: "Ein Mann in Warnweste steht in deiner Tür, Klemmbrett in der Hand, freundlich, aber sehr bestimmt. 'Kollege. Ich hab hier ne Kamera im Treppenhaus und einen Materialschein, der nicht aufgeht.' Er schaut nicht auf dich, sondern auf deinen Schreibtisch, wo die Rolle liegt.",
    opts: [
        {
            t: "Rolle zurückgeben und entschuldigen",
            rem: "tape",
            m: 10, l: 0, a: 5, b: -5,
            r: "Du gibst zurück und entschuldigst dich ohne Ausrede. Der Vorarbeiter nickt langsam. 'Passiert. Beim nächsten Mal fragste.' Er geht, ohne es zu melden, und du hast eine Lektion darüber gelernt, wie billig Ehrlichkeit gewesen wäre."
        },
        {
            t: "Abstreiten - Tape sieht alles gleich aus",
            rep: { "Dr. Wichtig": -5 },
            m: 10, l: 5, a: 10, b: 20,
            r: "'Das ist meins, das sieht nur so aus.' Der Vorarbeiter sagt nichts weiter, dreht sich um und geht direkt ins Chefbüro. Nach einer Fremdfirmen-Beschwerde wegen Materialschwund fragt niemand mehr nach Details. Es geht dann nur noch um dich."
        },
        {
            t: "Sich mit Kaffee und einem offenen Ohr freikaufen",
            m: 20, l: -5, a: -10, b: 0,
            r: "Du bietest Kaffee an und hörst dir zwanzig Minuten die Estrich-Geschichte an, inklusive Bauleitung, Zeitplan und einem Kollegen namens Ferhat, der 'einfach nicht mitdenkt'. Am Ende darfst du die Rolle behalten. Er wollte nur, dass ihm mal jemand zuhört."
        }
    ]
},
{
    id: "sq_kopfhoerer_fund",
    kind: "text",
    title: "Die Kopfhörer im Besprechungsraum",
    text: "In Raum 2 liegen hochwertige Over-Ear-Kopfhörer auf dem Tisch. Der Raum war vormittags an eine externe Beraterin vergeben, die längst weg ist. Kein Name, kein Zettel, kein Fundbüro - dieses Haus hat kein Fundbüro, es hat nur Schubladen.",
    opts: [
        {
            t: "Einstecken. Wer sie vergisst, braucht sie nicht.",
            loot: "headphones",
            next: "path_kopfhoerer_behalten",
            m: 5, l: 5, a: -5, b: 5,
            r: "Sie sind bequem, sie dämpfen, und sie retten dir vermutlich den Nachmittag. Ganz hinten in deinem Kopf sitzt trotzdem die leise Stimme, die daran erinnert, dass 'vergessen' nicht 'weggeworfen' heißt."
        },
        {
            t: "Bei Gabi am Empfang abgeben",
            rep: { "Gabi": 5 },
            next: "path_kopfhoerer_abgeben",
            m: 10, l: -5, a: 0, b: -5,
            r: "Gabi nimmt sie entgegen, notiert Raum und Uhrzeit und legt sie in die Schublade, die es offiziell nicht gibt. 'Wenn sie sich bis Freitag nicht meldet', sagt sie beiläufig, 'reden wir nochmal.' Gabi ist die einzige Instanz in diesem Haus, die funktioniert."
        },
        {
            t: "Liegen lassen. Nicht dein Raum.",
            m: 2, l: 10, a: 5, b: 0,
            r: "Du lässt sie liegen und schließt die Tür. Am nächsten Morgen sind sie weg, und niemand weiß, wohin. In einem Gebäude mit dreihundert Menschen ist Nichtstun auch eine Entscheidung darüber, wer es bekommt."
        }
    ]
},
{
    id: "sq_kopfhoerer_fund_2a",
    kind: "text",
    title: "Die Beraterin kommt zurück",
    reqStory: "path_kopfhoerer_behalten",
    text: "Am Nachmittag steht eine Frau im Businesskostüm vor deinem Schreibtisch. 'Entschuldigung - der Empfang meinte, Sie hätten heute Vormittag in Raum 2 zu tun gehabt?' Ihr Blick wandert zu den Kopfhörern neben deiner Tastatur. Es sind eindeutig ihre. Sie sagt es nicht. Sie schaut nur.",
    opts: [
        {
            t: "Ehrlich sein und um Aufschub bitten",
            m: 15, l: -5, a: -10, b: 0,
            r: "Du gibst zu, dass du sie eingesteckt hast, und fragst, ob du sie bis Feierabend behalten darfst - Großraumbüro, Kopfschmerzen, Sie verstehen. Sie lacht überrascht und sagt ja. Ehrlichkeit ist so selten in diesem Gebäude, dass sie wie ein Trick wirkt."
        },
        {
            t: "Sofort rausrücken: 'Die lagen da, ich wollte sie sichern'",
            rem: "headphones",
            m: 5, l: 0, a: 0, b: -5,
            r: "Du reichst sie über den Tisch, bevor der Satz zu Ende ist. Sie lächelt professionell: 'Danke, dass Sie sie sichergestellt haben.' Beide wisst ihr, was 'sichergestellt' heißt. Beide lasst ihr es dabei. So funktioniert Diplomatie."
        },
        {
            t: "Ahnungslos bleiben und wegschauen",
            rep: { "Dr. Wichtig": -5 },
            m: 10, l: 10, a: 5, b: 20,
            r: "'Kopfhörer? Nee, keine Ahnung.' Sie schaut noch zwei Sekunden auf den Tisch, sagt freundlich 'Kein Problem' und geht. Ihr Abschlussbericht an die Geschäftsleitung enthält später einen Absatz über 'Beobachtungen zur Unternehmenskultur'. Nur einen. Er reicht."
        }
    ]
},


{
    id: "sq_schacht_2",
    kind: "text",
    title: "Der Kellerabgang",
    reqStory: "path_schacht_1",
    text: "Auf dem Weg zum Archiv triffst du Egon am Kellerabgang. Er wuchtet einen Karton die Treppe hoch, stellt ihn ab und schnauft. 'Der Kram da unten', sagt er und deutet mit dem Daumen nach hinten, 'der kommt immer wieder hoch. Egal wie oft de den runterbringst.'",
    opts: [
        {
            t: "Fragen, was in dem Karton ist",
            next: "path_schacht_2",
            m: 10, l: 0, a: 5, b: 0,
            r: "'Akten. Von früher.' Mehr sagt er nicht, aber beim Weggehen kommt noch ein Nachsatz über die Schulter: 'Die Frage is nich, was drin is. Die Frage is, wann.' Du stehst da wie festgewachsen. Das ist der Satz. Das ist wortwörtlich DER Satz aus dem Vorspann."
        },
        {
            t: "Mit anpacken",
            rep: { "Egon": 5 },
            next: "path_schacht_2",
            m: 15, l: -5, a: 0, b: -5,
            r: "Ihr tragt den Karton gemeinsam hoch. Oben angekommen sagt Egon: 'Siehste. Der Keller gibt nix her, ohne dass er was zurückwill.' Du bleibst auf der obersten Stufe stehen. Das ist wortwörtlich ein Satz aus Folge drei. Wörtlich. Er kann die Serie unmöglich schauen. Oder?"
        },
        {
            t: "Vorbeigehen, du hast zu tun",
            m: 5, l: 5, a: 0, b: 0,
            r: "Du nickst im Vorbeigehen und gehst weiter ins Archiv. Egon schnauft hinter dir weiter die Treppe hoch. Ein Hausmeister mit einem Karton, mehr ist da nicht, und es gibt in diesem Haus wahrhaftig genug echte Rätsel."
        }
    ]
},


{
    id: "sq_handwerker_wagen_2b",
    kind: "text",
    title: "Die Gegenleistung",
    reqStory: "path_tapeklau_fragen",
    text: "Der Vorarbeiter steht in deiner Tür, dieselbe Warnweste, dasselbe Klemmbrett - aber diesmal verlegen. 'Kollege. Sie sind doch der mit den Computern.' Er hält ein Tablet hoch, auf dem die Bauleitungs-App seit dem Morgen dieselbe Fehlermeldung zeigt. 'Ferhat sagt, das liegt am WLAN. Ferhat sagt viel.'",
    opts: [
        {
            t: "Freundlich ablehnen: Fremdgerät, keine Zuständigkeit",
            m: 5, l: 5, a: 5, b: 0,
            r: "Formal völlig korrekt: Fremdfirma, Fremdgerät, keine Handhabe. Er nickt und zieht ab. Die zwei Rollen Tape lagen trotzdem geschenkt in deiner Schublade, und das weiß er auch. Manche Rechnungen bleiben offen, ohne dass jemand sie stellt."
        },
        {
            t: "An Kevin weiterreichen - der übt gern",
            rep: { "Kevin": 3 },
            m: 5, l: 10, a: 0, b: 0,
            r: "Kevin stürzt sich auf das Tablet wie auf ein Geburtstagsgeschenk und löst das Problem in zwölf Minuten, von denen zehn aus Erzählen bestehen. Der Vorarbeiter hört geduldig zu. Beide sind danach hochzufrieden, und du hast in der Zeit tatsächlich gearbeitet."
        },
        {
            t: "Kurz draufschauen - Tape ist Tape",
            rep: { "Egon": 3 },
            m: 15, l: -5, a: 0, b: -5,
            r: "Die App hatte sich schlicht am Gäste-WLAN festgebissen. Zwei Minuten, erledigt. Der Vorarbeiter ist so dankbar, dass er dir seine Nummer aufschreibt: 'Wenn Sie mal was brauchen. Material, Werkzeug, egal.' Egon erfährt davon noch am selben Tag und nickt anerkennend. Beziehungen zu Handwerkern sind in diesem Haus die härtere Währung."
        }
    ]
},
{
    id: "sq_kopfhoerer_fund_2b",
    kind: "text",
    title: "Freitag ist noch weit",
    reqStory: "path_kopfhoerer_abgeben",
    text: "Gabi winkt dich zum Empfang. Die Kopfhörer liegen vor ihr auf dem Tresen. 'Die Dame hat sich gemeldet. Sie kommt erst nächsten Monat wieder und meinte, wer sie gefunden hat, soll sie behalten.' Sie schiebt sie dir zu. 'Ich hab gesagt, ich frag mal rum. Ich hab nicht gesagt, wen.'",
    opts: [
        {
            t: "Ins Fundbüro-Regal legen, wo sie hingehören",
            m: 10, l: -5, a: 5, b: 0,
            r: "Du bestehst darauf, dass sie ins Regal kommen. Gabi seufzt und legt sie in die Schublade zurück. Drei Wochen später sind sie weg, und niemand weiß, wohin. Korrektheit hat in diesem Haus eine erschreckend kurze Halbwertszeit."
        },
        {
            t: "Annehmen. Ehrlich währt am längsten.",
            loot: "headphones",
            rep: { "Gabi": 3 },
            m: 5, l: 0, a: -5, b: 0,
            r: "Du nimmst sie und weißt genau, dass du sie nur deshalb behalten darfst, weil du sie abgegeben hast. Das ist die Art von Gerechtigkeit, die in diesem Gebäude eigentlich nicht vorkommt. Gabi zwinkert und geht ans Telefon. Sie hat schon wieder recht behalten."
        },
        {
            t: "Gabi soll sie behalten",
            rep: { "Gabi": 10 },
            m: 5, l: 0, a: -5, b: 0,
            r: "'Behalt sie, du sitzt hier vorne im Lärm.' Gabi schaut dich an, als hättest du ihr einen Heiratsantrag gemacht, und sagt dann nur: 'Also gut.' Ab diesem Tag erfährst du Dinge, die andere erst zwei Tage später hören. Manche Investitionen zahlen sich in Informationen aus."
        }
    ]
},


    {
        id: "sq_zettel_monitor",
        reqStory: "path_pw_verraten",
        kind: "text",
        title: "Der Zettel",
        text: "Auf dem Weg zum Kopierer kommst du am Projektbüro vorbei. An Frau Özdemirs Monitor klebt ein gelber Zettel. Die Schrift ist gut lesbar, auch aus zwei Metern Entfernung.\n\nEs ist das Root-Passwort. Der Schreibtisch steht neben dem Besprechungstisch, an dem heute Nachmittag ein Kunde sitzt.",
        opts: [
            {
                t: "Zettel abnehmen und das Passwort ändern",
                m: 40, l: -20, a: 10, b: -20,
                rep: { "Frau Elster": 5 },
                r: "Du nimmst den Zettel mit und änderst das Passwort auf allen betroffenen Systemen. Es dauert vierzig Minuten und ist der einzige Weg, der die Sache wirklich beendet. Frau Özdemir wird sich morgen wundern und dich anrufen."
            },
            {
                t: "Nur den Zettel mitnehmen",
                m: 5, l: 5, a: 0, b: 10,
                r: "Der Zettel ist weg, das Passwort nicht. Sie hat es sich inzwischen gemerkt, und wer immer es beim Vorbeigehen gelesen hat, auch. Du hast ein Symptom entfernt und dich dabei besser gefühlt."
            },
            {
                t: "Sie bitten, ihn selbst zu entfernen",
                m: 15, l: -5, a: 10, b: -5,
                r: "Du erklärst ihr in drei Sätzen, warum ein Passwort am Monitor keins mehr ist. Sie nimmt den Zettel ab, entschuldigt sich und schreibt es sich in ihr Notizbuch. Das Notizbuch liegt offen auf dem Schreibtisch."
            },
            {
                t: "Einfach weitergehen",
                m: 2, l: 15, a: 0, b: 15,
                r: "Du gehst weiter. Der Zettel hängt bis Freitag. Es passiert vermutlich nichts, so wie bei den meisten Dingen dieser Art vermutlich nichts passiert, bis einmal doch etwas passiert."
            }
        ]
    },
    {
        id: "sq_maus_falle",
        reqStory: "path_maus_hof",
        char: "Egon",
        kind: "text",
        title: "Im Hof",
        text: "Auf dem Weg zum Container steht Egon im Hof und betrachtet zwei Lebendfallen. Beide sind leer, beide Köder sind weg.\n\n'Die sind schlauer als der Vertrieb', sagt er, ohne aufzusehen.",
        opts: [
            {
                t: "Besseren Köder vorschlagen",
                m: 10, l: 0, a: -5, b: 0,
                rep: { "Egon": 5 },
                r: "Du schlägst Erdnussbutter statt Käse vor, weil das im Internet steht. Egon findet das albern und probiert es trotzdem. Am nächsten Morgen sitzt eine Maus in der Falle und Egon sagt kein Wort darüber, wer recht hatte."
            },
            {
                t: "Egon deine Schokolade als Köder geben",
                rem: "chocolate",
                m: 10, l: 0, a: -10, b: 0,
                rep: { "Egon": 5 },
                r: "Er bricht ein Stück ab, legt es in die Falle und den Rest in seine Brusttasche. Beide Portionen erfüllen ihren Zweck. Deine Tafel ist weg und der Hof zehn Minuten lang ein friedlicher Ort."
            },
            {
                t: "Mit ihm überlegen, wo sie reinkommen",
                m: 25, l: -10, a: -5, b: -10,
                rep: { "Egon": 10 },
                r: "Ihr geht die Fassade ab und findet die Stelle: ein Lüftungsgitter hinter dem Papiercontainer, seit Jahren lose. Egon schraubt es fest. Es ist das erste Problem seit Wochen, das damit tatsächlich erledigt ist."
            },
            {
                t: "Weitergehen, ist nicht dein Thema",
                m: 5, l: 5, a: 0, b: 5,
                rep: { "Egon": -5 },
                r: "Du gehst vorbei. Egon sagt nichts, aber er sieht auf. Das ist bei ihm die ausführlichste Form der Enttäuschung, die es gibt."
            }
        ]
    },
    {
        id: "sq_bernd_schreibtisch",
        reqStory: "path_bernd_rechner",
        kind: "text",
        title: "Ein Schreibtisch wird geräumt",
        text: "Im Vertrieb steht der neue Kollege vor Detlefs altem Platz. Zwei Kartons, ein Locher, eine Kaffeetasse mit Fußballwappen, ein Foto.\n\n'Ich soll hier aufräumen. Aber der Rechner ist an, und da sind lauter Dateien drauf, die nicht mir gehören.'",
        opts: [
            {
                t: "Ihn selbst entscheiden lassen",
                m: 10, l: 10, a: 0, b: 10,
                rep: { "Frau Elster": -10 },
                r: "Du sagst, er solle löschen, was er nicht braucht. Er löscht gründlich. Zwei Wochen später sucht die Buchhaltung eine Aufstellung, die es nur einmal gab, und zwar auf diesem Rechner."
            },
            {
                t: "Die Daten sichern und den Rechner neu aufsetzen",
                m: 45, l: -25, a: 5, b: -20,
                rep: { "Frau Elster": 10, "Markus": 5 },
                r: "Du ziehst Detlefs Dateien auf ein Netzlaufwerk, dokumentierst den Vorgang und setzt das Gerät sauber neu auf. Der halbe Nachmittag ist weg, dafür gehört der Arbeitsplatz jetzt jemandem."
            },
            {
                t: "Nur die Anmeldung tauschen",
                m: 20, l: -10, a: 0, b: -5,
                r: "Neues Konto, alter Rechner, alte Dateien. Es ist schnell, es funktioniert, und in einem halben Jahr wird jemand fragen, warum in einem Vertriebsordner Detlefs Steuerunterlagen liegen."
            },
            {
                t: "Die Kiste mit den privaten Sachen beiseitestellen",
                m: 15, l: -5, a: 5, b: -5,
                r: "Du packst Tasse, Foto und Locher in einen der Kartons und schreibst Detlefs Namen drauf. Der Karton steht danach acht Monate im Lager. Abgeholt wird er nie, weggeworfen aber auch nicht."
            }
        ]
    },
    {
        id: "sq_alufolie_einkauf",
        reqStory: "path_folie_bleibt",
        kind: "text",
        title: "Besuch im Einkauf",
        text: "Der Einkauf sieht aus wie eine Küche kurz vor Weihnachten: Drei Router stecken in Alufolie, sauber gefaltet, mit umgeschlagenen Kanten.\n\nDrei Leute schauen dich erwartungsvoll an. Einer hält vorsorglich die Rolle bereit.",
        opts: [
            {
                t: "Ein Kabel verlegen und das WLAN vergessen",
                rem: "cable",
                m: 30, l: -15, a: -5, b: -15,
                r: "Du verlegst ein Netzwerkkabel quer durchs Büro und klebst es mit dem Rest deines Tapes fest. Der Einkauf ist online, die Folie darf bleiben, und alle sind zufrieden. Dein Ersatzkabel ist weg."
            },
            {
                t: "Auswickeln und den Grund erklären",
                m: 25, l: -10, a: 15, b: -10,
                r: "Du wickelst aus und erklärst, dass Metall Funk abschirmt und genau das der Grund für das fehlende WLAN ist. Zwei nicken, einer sagt: 'Aber sicherer ist es schon, oder?' Darauf gibt es keine Antwort, die hilft."
            },
            {
                t: "Die Folie gegen Abstand tauschen",
                m: 20, l: -5, a: 0, b: -10,
                r: "Du bietest an, die Geräte an eine Wandhalterung zu setzen, weg von den Schreibtischen. Das ist ihnen sicher genug, das WLAN läuft wieder, und alle drei halten das für einen Kompromiss. Es ist keiner, aber es wirkt wie einer."
            },
            {
                t: "Herrn Aluhut zum Ansprechpartner machen",
                m: 15, l: 10, a: -10, b: 10,
                r: "Du erklärst ihn zum 'Beauftragten für Abschirmfragen im Einkauf'. Er nimmt die Aufgabe sehr ernst, wickelt eigenhändig alles wieder aus, um es 'fachgerecht zu prüfen', und ruft dich seitdem nur noch einmal pro Woche an."
            }
        ]
    },
    {
        id: "sq_westfluegel_heizung",
        reqStory: "path_heizluefter",
        char: "Egon",
        kind: "text",
        title: "Westflügel",
        text: "Im Westflügel ist es kalt genug, dass man den Atem sieht. Unter drei Schreibtischen brummen drei Heizlüfter, alle an derselben Steckdosenleiste, alle auf Stufe zwei.\n\nDie Leiste ist warm. Wärmer als die Heizkörper.",
        opts: [
            {
                t: "Die Lüfter einsammeln",
                m: 15, l: -5, a: 20, b: -10,
                r: "Du trägst drei Heizlüfter aus dem Westflügel und erntest drei sehr deutliche Meinungen. Formal ist es richtig: Die Leiste war eine Brandlast. Menschlich fühlt es sich an, als hättest du drei Leuten die Jacke weggenommen."
            },
            {
                t: "Die Heizung reparieren lassen, statt Symptome zu jagen",
                m: 20, l: -10, a: 5, b: -10,
                rep: { "Egon": 10 },
                r: "Du gehst mit Egon in den Heizungskeller. Ein Ventil steht seit Montag auf null, weil jemand daran vorbeigekommen ist. Zwei Umdrehungen später wird es warm, und drei Heizlüfter werden von allein überflüssig."
            },
            {
                t: "Eine stärkere Sicherung einbauen lassen",
                m: 10, l: 5, a: 0, b: 20,
                r: "Du schlägst vor, den Kreis abzusichern. Egon sagt sehr langsam: 'Eine stärkere Sicherung.' Ihr schaut euch an, und keiner von euch beiden erwähnt den Vorschlag jemals wieder."
            },
            {
                t: "Die Lüfter auf drei Stromkreise verteilen",
                m: 25, l: -10, a: 0, b: -15,
                rep: { "Egon": 5 },
                r: "Du verteilst die Geräte auf drei getrennte Kreise und beschriftest die Leisten. Die Sicherung hält, die Leute bleiben warm, und die eigentliche Ursache — eine Heizung, die seit Montag aus ist — steht jetzt schriftlich in einer Meldung."
            }
        ]
    },

/* -------------------------------------------------------------------------
   Dreiteiler wave 3 (v5.0): sidequest chains. Two of them deliberately
   switch medium - approach in the phone chat, consequence as a terminal
   scene (and once the other way round) - so the messenger carries story
   weight instead of decoration. Duplicate check against the stock
   (2026-08): Probealarm (5x), Aufzug (3x), Zimmerpflanze, Poststelle, the
   Schmidt memorial box and the fruit-fly plague (donut fertiliser chain)
   are taken - the fruit basket below therefore decays into BUREAUCRACY,
   not into biology. Flag setting inside phone events happens in the
   RESULT (res.next), not in node options - those only navigate.
   ------------------------------------------------------------------------- */
{
    id: "sq_kevin_geheim_1",
    char: "Kevin",
    kind: "phone",
    appName: "WhatsApp",
    title: "Kevin",
    startNode: "root",
    nodes: {
        root: {
            text: "Kevin: 'bist du im haus'\n\nKevin: 'wenn du die tage mal im 3. bist. treppenhaus. hinterer teil'\n\nKevin: 'sag keinem was'\n\nKevin: 'lohnt sich'",
            opts: [
                { t: "'Worum geht es?'", next: "frage" },
                { t: "'Ok. Die Tage.'", next: "end_zusage" },
                { t: "'Kevin, ich hab zu tun.'", next: "end_absage" }
            ]
        },
        frage: {
            text: "Kevin: 'nicht im chat'\n\nKevin: 'die lesen mit'\n\nKevin: 'wer ist die? gute frage'\n\nKevin: '👀'",
            opts: [
                { t: "'Na gut. Die Tage.'", next: "end_zusage" },
                { t: "'Du hast zu viele Filme gesehen.'", next: "end_absage" }
            ]
        }
    },
    results: {
        end_zusage: {
            txt: "Kevin: '👍'\n\nKevin: 'hinterer teil. wo die lampe flackert'\n\nDie Lampe flackert dort seit Jahren. Du hast sie nie reparieren lassen. Jetzt weißt du wieder nicht, warum eigentlich.",
            m: 5, l: 0, a: 0, b: 0,
            next: "sq_kevin_termin"
        },
        end_absage: {
            txt: "Kevin: 'ok'\n\nKevin: 'dein verlust'\n\nEr schreibt nichts mehr. Den Rest des Tages fragst du dich in unregelmäßigen Abständen, was im dritten Stock ist.",
            m: 5, l: 0, a: 5, b: 0
        }
    }
},
{
    id: "sq_kevin_geheim_2",
    char: "Kevin",
    kind: "text",
    title: "Hinterer Teil, dritter Stock",
    reqStory: "sq_kevin_termin",
    reqStoryAge: 1,
    text: "Kevin wartet im Treppenhaus, wo die Lampe flackert, und sieht sich zweimal um, obwohl niemand da ist. Dann tritt er zur Seite. Hinter ihm steht ein alter Snackautomat, ausgestöpselt. 'Der wird seit dem Umbau nicht mehr befüllt', sagt Kevin. 'Aber Fach C4 klemmt. Und in C4 wird immer noch geliefert. Frag nicht, warum.' Er nickt feierlich. 'Willkommen im Club.' Welcher Club, fragst du nicht. Als du vom Automaten aufsiehst, ist er schon auf der Treppe.",
    opts: [
        {
            t: "'Kevin! Wer beliefert einen toten Automaten?'",
            rep: { "Kevin": -5 },
            m: 10, l: 0, a: 5, b: 0,
            r: "Kevin bleibt auf der Treppe stehen und sieht dich lange an. 'Musst du immer alles kaputt fragen?' Er kommt die Stufen wieder hoch und stellt sich vor die Scheibe, bis du gegangen bist. Die Lampe flackert dir hinterher."
        },
        {
            t: "Vor der Scheibe in die Hocke gehen",
            m: 10, l: 0, a: -10, b: 0,
            r: "CMD:OPEN_VENDING"
        },
        {
            t: "Weitergehen",
            m: 5, l: 0, a: 0, b: 0,
            r: "Du gehst weiter. Hinter dir flackert die Lampe einmal, als hätte sie mehr von dir erwartet."
        }
    ]
},
{
    id: "sq_berater_1",
    kind: "text",
    title: "Der Herr in Grau",
    text: "An der Etagentür steht ein Mann in grauem Anzug und lächelt geduldig. 'Ich komme nicht rein — mein Ausweis ist noch in der Anmeldung. Ich bin der neue Berater fürs Transformationsprojekt.' Er hält einen Laptop unterm Arm und sagt das Wort 'Transformationsprojekt', als wäre damit alles erklärt. Du hast von keinem Projekt gehört.",
    opts: [
        {
            t: "'Ohne Ausweis kann ich Sie nicht reinlassen.'",
            m: 10, l: 0, a: 5, b: -5,
            r: "Er nickt, fast erfreut. 'Sehr gut. Sicherheitskultur.' Er notiert etwas in ein kleines Buch und stellt sich neben die Tür, wartend, lächelnd. Als du später wieder vorbeikommst, ist er weg. Oder drin."
        },
        {
            t: "Zur Anmeldung begleiten, den langen Weg",
            m: 25, l: -5, a: 5, b: -5,
            r: "Ihr lauft schweigend durchs Treppenhaus. An der Anmeldung kennt ihn niemand, aber er bleibt vollkommen ruhig und beginnt, Formulare auszufüllen. Beim Weggehen hörst du ihn sagen: 'Kein Problem, ich kenne den Prozess.' Es klingt, als hätte er ihn geschrieben."
        },
        {
            t: "Die Tür aufhalten. Wird schon stimmen.",
            m: 5, l: 5, a: 0, b: 5,
            next: "sq_berater_drin",
            r: "'Vielen Dank.' Er geht zielstrebig den Flur hinunter, biegt in Raum 1.14 ab und schließt leise die Tür. Zielstrebig. In ein Gebäude, das er angeblich nicht kennt."
        }
    ]
},
{
    id: "sq_berater_2",
    char: "Gabi",
    kind: "phone",
    appName: "Messages",
    reqStory: "sq_berater_drin",
    reqStoryAge: 1,
    title: "Gabi (Empfang)",
    startNode: "root",
    nodes: {
        root: {
            text: "Gabi: 'Sag mal. Hast DU einen Mann in Grau reingelassen?'\n\nGabi: 'Er sitzt seit gestern in 1.14. Mit Laptop. Er holt sich morgens Kaffee und grüßt alle mit Vornamen.'\n\nGabi: 'Niemand weiß, zu wem er gehört. ALLE denken, er gehört zu jemand anderem.'",
            opts: [
                { t: "'Er sagt, er ist vom Transformationsprojekt.'", next: "projekt" },
                { t: "'Nie gesehen.'", next: "end_leugnen" }
            ]
        },
        projekt: {
            text: "Gabi: 'Es gibt kein Transformationsprojekt.'\n\nGabi: 'Ich hab die Raumbelegung geprüft. 1.14 ist als frei gebucht.'\n\nGabi: 'Er hat für morgen einen Termin eingestellt. Titel: \"Kick-off\". Vier Leute haben schon zugesagt.'",
            opts: [
                { t: "[Der Anmeldung Bescheid geben]", next: "end_melden" },
                { t: "[Erst mal beobachten. Vielleicht regelt es sich.]", next: "end_beobachten" }
            ]
        }
    },
    results: {
        end_melden: {
            txt: "Gabi: 'Mach ich mit. Ich schick den Sicherheitsdienst hoch.'\n\nGabi: 'Falls er WIRKLICH von irgendwas ist, warst du das nicht. 🙃'\n\nDer Sicherheitsdienst findet Raum 1.14 leer. Auf dem Tisch: ein Flipchart mit drei Kreisen und dem Wort SYNERGIE.",
            m: 10, l: 0, a: 5, b: -10
        },
        end_beobachten: {
            txt: "Gabi: 'DU willst beobachten. Er hat inzwischen ein Namensschild.'\n\nGabi: 'Selbst laminiert. Ich erkenne unser Laminiergerät.'\n\nDu beschließt, morgen mal an 1.14 vorbeizugehen. Rein zufällig.",
            m: 5, l: 5, a: 0, b: 5
        },
        end_leugnen: {
            txt: "Gabi: 'Interessant.'\n\nGabi: 'Auf dem Türkamera-Standbild hält ihm nämlich jemand die Tür auf.'\n\nGabi: 'Die Frisur kommt mir bekannt vor. 🙃'\n\nSie schickt das Bild nicht. Sie muss auch nicht.",
            m: 5, l: 0, a: 5, b: 5
        }
    }
},
{
    id: "sq_berater_3",
    kind: "text",
    reqStory: "sq_berater_drin",
    reqStoryAge: 2,
    title: "Kick-off in 1.14",
    text: "Im Vorbeigehen siehst du es durch die Glasscheibe von Raum 1.14: Der Herr in Grau steht am Flipchart, sechs Leute sitzen um den Tisch, auf dem Papier drei Kreise und das Wort SYNERGIE. Zwei der sechs machen sich Notizen. Einer ist aus der Geschäftsleitung.",
    opts: [
        {
            t: "Reingehen und die Ausweisfrage stellen, vor allen",
            m: 15, l: 0, a: -5, b: 10,
            r: "Es wird sehr still. Der Herr in Grau lächelt geduldig. 'Ein wichtiger Punkt. Sicherheitskultur. Nehmen wir mit auf.' Er schreibt SICHERHEITSKULTUR in einen der Kreise. Die Runde nickt. Du stehst noch im Raum und bist schon kein Thema mehr."
        },
        {
            t: "Weitergehen. Das Haus hat entschieden.",
            m: 5, l: 5, a: 5, b: 0,
            r: "Wer einen Termin hat, existiert — so funktioniert diese Firma. Später hängt in der Teeküche ein Aushang: 'Transformationsprojekt: erste Ergebnisse folgen.' Es gibt jetzt ein Transformationsprojekt. Du warst dabei, als es nicht entstanden ist."
        },
        {
            t: "Sich dazusetzen und mitschreiben",
            m: 25, l: 5, a: -5, b: -5,
            r: "Du nickst an den richtigen Stellen und notierst Wörter, die keine Sätze ergeben. Nach dem Termin steht dein Name im Verteiler des Projekts, das es nicht gibt. Es ist der karrierefreundlichste Unsinn, an dem du je beteiligt warst."
        }
    ]
},
{
    id: "sq_ersthelfer_1",
    kind: "text",
    title: "Ernannt",
    text: "Am schwarzen Brett hängt eine neue Liste: 'Betriebliche Ersthelfer — Stand aktuell'. Zwei Namen. Der zweite ist deiner. Du hast dich nie gemeldet, nie eine Schulung besucht, nie ein Formular unterschrieben. Daneben, handschriftlich: 'Schulung wird nachgereicht.'",
    opts: [
        {
            t: "Schriftlich widersprechen",
            m: 25, l: 0, a: 10, b: 0,
            r: "Du füllst das Widerspruchsformular aus. Die Antwort kommt schnell und freundlich: Der Widerspruch werde geprüft — zuständig für die Prüfung sei der betriebliche Ersthelfer. Du liest den Satz dreimal. Er wird nicht besser."
        },
        {
            t: "Den Verbandskasten wenigstens mal inspizieren",
            m: 20, l: -5, a: 5, b: -5,
            next: "sq_ersthelfer_amt",
            r: "Der Kasten hängt im Flur, versiegelt mit Staub. Laut Prüfplakette zuletzt kontrolliert vor vier Jahren. Das Pflasterset ist eingetrocknet, die Rettungsdecke raschelt verdächtig, aber die Schere ist gut. Du notierst eine Nachbestellung. Ab jetzt bist du das wohl wirklich."
        },
        {
            t: "Ignorieren. Was soll schon passieren.",
            m: 5, l: 10, a: 0, b: 0,
            next: "sq_ersthelfer_amt",
            r: "Du lässt die Liste hängen. Auf der Treppe begegnet dir jemand mit einem Karton voller Tacker. Du beschließt, nicht darüber nachzudenken, was davon dich jetzt etwas angeht."
        }
    ]
},
{
    id: "sq_ersthelfer_2",
    kind: "text",
    reqStory: "sq_ersthelfer_amt",
    reqStoryAge: 1,
    title: "Der erste Einsatz",
    text: "Jemand aus dem Vertrieb steht vor deinem Büro und hält den Zeigefinger hoch wie ein Beweisstück. Ein Papierschnitt, kaum zu sehen. 'Sie sind doch der Ersthelfer. Das muss dokumentiert werden. Ins Verbandbuch. Wegen der Berufsgenossenschaft.' Hinter ihm warten zwei Kollegen. Ob als Zeugen oder aus Neugier, ist nicht zu erkennen.",
    opts: [
        {
            t: "Volles Programm: Pflaster, Verbandbuch, Unterschrift",
            m: 20, l: -5, a: 10, b: -5,
            r: "Du desinfizierst, klebst, dokumentierst. Art der Verletzung: 'Schnitt, papierbedingt'. Erstversorgung: 'Pflaster, Zuspruch'. Der Vertriebler liest deinen Eintrag Korrektur. Die Zeugen nicken. Es ist der ordentlichste Moment deiner Woche, und der sinnloseste."
        },
        {
            t: "'Das heilt an der Luft.'",
            m: 5, l: 5, a: 0, b: 10,
            r: "Der Zeigefinger senkt sich langsam. 'Das kommt ins Protokoll.' Welches Protokoll, weißt du nicht. Dass es existiert, steht außer Frage — samt deinem Namen, gut lesbar."
        },
        {
            t: "Schokolade als Schmerzensgeld reichen",
            rem: "chocolate",
            m: 5, l: 0, a: -5, b: 0,
            r: "'Schokolade?' — 'Bewährtes Hausmittel.' Er isst sie noch im Flur, besänftigt. Das Verbandbuch bleibt zu, die Zeugen zerstreuen sich. Manche Erste Hilfe wirkt über den Magen."
        }
    ]
},
{
    id: "sq_obstkorb_1",
    kind: "text",
    title: "Fit im Betrieb",
    text: "In der Teeküche der Etage steht ein Obstkorb. Groß, geflochten, mit Schleife und Kärtchen: 'Initiative FIT IM BETRIEB — greifen Sie zu!' Bananen, Äpfel, zwei Kiwis, eine einzelne Ananas als Zentrum der Komposition. Niemand greift zu. Alle warten, wer sich zuerst traut.",
    opts: [
        {
            t: "Sich als Erster bedienen",
            m: 5, l: 0, a: -5, b: 0,
            r: "Du nimmst einen Apfel, mitten im Berufsverkehr der Teeküche. Zwei Leute sehen zu. Kaum bist du draußen, hörst du hinter dir das Rascheln der Nachahmer. Jemand musste das Eis brechen. Der Apfel ist gut."
        },
        {
            t: "Die Ananas in Sicherheit bringen",
            m: 10, l: 0, a: -5, b: 5,
            next: "sq_obstkorb_steht",
            r: "Die Ananas wandert in dein Büro, als Trophäe und Raumschmuck. Was man mit einer Ananas ohne Messer und ohne Plan anfängt, wird sich zeigen. Der Korb sieht ohne sein Zentrum seltsam führungslos aus."
        },
        {
            t: "Nicht anrühren. Gehört ja allen.",
            m: 5, l: 5, a: 0, b: 0,
            next: "sq_obstkorb_steht",
            r: "Du nimmst nichts. Alle nehmen nichts. Der Korb steht da wie ein Denkanstoß, den keiner bestellt hat, und die Bananen beginnen ihre stille Verwandlung."
        }
    ]
},
{
    id: "sq_obstkorb_2",
    kind: "text",
    reqStory: "sq_obstkorb_steht",
    reqStoryAge: 1,
    title: "Die Entnahmeliste",
    text: "Am Obstkorb klebt jetzt eine Liste, sauber liniert, mit Kugelschreiber an einer Schnur: 'Entnahmeliste — im Sinne der Fairness bitte Name, Datum und Obstart eintragen. F. Elster.' Seit die Liste hängt, hat niemand mehr etwas genommen. Die Bananen sind ins Fleckige gewechselt und werden von einem Formular bewacht.",
    opts: [
        {
            t: "Weder Obst noch Liste anfassen",
            m: 5, l: 10, a: 0, b: 0,
            r: "Du gehst vorbei wie an einer Baustelle. Hinter dir raschelt nichts. Der Korb und die Liste belagern sich gegenseitig, und das Obst verliert."
        },
        {
            t: "Sich eintragen und demonstrativ eine Banane nehmen",
            m: 10, l: 0, a: -5, b: 0,
            rep: { "Frau Elster": 5 },
            r: "Name, Datum, 'Banane (1 Stk.)'. Deine Zeile ist die erste. Als du gehst, tritt hinter dir jemand an die Liste und beginnt zu schreiben. Systeme brauchen einen ersten Eintrag, sonst bleiben sie Drohungen."
        },
        {
            t: "Einen Apfel nehmen, ohne Eintrag",
            m: 5, l: 5, a: -5, b: 5,
            rep: { "Frau Elster": -5 },
            r: "Der Apfel schmeckt normal, aber er isst sich wie Diebesgut. Die Liste hat jetzt eine Lücke, und du weißt aus Erfahrung: Lücken sind das Einzige, was in diesem Haus zuverlässig auffällt."
        }
    ]
},
{
    id: "sq_obstkorb_3",
    kind: "text",
    reqStory: "sq_obstkorb_steht",
    reqStoryAge: 2,
    title: "Erfolgreich abgeschlossen",
    text: "Der Obstkorb ist weg. An seiner Stelle steht ein Aufsteller mit QR-Code: 'Ihre Meinung zählt! Wie fanden Sie die Initiative FIT IM BETRIEB?' Daneben ein Aushang: Aufgrund des großen Erfolgs werde die Initiative künftig quartalsweise wiederholt. Über den Verbleib des Obsts existieren keine Unterlagen.",
    opts: [
        {
            t: "Fünf Sterne, weitergehen",
            m: 5, l: 5, a: 0, b: -5,
            r: "Fünf Sterne für einen Korb, aus dem fast niemand etwas hatte. Irgendwo entsteht daraus eine Folie mit einem Balkendiagramm, und das Balkendiagramm wird glücklich sein."
        },
        {
            t: "Ehrlich antworten, mit Verlaufsbeschreibung",
            m: 15, l: -5, a: -5, b: 5,
            r: "Du beschreibst den Werdegang des Korbs von der Komposition bis zur Belagerung, sachlich, in ganzen Sätzen. Das Formular bedankt sich und fragt am Ende nach Name und Abteilung. Anonym ist die Umfrage nur in der Überschrift."
        },
        {
            t: "Bei der Initiative anrufen und Nachschub loben",
            m: 10, l: 5, a: -5, b: 5,
            r: "Die Hotline ist elektrisiert — endlich Resonanz! Man bedankt sich für das 'wertvolle Engagement' und kündigt an, das Format auszubauen. Du ahnst, was du getan hast. Demnächst stehen hier zwei Körbe."
        }
    ]
},
{
    id: "sq_markus_schritte_1",
    char: "Markus",
    kind: "phone",
    appName: "Teams",
    title: "Markus",
    startNode: "root",
    nodes: {
        root: {
            text: "Markus: 'BRO!'\n\nMarkus: 'Abteilungs-Challenge!! Schrittzähler, eine Woche, IT gegen Vertrieb gegen Buchhaltung 💪'\n\nMarkus: 'Hab dich schon eingetragen. Du dankst mir später.'",
            opts: [
                { t: "'Trag mich wieder aus.'", next: "austragen" },
                { t: "'Von mir aus. Was zählt?'", next: "end_dabei" }
            ]
        },
        austragen: {
            text: "Markus: 'Geht nicht mehr, Anmeldeschluss war eben 😅'\n\nMarkus: 'Komm schon. Die BUCHHALTUNG führt gerade. DIE BUCHHALTUNG.'\n\nMarkus: 'Frau Sonntag macht 12.000 Schritte am Tag. ZWÖLFTAUSEND.'",
            opts: [
                { t: "'Na schön. Für die Ehre.'", next: "end_dabei" },
                { t: "'Dann hat die Buchhaltung es verdient.'", next: "end_raus" }
            ]
        }
    },
    results: {
        end_dabei: {
            txt: "Markus: 'SO siehts aus 💪💪'\n\nMarkus: 'Zwischenstand kommt täglich. Enttäusch mich nicht.'\n\nDu siehst an dir herunter. Dein Arbeitsplatz ist drei Meter vom Serverraum entfernt. Das wird kein fairer Wettkampf.",
            m: 5, l: -5, a: 0, b: 0,
            next: "sq_schritte_dabei"
        },
        end_raus: {
            txt: "Markus: 'Schwach.'\n\nMarkus: 'Ich sag das nur einmal: Schwach.'\n\nEr schickt noch ein einzelnes 💔 hinterher. Es ist erstaunlich wirkungsvoll für ein Emoji.",
            m: 5, l: 5, a: 0, b: 0,
            rep: { "Markus": -5 }
        }
    }
},
{
    id: "sq_markus_schritte_2",
    kind: "text",
    reqStory: "sq_schritte_dabei",
    reqStoryAge: 1,
    title: "Der Zwischenstand hängt aus",
    text: "In der Teeküche hängt ein Ausdruck: 'SCHRITT-CHALLENGE — Zwischenstand'. Buchhaltung vorn, Vertrieb dahinter, die IT abgeschlagen auf dem letzten Platz. Hinter dem IT-Balken hat jemand handschriftlich ergänzt: 'sitzen viel'. Markus hat deinen Namen gelb markiert. Als Ansporn, vermutlich.",
    opts: [
        {
            t: "Ab jetzt jede Etage zu Fuß, jede Runde mitnehmen",
            m: 25, l: -15, a: 5, b: 0,
            rep: { "Markus": 5 },
            r: "Treppe statt Aufzug, der lange Flur statt der kurze, der Drucker am anderen Ende. Abends brummen die Beine, und der Balken der IT wächst um ein sichtbares Stück. Markus schickt drei Flammen-Emojis. Du hast dir schon sinnlosere Anerkennung härter erarbeitet."
        },
        {
            t: "Das Handy auf den Aktenwagen der Hauspost legen",
            m: 10, l: 5, a: -5, b: 5,
            r: "Der Wagen rollt den ganzen Tag durchs Haus, dein Schrittzähler rollt mit. Bei Feierabend führst du die Einzelwertung mit weitem Abstand. Markus ist zu Tränen gerührt. Das schlechte Gewissen hält sich in Grenzen, aber es hält sich."
        },
        {
            t: "Kopfhörer auf und Treppen-Intervalle",
            m: 20, l: -10, a: -10, b: 0,
            req: "headphones",
            rep: { "Markus": 5 },
            r: "Mit Musik sind Treppen ein Taktspiel. Vier Stockwerke rauf, vier runter, der Bass zählt mit. Unten wartet Markus mit erhobener Faust, und ausnahmsweise erwiderst du sie. Der IT-Balken bekommt Nachschub, du bekommst einen freien Kopf."
        }
    ]
},

{
    /* Dreiteiler wave 4 (v5.0): reverse cross-pool - the cold call was the
       opener (call_kalt_1), the consequence walks in through the door. */
    id: "sq_brandt_1",
    kind: "text",
    reqStory: "call_brandt_kommt",
    reqStoryAge: 1,
    title: "Wie telefonisch vereinbart",
    text: "Am Empfang steht ein Mann im Sakko, ein Rollup-Banner unterm Arm wie ein Feldzeichen. 'Herr Brandt! Wie telefonisch vereinbart!' Gabi hat ihn zu dir durchgestellt, mit dem Gesichtsausdruck von jemandem, der ganz genau weiß, wer hier was vereinbart hat. Das Banner entfaltet sich von allein ein Stück. Es will das hier.",
    opts: [
        {
            t: "Den Termin durchstehen, mit Würde",
            m: 35, l: 0, a: 10, b: 0,
            r: "Vierzig Minuten Folien. Ganzheitlich, skalierbar, eine Roadmap mit drei Horizonten. Du unterschreibst nichts, nickst sparsam und begleitest ihn hinaus. An der Tür schüttelt er dir lange die Hand: 'Ein sehr gutes Erstgespräch.' Es wird ein Protokoll davon geben. Du wirst darin als 'interessiert' geführt."
        },
        {
            t: "Nach oben durchreichen: 'Das ist Chefsache.'",
            m: 10, l: 5, a: -5, b: 5,
            rep: { "Dr. Wichtig": -5 },
            next: "sq_brandt_chefsache",
            r: "Du meldest Brandt bei Dr. Wichtig an und gehst. Eine Stunde später sind die beiden noch im Gespräch, und durch die Glastür siehst du das Schlimmste: Sie verstehen sich. Auf dem Flipchart steht bereits das Wort SYNERGIEPOTENZIAL. Was immer daraus wird — es trägt deine Anmeldung."
        },
        {
            t: "Gabi um einen Notfall bitten",
            m: 10, l: 0, a: -5, b: 0,
            rep: { "Gabi": 5 },
            r: "Gabi erscheint nach zwei Minuten mit ernster Miene: 'Der Termin mit dem Brandschutz — die warten.' Es gibt keinen Termin und keinen Brandschutz, aber Herr Brandt weicht Autorität instinktiv aus. Sie eskortiert ihn hinaus und sagt im Vorbeigehen, ohne die Lippen zu bewegen: 'Du schuldest mir was.'"
        }
    ]
},

/* -------------------------------------------------------------------------
   Item discovery (v5.0). The loot sits in the OPENER, not in an aged
   follow-up: reqStoryAge never opens in day mode, so a tool hidden behind
   it would exist for week players only. The aged part adds consequence,
   never a second item - that keeps both modes equal on equipment and still
   gives the week something the day cannot have.

   Neither opener announces itself as a find: one is a propped-open fire
   door, the other a routine memory upgrade. Duplicate check (2026-08):
   the shredder already hides a USB stick, Rack 5 is heavily used, and fire
   safety exists as a topic (extinguisher, safety officer) but never as a
   door tied open.
   ------------------------------------------------------------------------- */
{
    id: "sq_brandtuer_1",
    kind: "text",
    title: "Die Tür im Ostflügel",
    text: "Im Ostflügel steht die Brandschutztür zum Treppenhaus offen. Nicht ein Stück — ganz. Jemand hat sie mit einer Krawatte am Geländer festgebunden, dunkelblau mit diagonalen Streifen, sorgfältig verknotet. Darunter ein Karton, der offenbar oft hier durchgeschoben wird.",
    opts: [
        {
            t: "Die Tür schließen und die Krawatte hängen lassen",
            m: 10, l: -5, a: 0, b: -5,
            r: "Tür zu, Krawatte baumelt am Geländer wie ein Wimpel. Beim nächsten Vorbeigehen ist die Tür wieder offen und der Knoten neu. Der Gegner ist geduldiger als du."
        },
        {
            t: "Blaschke Bescheid geben",
            m: 15, l: 0, a: -5, b: -5,
            r: "'Ostflügel? Die Tür ist seit dem Umbau zu schwer.' Blaschke seufzt tief. 'Ich bring einen Türschließer. Nächste Woche.' Immerhin weiß es jetzt jemand, dessen Zuständigkeit es tatsächlich ist."
        },
        {
            t: "Knoten lösen, Tür schließen, Vorgang notieren",
            m: 20, l: -10, a: 0, b: -5,
            loot: "tie",
            next: "sq_brandtuer_frei",
            r: "Der Knoten ist fest und der Stoff gut. Die Tür fällt ins Schloss, wie sie soll, und du trägst den Vorfall in die Liste ein, die es dafür geben müsste und ab heute gibt. Die Krawatte behältst du erst mal. Irgendwer wird sie vermissen."
        },
        {
            t: "Nicht deine Tür, nicht dein Stockwerk",
            m: 5, l: 10, a: 0, b: 5,
            r: "Du gehst durch und lässt alles, wie es ist. Zwei Schritte weiter kommt dir der Gedanke, dass Brandschutztüren einen Zweck haben. Vier Schritte weiter ist der Gedanke wieder weg."
        }
    ]
},
{
    id: "sq_brandtuer_2",
    kind: "text",
    reqStory: "sq_brandtuer_frei",
    reqStoryAge: 1,
    title: "Rundmail des Brandschutzbeauftragten",
    text: "Eine Rundmail an alle: 'Erfreulicherweise wurde die dauerhaft geöffnete Brandschutztür im Ostflügel gemeldet und gesichert. Wir danken der aufmerksamen Person.' Zwei Absätze später, kleiner: 'Der Eigentümer eines dort verwendeten Kleidungsstücks möge sich melden.'",
    opts: [
        {
            t: "Nichts sagen. Beide Absätze übergehen.",
            m: 5, l: 5, a: 0, b: 0,
            r: "Du liest die Mail, du löschst die Mail. Irgendwo im Haus fehlt jemandem eine Krawatte, und irgendwo im Haus ist eine Tür zu. Beides ist in Ordnung."
        },
        {
            t: "Sich als aufmerksame Person melden",
            m: 10, l: 0, a: -5, b: -10,
            r: "Du antwortest sachlich und ohne das Kleidungsstück zu erwähnen. Die Antwort kommt vom Brandschutzbeauftragten persönlich, drei Zeilen, mit dem Wort 'vorbildlich' darin. Du liest es zweimal, dann verschiebst du die Mail in einen Ordner, den es vorher nicht gab."
        },
        {
            t: "Die Krawatte anonym in die Hauspost geben",
            rem: "tie",
            m: 10, l: 0, a: -5, b: 0,
            r: "Ohne Absender, ohne Zettel, adressiert an den Brandschutzbeauftragten. Zwei Tage später hängt im Ostflügel ein neuer Aushang: 'Türkeile sind erhältlich beim Facility Management.' Manchmal reicht ein Beweisstück."
        }
    ]
},

/* -------------------------------------------------------------------------
   The case of the quiet corner (v5.0): a three-parter played straight as a
   detective story - observation, deduction, reveal. The opener runs in day
   mode like any other event; only the deductions are dated, so week players
   get the case and day players get the crime scene.

   The culprit is the CEO's son, established in call_junior. Nothing about
   the reveal is new lore - the deductions only point at what the game has
   already shown. Duplicate check (2026-08): sq_wc_1 (occupied cabin) and
   sq_wc_2b (the HR toilet) exist and are different scenes.
   ------------------------------------------------------------------------- */
{
    id: "sq_wc_fall_1",
    kind: "text",
    title: "Der Tatort",
    text: "Die Herrentoilette im zweiten Stock sieht aus, als hätte dort jemand gefeiert und verloren. Papierhandtücher im Becken, ein Fußabdruck an der Kabinentür, und über allem der süßliche Geruch von etwas, das nicht ins Haus gehört. Es ist das dritte Mal in dieser Woche.",
    opts: [
        {
            t: "Egon informieren und weitergehen",
            m: 5, l: 0, a: 0, b: 0,
            r: "Egon hört sich das an, ohne den Blick vom Werkzeugkoffer zu heben. 'Dritte Mal, ja. Ich putz das weg, wie immer.' Er sagt es ohne Groll. Das ist das Schlimmste daran."
        },
        {
            t: "Den Raum ansehen, bevor jemand aufräumt",
            m: 10, l: -5, a: 0, b: 0,
            next: "wc_fall_offen",
            r: "Du gehst nicht rein, du liest. Der Abdruck an der Tür ist klein, Schuhgröße achtunddreißig, höchstens. Die Papierhandtücher liegen nicht verstreut, sondern gezielt: jemand hat sie geworfen und gezielt. In der Ecke steht eine Dose, grün, unbeschriftet. Du fotografierst alles, bevor Egon kommt."
        },
        {
            t: "Tür zu und Etage wechseln",
            m: 5, l: 10, a: -5, b: 0,
            r: "Drei Treppen tiefer gibt es auch eine Toilette. Sie ist sauber, gut beleuchtet und sechs Minuten entfernt. Der Preis der Feigheit ist berechenbar."
        },
        {
            t: "Selbst aufräumen. Irgendwer muss.",
            m: 20, l: -10, a: 10, b: -5,
            r: "Handschuhe aus dem Serverraum, zehn Minuten, ein sehr schweigsamer Weg zurück an den Platz. Niemand hat es gesehen, niemand wird es erfahren, und morgen sieht es wieder so aus."
        }
    ]
},
{
    id: "sq_wc_fall_2",
    kind: "text",
    reqStory: "wc_fall_offen",
    reqStoryAge: 1,
    title: "Drei Beobachtungen",
    text: "Der Tatort ist gereinigt, deine Aufnahmen nicht. Drei Dinge lassen dich nicht los: Der Fußabdruck gehört zu einer Größe, die im ganzen Haus niemand trägt. Die grüne Dose ist ein Energy-Drink, den es hier nicht zu kaufen gibt. Und alle drei Vorfälle fielen auf Nachmittage.",
    opts: [
        {
            t: "Die Zutrittsprotokolle der Nachmittage abgleichen",
            m: 20, l: -10, a: 5, b: 5,
            next: "wc_fall_spur",
            r: "Drei Nachmittage, drei Protokolle. Zweiundvierzig Personen waren jedes Mal im Haus, einundvierzig davon jeden Tag. Bleibt eine Karte, die nur an genau diesen drei Nachmittagen benutzt wurde: die Besucherkarte der Geschäftsleitung. Ausgegeben an einen Gast ohne Namen."
        },
        {
            t: "Gabi fragen, wer nachmittags kommt und geht",
            m: 5, l: 0, a: -5, b: 0,
            next: "wc_fall_spur",
            r: "Gabi überlegt keine drei Sekunden. 'Nachmittags? Da kommt der Kleine.' Sie sagt es, als sei es Wetter. Auf die Rückfrage folgt ein Blick, den man für die Frage nach dem Standort der Kaffeemaschine bekommt."
        },
        {
            t: "Die Dose auf Herkunft prüfen",
            m: 10, l: -5, a: 5, b: 0,
            r: "Unbeschriftet, grün, mit einem Aufkleber in einer Sprache, die du nicht liest. Kevin identifiziert sie im Vorbeigehen: 'Nuclear Sludge, Bro. Gibts nur im Netz.' Auf die Frage, wer sowas trinkt, zuckt er mit den Schultern. 'Leute mit Taschengeld.'"
        },
        {
            t: "Den Fall zu den Akten legen",
            m: 5, l: 10, a: -5, b: 0,
            r: "Du löschst die Fotos. Es ist eine Toilette, kein Kapitalverbrechen, und du hast dreiundzwanzig offene Tickets. Der Gedanke hält bis zum nächsten Vorfall."
        }
    ]
},
{
    id: "sq_wc_fall_3",
    kind: "text",
    reqStory: "wc_fall_spur",
    reqStoryAge: 1,
    title: "Die Auflösung",
    text: "Du gehst nachmittags an der Geschäftsleitung vorbei, und da sitzt er: zwölf Jahre alt, Schuhgröße achtunddreißig, Kopfhörer auf, eine grüne Dose neben sich. Der Sohn des Chefs wartet, bis Papa Feierabend hat. Er sieht auf, mustert dich kurz und sagt: 'Ey, IT-Typ.' Der Fall ist gelöst. Die Frage ist, was das jetzt wert ist.",
    opts: [
        {
            t: "Zurückgrüßen und weitergehen",
            m: 5, l: 5, a: 0, b: 0,
            r: "'Ey.' Mehr passiert nicht. Du weißt jetzt, wer es war, und dieses Wissen ist vollkommen wertlos, was es zum typischsten Ergebnis deiner Laufbahn macht."
        },
        {
            t: "Ihm anbieten, im Serverraum zu warten",
            m: 15, l: -5, a: -10, b: 0,
            r: "Ein alter Stuhl, ein Netzwerkkabel und die Ansage, dass hier nichts angefasst wird. Er bleibt zwei Stunden, sagt drei Sätze und hinterlässt nichts. Auf dem Rückweg sagt er 'Danke' und meint es. Die Toilette im zweiten Stock bleibt ab jetzt sauber, und niemand wird je erfahren, warum."
        },
        {
            t: "Dr. Wichtig sachlich informieren",
            m: 10, l: 0, a: 10, b: 15,
            r: "Du trägst es vor wie einen Störfallbericht, ohne ein Wort zu viel. Dr. Wichtig hört zu, nickt und sagt: 'Kinder.' Dann fragt er, ob du wirklich Zutrittsprotokolle ausgewertet hast, und ob das deine Aufgabe sei. Der Fall ist geklärt. Das Problem hat jetzt einen anderen Namen."
        },
        {
            t: "Es Egon erzählen, unter vier Augen",
            m: 5, l: 0, a: -10, b: 0,
            rep: { "Egon": 5 },
            r: "Egon hört zu, stellt den Koffer ab und lacht einmal, kurz und trocken. 'Wusst ich's doch.' Er wusste es nicht, er hat es geahnt, und ihm reicht die Bestätigung. Ab jetzt seid ihr die zwei Leute im Haus, die es wissen."
        }
    ]
},
/* The orgone strand (6.3): the fruit bowl is empty, Purchasing has put the
   fruit on an orgone tray. Not the fruit BASKET of sq_obstkorb_*.
   orgone_tray -> hotline, barcodes; orgone_ordered -> parcel a night later;
   orgone_kept / _desk / _invoice -> purchasing / aura / invoice + board;
   orgone_mocked -> callback. */
{
    id: "sq_orgone_parcel",
    kind: "text",
    title: "Lieferung für die IT",
    reqStory: "orgone_ordered",
    reqStoryAge: 1,
    text: "Auf deinem Platz liegt ein flaches Paket, schwerer als erwartet. Absender: Orgonwerk Sonnenhang. Darin, in Holzwolle, ein Tablett aus bernsteinfarbenem Harz mit Kupferspirale und Kristall, eine Rechnung über 189 Euro und eine Karte in Schreibschrift: 'Möge Ihr Arbeitsplatz frei atmen.'",
    opts: [
        {
            t: "Das Tablett unter den Monitor legen",
            next: "orgone_desk",
            m: 10, l: -5, a: -5, b: 0,
            r: "Der Monitor steht jetzt vier Zentimeter höher, genau auf Augenhöhe. Wenn der Bildschirmschoner läuft, schimmert darunter die Kupferspirale."
        },
        {
            t: "Einpacken",
            loot: "orgone_accumulator",
            next: "orgone_kept",
            m: 5, l: 5, a: -5, b: 0,
            r: "Du schiebst das Tablett in den Rucksack. Die Karte steckst du dazu, falls jemand fragt."
        },
        {
            t: "Zu den Tabletts in der Teeküche legen und die Rechnung einreichen",
            next: "orgone_invoice",
            m: 15, l: 0, a: -10, b: 5,
            r: "Du legst es zu den zwanzig Tabletts aus dem Konferenzbedarf. Die Rechnung landet in Dr. Wichtigs Fach, Kostenstelle Gesundheitsmanagement."
        }
    ]
},
];
