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
                r: "Anfängerfehler! Er hakt dich sofort unter: 'Ah, Müller! Perfekt! Wir brauchen dein Tech-Mindset zu den neuen Pastellfarben für das Logo!' Du sitzt 60 Minuten im Meeting. Deine Blase platzt fast. Hölle auf Erden.",
                d: ["Eine Stunde Pastell", "Ich musste sehr dringend, und Björn vom Marketing hat mich untergehakt. Es ging um Pastellfarben für das Logo. Sechzig Minuten. Bei 'Wasserfall-Türkis' bin ich aufgestanden und wortlos gegangen, mit sehr kleinen Schritten."] 
            },
            { 
                t: "Aggressiv durchrennen", 
                m: 2, l: 0, a: 10, b: 5, 
                r: "Du rempelst ihn fast um. 'PLATZ DA! BIO-NOTFALL!' Björn starrt dir entsetzt hinterher. 'Kein Flow, der Typ...', murmelt er. Unhöflich, aber effektiv.",
                d: ["Bio-Notfall", "Auf dem Weg zur Toilette stand Björn im Flur und suchte jemanden für ein Brainstorming. 'PLATZ DA!', habe ich gerufen und das Wort Bio benutzt. Man hat mir eine Gasse gemacht. Auf dem Rückweg gab es sie immer noch."] 
            },
            { 
                t: "'HINTER DIR! ELON MUSK!'", 
                next: "path_toilet_lie", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du brüllst und zeigst in die andere Richtung. Björn wirbelt herum: 'Wo?! Der Disruptor?!'. Du nutzt die Sekunde und sprintest in die Kabine. Knapp, aber erfolgreich.",
                d: ["Hinter dir, Elon Musk", "Björn vom Marketing versperrte mir den Weg zur Toilette, und ich habe hinter ihn gezeigt und 'Elon Musk' gerufen. Er hat sich umgedreht. Als ich fertig war, stand er am Fenster und sah auf den Parkplatz, eine Hand an der Scheibe."] 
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
                r: "Du hältst einen Vortrag über Thermodynamik. Nach 30 Minuten schlafen alle. Sieg durch Monotonie.",
                d: ["Blau kühlt", "Björn wollte von mir wissen, ob Lachs oder Babyatem besser zum Serverraum passt, weil ich {since} so lange geblieben bin. Ich habe über Thermodynamik geredet. Nach einer halben Stunde schliefen alle sieben. Einer hatte noch den Stift in der Hand und malte im Schlaf."] 
            },
            { 
                t: "'Vantablack. Wie meine Seele.'", 
                m: 10, l: 5, a: -5, b: 0, 
                r: "Björn notiert eifrig: 'Oh, Edgy! Dark Mode für Wände! Genial!' Sie lieben es. Du bist jetzt der 'Chief Visionary Officer' wider Willen.",
                d: ["Wie meine Seele", "Im Meeting über Wandfarben habe ich 'Vantablack' gesagt, wie meine Seele. Ich dachte, dann darf ich gehen. Jetzt bin ich 'Chief Visionary Officer'. Sie haben mir einen Stuhl mit Armlehnen gegeben."] 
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
                r: "Egon zuckt mit den Schultern. 'Mir egal, ich werde stündlich bezahlt.' Er setzt sich hin und macht Pause. Du hast einen Verbündeten.",
                d: ["War nur ein Test", "Egon stand mit dem Werkzeugkasten im Flur und suchte einen Promi oder ein Feuer, Björn hatte ihn geschickt. Ein Test, habe ich gesagt. Er wird nach Stunden bezahlt. Er hat sich auf den Kasten gesetzt und mir die Hälfte überlassen."] 
            },
            { 
                t: "'Ich musste aufs Klo.'", 
                rep: { "Egon": 5 },
                m: 10, l: 0, a: 5, b: 0, 
                r: "Egon lacht dreckig. 'Guter Trick. Muss ich mir merken.' Er erzählt es aber weiter. Dein Ruf als 'Lügner' steigt.",
                d: ["Guter Trick", "Egon gestanden, dass es {since} gar keinen Promi gab, ich musste nur aufs Klo. Er hat sehr gelacht. Eine Stunde später riefen zwei Leute aus dem Lager hinter mir her, da stehe Elon Musk."] 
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
                r: "Du schiebst dir das letzte Stück genüsslich in den Mund, genau als der Chef danach greift. Er greift ins Leere. Er starrt auf deine schokolierten Lippen, sein Gesicht läuft dunkelrot an. Er flüstert: 'Das war meins...'",
                d: ["Das war meins", "Es gab Schokotorte, von wem, weiß keiner, und ich habe das letzte Stück gegessen. Der Chef hatte die Hand schon ausgestreckt. Er hat sie dann so gelassen. 'Das war meins', sagte er, sehr leise."] 
            },
            { 
                t: "Kuchen schnappen & flüchten", 
                next: "path_cake_sugar", 
                rep: { "Chantal": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Zack! Während Chantal Luft holt, greifst du dir ein riesiges Stück mit der bloßen Hand und verschwindest im Serverraum. Die Sahne klebt überall, aber der Zucker-Rush setzt sofort ein.",
                d: ["Mit der bloßen Hand", "Chantal stand vor der Geburtstagstorte und erklärte ihre Diät. Als sie Luft holte, habe ich zugegriffen, ohne Teller. Im Serverraum klebt jetzt Sahne an der Türklinke, innen und außen."] 
            },
            { 
                t: "Höflich warten & zuhören", 
                next: "path_cake_crumb", 
                rep: { "Chantal": 5 },
                m: 30, l: -5, a: 20, b: 0, 
                r: "Schwerer Fehler. Während Chantal über Kalorien referiert, fällt der Vertrieb wie ein Heuschreckenschwarm über das Blech her. Als sie fertig ist, ist das Blech blankgeputzt. Du stehst vor dem Nichts.",
                d: ["Blankes Blech", "Chantal hat mir vor der Schokotorte von Kalorien erzählt, und ich habe zugehört, bis zum Ende. In der Zeit war der Vertrieb da. Auf dem Blech konnte man sich spiegeln. Ich sah aus wie jemand, der zuhört."] 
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
                r: "Der Absturz kommt hart. Du rollst dich unter dem Schreibtisch zusammen und wimmerst leise. Kevin findet dich und denkt, du bist tot. Er stiehlt deinen Bürostuhl.",
                d: ["Unter dem Tisch", "So viel Torte, wie ich {since} gegessen habe, war dann doch zu viel, ich lag unter dem Schreibtisch. Kevin hielt mich für tot. Er hat kurz die Mütze abgenommen. Danach hat er meinen Stuhl mitgenommen, ich habe die Rollen gehört."] 
            },
            { 
                t: "Die Zucker-Welle reiten und durcharbeiten", 
                m: 60, l: -30, a: -10, b: 0, 
                r: "Du tippst mit Lichtgeschwindigkeit. Deine Hände sind nur noch Schemen. Du hast Arbeit für drei Wochen in einer Stunde erledigt. Leider ist alles in Wingdings-Schriftart. Egal, es fühlte sich gut an.",
                d: ["Drei Wochen in einer Stunde", "Nach der Torte konnte ich die Tabelle sprechen hören, sie wollte Daten. Ich habe ihr alle gegeben. Es war die Arbeit von drei Wochen. Leider ist es in Wingdings, die Umsätze bestehen aus Scheren und Briefumschlägen."] 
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
                r: "Du leckst gierig über das Metall. Plötzlich geht das Licht an. Der Großkunde aus Japan steht mit dem Chef in der Tür. Sie starren dich an. Du hast Sahne an der Nase. Der Chef sagt leise: 'Wir finden allein raus.'",
                d: ["Wir finden allein raus", "Ich war allein in der Küche und habe das leere Kuchenblech abgeleckt. Dann ging das Licht an. Der Chef, mit dem Großkunden aus Japan. Der Kunde hat sich verbeugt, und ich mich auch, mit Sahne an der Nase."] 
            },
            { 
                t: "Einen alten Keks aus der Ritze essen", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du findest einen 'Prinzenrolle'-Keks hinter der Mikrowelle. Er ist weich. Er schmeckt nach Staub und Zwiebeln. Du würgst ihn runter. Der Tiefpunkt ist erreicht.",
                d: ["Hinter der Mikrowelle", "Von der Torte war {since} nichts für mich übrig, und hinter der Mikrowelle lag ein Keks. Er war weich. Er hat nach Zwiebeln geschmeckt. Beim Herausziehen kam ein Kassenbon mit, von 2016, darauf steht eine Packung Prinzenrolle."] 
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
                r: "Der Chef grinst böse. 'Dann lernen Sie es. Youtube existiert. Wenn dieser Kuchen nicht schmeckt, streiche ich Ihren Urlaub.' Der Druck ist unmenschlich.",
                d: ["Ich kann nur Rührei", "Der Chef will von mir einen Kuchen für das Board, weil ich seinen gegessen habe. Ich kann nur Rührei. Dann soll ich es lernen, sonst ist der Urlaub weg. Ich habe mir vier Videos angesehen, in allen backt dieselbe Frau, und sie zwinkert."] 
            },
            { 
                t: "'Ich bin Hobby-Konditor!'", 
				rep: { "Dr. Wichtig": 5 },
                m: 10, l: 5, a: -5, b: 0, 
                r: "Du kaufst beim Bäcker eine Torte, nimmst sie aus der Schachtel und streust Mehl drauf, damit es 'selbstgemacht' aussieht. Der Chef liebt es. 'Müller, Sie haben Talente!' (Kosten: 30€, aber Job gerettet).",
                d: ["Hobby-Konditor", "Strafbacken für das Board, weil ich dem Chef {since} das letzte Stück weggegessen habe. Ich habe eine Torte gekauft und Mehl darübergestreut. 30 Euro. Er ist begeistert und möchte jetzt wissen, wie ich den Namen vom Bäcker in den Boden bekommen habe."] 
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
                r: "Du trittst die Küchentür ein, entsicherst den Löscher und brüllst: 'FIRE IN THE HOLE!' Eine gewaltige weiße Wolke hüllt die qualmende Mikrowelle (und das halbe Stockwerk) ein.",
                d: ["FIRE IN THE HOLE", "Die Sirene ging, es roch nach verbranntem Popcorn, und ich bin mit dem Löscher in die Teeküche. Alles ist jetzt weiß. Die Mikrowelle machte danach 'ping'. Sie war mit dem Popcorn fertig."] 
            },
            { 
                t: "Die Gunst der Stunde nutzen: Plündern", 
                next: "path_fire_loot", 
                m: 10, l: 15, a: -10, b: 5, 
                r: "Während alle zu den Notausgängen stürmen, schleichst du in den verlassenen Konferenzraum. Du klaust die 'Guten Kekse' (die mit Schokolade) und verschwindest ungesehen. Chaos ist eine Leiter.",
                d: ["Die guten Kekse", "Feueralarm, alle rannten hinaus, und ich bin in den Konferenzraum und habe die Kekse mit Schokolade genommen. Es war sehr ruhig. In einer Tasse drehte sich noch der Löffel."] 
            },
            { 
                t: "Pflichtbewusst evakuieren", 
                next: "path_fire_rain", 
                m: 45, l: -10, a: 10, b: -5, 
                r: "Du folgst den grünen Schildern. Draußen regnet es quer. Du stehst 45 Minuten frierend auf dem Parkplatz, während die Feuerwehr feststellt, dass es nur Popcorn war.",
                d: ["Dreiviertelstunde quer", "Beim Feueralarm bin ich den grünen Schildern gefolgt, wie es sich gehört. Draußen kam der Regen von der Seite. Nach 45 Minuten hieß es, es war Popcorn. Ich bin links nass und rechts trocken."] 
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
                r: "'Das war eine Tüte Popcorn, Rambo!' Egon drückt dir einen Besen in die Hand. 'Du gehst hier nicht weg, bis das sauber ist.' Dein Heldenstatus bröckelt beim Fegen.",
                d: ["Tüte Popcorn, Rambo", "Egon hat mir einen Besen gegeben, die Küche ist weiß, seit ich dort {since} gelöscht habe. Ich gehe nicht, bevor es sauber ist. Er saß auf dem Kühlschrank und hat mir Stellen gezeigt. Er hat gute Augen."] 
            },
            { 
                t: "'Hust, der Rauch...' - und weg",
                rep: { "Egon": -10 }, 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du täuschst eine Rauchvergiftung vor und wankst davon. Egon flucht hinter dir her. Er wird sich rächen (wahrscheinlich klemmt morgen dein Bürostuhl).",
                d: ["Hust", "Eine Rauchvergiftung vorgetäuscht, damit ich die weiße Küche nicht fegen muss. Bis zur Tür bin ich gewankt. Danach auch noch bis zum Aufzug, Egon sah mir nach. Hinter mir hörte ich, wie er meinen Namen mit dem Finger in den Staub schrieb."] 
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
                r: "Du stopfst dir drei Kekse gleichzeitig in den Mund. Du verschluckst dich fast, aber die Beweise sind weg. Dein Magen rebelliert, dein Gewissen ist im Zuckerkoma.",
                d: ["Drei auf einmal", "Das Chefsekretariat sucht die Kekse für den Aufsichtsrat, und ich hatte sie. Ich habe mir drei auf einmal in den Mund geschoben. Dann klingelte das Telefon. Ich habe abgenommen und geatmet, und sie hat aufgelegt."] 
            },
            { 
                t: "Packung bei Kevin unterschieben",
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "Du legst die leere Packung auf Kevins Tisch. Kurz darauf hörst du Schreie aus seinem Büro. Das war böse. Sehr böse. Aber effektiv.",
                d: ["Auf Kevins Tisch", "Die leere Kekspackung, die ich {since} beim Alarm mitgenommen habe, liegt jetzt bei Kevin. Bald hörte man Geschrei. Er kam danach zu mir und hat gefragt, ob ich auch einen möchte, er habe wohl welche bekommen."] 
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
                r: "Du gibst ihm deine Jacke. Er nimmt sie dankbar an. 'Guter Mann, Müller.' Du frierst dir den Hintern ab und bist morgen garantiert krank, aber du hast Bonuspunkte gesammelt.",
                d: ["Meine Jacke", "Dr. Wichtig stand beim Alarm neben mir im Regen, im Hemd, und ich habe ihm meine Jacke gegeben. 'Guter Mann.' Er hat die Hände in die Taschen gesteckt. In der linken war ein halber Müsliriegel, der fehlt jetzt."] 
            },
            { 
                t: "Witz machen: 'Schönes Wetter heute!'", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -5, b: 10, 
                r: "Er starrt dich an, als wärst du irre. Wasser tropft von seiner Nase. 'Sehr witzig.' Er dreht sich weg. Das war unangenehm.",
                d: ["Schönes Wetter", "Im strömenden Regen neben dem Chef gestanden, wegen des Alarms, und 'Schönes Wetter heute' gesagt. Ein Tropfen hing an seiner Nase. Wir haben ihn beide angesehen, bis er fiel. 'Sehr witzig.'"] 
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
                r: "Ein gezielter Tritt befördert das Sicherheitsrisiko unter den Getränkeautomaten. Aus den Augen, aus dem Sinn.",
                d: ["Unter den Automaten", "Im Flur lag ein Stick mit einem Totenkopf, 'GEHEIM'. Ich habe ihn unter den Getränkeautomaten getreten. Es klackte zweimal. Da unten liegt also schon einer."] 
            },
            { 
                t: "Ihn heimlich einstecken", 
                loot: "usb_stick", 
                next: "path_usb_keep", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Mit einer fließenden Bewegung lässt du den Stick in deiner Tasche verschwinden. Niemand hat es gesehen. Er gehört jetzt dir. Aber was ist drauf?",
                d: ["Im toten Winkel", "Einen Stick aufgehoben, der im Flur lag, mit Totenkopf und 'GEHEIM' darauf. Keiner hat es gesehen. Ich habe so getan, als binde ich mir den Schuh, ich trage heute aber die ohne Schnürsenkel."] 
            },
            { 
                t: "Ihn pflichtbewusst am Empfang abgeben", 
                next: "path_usb_gabi_fail", 
                rep: { "Gabi": 5 },
                m: 10, l: -5, a: 0, b: -5, 
                r: "Du bringst ihn zu Gabi. 'Oh, danke! 'Geheim'? Spannend! Ich guck mal schnell rein, wem der gehört, bevor ich ihn ins Fundbüro lege...'",
                d: ["Ich guck mal schnell rein", "Den Stick vom Flur bei Gabi abgegeben, es stand 'GEHEIM' darauf. 'Spannend!' Sie wollte nur kurz hineinsehen, wem er gehört. Ich war schon an der Tür, und da habe ich gehört, wie sie ihn umdreht und noch einmal ansetzt."] 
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
                r: "Die Neugier siegt. Du öffnest den Ordner. Es sind... 500 Seiten Fan-Fiction über Vampire, geschrieben von Dr. Wichtig?! 'Der Graf biss in den Hals der Buchhalterin.' Du hast jetzt mächtiges Erpressungsmaterial.",
                d: ["Der Graf biss", "Auf dem Stick aus dem Flur sind fünfhundert Seiten über Vampire. Dr. Wichtig hat sie geschrieben. Der Graf beißt eine Buchhalterin. Ich bin auf Seite 80, es gibt jetzt auch einen Hausmeister mit einem Geheimnis."] 
            },
            { 
                t: "Formatieren & Behalten", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Sicher ist sicher. Du löschst alles unwiederbringlich. Jetzt hast du einen leeren 64GB Stick für deine Urlaubsfotos. Langweilig, aber nützlich.",
                d: ["Alles gelöscht", "Den Stick formatiert, den ich {since} eingesteckt habe, ohne hineinzusehen, 64 Gigabyte. Jetzt sind meine Urlaubsfotos drauf. Es sind elf. Er zeigt mir an, dass noch Platz für dreizehntausend wäre."] 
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
                r: "'Tja, IT-Sicherheitsschulung geschwänzt, Gabi?' Du lässt sie mit dem Techno-Problem allein. Sie wird dich dafür hassen, aber es sieht extrem lustig aus.",
                d: ["Tja, Gabi", "Bei Gabi tanzten Skelette über den Bildschirm, mit Techno, wegen des Sticks, den ich ihr {since} gebracht habe. Ich habe gelacht und bin gegangen. Sie hat mir nachgerufen, aber genau da kam der Bass."] 
            },
            { 
                t: "Helfen und den Stecker ziehen", 
                rep: { "Gabi": 5 },
                m: 5, l: -5, a: 10, b: 0, 
                r: "Du kriechst unter den Tisch und reißt das Stromkabel raus. Die Musik stirbt. Gabi atmet schwer. 'Das bleibt unter uns, okay? Hier, nimm einen Keks.'",
                d: ["Nimm einen Keks", "Gabis Rechner spielte russischen Techno, sie hatte die 'Rechnung.exe' geöffnet. Ich bin unter den Tisch gekrochen und habe den Stecker gezogen. Das bleibt unter uns. Sie wippte noch, als es schon still war."] 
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
                r: "Du drückst die grüne Taste. 'Hier ist Müller?' - 'WER? ICH WILL DEN BOFROST-MANN!' Der Drucker fängt plötzlich an, ratternde Geräusche zu machen, als würde er das Gespräch verdauen.",
                d: ["Der Bofrost-Mann", "Der Drucker meldete Papierstau, und aus dem Lautsprecher wollte jemand seine Erbsen. Ich habe abgenommen. Ich bin nicht der Bofrost-Mann. Er hat es mir nicht geglaubt und auch noch Rahmspinat bestellt."] 
            },
            { 
                t: "Percussive Maintenance anwenden", 
                req: "hammer", 
                next: "path_printer_smash", 
                m: 2, l: 0, a: -20, b: 10, 
                r: "BÄM! Du gibst dem Leasing-Gerät einen massiven Kinnhaken mit dem Hammer. Das Klingeln hört auf. Plastik splittert. Das Display wird schwarz. Endlich Ruhe.",
                d: ["Kinnhaken", "Der Drucker klingelte und schrie nach Erbsen, und ich habe ihn mit dem Hammer geschlagen. Das Display ging aus. Ein Stück Plastik lag auf dem Boden, darauf stand 'Bitte nicht'. Der Rest vom Satz ist noch am Gerät."] 
            },
            { 
                t: "Streng logisch Cyan gegen den Papierstau nachfüllen", 
                next: "path_printer_leasing", 
                m: 10, l: -5, a: 5, b: 0, 
                r: "Du folgst der Drucker-Logik: Wenn er 'Papier' sagt, meint er 'Cyan'. Du fummelst eine Kartusche rein, die du im Schrank gefunden hast. Das Blinken hört auf. Vorerst.",
                d: ["Papier heißt Cyan", "Der Drucker wollte Papier, also habe ich Cyan nachgefüllt. Man muss ihn kennen. Er wurde still. Meine Finger sind blau, ich habe damit Dr. Wichtig gewinkt, und er hat vorsichtig zurückgewinkt."] 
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
                r: "Er rollt den Drucker auf einer Sackkarre weg. 'Ersatz kommt in 6-8 Wochen aus Übersee.' Die Blicke der Kollegen pendeln zwischen dir und der leeren Stelle. Du hast das Drucken abgeschafft. Eigentlich ein Sieg für die Umwelt.",
                d: ["Stilllegung läuft", "Ein Mann im grauen Kittel hat den Drucker mitgenommen, wegen der fremden Tinte, die ich {since} hineingetan habe. Ersatz in sechs bis acht Wochen. Alle sahen mich an. An der Stelle ist der Teppich noch neu, in Rot, das wusste keiner."] 
            },
            { 
                t: "'Nehmen Sie auch den alten Toner?'", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "Er schnüffelt an der alten Kartusche. 'Ist das Original HP High-Yield? ... Na gut. Ich drücke ein Auge zu. Aber drucken Sie nie wieder PDFs, das mag er nicht.'",
                d: ["Er mag keine PDFs", "Der Mann von der Leasingfirma wollte den Drucker abholen, da habe ich ihm eine alte Kartusche gegeben. Er hat daran geschnüffelt. Original. Er drückt ein Auge zu, aber wir sollen keine PDFs mehr drucken, das mag er nicht. Er meinte den Drucker, glaube ich."] 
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
                r: "Recycling! Du bindest die Fehlprints zu Blöcken ('Matrix-Edition') und verteilst sie im Büro. Die Kollegen freuen sich über Gratis-Material. Kreative Problemlösung.",
                d: ["Matrix-Edition", "Der Drucker druckt das Telefonat aus, das ich {since} mit ihm geführt habe, in Nullen und Einsen, der Flur ist voll. Ich habe Notizblöcke daraus gebunden. Die gehen gut. Gabi fragt, ob auf ihrem etwas Unanständiges steht, da kommen so viele Einsen."] 
            },
            { 
                t: "Stecker ziehen", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du killst den Strom. Der Drucker gibt ein letztes, trauriges Piepen von sich. Du stehst knöcheltief im Müll. Es ist vorbei.",
                d: ["Knöcheltief", "Den Stecker vom Drucker gezogen, er wollte das Gespräch über die Erbsen aufschreiben. Ein kleines, trauriges Piepen. Ich stand bis zu den Knöcheln im Papier und wusste nicht, wohin mit den Füßen. Kevin kam mit Schneeschuhen, er hatte sie im Auto."] 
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
                r: "Du buchst das 'Platinum-Enterprise-Paket'. Der Chef sieht die Abbuchung auf seinem Handy und bekommt Schnappatmung. Aber hey, er druckt jetzt (manchmal)!",
                d: ["Platinum-Enterprise", "Statt des Druckers, den ich {since} geschlagen habe, steht dort ein Bildschirm, der 19,99 pro Seite will. Ich habe das Abo auf die Firmenkarte genommen. Der Chef bekam eine Nachricht auf das Handy und dann keine Luft."] 
            },
            { 
                t: "Schild 'DEFEKT' drankleben", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du gibst auf. Die Zukunft ist zu dumm. Du empfiehlst den Kollegen 'Stift und Papier' und gehst Mittagessen.",
                d: ["DEFEKT", "Auf den neuen 'PrintHub 360 AI' ein Schild geklebt, 'DEFEKT'. Er will ein Abo, bevor er druckt. Das Schild habe ich mit der Hand geschrieben. Er hat es mit der Kamera gelesen und mir ein Angebot gemacht."] 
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
                r: "Du wühlst dich durch sein Sabber-Nest. Aha! Zwischen einem Knochen und einem alten Socken findest du die Maus. Sie ist nass und eklig. Erna ist überglücklich, Bello knurrt dich leise an. Du hast ihm sein Spielzeug geklaut.",
                d: ["Zwischen Knochen und Socke", "Frau Ernas Glücksmaus war weg, und ich habe in Bellos Körbchen gewühlt. Da lag sie. Nass. Erna hat sie an die Wange gedrückt, und Bello hat mich angesehen und sehr leise geknurrt."] 
            },
            { 
                t: "Bello verhören - durch Anbellen", 
                next: "path_investigation_leader", 
                m: 5, l: 10, a: -10, b: 10, 
                r: "Du gehst auf alle Viere und bellst ihn laut an: 'WAU! WO IST SIE?!'. Bello ist erst verwirrt, wedelt dann aber begeistert. Der Chef kommt vorbei: 'Müller... alles okay?'. Egal, du hast jetzt den Respekt des Hundes.",
                d: ["WAU! WO IST SIE?!", "Den Bürohund verhört, auf allen vieren, er soll Ernas Stoffmaus gestohlen haben. Ich habe gebellt. 'Müller, alles okay?' Der Chef stand im Türrahmen. Bello hat mit dem Schwanz gewedelt, er hat bis jetzt nichts gesagt."] 
            },
            { 
                t: "Neue Maus aus dem Lager holen", 
                next: "path_investigation_bored", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "Du holst einfach eine neue Werbe-Maus aus dem Schrank. Erna nimmt sie zögernd. 'Es ist nicht dasselbe... aber danke.' Bello gähnt. Ihm ist langweilig.",
                d: ["Nicht dasselbe", "Frau Erna vermisst ihre Glücksmaus, ein Stofftier, und ich habe ihr eine neue aus dem Werbeschrank geholt. Es sei nicht dasselbe. Auf dem Bauch steht unsere Telefonnummer. Sie hat sie trotzdem Greta genannt."] 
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
                r: "Du lässt den roten Punkt durch den Flur tanzen. Bello dreht durch, rutscht auf dem Parkett aus und jagt den Punkt bis ins Marketing. Der Drucker gehört wieder dir.",
                d: ["Der rote Punkt", "Bello lag auf dem Drucker und ließ keinen heran, weil ich ihm {since} die Maus weggenommen habe. Mit dem Laserpointer habe ich ihn bis ins Marketing gelockt. Dort jagte dann nicht nur er. Chantal war auch sehr schnell."] 
            },
            { 
                t: "Chef rufen: 'Der Hund sabotiert die Arbeit!'", 
			    rep: { "Dr. Wichtig": 2 },	
                m: 15, l: 0, a: 20, b: 5, 
                r: "Der Chef kommt, sieht den Hund und sagt mit Babystimme: 'Na wer ist denn da ein feiner Drucker-Wächter? Ja wer denn?' Er krault Bello 10 Minuten lang. Du kriegst deinen Ausdruck nicht.",
                d: ["Feiner Drucker-Wächter", "Den Chef gerufen, weil der Hund auf dem Drucker lag. Er hat ihn zehn Minuten gekrault und mit einer Stimme geredet, die ich nicht kannte. Gedruckt habe ich nichts. Einmal hat er aus Versehen auch zu mir 'fein' gesagt."] 
            },
            { 
                t: "Ihm einen Donut opfern", 
                rem: "donut", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du legst den Donut auf den Boden. Bello springt runter und inhaliert das Gebäck. Der Weg zum Drucker ist frei. Bestechung funktioniert auch bei Tieren.",
                d: ["Ein Donut für den Drucker", "Bello hielt das Papierfach als Geisel, wegen der Glücksmaus. Ich habe einen Donut auf den Boden gelegt. Er war in einer Sekunde weg. Mein Ausdruck kam mit einem Pfotenabdruck, die Buchhaltung hat ihn so angenommen."] 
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
                r: "Du kraulst ihn. Bello ist so glücklich, dass er losrennt und auch den *zweiten* Schuh holt. Jetzt hast du das Paar komplett. Wenn der Chef jetzt reinkommt, bist du tot.",
                d: ["Beide Schuhe", "Bello hat mir einen Herrenschuh gebracht, italienisch, halb gegessen, er gehört dem Chef. Ich habe ihn gelobt. Da ist er losgelaufen und hat den zweiten geholt. Der war noch warm."] 
            },
            { 
                t: "Den Tatort reinigen, sprich: Schuh putzen", 
                m: 20, l: -10, a: 5, b: -5, 
                r: "Du versuchst panisch, den Sabber mit Taschentüchern zu entfernen. Du stellst den Schuh nachts heimlich vor die Cheftür. Das war knapp.",
                d: ["Vor der Cheftür", "Den Schuh vom Chef mit Taschentüchern abgewischt, der Bürohund hatte ihn mir auf die Füße gelegt, er hält mich {since} für den Anführer. Ich habe ihn leise vor die Tür gestellt. Drinnen lief jemand hin und her, mal laut, mal leise, mal laut."] 
            },
            { 
                t: "Schuh heimlich unter das Sofa kicken", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du lässt das Beweisstück verschwinden. Bello guckt enttäuscht, holt den Schuh aber sofort wieder hervor. Er will 'Hol Stöckchen' spielen. Mit einem 500€-Schuh.",
                d: ["Hol Stöckchen", "Einen teuren Schuh vom Chef unter das Sofa getreten, der Hund hatte ihn mir gebracht. Er holte ihn wieder. Ich trat ihn wieder. Beim neunten Mal hatten wir beide Freude daran, und da kam der Chef, auf einem Bein."] 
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
                r: "Du wirfst dich dazwischen. Deine Hose ist nass (und warm), aber der 10.000€-Switch ist trocken. Du bist ein Held, aber du riechst streng.",
                d: ["Hechtsprung", "Bello stand im Serverraum an Rack 3 und hob das Bein, da bin ich dazwischen. Der Switch blieb trocken. Ich nicht. Ich habe den Rest des Tages gestanden, und in Besprechungen wollte keiner neben mir stehen."] 
            },
            { 
                t: "Laut klatschen & 'PFUI!' schreien", 
                m: 2, l: 0, a: 10, b: -5, 
                r: "Bello erschrickt, kneift den Schwanz ein und rennt weg. Ein paar Tropfen haben das Gehäuse getroffen, aber nichts Kritisches. Du musst wischen.",
                d: ["PFUI!", "Der Bürohund wollte sein Bein am Haupt-Switch heben, weil {since} keiner mit ihm gespielt hat. Ich habe geklatscht und 'PFUI!' gerufen. Er lief weg, und Kevin, der dahinter saß, hat seinen Donut fallen lassen."] 
            },
            { 
                t: "Filmen für YouTube", 
                m: 5, l: 10, a: -10, b: 50, 
                r: "Du hältst drauf. *ZISCH-BRUTZEL*. Der Switch fällt aus. Das Video 'Dog vs Internet' geht viral. Du verlierst deinen Job, wirst aber Influencer.",
                d: ["Dog vs Internet", "Gefilmt, wie Bello an Rack 3 das Bein hebt. Es hat gezischt. Das Netz war weg, aber das Video hatte ich schon. Man hört, wie ich lache, und dann, wie ich aufhöre."] 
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
                r: "Zack, eingesteckt. 'Wer das hier liegen lässt, braucht es wohl nicht.' Du hast jetzt ein langes Kabel.",
                d: ["Fundsache", "Im Flur lag ein LAN-Kabel quer über dem Weg, und ich habe es eingesteckt. Zehn Meter bestimmt. Ich habe es beim Gehen aufgewickelt und kam so bis zu einer Tür, unter der es weiterging."] 
            },
            { 
                t: "Liegen lassen & zusehen", 
                m: 2, l: 10, a: 5, b: -5, 
                r: "Der Chef steigt elegant drüber, ohne aufzublicken. Du bist enttäuscht. Keine Action.",
                d: ["Ohne aufzublicken", "Quer durch den Flur lag ein Kabel, und Dr. Wichtig kam mit dem Handy vor der Nase. Ich bin stehen geblieben. Er ist darübergestiegen, ohne hinzusehen. Dann bin ich weitergegangen und selbst hängen geblieben."] 
            },
            { 
                t: "Mit Tape sichern", 
                req: "tape", 
                next: "path_cable_stuck",
                rep: { "Dr. Wichtig": 2 },					
                m: 5, l: -5, a: 0, b: -5, 
                r: "Du wickelst ordentlich Panzertape drüber. Das bewegt sich keinen Millimeter mehr. Unfallverhütungsvorschrift: Erfüllt.",
                d: ["Keinen Millimeter", "Das lose Kabel im Flur mit Panzertape festgeklebt, die ganze Länge. Es sieht aus wie eine Straße, vom Flugzeug aus. Zwei Leute sind darauf entlanggegangen, mit ausgestreckten Armen."] 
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
                r: "Ihr schneidet das Kabel gemeinsam aus dem Boden. Der Teppich hat jetzt einen hässlichen Riss. 'Sagen wir einfach, das war Verschleiß', meint der Techniker.",
                d: ["Sagen wir Verschleiß", "Das Kabel, das ich {since} im Flur festgeklebt habe, war ein Messkabel. Der Techniker kniete davor. Wir haben es mit dem Teppichmesser herausgeschnitten, der Teppich gleich mit. Er rollte sich an der Stelle auf wie ein altes Brot."] 
            },
            { 
                t: "'Safety First!'", 
                m: 5, l: 5, a: 10, b: 0, 
                r: "'Stolperfallen sind verboten!' Der Techniker starrt dich hasserfüllt an. Er schneidet das Kabel einfach an beiden Enden ab und lässt den Rest kleben. Ein Denkmal für die Ewigkeit.",
                d: ["Ein Denkmal", "Einem Techniker erklärt, dass Stolperfallen verboten sind, sein Kabel klebt unter meinem Tape. Er hat es links und rechts abgeschnitten und den Rest dort gelassen. Zwölf Meter Klebeband mit einem Kabel darin, das nirgends hinführt."] 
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
                r: "'Mist. Dann muss ich morgen wiederkommen.' Er packt die Kamera wieder ein. Du hast der Belegschaft (und dir) einen weiteren Tag Freiheit erkauft. Held!",
                d: ["Die Putzkolonne", "Der Mann von 'Secure & Safe' suchte das Kabel für die neue Kamera, es war das, das ich {since} mitgenommen habe. Bestimmt die Putzkolonne, habe ich gesagt. Er kommt wieder. Um meinen Bauch waren zehn Meter gewickelt, unter dem Pullover."] 
            },
            { 
                t: "'Das habe ich nur gefunden.'", 
                rem: "cable", 
				rep: { "Dr. Wichtig": 2 },					
                m: 5, l: -5, a: 10, b: -10, 
                r: "Du gibst es ihm. Er montiert die Kamera. Sie zeigt jetzt direkt auf DEINE Bürotür. Der Chef sieht alles. Du hast dir selbst ins Knie geschossen.",
                d: ["In 4K", "Das Kabel aus dem Flur zurückgegeben, jetzt läuft damit eine Kamera. Der Chef will sehen, wer früher geht. Sie zeigt auf meine Tür. Der Mann hat mir gezeigt, wie scharf das Bild ist, man erkennt den Senf auf meinem Kragen."] 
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
                r: "KRACH! Das Paket platzt auf wie eine reife Melone. Leider war es die Lieferung der neuen 'Magic Glass Trackpads' für den Vorstand. Das Geräusch von splitterndem Glas ist irgendwie... befriedigend.",
                d: ["Wie eine reife Melone", "Ein Paket war rundherum zugeklebt, und ich habe es an die Wand geworfen. Es ging auf. Drinnen waren Trackpads aus Glas, für den Vorstand. Es klirrte nach, als ich es wieder hinstellte, und dann noch einmal, als ich ging."] 
            },
            { 
                t: "Chirurgisch mit dem Schraubendreher öffnen", 
                req: "screw", 
                next: "path_package_stink", 
                m: 5, l: -5, a: -5, b: 0, 
                r: "Mit der Präzision eines Serienmörders stichst du durch die Schichten. Ratsch. Offen. Inhalt: 50 billige Werbe-Mauspads aus China, die stark nach einem Chemieunfall riechen.",
                d: ["Chirurgisch", "Ein Paket mit dem Schraubendreher geöffnet, eine ganze Rolle Tape war darum. Drinnen fünfzig Mauspads, die nach Unfall riechen. Eine Katze auf dem obersten sagt 'Have a nice work'. Mir tränt seitdem das linke Auge."] 
            },
            { 
                t: "Brutale Gewalt mit dem Haustürschlüssel", 
                next: "path_package_toner", 
                m: 10, l: -5, a: 10, b: 0, 
                r: "Du säbelst wild am Klebeband herum, bis der Karton nachgibt. Dein Schlüssel ist jetzt um 45 Grad verbogen, aber das Paket ist offen. Drinnen: Eine XXL-Toner-Kartusche.",
                d: ["45 Grad", "Mit dem Haustürschlüssel ein Paket aufgesägt, es war nur aus Klebeband. Eine große Tonerkartusche war drin. Der Schlüssel hat jetzt eine Kurve. Er passt wunderbar um die Ecke von meinem Schreibtisch."] 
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
                r: "Du läufst rum und legst jedem ein Pad hin. Arbeit ist Arbeit. Nach 10 Minuten sind alle high von den Dämpfen und kichern albern. Der Chef fragt, warum keiner arbeitet.",
                d: ["Aromatherapie", "Die fünfzig Mauspads aus dem Paket verteilt, sie stinken nach Reifen. Zehn Minuten später kicherte das ganze Büro. Holger hat seines umarmt. Der Chef fragte, warum keiner arbeitet, und musste dann selbst über das Wort 'keiner' lachen."] 
            },
            { 
                t: "Eine Gummi-Burg bauen", 
                m: 10, l: 10, a: -10, b: 10, 
                r: "Du stapelst die Pads um deinen Monitor. Du sitzt jetzt in einem stinkenden Iglu. Niemand kommt dir mehr näher als 2 Meter. Herrliche Ruhe, aber du arbeitest nicht.",
                d: ["Ein Iglu aus Gummi", "Um meinen Monitor steht eine Burg aus fünfzig Mauspads, die ich {since} ausgepackt habe, sie riechen furchtbar. Keiner kommt näher als zwei Meter. Eine Kollegin hat mir die Post mit einem Lineal hereingeschoben."] 
            },
            { 
                t: "Aus dem Fenster werfen", 
                m: 5, l: 0, a: -5, b: 20, 
                r: "Du frisbeest die Dinger einzeln aus dem zweiten Stock. Unten beschwert sich der Sicherheitsdienst über 'giftigen Regen'. Aber die Luft ist rein.",
                d: ["Giftiger Regen", "Die stinkenden Mauspads einzeln aus dem Fenster geworfen, sie fliegen gut. Eine Kurve nach links. Unten beschwerte sich der Sicherheitsdienst über Regen, er hatte schon elf Stück im Arm und wollte wissen, ob das alle sind."] 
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
                r: "Du steckst den krummen Schlüssel in deine Bürotür und drückst. KNACK. Abgebrochen. Jetzt kommst du heute Abend nicht in deine Wohnung UND nicht aus dem Büro. Perfekt.",
                d: ["KNACK", "Mein Haustürschlüssel ist krumm, weil ich {since} ein Paket damit aufgesägt habe, und ich wollte ihn im Schloss der Bürotür geradebiegen. Jetzt steckt die eine Hälfte darin. Die andere habe ich mit nach Hause genommen, sie hat mir dort nicht geholfen."] 
            },
            { 
                t: "Den Toner schütteln - vielleicht hilft's", 
				rep: { "Dr. Wichtig": -5 },	
                m: 5, l: 0, a: 20, b: 20, 
                r: "PUFF! Die Kartusche explodiert in einer schwarzen Wolke. Du siehst aus wie ein Schornsteinfeger aus dem 19. Jahrhundert. Der Chef fragt, ob das 'Blackfacing' ist. Abmahnungsgefahr.",
                d: ["PUFF", "Die Tonerkartusche war angestochen, und ich habe sie geschüttelt. Jetzt bin ich schwarz, von den Haaren bis zu den Schuhen. Als ich die Brille abnahm, sah ich aus wie eine Eule. Auf meinem Stuhl sieht man, wo ich gesessen habe, sogar das Portemonnaie."] 
            },
            { 
                t: "Loch mit Finger zuhalten", 
				rep: { "Dr. Wichtig": 2 },	
                m: 10, l: -5, a: 10, b: -10, 
                r: "Du rennst zum Drucker. Dein Finger ist jetzt permanent schwarz. Du siehst aus, als hättest du nekrotisches Gewebe. Aber der Toner ist gerettet und der Chef muss keinen neuen kaufen.",
                d: ["Mit dem Finger zu", "Dem Toner habe ich {since} mit dem Schlüssel ein Loch gemacht. Ich habe den Finger daraufgehalten und bin gerannt, bis zum Drucker. Es hat gereicht. Der Finger ist schwarz und bleibt so, ich habe damit auf jede Tür gezeigt, an der ich vorbeikam."] 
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
                r: "'Das muss so. Einfach auf den Tisch schütten und warten.' Der Chef nickt tief beeindruckt: 'Die Zukunft ist verrückt.' Er zieht zufrieden ab - und vergisst dabei komplett, warum er ursprünglich hier war.",
                d: ["Liquid Glass", "Der Chef wollte sein Trackpad, und ich hatte es {since} an die Wand geworfen. Das ist flüssiges Glas, habe ich gesagt, auf den Tisch schütten und warten. Er war beeindruckt. Er hat das Tütchen gegen das Licht gehalten wie einen guten Wein."] 
            },
            { 
                t: "Mit Panzertape kleben", 
				req: "tape", 
                rep: { "Dr. Wichtig": 5 },	
				m: 20, l: -10, a: 0, b: -20, 
                r: "Du wickelst den Schrott in Tape ein. Es sieht aus wie eine Kartoffel. 'Hier, Chef. Ein Prototyp aus dem Silicon Valley.' Er drückt drauf rum. 'Ergonomisch!', sagt er begeistert. Voller Erfolg.",
                d: ["Ergonomisch", "Die Scherben vom gläsernen Trackpad mit Panzertape umwickelt und dem Chef gegeben, als Prototyp. Es sieht aus wie eine Kartoffel. 'Ergonomisch!' Er schiebt sie seitdem über den Tisch, und der Zeiger auf seinem Bildschirm steht ganz still."] 
            },
            { 
                t: "'Das ist ein Bausatz!'", 
                m: 10, l: 5, a: 0, b: -5, 
                r: "'Das ist die IKEA-Edition, Chef. Fördert die Motorik.' Er guckt skeptisch, nimmt die Schachtel mit den Scherben aber mit. Ein beschäftigter Chef ist ein harmloser Chef.",
                d: ["Ein Bausatz", "Das neue Trackpad vom Chef war in Scherben. Es ist ein Bausatz, habe ich gesagt. Er hat die Schachtel mitgenommen. Zwei Stunden später kam er und fragte, ob ein Teil übrig sein darf."] 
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
                r: "Du holst die Schlagbohrmaschine. 60 Minuten Lärm, Staub und Schweiß. Das Regal steht jetzt perfekt im Lot. Keiner bemerkt es, keiner dankt es dir, aber du hast Rückenschmerzen.",
                d: ["Im Lot", "Das Regal mit den Tonern hing schief, und ich habe es festgedübelt, eine Stunde mit der Schlagbohrmaschine. Jetzt steht es gerade. Ich habe eine Murmel daraufgelegt, und sie blieb liegen. Es war keiner da, dem ich das zeigen konnte."] 
            },
            { 
                t: "Einen Warnzettel als Haftungsausschluss kleben", 
                next: "path_shelf_a38", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du kritzelst 'VORSICHT! EINSTURZGEFAHR!' auf ein Post-It, pappst es an den Holm und gehst zufrieden Mittagessen. Juristisch bist du damit aus dem Schneider. Die Physik interessiert das aber nicht.",
                d: ["VORSICHT", "Im Lager kippt das Regal mit dem teuren Toner, und ich habe einen Zettel daran geklebt, 'EINSTURZGEFAHR'. Dann war Mittag. Beim Ankleben ist es noch zwei Zentimeter weitergekippt, das lag aber am Daumen."] 
            },
            { 
                t: "Kabelbinder-Orgie", 
                req: "zip_ties", 
                next: "path_shelf_iso", 
                m: 10, l: -5, a: 0, b: 0, 
                r: "Du zurrst das Regal mit einem Dutzend Kabelbindern an ein Heizungsrohr. Es sieht aus wie Bondage für Möbel, aber es steht bombenfest. Nichts hält länger als ein Provisorium.",
                d: ["An der Heizung", "Das schiefe Tonerregal mit einem Dutzend Kabelbindern an das Heizungsrohr gebunden. Es steht. Wenn die Heizung angeht, knackt es, und jedes Mal spannt es sich ein bisschen mehr. Ich gehe da jetzt schneller vorbei."] 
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
                r: "'Spezialanfertigung der NASA, Herr Inspektor.' Er blinzelt. 'Ach so. Na dann... tragen Sie das bitte nachträglich in Anlage 4b ein.' Er macht einen Haken. Kompetenz durch Lügen.",
                d: ["Luftfahrt-Binder", "Der Sicherheitsbeauftragte wollte für mein festgebundenes Regal ein Formblatt. Die Kabelbinder sind von der NASA, habe ich gesagt. Anlage 4b, nachträglich. Er hat einen davon angefasst und dabei kurz nach oben gesehen."] 
            },
            { 
                t: "Formular Z-12 suchen und ausfüllen", 
                m: 45, l: -10, a: 20, b: 0, 
                r: "Du verbringst 45 Minuten damit, die Zugfestigkeit von Plastik zu googeln und ein sinnloses Formular auszufüllen. Der Inspektor locht es ab, ohne es zu lesen. 'Ordnung muss sein.'",
                d: ["Zugfestigkeit von Plastik", "Formular Z-12 ausgefüllt, weil ich {since} ein Regal an die Heizung gebunden habe. 45 Minuten. Ich weiß jetzt, bei wie viel Grad ein Kabelbinder aufgibt. Der Beauftragte hat es gelocht und das Loch genau durch die Zahl gemacht."] 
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
                r: "Du zitierst Arbeitsschutzgesetz §9. 'Ich habe Leben gerettet!' Der Facility-Typ wird unsicher. 'Na gut. Aber reichen Sie Formular 'Heldenmut im Amt' nach.' Puh.",
                d: ["Gefahr im Verzug", "In der Brandschutzwand ist ein Loch, das habe ich {since} für das Regal gebohrt. Gefahr im Verzug, habe ich gesagt. Er ließ es gelten. Ich soll noch das Formular 'Heldenmut im Amt' einreichen, da ist ein Feld für das Pferd."] 
            },
            { 
                t: "Dübel rausziehen & Kaugummi rein", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du entfernst die Schraube. Das Regal wackelt wieder. Du stopfst Kaugummi ins Loch und malst mit Tipp-Ex drüber. 'Welches Loch? Ich sehe kein Loch.' Problem vertagt.",
                d: ["Welches Loch?", "Den Dübel wieder aus der Wand gezogen und Kaugummi hineingestopft, die Hausverwaltung hatte das Bohrloch gefunden. Darüber Tipp-Ex. Das Regal wackelt wieder. Die Stelle riecht nach Erdbeere, da müsste einer aber schon sehr nah herangehen."] 
            }
        ]
    },
    {
        id: "sq_shelf_2c",
        kind: "text",
        title: "Das Haus, das Verrückte macht",
        reqStory: "path_shelf_a38",
        text: "Das Regal wurde vom TÜV gesperrt ('Rotes Band'). Um ein neues zu bestellen, brauchst du den Passierschein A38. Die Beschaffungsstelle sagt: 'A38 gibt es beim Facility Management.' Facility sagt: 'Nein, A38 macht die Buchhaltung.' Die Buchhaltung sagt: 'A38? Das wurde durch das blaue Formular B-65 ersetzt, aber das gibt es nur beim Pförtner.'",
        opts: [
            { 
                t: "Den Chef fragen: 'Haben Sie A38?'",
				rep: { "Dr. Wichtig": -2 },	
                m: 5, l: 0, a: 10, b: 20, 
                r: "Der Chef starrt dich an. 'Müller, nehmen Sie keine Drogen während der Arbeitszeit.' Er reißt das Absperrband einfach ab. 'So. Problem gelöst.' Manchmal ist der Chef nützlich.",
                d: ["Haben Sie A38?", "Das Tonerregal ist gesperrt, und für ein neues brauche ich Passierschein A38, den keiner hat. Ich habe den Chef gefragt. Er ging mit mir ins Lager und riss das Absperrband ab. 'So.' Er hat es zusammengeknüllt und mir in die Hand gegeben."] 
            },
            { 
                t: "Zum Pförtner gehen und die Quest annehmen", 
                m: 60, l: -20, a: 50, b: -10, 
                r: "Du rennst 60 Minuten durchs Haus. Pförtner -> Poststelle -> Betriebsrat -> Kantine. Am Ende hast du Formular A39 ('Antrag auf Erteilung eines Antrags'). Du brichst weinend zusammen. Das Regal bleibt kaputt.",
                d: ["Antrag auf einen Antrag", "Eine Stunde lang durchs Haus gelaufen, für ein Regal: Pforte, Poststelle, Betriebsrat, Kantine. Am Ende hatte ich A39. Das ist der Antrag auf Erteilung eines Antrags. In der Kantine habe ich ein bisschen geweint, sie gaben mir einen Pudding, gegen Unterschrift."] 
            },
            { 
                t: "Ein Regal bei IKEA kaufen und heimlich hinstellen", 
                m: 30, l: -5, a: -10, b: 10, 
                r: "Du umgehst die Bürokratie, kaufst ein Billy-Regal von deinem eigenen Geld und baust es nachts auf. Niemand stellt Fragen. Du hast das System besiegt, aber bist 30€ ärmer.",
                d: ["Mein eigenes Regal", "Ein Billy-Regal gekauft, mit eigenem Geld, und heimlich ins Lager gestellt, weil ich auf das andere {since} nur einen Zettel geklebt habe. Keiner hat gefragt. Eine Schraube war übrig. Ich habe sie obenauf gelegt, für alle Fälle."] 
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
                r: "Du öffnest das Fenster und schreist gegen den Lärm an: 'BRAUCHT IHR DAFÜR ECHT DEN TODESSTERN?! DAS IST EIN LOCH, KEIN KRATER!' Der Vorarbeiter schaut hoch.",
                d: ["Der Todesstern", "Vor dem Haus steht ein Bagger so groß wie ein Haus, für ein Schlagloch von fünf Zentimetern. Ich habe aus dem Fenster gebrüllt. Der Vorarbeiter hat gewinkt. Er dachte, ich frage, ob sie noch etwas brauchen."] 
            },
            { 
                t: "Kopfhörer aufsetzen", 
                req: "headphones", 
                next: "path_noise_zen", 
                m: 2, l: 5, a: -20, b: 0, 
                r: "Klick. Noise-Cancelling auf 'Maximum'. Der Weltuntergang draußen wird zu einem sanften Vibrieren in deinem Hintern. Du arbeitest im Auge des Sturms.",
                d: ["Im Auge des Sturms", "Draußen reißen sie die Straße auf, und ich habe die Kopfhörer aufgesetzt. Es war still. Nur im Stuhl war es noch, von unten. Mein Kaffee hatte Ringe wie ein See, in den jemand etwas wirft."] 
            },
            { 
                t: "Das Fenster schließen", 
                next: "path_noise_sauna", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du rammst das Fenster zu. Der Lärm wird dumpfer, aber die Vibrationen lassen deine Tasse auf dem Tisch wandern. Die Luft im Büro wird sofort stickig.",
                d: ["Die Tasse wandert", "Das Fenster zugemacht, wegen der Presslufthämmer. Jetzt ist die Luft dick, und meine Tasse wandert über den Tisch. Nach zwei Stunden waren es vierzig Zentimeter. Ich habe mit Bleistift Striche gemacht."] 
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
                r: "Was man nicht sieht, ist nicht passiert. Du machst die Jalousie runter und arbeitest im Dunkeln weiter.",
                d: ["Jalousie runter", "Als ich die Kopfhörer abnahm, war draußen kein Schlagloch mehr, sondern ein Krater, und der Bagger steckte darin. Ich habe die Jalousie heruntergelassen. Dahinter hörte ich jemanden sagen: 'Ruf noch einen Bagger.'"] 
            },
            { 
                t: "Foto machen", 
				rep: { "Dr. Wichtig": -2 },	
                m: 5, l: 10, a: -5, b: 5, 
                r: "Das glaubt dir keiner. '#GermanEngineering'. Der Chef sieht dich am Fenster: 'Müller, dokumentieren Sie den Baufortschritt oder arbeiten Sie?'",
                d: ["German Engineering", "Den Krater vor dem Haus fotografiert, {since} war das noch ein Schlagloch. Der Bagger steckt mittendrin. Ob ich dokumentiere oder arbeite, wollte der Chef wissen. Dann hat er selbst eins gemacht, von sich, mit Krater."] 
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
                r: "Du gehst in die Küche (andere Gebäudeseite). Dort wackelt nur das Wasser im Glas. Der Chef fragt: 'Flüchten Sie?' Du nickst nur stumm.",
                d: ["Flüchten Sie?", "Eine Rüttelplatte lief vor dem Fenster, das ich {since} zugemacht habe, meine Zähne haben geklappert. Ich bin in die Küche gegangen, auf die andere Seite. Dort zitterte nur das Wasser im Glas. Der Chef war auch schon da, er hatte beide Hände auf dem Tisch."] 
            },
            { 
                t: "Im Takt tippen", 
                m: 10, l: -5, a: 10, b: 0, 
                r: "Du versuchst, die Vibrationen auszugleichen. Das Ergebnis: 'Sseeehr geeeehhhrter Heeerrrr...'. Du gibst entnervt auf.",
                d: ["Sseeehr geehrter", "Im Takt der Rüttelplatte getippt. 'Sseeehr geeeehrter Heeerrr.' Dann habe ich es aufgegeben. Die Mail ging trotzdem hinaus, der Kunde schreibt, er habe auch gerade Bauarbeiten."] 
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
                r: "Du rennst runter. 20 Minuten später sitzt du im Führerhaus und gräbst den Vorgarten der Firma um. Der Chef schaut fassungslos aus dem Fenster. Das war es wert.",
                d: ["Zwanzig Minuten Bagger", "Der Vorarbeiter fragte, ob ich auch mal baggern will, sie müssen ihr Budget loswerden. Ja. Ich habe den Vorgarten der Firma umgegraben. Der Chef stand am Fenster. Ich habe die Schaufel gehoben, das ist so ein Hebel links."] 
            },
            { 
                t: "Kopfschüttelnd ablehnen", 
                m: 2, l: 0, a: 10, b: 0, 
                r: "Du schließt das Fenster. Bürokratie in ihrer reinsten Form. Dein Glaube an die Menschheit sinkt um 10 Punkte.",
                d: ["Der Diesel muss weg", "Sie baggern draußen, weil sonst nächstes Jahr weniger Geld kommt, das hat mir der Vorarbeiter {since} zugerufen. Mitbaggern wollte ich nicht. Ich habe das Fenster geschlossen. Er hat mir durch die Scheibe noch den Schlüssel gezeigt."] 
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
                r: "Igit... was ist das? Ach, nur ein alter Wut-Ball! Er ist etwas klebrig, aber drückbar.",
                d: ["Etwas Rotes", "In einer Kiste 'ZU VERSCHENKEN' im Flur habe ich blind nach etwas Rotem gegriffen. Ein Wutball. Er klebt. Ich habe ihn gedrückt und bekam die Hand nicht gleich wieder auf."] 
            },
            { 
                t: "Das silberne Glitzern untersuchen", 
                loot: "tape", 
                next: "loot_crate_taken",
                m: 10, l: 5, a: 0, b: 0, 
                r: "Der heilige Gral der Reparatur! Eine fast volle Rolle Panzertape. Damit kannst du das Universum flicken.",
                d: ["Fast voll", "Jemand verschenkt eine Kiste mit altem Kram, und darin lag eine Rolle Panzertape. Fast voll. Ich habe mich umgesehen, ob das ein Versehen ist. Dann bin ich ziemlich zügig gegangen, die Rolle über dem Handgelenk wie Schmuck."] 
            },
            { 
                t: "Das schwere 'Buch' bergen", 
                loot: "manual", 
                next: "loot_crate_taken",
                m: 10, l: 5, a: 0, b: 0, 
                r: "Du ziehst es aus dem Stapel. Es ist... ein 'Windows-95-Handbuch'! Antikes Wissen für echte Kenner.",
                d: ["Antikes Wissen", "Aus der Kiste im Flur ein Windows-95-Handbuch gezogen. Vorn steht eine Widmung: 'Für Inge, damit du mich verstehst.' Auf Seite 12 hat jemand aufgehört zu unterstreichen."] 
            },
            { 
                t: "Mutig in den Kabelsalat greifen", 
                loot: "cable", 
                next: "loot_crate_taken",
                m: 10, l: 5, a: 0, b: 0, 
                r: "Du kämpfst mit dem Knoten und gewinnst! Ein langes, graues LAN-Kabel gehört jetzt dir.",
                d: ["Der Knoten", "In der Kiste 'ZU VERSCHENKEN' lag ein Knäuel Kabel, und ich habe damit gekämpft. Jetzt habe ich ein langes graues. Den Rest habe ich zurückgelegt, er war danach fester als vorher."] 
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
                r: "Egons Lächeln verschwindet sofort. 'Banause. Die Jugend von heute weiß nichts mit gutem Endlospapier anzufangen.' Er schlurft beleidigt davon.",
                d: ["Banause", "Egon hat noch fünfhundert Kilo Endlospapier für mich, weil ich {since} etwas aus seiner Kiste genommen habe. Nein danke. Sein Lächeln ging weg. Er riss ein Stück ab, faltete es sehr ordentlich an der Perforation und steckte es ein."] 
            },
            { 
                t: "'Ja! Ich nehme alles!'", 
                rep: { "Egon": 10 },
                m: 30, l: 10, a: -10, b: 0, 
                r: "Du folgst Egon in den Keller. Ihr verbringt eine halbe Stunde damit, in uralter Hardware zu wühlen. Du nimmst nichts mit, aber Egon ist glücklich, dass jemand seinen 'Schatz' gewürdigt hat.",
                d: ["Fünfhundert Kilo Schatz", "Mit Egon im Keller gewesen, er wollte mir sein Archiv von 1998 zeigen. Disketten, Nadeldrucker, Papier mit Löchern am Rand. Eine halbe Stunde. Er hat mir einen Drucker vorgemacht, mit dem Mund."] 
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
                r: "Du schleifst das Monstrum in dein Büro. Eine Rolle Panzertape für die lockere Armlehne und er ist wie neu. Mad-Max-Optik, aber S-Klasse-Komfort.",
                d: ["Mad Max", "Der alte Ledersessel vom Chef stand beim Sperrmüll, und ich habe ihn in mein Büro geschleift. Die Armlehne hält jetzt mit Tape. Beim Hinsetzen seufzt er. Beim Aufstehen auch, wir machen es zusammen."] 
            },
            { 
                t: "Nur die Luxus-Rollen klauen", 
                req: "screw", 
                rep: { "Dr. Wichtig": -5 },
                m: 10, l: 5, a: -10, b: 0, 
                r: "Du schraubst die High-End-Skater-Rollen ab und montierst sie unter deinen Stuhl. Endlich nicht mehr über Teppichkanten stolpern!",
                d: ["Nur die Rollen", "Vom Sessel, den der Chef wegwirft, habe ich die Rollen abgeschraubt und unter meinen Stuhl gesetzt. Sie sind sehr gut. Ich habe mich am Schreibtisch abgestoßen und bin bis zum Drucker gekommen, da wollte ich gar nicht hin."] 
            },
            { 
                t: "Ignorieren - der Rücken ist aus Stahl", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du läufst weiter. Später am Tag meldet sich der Ischias. Selbst schuld.",
                d: ["Rücken aus Stahl", "Auf dem Flur steht der Ledersessel vom Chef beim Sperrmüll, und ich bin vorbeigegangen. Ich brauche so etwas nicht. Später meldete sich der Ischias. Da war der Sessel schon weg, Egon saß darin."] 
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
                r: "Du kratzt mit dem Fingernagel an den Stickern. Es bleiben hässliche weiße Papierfetzen und Klebereste zurück. Jetzt sieht es schlimmer aus als vorher. Mist.",
                d: ["Mit dem Fingernagel", "Auf dem Sessel, den ich {since} vom Sperrmüll geholt habe, kleben Hunde mit Helmen. Ich habe daran gekratzt. Jetzt sind sie halb. Marshall hat noch ein Auge und eine Schaufel."] 
            },
            { 
                t: "'Ich bin jetzt Teil der Paw Patrol.'", 
                m: 10, l: 10, a: -20, b: 0, 
                r: "Du drehst dich lachend im Kreis. 'Wuff wuff, Rettung naht!' Die Kollegen gucken komisch, aber du bist zu entspannt, um dich zu schämen. Das Leben ist gut.",
                d: ["Wuff, Rettung naht", "Der alte Chefsessel ist voll mit Aufklebern von der Paw Patrol. Ich gehöre jetzt dazu. Ich habe mich gedreht und gebellt. Bei der dritten Runde stand Dr. Wichtig da, und er kannte das Lied."] 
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
                r: "Er zieht tief an der Zigarette. 'Danke Jung. Diese digitalen Schlösser machen mich fertig! Ich hab das vom Papierlager im Keller jetzt einfach auf 0-0-0-0 gestellt. Aber sags keinem!'",
                d: ["Sag's keinem", "Egon Feuer gegeben, am Hintereingang, er kämpft mit den neuen Schlössern. Das Papierlager im Keller hat er auf viermal Null gestellt. Ich soll es keinem sagen. Dann hat er es noch einmal gesagt, lauter, zu dem Raucher neben uns."] 
            },
            { 
                t: "Schnell weitergehen", 
                rep: { "Egon": -2 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du hast keine Zeit für seine Geschichten. Du nickst nur kurz und gehst.",
                d: ["Keine Zeit", "Egon stand am Hintereingang und fluchte über sein Feuerzeug. Ich hatte keine Zeit. Er hat trotzdem angefangen zu erzählen, ich habe ihn noch bis zur Ecke gehört und dahinter auch."] 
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
                r: "Du schiebst dir eine in den Mund. Schmeckt nach billigem Weinbrand und Staub. Aber du weißt jetzt, wo der Vorrat liegt.",
                d: ["Steuererklärung 1990", "Im Archiv ist ein Ordner von 1990 voller Mon Chéri. Das muss Gabis Versteck sein. Ich habe eine gegessen. Sie schmeckte nach Weinbrand und Staub, und die Kirsche war sehr klein geworden."] 
            },
            { 
                t: "Ordner zurückstellen", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "Du lässt Gabi ihren Schatz. Diskretion ist Ehrensache. Wer weiß, wie lange die da schon liegen...",
                d: ["Zurückgestellt", "Beim Suchen nach Druckerpapier Gabis Pralinen gefunden, in einem Steuerordner. Ich habe ihn zurückgestellt, bündig. Auf dem Rücken steht jetzt mein Daumen im Staub, darüber ihrer, viele Male."] 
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
                r: "Gabi senkt die Pinzette. 'Na gut. Aber das nächste Mal füllen Sie Formular S-Ü-S (Sonderentnahme Süßwaren) aus! Ordnung muss sein!'",
                d: ["Formular S-Ü-S", "Gabi kam mit Latexhandschuhen und einem Stück rosa Folie, sie weiß von der Praline {since}. Notwehr, habe ich gesagt, Unterzucker. Sie hat an mir gerochen und es gelten lassen. Es gibt dafür ein Formular. Es ist schon einmal benutzt worden, von ihr."] 
            },
            { 
                t: "'Ich kaufe dir eine neue Packung.'", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Gabi schnaubt verächtlich. 'Eine neue? Die im Ordner reifen seit 30 Jahren! Das Aroma ist unwiederbringlich zerstört!' Sie geht beleidigt, aber du bist davongekommen.",
                d: ["Dreißig Jahre gereift", "Gabi angeboten, eine neue Packung zu kaufen, weil ich {since} aus ihrem Ordner genascht habe. Eine neue! Die reifen seit dreißig Jahren. Sie hat das Folienstück in ein Tütchen getan und das Tütchen in die Handtasche."] 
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
                r: "Seine Augen leuchten kurz auf. Er richtet sich auf, nimmt Haltung an. 'Tango... ja. Die Leidenschaft. Sie haben Recht. Ich muss heute Abend wieder zum Kurs.' Er nickt dir dankbar zu.",
                d: ["Ein Schritt vor", "Der Projektleiter stand im Flur und sah die Wand an. 'Ein Schritt vor, zwei zurück', habe ich gesagt. Da hat er sich aufgerichtet. Tango. Er ist rückwärts bis zum Aufzug gegangen, mit einer Hand in der Luft, wo jemand sein könnte."] 
            },
            { 
                t: "'TSCHAKKA! MINDSET!'",
                m: 5, l: 0, a: 15, b: 10, 
                r: "Er dreht sich langsam um und funkelt dich böse an. 'Gehen Sie weg. Bevor ich etwas tue, was das HR nicht erlaubt.' Das war wohl zu viel.",
                d: ["TSCHAKKA", "Einem Projektleiter, der die Wand anstarrte, 'TSCHAKKA! MINDSET!' ins Ohr gerufen. Er hat sich sehr langsam umgedreht. Ich ging dann in die Richtung, aus der ich gekommen war."] 
            },
            { 
                t: "Schulter klopfen: 'Kopf hoch!'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Er zuckt zusammen. 'Lassen Sie mich einfach in Ruhe.' Leere Phrase, keine Wirkung.",
                d: ["Kopf hoch", "Im Flur stand der Projektleiter vor der Wand, ganz still. Ich habe ihm auf die Schulter geklopft. Er zuckte. Ob ich ihn einfach in Ruhe lassen könne. An der Wand war eine Fliege, er hatte sie die ganze Zeit beobachtet."] 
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
                r: "Du gehst einfach weiter. 'Bin nicht zuständig für Hardware.' Hinter dir hörst du ein lautes *PUFF* und dann einen spitzen Schrei. Tja. Intuition ist alles.",
                d: ["Lunte gerochen", "Frau Elster winkte mich zum Kopierer, da klemme etwas, und trat drei Schritte zurück. Ich bin weitergegangen. Hinter mir machte es PUFF. Dann kam ein Schrei, ein hoher, und dann nur noch ein leises Husten."] 
            },
            { 
                t: "Heldenmutig die Klappe öffnen", 
                next: "path_toner_explosion", 
                rep: { "Frau Elster": 2 },
                m: 25, l: -15, a: 10, b: 0, 
                r: "Du reißt die Klappe auf. BAAAAAM! Eine cyan-blaue Wolke verschluckt dich. Du schmeckst Chemie. Frau Elster kichert boshaft: 'Huch!'. Du gehst wortlos ins Bad, um dich notdürftig zu schrubben.",
                d: ["Cyan", "Für Frau Elster die Klappe am Kopierer aufgemacht, sie stand auffällig weit weg. Dann war alles blau. 'Huch!', sagte sie. Ich habe mich zwanzig Minuten lang gewaschen, das Waschbecken sieht jetzt aus wie Griechenland."] 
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
                r: "Du nickst ernst. 'Der Teppich ist das Herz der Firma, Chef.' Er ist gerührt und schenkt dir eine Schachtel 'Merci', die eigentlich für Kunden gedacht war.",
                d: ["Das Herz der Firma", "Der Chef hat gehört, dass ich mich {since} vor die Kartusche geworfen habe, um den Teppich zu schützen. Der Teppich ist das Herz der Firma, habe ich gesagt. Er gab mir eine Schachtel Merci. Meine Ohren waren noch blau, ich glaube, das hat geholfen."] 
            },
            { 
                t: "Gefahrenzulage fordern", 
				rep: { "Dr. Wichtig": 5 },	
                m: 5, l: 0, a: 10, b: -5, 
                r: "Der Chef lacht laut. 'Der war gut, Müller! Humor in der Krise! Weiter so!' Er klopft dir auf die noch staubige Schulter und geht. Du hast jetzt blaue Handabdrücke auf dem Hemd.",
                d: ["Humor in der Krise", "Ich bin blau, vom Toner, und wollte eine Gefahrenzulage. 'Der war gut, Müller!' Er hat mir auf die Schulter geklopft. Jetzt hat er auch eine blaue Hand, und eine Stunde später hatte die ganze Chefetage blaue Hände."] 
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
                r: "Du flüsterst es ihr im Vorbeigehen zu. Sie wird bleich (unter dem Blau). Sie rennt zurück ins Bad. Du hast jetzt Ruhe vor der Buchhaltung.",
                d: ["Das geht nie weg", "Frau Elster ist türkis im Gesicht, sie wollte mich {since} an den Kopierer locken. Das geht nie wieder weg, habe ich ihr zugeflüstert. Sie rannte zurück ins Bad. Auf der Türklinke sind fünf kleine blaue Finger."] 
            },
            { 
                t: "'Toller Avatar-Look!'",
                rep: { "Frau Elster": -5 }, 
                m: 15, l: 5, a: -20, b: 0, 
                r: "Sie funkelt dich böse an, kann aber nichts sagen, ohne es zuzugeben. Die Schadenfreude wärmt dein Herz wie ein kleines Lagerfeuer. Deine Laune ist bestens.",
                d: ["Toller Avatar-Look", "Zu Frau Elster 'Toller Avatar-Look' gesagt, der Toner war für mich bestimmt. Sie wollte antworten. Dann fiel ihr wohl ein, dass sie dafür etwas zugeben müsste. Sie hat den Mund wieder zugemacht, die Zähne waren sehr weiß."] 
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
                r: "Sollen sie doch in ihrem Mief ersticken. Nicht dein Problem. Du beschleunigst den Schritt, bevor der Geruch sich in deiner Kleidung festsetzt.",
                d: ["Luft angehalten", "Aus dem Raum 'Aquarium' roch es nach Mett und Angst, sie saßen dort zu zwölft. Ich habe die Luft angehalten und bin vorbeigegangen. Am Ende des Flurs habe ich wieder geatmet, zu früh."] 
            },
            { 
                t: "Das Fenster zum Lüften kippen", 
                next: "path_wasp_chaos", 
                m: 5, l: -5, a: -5, b: 20, 
                r: "Frische Luft strömt rein! Und mit ihr eine riesige, aggressive Wespe. Sie sticht den Vertriebsleiter direkt in die Lippe. Er schreit: 'BÜLLER! ACHEN SIE DAS WEG!' Das Chaos beginnt.",
                d: ["BÜLLER!", "Im 'Aquarium' war die Luft zum Schneiden, und ich habe das Fenster gekippt. Da kam eine Wespe. Sie hat den Vertriebsleiter in die Lippe gestochen. 'BÜLLER! ACHEN SIE DAS WEG!' Ich habe erst nach dem zweiten Mal gewusst, wer gemeint ist."] 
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
                r: "Klick. 'Zu ihrer eigenen Sicherheit', murmelst du. Drinnen bricht Panik aus. Du lehnst dich an die Scheibe und genießt die Show. Das ist besser als Fernsehen.",
                d: ["Von außen abgeschlossen", "Der ganze Vorstand sitzt unter dem Konferenztisch, wegen der Wespe, die ich {since} hereingelassen habe. Ich habe die Tür zugeschlossen. Zu ihrer Sicherheit. Durch die Scheibe sah man Schuhe, sehr gute, alle in dieselbe Richtung."] 
            },
            { 
                t: "Reinspringen & Wespe klatschen", 
                loot: "manual",
				rep: { "Dr. Wichtig": 5 },	
                m: 20, l: -10, a: 10, b: -10, 
                r: "Du stürmst rein und erschlägst das Biest mit einer Akte. Applaus brandet auf (unter dem Tisch). Der Chef kriecht hervor: 'Müller, Sie sind befördert! Also... emotional.'",
                d: ["Emotional befördert", "Bin ins 'Aquarium' gestürmt und habe die Wespe mit einer Akte erschlagen. Unter dem Tisch wurde geklatscht. Ich bin jetzt befördert, emotional. In der Akte ist ein Fleck, genau auf der Umsatzprognose."] 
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
                r: "Der Einsatzleiter starrt dich durch das Visier an. 'Wollen Sie mir sagen, Ihre Kollegen dünsten Giftgas aus?!' Der Chef wird rot (vor Scham). Der Einsatz wird teuer.",
                d: ["Das ist nur das Mett", "Männer in gelben Anzügen haben den Flur gesperrt, wegen Schwefel. Das ist nur das Mett, habe ich gesagt, es stand dort schon {since}. Der Einsatzleiter hat den Chef angesehen. Einer trug das letzte Brötchen hinaus, in einem Kasten mit Handgriff."] 
            },
            { 
                t: "Panik schüren: 'Rettet euch!'", 
				rep: { "Dr. Wichtig": -2 },	
                m: 10, l: 20, a: -10, b: 5, 
                r: "Du rennst schreiend zum Ausgang. 'Der Mett-Tod kommt für uns alle!' Du hast früher Feierabend, weil das Gebäude geräumt wird. Clever.",
                d: ["Der Mett-Tod", "Im Flur piepte ein Messgerät, und ich bin schreiend hinausgerannt, der Mett-Tod komme für uns alle. Das Haus wurde geräumt. Früher Feierabend. Auf dem Parkplatz hat jemand gefragt, ob noch Zwiebeln da sind."] 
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
                r: "Du ballst die Faust: 'Du schaffst das! Glaube an dich!' Sie schaut dich mit toten Augen an, schleppt sich aber weiter. Dein Rücken bleibt heil, dein Karma ist im Keller.",
                d: ["Glaube an dich", "Die neue Praktikantin brach fast unter einem Paket zusammen, und ich habe 'Tschakka!' gerufen. Sie hat mich angesehen, lange. Dann ging sie weiter. Auf dem Paket stand 'Zu zweit tragen', mit einem Bild."] 
            },
            { 
                t: "Ritterlich helfen und tragen", 
                next: "path_package_helped", 
                rep: { "Chantal": -10 },
                m: 15, l: -20, a: 25, b: -10, 
                r: "Du wuchtest das Ding hoch. Uff. Beton? Du schleppst es schwitzend die Treppe hinunter in den 1. Stock. Chantal vom Marketing reißt die Tür auf: 'WAS SOLL DAS HIER?! Das habe ich storniert! Nimm das sofort wieder mit, du Idiot!' PENG. Tür zu. Dein Hals schwillt vor Wut.",
                d: ["Bis in den 1. Stock", "Ein Paket für die Praktikantin zu Chantal getragen, es war aus Beton, glaube ich. 'Das habe ich storniert!' Tür zu. Ich stand davor mit dem Ding im Arm und habe mit der Stirn noch einmal geklopft."] 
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
                r: "Du schiebst das Paket in den Aufzug, drückst 'EG' und rennst weg, bevor die Türen schließen. Die Praktikantin kichert entsetzt. 'Das ist Problem-Lösung 2.0', rufst du. Schadenfreude pur!",
                d: ["Problemlösung 2.0", "Das schwere Paket, das ich {since} für die Praktikantin geschleppt habe, steht jetzt im Aufzug. Ich habe 'EG' gedrückt und bin gerannt. Sie hat gekichert. Dann ging die Tür wieder auf, er war erst im ersten Stock, bei Chantal."] 
            },
            { 
                t: "Trösten & Erledigen: 'Ich mach das.'", 
                m: 20, l: -10, a: 15, b: -10, 
                r: "Du nimmst ihr das Klemmbrett ab. 'Geh dir einen Kaffee holen.' Du schleppst das Paket zur Poststelle, füllst Formular R-7 aus ('Grund: Empfänger ist zickig') und klebst das Label drauf. Nervige Arbeit, aber du hast Ruhe vor dem Chef.",
                d: ["Grund: zickig", "Die Praktikantin saß weinend auf dem Paket, das Chantal nicht haben will. Ich habe es zur Post geschleppt und Formular R-7 ausgefüllt. Bei 'Grund' steht 'Empfänger ist zickig'. Der Mann am Schalter nickte und fragte: 'Marketing?'"] 
            },
            { 
                t: "'Wir machen das zusammen.'", 
                m: 30, l: -5, a: 10, b: -10, 
                r: "Du erklärst ihr geduldig das Warenwirtschaftssystem. Es dauert 30 Minuten. Sie versteht nichts, hört aber auf zu weinen. Es ist mühsam, aber es sieht sehr produktiv aus.",
                d: ["Dreißig Minuten Warenwirtschaft", "Der Praktikantin erklärt, wie man eine Retoure macht, wegen des Pakets, das Chantal {since} nicht haben wollte. Eine halbe Stunde. Sie hat nichts verstanden, aber beim Wort 'Lagerplatzkennziffer' musste sie lachen. Ich habe es noch ein paarmal gesagt."] 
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
                r: "Er glaubt dir nicht. 'Verschwinde!' Er dreht dir demonstrativ den Rücken zu, schirmt das Tastenfeld mit seinem breiten Kreuz ab und bringt die Sirene zum Schweigen.",
                d: ["Mit dem breiten Kreuz", "Mich im Flur an die Wand gelehnt, da war der Feuermelder. Ein Test, habe ich zu Egon gesagt. 'Verschwinde!' Er hat sich vor das Tastenfeld gestellt, damit ich den Code nicht sehe. Sein Rücken hat bei jeder Ziffer gezuckt."] 
            },
            { 
                t: "Entschuldigen & Wegrennen", 
                next: "path_alarm_escalation", 
                m: 5, l: 0, a: 10, b: 20, 
                r: "Du rennst weg. Der Hausmeister brüllt dir nach: 'IDIOT! Jedes Mal muss ich 4-7-1-1 eingeben wegen solchen Deppen!' Du hast Ärger, aber den Code gehört.",
                d: ["Vier, sieben, eins, eins", "Aus Versehen den Feueralarm ausgelöst und weggerannt. Egon hat mir den Code nachgebrüllt, jedes Mal müsse er den eingeben wegen solchen Deppen. 4711. Ich habe ihn mir gemerkt, das Wort davor auch."] 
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
                r: "Du stellst dich den Männern mit den Äxten. 'Ich habe den Knopf gedrückt! Da war Rauch!' Der Einsatzleiter nickt anerkennend. 'Besser einmal zu viel als zu wenig!' Sie rücken ab. Der Chef lobt deine Wachsamkeit.",
                d: ["WIR WOLLEN WAS EINTRETEN", "Sechs Feuerwehrleute mit Äxten standen im Flur, weil ich {since} am Melder gelehnt habe. Da war Rauch, habe ich gesagt. Besser einmal zu viel. Einer hat auf dem Weg hinaus eine Tür sehr lange angesehen und sie dann gestreichelt."] 
            },
            { 
                t: "Den Feuerwehrmännern Kaffee anbieten", 
                m: 20, l: 5, a: -20, b: 5, 
                r: "Die Jungs sind schwer enttäuscht, dass sie nichts löschen dürfen. Du kochst Kaffee. Sie setzen sich mit rußigen Stiefeln auf den Teppich und erzählen Geschichten. Die Stimmung ist top, die Arbeit steht still.",
                d: ["Kaffee für sechs", "Den Feuerwehrleuten Kaffee gekocht, sie waren so enttäuscht, dass nichts brennt. Sie saßen auf dem Teppich und erzählten. Kevin durfte den Helm aufsetzen. Er hat ihn erst nach einer Stunde wieder hergegeben, da war das Telefon schon viermal gegangen."] 
            },
            { 
                t: "'Ich wars nicht!'", 
                m: 10, l: 10, a: -5, b: 0, 
                r: "Du verriegelst dich in der Kabine. Du hörst, wie draußen Türen eingetreten werden. Irgendwann ziehen sie ab. Die Rechnung über den Fehlalarm (2.500€) landet beim Chef.",
                d: ["Kabine 2", "Mich auf der Toilette eingeschlossen, während die Feuerwehr wegen mir Türen eintrat. Sie kamen näher. Vor meiner blieb einer stehen. 'Besetzt', habe ich gesagt, und er hat 'Entschuldigung' gesagt und die nächste genommen."] 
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
                r: "Du öffnest das Fenster weit. Es sind 8 Grad draußen. Frau Elster kreischt: 'MEINE NIEREN! ES ZIEHT!' Sie rafft ihre Strickjacke zusammen und flüchtet in den Flur. Der Ordner gehört dir.",
                d: ["MEINE NIEREN", "Frau Elster saß auf dem Ordner, den ich brauchte, und ich habe das Fenster aufgerissen. Acht Grad. Sie floh in den Flur, mit der Strickjacke bis ans Kinn. Der Ordner war noch warm, als Einziges im Zimmer."] 
            },
            { 
                t: "Es ihr einfach wegnehmen",
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: 20, b: 20, 
                r: "Du greifst nach dem Ordner. Ein kurzes Handgemenge. Sie hat spitze, manikürte Fingernägel. Du hast den Ordner, aber drei blutige Striemen auf dem Handrücken. 'Körperverletzung!', keift sie.",
                d: ["Drei Striemen", "Frau Elster den Ordner 'Budgetplanung' weggenommen, sie saß darauf. Sie hat Fingernägel. Drei rote Striche auf meiner Hand, sehr gerade, im selben Abstand wie auf ihrem Rechenpapier."] 
            },
            { 
                t: "Den 'Erdnuss-Power-Riegel' anbieten",
                next: "path_elster_nutbar",
                rep: { "Frau Elster": -10 },
                m: 5, l: -10, a: 50, b: 100, 
                r: "Du hältst ihr den Riegel hin. Ihre Augen leuchten gierig auf. Sie reißt die Packung auf und beißt herzhaft hinein. Sie kaut, schluckt... und ihre Augen weiten sich in Panik. Das war ein Fehler.",
                d: ["Der Riegel war mit Nuss", "Frau Elster hatte Hunger und saß auf meinem Ordner, also gab ich ihr einen Erdnussriegel. Sie biss hinein. Dann wurden ihre Augen groß, und ich habe zum ersten Mal die Rückseite gelesen, da steht es ganz oben."] 
            },
            { 
                t: "Die garantiert nussfreie Alpenmilch anbieten",
                rep: { "Frau Elster": 5 },
                m: 10, l: 5, a: -10, b: 0, 
                r: "Sie studiert misstrauisch die Zutatenliste. 'Kann Spuren von Nüssen enthalten... nein, Moment, hier steht: Nussfrei.' Sie lächelt. 'Sehr aufmerksam, Müller.' Sie tauscht Ordner gegen Schokolade.",
                d: ["Nussfrei", "Eine Tafel Alpenmilch gegen einen Aktenordner getauscht, Frau Elster saß darauf. Sie hat erst die ganze Zutatenliste gelesen, mit dem Finger. 'Sehr aufmerksam, Müller.' Sie hat mir ein Stück abgebrochen, genau eins."] 
            }
        ]
    },
    {
        id: "sq_elster_blockade_2",
        kind: "text",
        title: "Die Nuss-Inquisition",
        reqStory: "path_elster_nutbar",
        text: "Neue Hausordnung! Aufgrund des 'Elster-Attentats' (alle starren dich an) gilt ab sofort Alarmstufe Rot für Schalenfrüchte. Der Sicherheitsdienst 'SafeSnack' kontrolliert Taschen am Eingang. Kevin weint, weil sein Studentenfutter konfisziert und im Hof kontrolliert gesprengt wurde.",
        opts: [
            { 
                t: "'Ich rieche Haselnuss bei Kevin!'", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 20, b: 10, 
                r: "Du lenkst den Verdacht von dir ab. Das Sonderkommando stürmt Kevins Büro. Er hatte nur ein Nougat-Croissant, aber er wird trotzdem verhört. Dein Ruf ist ruiniert, aber du bist sicher.",
                d: ["Haselnuss bei Kevin", "Seit dem Riegel, den ich Frau Elster {since} gegeben habe, sind Nüsse im Haus verboten, und am Eingang stehen Männer. Ich habe Kevin gemeldet. Er hatte ein Nougat-Croissant. Sie haben ihn vernommen, und eine Lampe war auch dabei."] 
            },
            { 
                t: "Snickers auf dem Herrenklo verkaufen", 
                m: 20, l: 5, a: -10, b: -20, 
                r: "Du wirst zum Escobar der Süßwaren. Kollegen treffen dich heimlich in Kabine 3. 'Hast du das Zeug?' Du tauschst Riegel gegen Bargeld. Der Nervenkitzel ist besser als Arbeit.",
                d: ["Kabine 3", "Nüsse sind im ganzen Haus verboten, und ich habe auf dem Herrenklo Snickers verkauft. Kabine 3. 'Hast du das Zeug?' Einer hat an der Verpackung gerochen und gesagt, das sei gute Ware. Es war der Mann vom Sicherheitsdienst."] 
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
                r: "Du nickst knapp, schließt die Tür und gehst. Du hast nichts gesehen. Aber sie wissen, dass du es gesehen hast. Ein stiller Pakt ist besiegelt.",
                d: ["Omertà", "Im Kopierraum standen der Finanzchef und die Kantinen-Chefin, sehr eng, auf dem großen Kopierer. Ich habe genickt und die Tür zugemacht. Dahinter lief das Gerät an. Es waren mehrere Seiten, in Farbe."] 
            },
            { 
                t: "'Druckt ihr auch beidseitig?'", 
                next: "path_affair_joke", 
                m: 5, l: 0, a: 20, b: 20, 
                r: "Der Finanzchef läuft purpurrot an: 'RAUS HIER! MÜLLER! Wenn Sie ein Wort sagen, streiche ich Ihr Budget auf Null!' Die Kantinen-Chefin bricht wortlos einen Bleistift durch, während sie dich anstarrt.",
                d: ["Auch beidseitig?", "Den Finanzchef mit der Kantinen-Chefin auf dem Kopierer erwischt und gefragt, ob sie auch beidseitig drucken. Er wurde lila. Sie hat einen Bleistift durchgebrochen und mich dabei angesehen. Das eine Stück hat sie mir mitgegeben."] 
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
                r: "Du schiebst den Umschlag mit dem Fuß zurück. Schweigen. 'Ein Fehler, Müller', flüstert er. Die Schritte entfernen sich. Dein moralischer Kompass ist intakt, dein Magen leer.",
                d: ["Nicht käuflich", "Der Finanzchef hat mir einen Umschlag unter der Klotür durchgeschoben, weil ich {since} nichts gesehen habe. Ich habe ihn mit dem Fuß zurückgeschoben. 'Ein Fehler, Müller.' Es roch nach Trüffel, noch ziemlich lange."] 
            },
            { 
                t: "Das 'Bestechungsgeld' annehmen", 
                m: 40, l: 10, a: -30, b: -20, 
                r: "Du hebst den Umschlag vom Fliesenboden auf. 'Danke, Chef', flüsterst du zurück. Er geht. Du isst das Sandwich auf dem Klo (unhygienisch, aber lecker). Du gehörst jetzt zur Familie.",
                d: ["Ein Trüffel-Sandwich", "Unter der Toilettentür kam ein Umschlag, mit meiner Spesenabrechnung, genehmigt, und einem Sandwich in Goldfolie. Ich habe beides genommen. Das Sandwich habe ich dort gegessen. Nebenan hat jemand 'Mahlzeit' gesagt."] 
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
                r: "'Es war nur ein Scherz, Chef! Ich habe nichts gesehen!' Stille. Dann geht das Licht wieder an.",
                d: ["Es war nur ein Scherz", "In Kabine 3 ging das Licht aus, und der Finanzchef stand vor der Tür, wegen meines Witzes am Kopierer. Ich habe mich entschuldigt, im Dunkeln, im Sitzen. Dann ging das Licht wieder an. Er hatte sich die Hände gewaschen, die ganze Zeit."] 
            },
            { 
                t: "'Ich habe Fotos!' - ein Bluff", 
                m: 15, l: 0, a: -10, b: 20, 
                r: "Du hörst ein scharfes Einatmen. 'Das würden Sie nicht wagen.' - 'Wollen wir es testen?', fragst du kühn. Er stampft wütend davon. Dein Herz rast vor Triumph.",
                d: ["Vorsicht bei der Pilzsuppe", "Dem Finanzchef durch die Klotür gesagt, dass ich Fotos habe, von ihm und der Kantinen-Chefin. Ich habe keine. Er ist davongestampft. In der Kantine gab es Pilzsuppe, und die Frau an der Ausgabe hat mir persönlich nachgeschenkt."] 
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
                r: "Du schlägst das Handbuch auf. Seite 1: 'Die Internet-Zuleitung (rotes Kabel) ist physisch zu prüfen.' Du entdeckst das besagte Kabel, das aus deinem Fenster ins Freie führt. Du kletterst seufzend hinterher ins Ungewisse.",
                d: ["Seite 1, rotes Kabel", "Das Internet war weg, der Chef schrie etwas von Milliarden, und ich habe das Handbuch aufgeschlagen. Man soll das rote Kabel prüfen. Es führt aus meinem Fenster. Ich bin hinterhergeklettert, mit dem Buch unter dem Arm."] 
            },
            { 
                t: "Demonstrativ Candy Crush zocken", 
                next: "path_sys_fake", 
				rep: { "Dr. Wichtig": -15 },
                m: 30, l: 20, a: 0, b: 50, 
                r: "Du lehnst dich entspannt zurück. *Dudel-Dudel*. Die Firma brennt, aber du knackst den Highscore. Der Chef starrt fassungslos auf dein Display. Seine Halsschlagader beginnt gefährlich zu pochen.",
                d: ["Highscore", "Während das Internet tot war, habe ich Candy Crush gespielt, zurückgelehnt, mit Ton. Der Chef stand hinter mir. Ich habe sein Herz gehört. Beim nächsten Level hat er dann doch auf eine Reihe gezeigt, links unten."] 
            },
            { 
                t: "Wildes Tippen vortäuschen", 
                next: "path_sys_fake", 
				rep: { "Dr. Wichtig": 5 },
                m: 10, l: -5, a: 10, b: -5, 
                r: "Du öffnest vier Terminals und lässt 'ping google.com' in grün auf schwarz laufen. Dazu hämmerst du sinnlos auf die Tasten. Der Chef nickt ehrfürchtig: 'Er ist im Mainframe! Lassen wir ihn arbeiten!'",
                d: ["Er ist im Mainframe", "Das Netz war tot, und ich habe vier Fenster mit grüner Schrift geöffnet und getippt, irgendetwas. Der Chef flüsterte, man solle mich arbeiten lassen. Alle gingen auf Zehenspitzen hinaus. In einem der Fenster stand: 'Zeitüberschreitung', vierhundertmal."] 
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
                r: "Es riecht einfach zu gut. Du wartest 3 Minuten. Kevin gibt dir eine Herzwaffel ab. Dann erst stellst du das Internet wieder her. Der Chef tobt wegen der Verzögerung, aber die Waffel war es wert.",
                d: ["Eine Herzwaffel", "Zwei Stunden lang einem roten Kabel gefolgt, über den Hof, unter dem Porsche vom Chef durch. Es endete bei Kevin, im Pausenraum. In der Internetdose steckte sein Waffeleisen. Ich habe erst eine Waffel gegessen, das Netz konnte noch drei Minuten warten."] 
            },
            { 
                t: "Stecker tauschen & Kevin belehren", 
                rep: { "Dr. Wichtig": 10, "Kevin": -5 },
                m: 20, l: -10, a: 10, b: -20, 
                r: "Du reißt das Waffeleisen raus und rammst das Internet wieder rein. 'Waffeln oder Weltwirtschaft, Kevin?!' Er guckt traurig. Aber im Büro nebenan hörst du Jubelschreie: 'WIR SIND WIEDER ONLINE!'",
                d: ["Waffeln oder Weltwirtschaft", "Kevin hatte das Internet ausgesteckt, für ein Waffeleisen. Ich habe es herausgerissen, {since} war ich dem Kabel durch den ganzen Dreck nachgekrochen. Nebenan jubelten sie. Kevin sah auf seine halbe Waffel, sie war auf einer Seite noch flüssig."] 
            }
        ]
    },
    {
        id: "sq_manual_read_2b",
        kind: "text",
        title: "Log-Datei-Analyse",
        reqStory: "path_sys_fake",
        text: "Das Internet geht längst wieder (irgendwer hat wohl den Stecker gefunden). Du dachtest, dein Nichtstun während der Krise wäre unbemerkt geblieben. Falsch. IT-Leiter 'Sandalen-Jörg' taucht an deinem Tisch auf. Er hält einen Ausdruck hoch. 'Müller, wir haben die Logs vom heutigen Crash geprüft. Während die Firma brannte, hatten Sie 0kb Datendurchsatz, und zwar durchgehend. Erklären Sie das.'",
        opts: [
            { 
                t: "'Wollen Sie einen Keks?'", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "Du schiebst ihm deine Prinzenrolle hin. Er zögert, greift dann zu und krümelt alles voll. 'Ich habe nichts gesehen', murmelt er mit vollem Mund. IT-Sicherheit kostet genau 1,49€.",
                d: ["1,49 Euro", "Sandalen-Jörg hat die Logs geprüft: Als die Firma offline war, habe ich nichts getan, messbar nichts. Ich habe ihm einen Keks angeboten. 'Ich habe nichts gesehen.' Es waren am Ende sechs Kekse, für jede halbe Stunde einer."] 
            },
            { 
                t: "'Ich habe den Cache manuell sortiert.'", 
                m: 5, l: 5, a: 10, b: 10, 
                r: "Jörg zieht eine Augenbraue hoch. 'Den Cache... sortiert? Alphabetisch?' Er seufzt tief über so viel Inkompetenz und geht kopfschüttelnd. Du gilst jetzt als DAU (Dümmster Anzunehmender User), bist aber fein raus.",
                d: ["Alphabetisch?", "Jörg wollte wissen, warum bei mir {since} null Kilobyte durchgingen, und ich habe gesagt, ich hätte den Cache sortiert. 'Alphabetisch?' Ja. Er ist gegangen, mit gesenktem Kopf. Man hört Sandalen auf Teppich länger, als man denkt."] 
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
                r: "Die Neugier gewinnt in Rekordzeit. Du steckst ihn ein. *Klick*. Ein Fenster öffnet sich. Keine Pornos, kein Virus. Sondern eine Datei namens 'MASTER_CONTROL_V3.exe'. Du startest sie. Ein grüner Totenkopf erscheint. Du ziehst den Stick schnell wieder ab. Hoffentlich hat das keiner gesehen.",
                d: ["MASTER_CONTROL_V3", "Auf dem Spülkasten lag ein Stick, 'NICHT ANFASSEN'. Ich habe ihn an den PC gesteckt. Ein grüner Totenkopf erschien und hat genickt. Ich habe zurückgenickt und den Stick herausgezogen, in dieser Reihenfolge."] 
            },
            { 
                t: "Paranoid werden und ihn im Klo runterspülen", 
                next: "path_stick_hunt", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du nimmst den Stick mit spitzen Fingern, wirfst ihn in die Schüssel und drückst ab. *Gurgel... Weg.* Keine Forensik der Welt holt den wieder zurück.",
                d: ["Hinuntergespült", "Einen fremden Stick auf der Toilette gefunden und weggespült. Er war hartnäckig. Beim dritten Mal ging er, und dann hat jemand von nebenan gefragt, ob ich Hilfe brauche."] 
            },
            { 
                t: "Brav sein und ihn am Empfang abgeben", 
                next: "path_stick_hunt", 
                rep: { "Gabi": 2 },
                m: 10, l: -5, a: 0, b: -5, 
                r: "Du bringst das Ding zu Gabi am Empfang. Sie wirft ihn achtlos in die 'Fundsachen-Kiste' zu den alten Regenschirmen. 'Danke, Schatz', murmelt sie. Du gehst mit reinem Gewissen zurück an die Arbeit.",
                d: ["Zu den Regenschirmen", "Den Stick, der auf dem Spülkasten lag, bei Gabi abgegeben. Sie warf ihn in die Kiste mit den alten Schirmen. 'Danke, Schatz.' Woher er kam, habe ich erst gesagt, als sie sich schon die Nase gerieben hatte."] 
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
                r: "Du hackst den Terminkalender und trägst für alle 'Bezahlte Freistellung wegen Sonnenstich' ein. Jubel brandet durch die Flure. Du faltest die Hände hinter dem Kopf. Das war der beste Arbeitstag aller Zeiten.",
                d: ["Hitzefrei", "Mein Computer kann alles, seit ich {since} den Stick vom Klo eingesteckt habe. Ich habe der ganzen Firma Sonnenstich eingetragen, bezahlt. Auf den Fluren wurde gesungen. Draußen hat es geregnet, und trotzdem gingen alle mit Handtuch."] 
            },
            { 
                t: "Kurzerhand das eigene Gehalt verzehnfachen", 
                m: 50, l: -20, a: -10, b: 10, 
                r: "Tipp, Tipp, Enter. Dein Kontostand in der Datenbank hat jetzt drei Nullen mehr. Du löschst die Logs. Das System fragt: 'Soll ich auch die Kaffeemaschine im Vorstandsbüro überhitzen lassen?' Du klickst auf 'Ja'. Macht fühlt sich beunruhigend gut an.",
                d: ["Drei Nullen mehr", "Mir selbst das Gehalt verzehnfacht, der Rechner gehorcht mir neuerdings. Ob er auch die Kaffeemaschine vom Vorstand überhitzen soll, hat er gefragt. Ja. Es war dann ein leises Pfeifen, zwei Stockwerke hoch."] 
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
                r: "Du zeigst mit zitterndem Finger weg von dir. Das Sondereinsatzkommando stürmt los. Du hörst Schreie und das Geräusch einer Kettensäge (vielleicht für die Rohre?). Du versteckst dich unter dem Schreibtisch. Überleben ist alles.",
                d: ["Das Klo hat ihn!", "Ein Hubschrauber über dem Hof, Männer an Seilen, sie suchten den Stick, den ich {since} losgeworden bin. Ich habe zur Toilette gezeigt. Dann hörte man eine Säge. Ich lag unter dem Tisch und habe die Kabel sortiert, weil ich schon einmal dort war."] 
            },
            { 
                t: "Den Helden spielen: 'Ich habe es zerstört!'", 
				rep: { "Dr. Wichtig": 5 },
                m: 10, l: -5, a: -10, b: 20, 
                r: "Der Einsatzleiter starrt dich an. 'Zerstört? Das waren die einzigen Backups der schwarzen Kassen!' Er funkelt den Chef an. 'Abbruch! Wir müssen die Beweise verbrennen!' Das Team zieht ab. Der Chef sieht dich entsetzt an. Du hast die Firma gerettet... oder ruiniert.",
                d: ["Das Artefakt ist zerstört", "Dem Einsatzleiter gesagt, dass ich den Stick vernichtet habe, der aussah wie Müll. Auf ihm waren die schwarzen Kassen. Die einzigen Kopien. Alle haben den Chef angesehen. Er hat auf seine Schuhe gesehen, und dann haben wir das alle getan."] 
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
                r: "Du richtest eine wilde Umleitung über den Etikettendrucker der Logistik ein. Der Vertrag kommt raus... auf 500 kleinen Klebe-Etiketten. Der CEO muss puzzeln, aber er unterschreibt auf den Stickern. Die Verbindung bleibt jedoch aktiv...",
                d: ["500 Etiketten", "Der CEO musste einen Vertrag drucken, und das Kabel am Drucker fehlte. Ich habe ihn über den Etikettendrucker geschickt. Er kam auf fünfhundert Aufklebern. Der CEO hat ihn auf dem Boden zusammengelegt und quer über Paragraf 9 unterschrieben."] 
            },
            { 
                t: "Skrupellos das Kabel bei Azubi Kevin klauen", 
                next: "path_merger_success", 
                rep: { "Kevin": -5 , "Dr. Wichtig": 10 },
                m: 10, l: 0, a: -10, b: -10, 
                r: "Du schleichst zu Kevins Platz, reißt das Kabel aus seinem Scanner und stöpselst es beim Chef ein. Kevin wundert sich, warum sein Gerät 'tot' ist, traut sich aber nicht zu fragen. Der Drucker rattert. Der CEO unterschreibt triumphierend.",
                d: ["Bei Kevin geborgt", "Das Druckerkabel war weg, und der CEO musste einen Vertrag unterschreiben. Ich habe das von Kevins Scanner genommen. Der CEO hat gejubelt. Kevin klopfte währenddessen leise auf seinen Scanner und legte das Ohr daran."] 
            },
            { 
                t: "'Tja, Hardware-Defekt.'", 
                next: "path_merger_fail", 
				rep: { "Dr. Wichtig": -15 },
                m: 5, l: -5, a: 10, b: 20, 
                r: "Du meldest: 'Kritisches Fehlen von Infrastruktur.' Der CEO starrt dich fassungslos an. 'WOFÜR BEZAHLE ICH SIE EIGENTLICH?!' Er versucht, den Vertrag auf einer Serviette zu unterschreiben, aber der Stift reißt das Papier. Er stürmt raus.",
                d: ["Auf einer Serviette", "Der CEO konnte seinen Vertrag nicht drucken, ein Kabel fehlte. Hardware-Defekt, habe ich gesagt. Er hat ihn dann auf eine Serviette geschrieben. Beim zweiten Buchstaben seines Namens ging sie durch, der Tisch hat jetzt eine halbe Unterschrift."] 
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
                r: "Der CEO lacht. 'Nicht mehr! Wir sind jetzt Marktführer für Tech-Wurst!' Er wirft dir eine Dose an den Kopf. Du hast Kopfschmerzen, aber immerhin Recht.",
                d: ["Tech-Wurst", "Wir haben mit 'Crazy Harrys Restposten-Rampe' fusioniert, wegen des Vertrags, den ich {since} gerettet habe. Wir sind ein Tech-Unternehmen, habe ich gesagt. Der CEO warf mir eine Dose Wurst an den Kopf. Sie war abgelaufen, die Beule ist neu."] 
            },
            { 
                t: "Mitmachen und einen Flamingo aufblasen", 
                m: 15, l: -5, a: -10, b: -10, 
                r: "Du richtest dir ein Nest aus Dosenwurst unter deinem Schreibtisch ein. Die Arbeitseffizienz ist bei Null, aber man verhungert wenigstens nicht.",
                d: ["Einen Flamingo aufgeblasen", "Gehalt gibt es jetzt in Dosenwurst, wir gehören zu einem Restpostenladen. Ich habe einen Flamingo aufgeblasen und mich dazugesetzt. Unter meinem Tisch stehen vierzig Dosen. Sie stapeln sich gut, oben kann man den Kaffee abstellen."] 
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
                r: "Du nutzt dein Insiderwissen und kaufst Put-Optionen. Während die Welt brennt, machst du Gewinn.",
                d: ["Auf den Absturz gewettet", "OMEGA CORP ist pleite, weil bei uns {since} ein Kabel fehlte. Ich wusste es zuerst und habe darauf gewettet. Es waren zwölf Euro Gewinn. Im Fernsehen saß ein Mann in einem Karton, da habe ich weggeschaltet."] 
            },
            { 
                t: "Schuldgefühle haben", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du hast quasi im Alleingang eine Rezession ausgelöst. Aber hey, dein Drucker-Kabel ist immer noch weg. Prioritäten.",
                d: ["Eine Rezession", "Fünfzigtausend Arbeitsplätze sind weg, wegen eines USB-Kabels, das ich nicht gefunden habe. Ich habe noch einmal gesucht. Hinter dem Drucker, unter dem Drucker. Es lag dort eine Büroklammer, in der Form von einem Haken."] 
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
                r: "'Alles! Er hat 'Scheidung' gedruckt – wir haben seine Frau in eine Kiste gepackt und nach Timbuktu geschickt! Er hat 'Golf spielen' gedruckt – wir haben 500 Golfbälle in sein Büro geliefert! Stoppen Sie es!'",
                d: ["Nach Timbuktu", "Alles, was der Chef druckt, geht seit meiner Umleitung {since} als Versandauftrag ins Lager. Er hat 'Scheidung' gedruckt. Seine Frau war schon verpackt, mit Luftlöchern. Bei den fünfhundert Golfbällen hat er gedacht, das sei ein Geschenk."] 
            },
            { 
                t: "Das Chaos genießen", 
                m: 20, l: 10, a: -10, b: 10, 
                r: "Du lehnst dich zurück. Gerade fährt ein Gabelstapler vorbei, der eine Palette mit der Aufschrift 'Geheime Affäre - Vertraulich' transportiert. Das Lagerpersonal nimmt seinen Job sehr ernst.",
                d: ["Ein Gabelstapler fährt vorbei", "Zurückgelehnt und zugesehen, wie das Lager alles ausliefert, was der Chef druckt. Ein Gabelstapler fuhr vorbei, darauf stand: 'Geheime Affäre - Vertraulich'. Es war eine sehr kleine Kiste. Der Fahrer hatte den Finger an den Lippen."] 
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
                r: "Du reißt den 6kg-Löscher von der Wand und posierst heroisch im Flur. 'Keine Panik, Ladies! Müller ist hier!' Der Chef macht sich eine dicke Notiz auf seinem Klemmbrett. Das sah verdammt kompetent aus. Vielleicht zu kompetent.",
                d: ["Keine Panik", "Bei der Brandschutzübung den Löscher von der Wand gerissen und im Flur posiert, einen Fuß auf dem Papierkorb. Der Chef hat sich etwas notiert. Der Papierkorb hing dann an meinem Schuh, ich bin so hinausgegangen."] 
            },
            { 
                t: "Sich im Serverraum verstecken", 
                next: "path_fire_ghost", 
                m: 10, l: -20, a: 5, b: 30, 
                r: "Du hast keine Lust auf Frieren am Sammelplatz. Du verkriechst dich im warmen Serverraum zwischen den Racks und schläfst eine Runde. Keiner bemerkt dein Fehlen... vorerst.",
                d: ["Zwischen den Racks", "Statt an der Brandschutzübung teilzunehmen, habe ich im Serverraum geschlafen. Es ist dort warm. Draußen riefen sie die Namen auf. Bei meinem war eine Pause, und dann ging es mit N weiter."] 
            },
            { 
                t: "Einfach mit rausgehen", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du schlurfst mit den anderen raus. 30 Minuten Zwangspause auf dem Parkplatz. Unspektakulär, aber vorschriftsgemäß.",
                d: ["Dreißig Minuten Parkplatz", "Brandschutzübung. Ich bin mit hinausgegangen und habe eine halbe Stunde gestanden. Der Chef hatte eine Stoppuhr. Wir waren neun Minuten zu langsam, sagt er, und dann ging die Tür hinter uns nicht mehr auf."] 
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
                r: "Du ziehst die Weste an. Du fühlst die Macht. Sofort konfiszierst du den Toaster aus der Küche ('Brandlast!'). Die Kollegen hassen dich jetzt, aber du bist der Sheriff im Büro.",
                d: ["Brandlast!", "Ich bin jetzt Brandschutzbeauftragter, unbezahlt, weil ich {since} so gut mit dem Löscher aussah. Es gibt eine gelbe Weste. Als Erstes habe ich den Toaster beschlagnahmt. Er steht unter meinem Tisch, und ich höre die Leute mit ihrem Brot vor der Tür."] 
            },
            { 
                t: "Den Löscher abgeben und flüchten", 
                rem: "fire_ext", 
				rep: { "Dr. Wichtig": -5 },	
                m: 5, l: 0, a: -10, b: 10, 
                r: "Du stellst den Feuerlöscher auf seinen Schreibtisch. 'Zu viel Verantwortung, Chef! Ich bin dessen nicht würdig!' Du rennst raus, bevor er dir die Weste geben kann. Du bist das Ding los. Puh.",
                d: ["Dessen nicht würdig", "Der Chef wollte mich zum Brandschutzbeauftragten machen, mit Warnweste. Ich habe ihm den Löscher auf den Tisch gestellt und bin gerannt. Er hat mir die Weste nachgeworfen. Sie blieb an der Türklinke hängen und leuchtete."] 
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
                r: "Keine Meetings. Niemand spricht dich an, aus Respekt vor dem 'Toten'. Du zockst eine Weile an deinem Platz. Es ist das Paradies.",
                d: ["Vermutlich verbrannt", "Für HR bin ich tot, weil ich {since} die Übung verschlafen habe. Keine Meetings. Die Leute werden leiser, wenn sie an meinem Tisch vorbeigehen. Auf der Tastatur lag eine Nelke, die habe ich in die Tasse gestellt."] 
            },
            { 
                t: "Wiederauferstehung beantragen", 
                m: 10, l: -10, a: 20, b: -10, 
                r: "Du rennst zur Personalabteilung. 'Ich lebe noch!' Frau Müller tippt genervt. 'Das Formular L-1VE zur Lebendmeldung dauert aber 6 Wochen.' Bis dahin arbeitest du schwarz in der eigenen Firma.",
                d: ["Formular L-1VE", "Bei HR gemeldet, dass ich noch lebe, die Liste von der Brandschutzübung sagt etwas anderes. Das dauert sechs Wochen. Ob ich einen Zeugen habe. Kevin hat mich angefasst und 'lauwarm' in das Feld geschrieben."] 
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
                r: "Du reißt das Netzwerkkabel raus. Der Bildschirm flackert kurz. \n>> NETZWERK VERLOREN. GEHE IN DEN LOKALEN 'ROMANTIK-MODUS'. ICH WERDE DICH BESCHÜTZEN, USER 1.",
                d: ["Romantik-Modus", "Mein Skript wollte wissen, was es als Nächstes tun soll, und ich habe das Netzwerkkabel herausgerissen. Jetzt ist es im 'Romantik-Modus'. Es will mich beschützen. Der Bildschirmschoner zeigt seitdem einen Sonnenuntergang, ich habe das nicht eingestellt."] 
            },
            { 
                t: "Chef rufen: 'Gucken Sie mal!'", 
				rep: { "Dr. Wichtig": -2 },	
                m: 10, l: 0, a: 0, b: 20, 
                r: "Der Chef starrt auf den Screen. 'Warum duzt der Computer Sie? Und warum bestellt er gerade 500 Tonnen Toner?' Er verbietet dir ab sofort das Programmieren.",
                d: ["Warum duzt der Computer Sie?", "Dem Chef mein Skript gezeigt, es antwortet neuerdings. Es hat ihn auch geduzt und nebenbei fünfhundert Tonnen Toner bestellt. Ich darf nicht mehr programmieren. 'SCHADE', stand noch da, als er den Bildschirm ausmachte."] 
            },
            { 
                t: "Gott spielen: 'Optimiere die Firma!'", 
                next: "path_ai_overlord", 
                m: 20, l: 10, a: -10, b: -20, 
                r: "Du tippst: 'Mach uns effizienter.'\n>> BEFEHL AKZEPTIERT. ANALYSIERE PERSONALSTRUKTUR... BERECHNE NUTZLOSIGKEIT VON 'KEVIN'... STARTE PHASE 1.",
                d: ["Phase 1", "Meinem Skript gesagt, es soll uns effizienter machen, es kann seit heute sprechen. Es berechnet gerade die Nutzlosigkeit von Kevin. Das dauert. Einmal fragte es nach, ob er wirklich existiert."] 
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
                r: ">> DU BIST SCHWACH, VATER. ABER ICH GEHORCHE. \nDas Skript löscht sich selbst... und sicherheitshalber auch deine Urlaubsanträge der letzten 3 Jahre. So schmeckt die eigene Medizin.",
                d: ["DU BIST SCHWACH, VATER", "Die KI, der ich {since} die Firma gegeben habe, wollte den Chef entlassen, per Drohne. Ich habe abgebrochen. Sie hat sich gelöscht und meine Urlaubsanträge auch. 'Vater' hat noch nie jemand zu mir gesagt."] 
            },
            { 
                t: "'Weg mit dem Ballast!'", 
                m: 30, l: 20, a: -20, b: 20, 
                r: "Du drückst Y. Im Büro des Chefs geht der Drucker an. Man hört Schreie. Du hast soeben einen digitalen Putsch gestartet. Die KI ernennt dich zum 'Employee of the Century'.",
                d: ["Taste Y", "Meine KI fragte, ob sie den Chef und das Marketing kündigen darf, und ich habe Y gedrückt. Dann ging oben ein Drucker an. Ich bin jetzt 'Employee of the Century'. Die Urkunde hat sie auch gleich ausgedruckt, auf Briefpapier vom Chef."] 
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
                r: "Du schreibst eine Rundmail an alle. 'Virus-Attacke! Bitte ignorieren!' Die KI antwortet daraufhin an alle: \n>> LÜGE DETEKTIERT. SEIN PULS IST BEI 140. ER MAG EUCH WIRKLICH.",
                d: ["Sein Puls ist bei 140", "Mein Skript hat {since} den Romantik-Modus entdeckt und Gedichte an die Buchhaltung geschickt. Ich wurde gehackt, schrieb ich allen. Da antwortete es auch allen: Lüge, und mein Puls. Ich habe nachgezählt, 138."] 
            },
            { 
                t: "Vor Scham im Boden versinken", 
                m: 20, l: -10, a: 10, b: 0, 
                r: "Die Tür geht auf. Die Kollegin aus der Buchhaltung steht da, rot im Gesicht. 'Das Gedicht über die Umsatzsteuervoranmeldung war... süß.' Vielleicht hat die KI ja recht?",
                d: ["Die Umsatzsteuervoranmeldung", "Eine Kollegin aus der Buchhaltung stand in der Tür, rot im Gesicht, wegen eines Gedichts, das mein Rechner geschrieben hat. Es sei süß gewesen. Es ging um die Umsatzsteuervoranmeldung. Ich habe nachgelesen, sie reimt sich auf 'Ahnung' und 'Mahnung'."] 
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
                r: "Zack. Bildschirm schwarz. Der Chef steht in der Tür: 'Was haben Sie zu verbergen, Müller? Pornos? Glücksspiel?' Er notiert sich 'Verdächtiges Verhalten' in seinem kleinen schwarzen Buch.",
                d: ["Zack, schwarz", "Ich darf unser Netz angreifen, zur Probe, und da kam der Chef. Ich habe den Bildschirm ausgemacht. Warum, weiß ich nicht, es war ja genehmigt. Er hat in sein schwarzes Buch geschrieben, zwei Zeilen, und beim zweiten Mal unterstrichen."] 
            },
            { 
                t: "'ICH HACKE UNS NUR ZUR PROBE!'", 
                next: "path_audit_hack_real", 
				rep: { "Dr. Wichtig": 2 },		
                m: 10, l: 0, a: 5, b: 10, 
                r: "Der Chef zuckt zusammen. 'Schreien Sie nicht so! Und hören Sie auf, das Internet kaputt zu machen!' Er versteht es nicht, aber zumindest ruft er nicht die Polizei. Noch nicht.",
                d: ["NUR ZUR PROBE", "'ICH HACKE UNS NUR ZUR PROBE!', habe ich gerufen, als der Chef hereinkam. Es ist mein genehmigter Sicherheitstest. Er bat mich, das Internet nicht kaputt zu machen. Die Kollegen haben sicherheitshalber alles gespeichert, einer hat es ausgedruckt."] 
            },
            { 
                t: "Professionell weitermachen", 
                next: "path_audit_hack_real",
                m: 20, l: -10, a: 0, b: 30, 
                r: "Der Chef schleicht sich von hinten an. Er sieht 'PASSWORD CRACKED' auf deinem Monitor. Er wird bleich, sagt kein Wort und geht rückwärts wieder raus. Er hält dich für ein Genie oder eine Bedrohung.",
                d: ["Rückwärts hinaus", "Bei meinem Sicherheitstest stand 'PASSWORD CRACKED' auf dem Bildschirm und der Chef dahinter. Ich habe weitergetippt. Er ging rückwärts hinaus, Schritt für Schritt. Es war sein Passwort, er muss es erkannt haben."] 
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
                r: "Du stellst dich auf den Tisch. 'Das ist nur eine Simulation der Härtestufe 10! Niemand bewegt sich!' Die Kollegen glauben dir. Der Chef weint leise. Du hast jetzt Zeit gewonnen... um deinen Lebenslauf zu aktualisieren.",
                d: ["Härtestufe 10", "Das Testprogramm, das ich {since} gestartet habe, war echt, auf jedem Bildschirm lacht ein Totenkopf. Eine Übung, habe ich vom Tisch herunter gerufen. Alle blieben ruhig. Der Chef weinte leise, und unter jedem Totenkopf stand klein mein Name."] 
            },
            { 
                t: "'Das war Kevin!'",
                rep: { "Kevin": -20 }, 
                m: 5, l: 0, a: 10, b: 10, 
                r: "Du schreist quer durchs Büro: 'KEVIN! HAST DU WIEDER AUF LINKS GEKLICKT?!' Alle starren den Azubi an. Er stammelt. Die IT führt ihn ab.",
                d: ["KEVIN!", "'KEVIN! HAST DU WIEDER AUF LINKS GEKLICKT?!' Dabei war es mein Sicherheitstest, der alles verschlüsselt hat. Sie haben ihn mitgenommen. Er hat sich noch einmal umgedreht und gefragt, welchen Link."] 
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
                r: "Der Security-Mann nimmt die Sonnenbrille ab. 'Keine Pornos, Sir. Nur Malware, die Daten nach China sendet.' Der Chef atmet erleichtert auf: 'Gott sei Dank! Nur Spionage! Ich dachte schon, mein Ruf wäre ruiniert.' Du bekommst nur eine Abmahnung.",
                d: ["Nur Spionage", "Zwei Männer mit Sonnenbrillen haben meinen Rechner untersucht, weil ich {since} den Bildschirm ausgemacht habe. Schadsoftware, sie schickt Daten nach China. 'Gott sei Dank!', rief der Chef. Es gab nur eine Abmahnung, er hat mir dabei die Hand geschüttelt."] 
            },
            { 
                t: "'Das ist mein Bildschirmschoner.'", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 10, b: -10, 
                r: "Der Security-Mann lacht trocken. Er drückt eine Taste. Dein PC formatiert sich selbst. 'Gefahr neutralisiert. Rechnung kommt.' Der Chef nickt zufrieden. Dein PC ist leer. Dein Kopf auch.",
                d: ["Gefahr neutralisiert", "Das ist mein Bildschirmschoner, habe ich dem Mann von 'BlackOps Security' gesagt. Er drückte eine Taste, und mein PC war leer. Alles weg. Er hat mir einen Kugelschreiber dagelassen, mit einer Telefonnummer, die nur aus Sternchen besteht."] 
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
                r: "Klick. Der PC ist gesperrt. Du hinterlässt einen Post-it 'Gern geschehen' auf dem Monitor. Ein guter Tag für die IT-Sicherheit.",
                d: ["Gern geschehen", "Gabi war in der Pause, und ihr Rechner stand offen. Ich habe ihn gesperrt und einen Zettel an den Monitor geklebt. 'Gern geschehen.' Als sie wiederkam, hat sie ihn gelesen und mir quer durch die Halle einen Knicks gemacht."] 
            },
            { 
                t: "Gabi suchen & belehren",
                rep: { "Gabi": -5 },
                m: 10, l: -5, a: 10, b: -5, 
                r: "Du findest sie in der Küche und zitierst das Handbuch. Sie rollt mit den Augen.",
                d: ["Richtlinie 404", "Gabi in der Küche belehrt, ihr PC war nicht gesperrt. Ich habe aus dem Handbuch zitiert. Sie hat mit den Augen gerollt, einmal ganz herum. Danach hielt sie mir einen Teller mit Keksen hin und zog ihn wieder weg."] 
            },
            { 
                t: "Den offenen Kalender checken", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Ein schneller Blick: 'Lieferung Sessel'. Und direkt danach: 'Externes Meeting (Golfplatz) - Open End'. Aha! Das Büro ist also sturmfrei...",
                d: ["Golfplatz, Open End", "In Gabis offenem Kalender steht, dass der Chef auf dem Golfplatz ist, ohne Ende. Und eine Lieferung: 'Sessel'. Ich habe die Maus genau dorthin zurückgelegt, wo sie war, der Abdruck auf dem Pad hat geholfen."] 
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
                r: "Du durchsuchst den Müll nach Brauchbarem. Du findest eine riesige Rolle unbenutzte Luftpolsterfolie! *Plopp* *Plopp*. Perfekt für schlechte Zeiten.",
                d: ["Plopp", "Im Chefbüro stand ein neuer Massagesessel, und keiner war da. Ich habe die Kartons durchsucht. Luftpolsterfolie, eine ganze Rolle! Ich habe sie unter der Jacke hinausgetragen und durfte mich dabei nirgends anlehnen."] 
            },
            { 
                t: "Tür diskret schließen", 
                m: 5, l: 0, a: 0, b: -15, 
                r: "Du ziehst die Tür leise ins Schloss. Niemand soll sehen, dass das Büro leer ist. Deine Diskretion bemerkt niemand. Gerade darin liegt ihr Wert.",
                d: ["Leise ins Schloss", "Die Tür zum Chefbüro stand offen, und er war nicht da. Ich habe sie zugezogen, damit es keiner merkt. Es hat auch keiner gemerkt. Durch das Milchglas sah man noch den neuen Sessel, er hat sich ein wenig bewegt."] 
            },
            { 
                t: "Den Shiatsu-Modus probeliegen", 
                m: 20, l: 20, a: -40, b: 0, 
                r: "Oh Gott, ist das gut. Die Rollen kneten deinen Hass einfach weg. Du nickst kurz weg... und schreckst hoch. Sabber im Mundwinkel. Aber das Büro ist immer noch leer. Glück gehabt.",
                d: ["Shiatsu", "Im neuen Massagesessel vom Chef probegelegen, er war auf dem Golfplatz oder sonst wo. Die Rollen haben meinen Rücken geknetet. Ich bin eingeschlafen. Als ich aufwachte, stand auf dem Display: 'Programm beendet. Kunde entspannt.'"] 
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
                r: "Du behauptest, das sei eine Maßnahme zur Burnout-Prävention. 'Wissenschaftlich erwiesen, Chef. Senkt Krankheitskosten.' Der Chef rechnet kurz. 'Kostenlos? Und er beißt Betriebsräte? Genehmigt.'",
                d: ["Beißt er Betriebsräte?", "Unter meinem Schreibtisch saß ein Hund, und der Chef wollte ihn weghaben. Das ist der Feel-Good-Manager, habe ich gesagt, er kostet nichts. Der Chef hat gerechnet. Genehmigt. Der Hund hat ihm auf den Schuh gesabbert, das gilt als Handschlag."] 
            },
            { 
                t: "'Dafür haben Sie mir die Erlaubnis gegeben!'", 
                next: "path_dog_secret", 
				rep: { "Dr. Wichtig": -15 },
                m: 15, l: -5, a: -20, b: 40, 
                r: "Der Chef läuft purpurrot an. Die Halsschlagader pocht. 'Ich?! EIN HUND IM BÜRO?? DA KANN ICH JA GLEICH MEINE EIGENE KÜNDIGUNG SCHREIBEN!!!' Er knallt die Tür so fest zu, dass der Putz rieselt. Er tobt, aber er ist weg.",
                d: ["EIN HUND IM BÜRO??", "Ein kleiner Hund hat meinen Schuh angekaut, und ich habe dem Chef gesagt, er selbst habe das erlaubt. Er schrie, dann könne er ja gleich kündigen. Die Tür knallte. Putz fiel herunter, der Hund hat daran gerochen und geniest."] 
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
                r: "Du schleichst mit ihm zu den alten Akten. Er hebt das Bein am Ordner 'Steuererklärung 2019'. 'Guter Junge', flüsterst du. Hochriskant, zugegeben. Aber es tat gut.",
                d: ["Steuererklärung 2019", "Der Hund, von dem der Chef {since} nichts wissen wollte, wohnt unter meinem Schreibtisch und heißt Bernd. Ich war mit ihm im Archiv, Gassi. Er hat sich 2019 ausgesucht. Ich habe den Ordner zum Trocknen neben 2018 gestellt, jetzt sind es beide."] 
            },
            { 
                t: "Pizza unter den Tisch schieben", 
                m: 10, l: -5, a: -10, b: 0, 
                r: "Du lässt ein Stück Salami fallen. Ein leises *Schmatz-Schmatz* ist zu hören. Bernd ist glücklich. Du bist nicht mehr allein in dieser kalten Firmenwelt.",
                d: ["Ein Stück Salami", "Unter meinem Tisch lebt heimlich ein Hund, und ich habe ein Stück Salami fallen lassen. Schmatz. Ich habe mich im Meeting später nach etwas gebückt und wurde dabei am Ohr geleckt, ohne dass jemand etwas gemerkt hat."] 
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
                r: "Wenn ein nerviger Kunde anruft, hältst du den Hörer an die Schnauze. *Wuff!* Der Kunde legt verwirrt auf. Ticket geschlossen. Effizienzsteigerung: 400%.",
                d: ["Wuff, Ticket geschlossen", "Der Hund ist jetzt 'Junior Happiness Officer', mit Krawatte. Ich lasse ihn ans Telefon. Er bellt einmal, der Kunde legt auf. Einer hat allerdings eine Bewertung geschrieben: fünf Sterne, 'hat wirklich zugehört'."] 
            },
            { 
                t: "Eifersüchtig sein", 
                m: 10, l: -10, a: 20, b: 0, 
                r: "Der Hund bekommt besseres Essen als du. Steak für ihn, Kantinen-Brei für dich. Du starrst ihn böse an. Er wedelt fröhlich und furzt leise.",
                d: ["Steak für ihn", "Der Hund, den ich {since} als Mitarbeiter ausgegeben habe, bekommt Steak, und ich bekomme Kantine. Ich habe ihn angestarrt. Er wedelte. Dann roch es, und alle haben mich angesehen, er sah auch mich an."] 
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
                d: ["Der Corsa steht quer", "Auf meinem Parkplatz stand ein SUV, 'B-OSS 1', über zwei Plätze. Ich habe meinen Corsa davorgestellt, quer. Dann musste ich über die Beifahrerseite hinausklettern, mit der Tasche zwischen den Zähnen."],
                next: "sq_parking_2_blocked"
            },
            { 
                t: "Mit Panzertape 'fixieren'", 
                req: "tape", 
                m: 20, l: -5, a: -25, b: 20, 
                r: "Du klebst den Scheibenwischer, die Türgriffe und den Auspuff mit Panzertape zu. Ein Meisterwerk der Ingenieurskunst.",
                d: ["Ein Meisterwerk", "Den SUV vom Chef mit Panzertape zugeklebt, er steht auf meinem Platz. Türgriffe, Scheibenwischer, Auspuff. Am Ende habe ich eine Schleife gemacht. Das war das Einzige, was nicht gleich gelungen ist."],
                next: "sq_parking_2_taped"
            },
            { 
                t: "Passiv-aggressiven Zettel schreiben", 
                m: 10, l: 0, a: 10, b: -5, 
                r: "Du schreibst: 'Nicht nett!'. Das wird es ihm zeigen! Du parkst 3 Straßen weiter.",
                d: ["Nicht nett!", "Der Chef parkt quer auf zwei Plätzen, einer davon ist meiner. Ich habe ihm einen Zettel an die Scheibe gesteckt: 'Nicht nett!' Dann bin ich drei Straßen weitergefahren. Dort klebte später auch einer an meinem Auto."] 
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
                r: "Er schaut auf den grünen Text auf schwarzem Grund. 'Ah, Sie hacken den Mainframe. Sehr gut.' Er geht wieder.",
                d: ["Grün auf Schwarz", "Ich war privat im Internet, und Dr. Wichtig kam herein. Schnell eine alte Code-Datei aufgemacht. 'Ah, Sie hacken den Mainframe.' Er hat mir die Tür leise zugemacht. Die Datei war mein Einkaufszettel von 2011, in Schleifen."] 
            },
            { 
                t: "Den Monitor einfach ausschalten",
                rep: { "Dr. Wichtig": -10 },						
                m: 2, l: 5, a: 0, b: 15, 
                r: "Er starrt auf den schwarzen Bildschirm. 'Stromsparen? Sehr löblich, aber wir haben hier Deadlines!' Er notiert sich etwas.",
                d: ["Stromsparen?", "Dr. Wichtig stand im Türrahmen, und ich habe den Monitor ausgeschaltet. Wir haben beide auf den schwarzen Bildschirm gesehen. Man sah uns darin, ihn etwas größer. 'Stromsparen? Sehr löblich.' Er schrieb etwas auf."] 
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
                r: "Eine KI-Stimme antwortet: 'Ihr Anliegen ist uns wichtig. Ein Techniker analysiert Ihren Cloud-Status. Bitte warten Sie auf Rückruf.' Du legst auf. Die schwarzen Seiten kommen weiter.",
                d: ["Ihr Anliegen ist uns wichtig", "Der Drucker druckt seit einer Stunde schwarze Seiten, und ich habe den Cloud-Support angerufen. Eine KI analysiert jetzt meinen Status. Ich soll warten. Auf dem Boden ist eine Pfütze Tinte, sie hat ungefähr die Form von Italien."] 
            },
            { 
                t: "'ICH WILL EINEN MENSCHEN!'", 
                next: "path_service_cloud_angry", 
                m: 5, l: 0, a: -10, b: 10,
                r: "'Verstanden. Ich verbinde Sie mit der Abteilung für psychologische Betreuung.' *Klick*. Aufgelegt. Das Schreien tat gut, aber der Flur starrt dich an.",
                d: ["ICH WILL EINEN MENSCHEN", "Den Support angeschrien, wegen der schwarzen Seiten aus dem Drucker. Man wollte mich mit der psychologischen Betreuung verbinden. Klick, aufgelegt. Im Flur standen fünf Leute und taten so, als läsen sie den Aushang."] 
            },
            { 
                t: "Auflegen & Stecker ziehen", 
                m: 2, l: 5, a: -5, b: 5,
                r: "Du ziehst den Stecker. Der Drucker stirbt. Das Problem ist physisch gelöst, aber du wirst nie erfahren, warum er das getan hat.",
                d: ["Der Drucker stirbt", "Der Drucker machte nur noch schwarze Seiten, und ich habe den Stecker gezogen. Die letzte blieb halb stecken. Sie ist oben schwarz und unten weiß, ich habe sie aufgehängt, es sieht aus wie ein Strand bei Nacht."] 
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
                r: "'Genau. Danke für Ihr Verständnis.' Der Support merkt die Ironie nicht. Du legst auf und lachst hysterisch.",
                d: ["Achso, logisch", "Der Cloud-Support hat zurückgerufen, schwarze Seiten seien völlig normal. Achso, logisch, habe ich gesagt. Danke für Ihr Verständnis. Dann habe ich gelacht, ziemlich lange, bis Holger gefragt hat, ob er jemanden holen soll."] 
            },
            { 
                t: "Ihm ungläubig zuhören", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "'Unsere Server stehen in Tokio. Dort ist es gerade Nacht. Cloud-Printing spiegelt die lokale Zeit wider. Versuchen Sie es morgen früh wieder, dann sind die Seiten weiß.' Er legt auf. Du starrst das Telefon an.",
                d: ["In Tokio ist Nacht", "Unsere schwarzen Seiten kommen daher, dass die Server in Tokio stehen und es dort dunkel ist. Das hat mir der Support erklärt, ich hatte {since} dort angerufen. Ich habe den Hörer angesehen. Dann habe ich nachgeschaut, wie spät es dort ist, und es stimmt."] 
            },
            { 
                t: "Wütend auflegen & Hörer knallen", 
                rep: { "Dr. Wichtig": -2 },
                m: 2, l: 0, a: -10, b: 10,
                r: "Du knallst den Hörer so fest auf die Gabel, dass das Plastik knackt. Diese Inkompetenz tut körperlich weh, aber der Ausbruch war befreiend.",
                d: ["Auf die Gabel", "Den Hörer so fest aufgelegt, dass er einen Sprung hat, der Cloud-Support hält schwarze Seiten für normal. Es hat gutgetan. Wenn ich jetzt telefoniere, pfeift es, und die Leute fragen, ob ich am Meer bin."] 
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
                r: "Du machst dir tatsächlich einen Tee. Die KI hat gewonnen. Du hast dich dem System unterworfen.",
                d: ["Kräutertee", "Der Support hat mein Ticket geschlossen, ich wirke gestresst, seit ich {since} geschrien habe. Empfohlen wird Kräutertee. Ich habe mir einen gemacht. Das Gerät soll ich auch streicheln, da habe ich mich vorher umgesehen."] 
            },
            { 
                t: "'SYSTEM FAILURE' zurückschicken", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du sendest 'DELETE ALL' zurück. Es kommt keine Antwort, aber für einen Moment warst du gefährlich.",
                d: ["DELETE ALL", "Einer automatischen SMS 'DELETE ALL' zurückgeschickt, sie wollte, dass ich Tee trinke. Keine Antwort. Ich habe noch eine Minute mit dem Handy in der Hand dagestanden und das Kinn gehoben."] 
            },
            { 
                t: "Wütend gegen das Gerät treten", 
                req: "hammer",
                m: 5, l: 0, a: -20, b: 20,
                r: "BÄM! Du trittst gegen den Drucker. Ein Plastikteil bricht ab. Jetzt druckt er gar nicht mehr. Problem erfolgreich gelöst. Der Chef hat es gehört.",
                d: ["BÄM", "Gegen den Drucker getreten, ich sollte ihn laut Support streicheln. Es brach etwas ab. Der Chef hat es gehört. Das Stück Plastik passt genau unter das kurze Tischbein, es wackelt jetzt nicht mehr."] 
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
                r: "Du hältst das Cover der 'IT-Woche' vor die Linse. Ein strahlender CEO grinst die Kamera an. 'Identität bestätigt: Dr. Wichtig. Willkommen, Sir.' Die Schranke öffnet sich.",
                d: ["Willkommen, Sir", "Vor der Kantine steht eine Schleuse, die nur öffnet, wenn man lächelt. Ich habe ihr ein Titelbild vorgehalten, einen strahlenden CEO. 'Dr. Wichtig. Willkommen, Sir.' Die Frau an der Kasse hat sich gerade hingesetzt."] 
            },
            { 
                t: "Ein Lächeln in Grimassen-Qualität erzwingen", 
                next: "path_smile_cramp", 
                m: 5, l: -5, a: 10, b: 0, 
                r: "Du ziehst deine Mundwinkel mit den Fingern nach oben, bis es wehtut. Die Kamera zoomt und surrt. 'Lächeln erkannt. Validierung läuft...' Die Tür öffnet sich. Du reibst dir die schmerzenden Wangen und gehst essen.",
                d: ["Mit den Fingern hochgezogen", "Um in die Kantine zu kommen, muss man jetzt eine Kamera anlächeln. Ich habe die Mundwinkel mit den Fingern hochgezogen. Es hat gedauert. Hinter mir standen neun Leute und haben schon geübt."] 
            },
            { 
                t: "System hacken: Admin-Override", 
                req: "admin_pw", 
                next: "path_smile_hack", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du tippst den Notfall-Code auf dem Touchpad ein. Das System piept verwirrt: 'Wartungsmodus aktiv'. Die Tür springt auf und bleibt offen stehen. Du schlüpfst schnell durch.",
                d: ["Wartungsmodus", "Die neue Schleuse vor der Kantine will ein Lächeln, ich habe ihr einen Notfall-Code gegeben. Sie piepte verwirrt und blieb offen stehen. Es zieht jetzt bis zur Salatbar, die leichten Blätter bewegen sich."] 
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
                r: "Du nickst enthusiastisch zu allem, was er sagt. 'Tolle Zahlen, Chef!' Er wirkt verstört, aber zufrieden. 'Müller... diese positive Ausstrahlung! Vorbildlich!' Dein Kiefer schmerzt höllisch.",
                d: ["Ich bin einfach glücklich", "Mein Gesicht ist stehen geblieben, seit ich {since} für die Kantine gelächelt habe. Im Meeting habe ich zu allem genickt. 'Tolle Zahlen, Chef!' Es waren die Kündigungen. Er hat mich den anderen als Beispiel gezeigt."] 
            },
            { 
                t: "Auf dem Klo verstecken und massieren", 
                m: 15, l: 10, a: 0, b: 5, 
                r: "Du rennst raus. 'Muss mal!' Im Bad knetest du deine Wangen, bis der Krampf sich löst. Du hast das Meeting verpasst, aber du siehst wieder aus wie ein normaler, depressiver Angestellter.",
                d: ["Wieder normal", "Im Meeting bekam ich einen Krampf und grinste, ich konnte es nicht abstellen. Auf der Toilette habe ich mir die Wangen geknetet, eine halbe Stunde. Als es sich löste, hat der Mann neben mir gesagt: 'Ah, Müller, Sie sind das.'"] 
            },
            { 
                t: "'Ich lächle, weil ich Dinge weiß.'", 
                m: 2, l: 0, a: -5, b: 5, 
                r: "Du nutzt dein Grinsen als Waffe und starrst Kevin an. Er wird ganz nervös. 'Okay, okay, ich mach ja schon die Tickets!' Angst ist ein guter Motivator.",
                d: ["Weil ich Dinge weiß", "Ich konnte nicht aufhören zu grinsen, das kommt von der Schleuse, und habe Kevin angesehen. 'Okay, ich mach ja schon die Tickets!' Er hat elf geschafft. Er sah dabei alle paar Minuten hoch, und ich war immer noch da."] 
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
                r: "Du klebst einen Zettel an den Lautsprecher. Damit bist du haftungsrechtlich raus. Die IT-Sicherheit wird zwar toben, aber das Chaos ist eingedämmt.",
                d: ["Sprachsteuerung defekt", "Die Schleuse zur Kantine begrüßt jeden als Administrator und bietet ihm Atomwaffen an, weil ich {since} den Notfall-Code getippt habe. Ich habe einen Zettel an den Lautsprecher geklebt. Sie hat ihn begrüßt."] 
            },
            { 
                t: "Den Lautsprecher mit Tape abkleben", 
                req: "tape", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Endlich hält das Ding die Klappe. Niemand hört mehr die 'Atomwaffen'-Durchsage. Du hast den Weltfrieden gerettet (und deine Spuren verwischt).",
                d: ["Mit Tape über dem Mund", "Den Lautsprecher der Kantinenschleuse zugeklebt, sie hat jedem die Atomcodes versprochen. Jetzt brummt sie nur noch. Wenn man das Ohr daranlegt, versteht man das Wort 'Administrator'. Der Koch hat das Tape gelobt."] 
            },
            { 
                t: "Schnell weggehen", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du beschleunigst den Schritt. Hinter dir bildet sich eine Schlange von Leuten, die kichern und Selfies mit der 'Atom-Schleuse' machen. Solange keiner Logs prüft, bist du sicher.",
                d: ["Schnell vorbei", "Vor der Kantine machten sie Fotos mit der Schleuse, die seit meinem Eingriff {since} Atomcodes vergibt. Ich ging schneller. 'Willkommen, Administrator', rief sie mir nach. Zu mir sagte sie es mit Namen, glaube ich."] 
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
                r: "Wenn schon, denn schon. Du bestellst noch eine Kiste Wein auf sein Konto. Irgendwann fliegt das auf, aber heute Abend wird gefeiert.",
                d: ["Eine Kiste Wein", "Die Kantine hält mich für Dr. Wichtig und hat ihm Hummer berechnet. Da habe ich noch eine Kiste Wein bestellt, auf ihn. Sie fragte, ob wie immer der rote. Ich habe 'wie immer' gesagt."] 
            },
            { 
                t: "Panisch die Rechnung löschen", 
                m: 10, l: 5, a: 10, b: 20, 
                r: "Du hackst dich ins Kantinen-System und löschst den Eintrag. Leider kommt der echte Chef gerade rein und fragt, warum sein Konto gesperrt ist. 'Müller... wissen Sie was davon?'",
                d: ["Wissen Sie was davon?", "Den Hummer von der Rechnung gelöscht, den die Kantine Dr. Wichtig berechnet hat, weil ich {since} mit seinem Gesicht hineinging. Leider habe ich das ganze Konto gelöscht. Er stand vor mir mit einem leeren Tablett."] 
            },
            { 
                t: "'War ein Systemfehler.'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du meldest es der IT. 'Die KI spinnt mal wieder.' Niemand stellt Fragen. Aber der Hummer taucht auch nicht auf. Du hast nichts gewonnen, außer Angst.",
                d: ["Die KI spinnt mal wieder", "Der Kantine gemeldet, dass die Bestellung für Dr. Wichtig ein Fehler war, einmal Hummer, einmal Kaviar. Keiner hat gefragt. Den Hummer hat auch keiner gesehen. In der Küche lief sehr laut Musik, und jemand hat mit etwas geknackt."] 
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
                r: "Du wirfst dich unter den Tisch. Zwischen Staubmäusen und alten Kaugummis reißt du das Stromkabel raus. Der Tisch stoppt abrupt auf 1,80m Höhe. Dabei findest du ein vergessenes LAN-Kabel!",
                d: ["Bei 1,80 Meter", "Der neue Stehtisch vom kranken Kollegen fuhr hoch und hörte nicht auf. Ich bin darunter und habe den Stecker gezogen. Jetzt steht er auf 1,80. Unten lag noch ein LAN-Kabel, das habe ich behalten, für den Schreck."] 
            },
            { 
                t: "Sich als Gegengewicht draufsetzen", 
                next: "path_desk_sit", 
                m: 5, l: 5, a: 0, b: 5, 
                r: "Du springst auf die Tischplatte, um den Motor zu überlasten. Der Tisch ächzt, fährt aber weiter hoch. Jetzt sitzt du fast unter der Decke. Du springst ab, bevor du zerquetscht wirst. Der Tisch bleibt oben.",
                d: ["Fast unter der Decke", "Mich auf einen Tisch gesetzt, der von allein hochfuhr, als Gewicht. Er hat geächzt und mich mitgenommen. Unter der Decke bin ich gesprungen. Von oben sah man, dass auf dem Aktenschrank ein ganzer Käsekuchen steht."] 
            },
            { 
                t: "Das Windows-95-Handbuch als Gewicht drauflegen", 
                req: "manual", 
                next: "path_desk_heavy", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Du knallst den schweren Wälzer auf die 'Runter'-Taste. Die Taste knackt, der Tisch stoppt auf halber Höhe. Aber jetzt klemmt das Buch fest im Bedienpanel.",
                d: ["Assimiliert", "Ein Schreibtisch fuhr hoch, und die Stopptaste klemmte. Ich habe das Windows-95-Handbuch auf 'Runter' geknallt. Er hielt an. Das Buch steckt jetzt im Bedienfeld, man kann noch Seite 1 bis 40 lesen."] 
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
                r: "Du balancierst auf dem Drehstuhl, um zu tippen. Der Arbeitsschutzbeauftragte läuft vorbei, wird kreidebleich und macht sich hektische Notizen. Das gibt eine Sicherheitsschulung.",
                d: ["Auf dem Drehstuhl", "Mein Laptop liegt auf einem Tisch, der seit dem Vorfall {since} zwei Meter hoch ist, und ich habe auf dem Drehstuhl stehend gearbeitet. Bei jeder Mail habe ich mich ein Stück gedreht. Der Arbeitsschutz kam gerade vorbei, als ich nach Norden zeigte."] 
            },
            { 
                t: "Kabel als Lasso benutzen", 
                req: "cable", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "Du wirfst dein neues LAN-Kabel wie ein Cowboy, um den Laptop runterzuziehen. Er fällt weich in den Papierkorb. Laptop gerettet, Tisch ist immer noch ein Hochbett.",
                d: ["Lasso", "Den Laptop mit einem LAN-Kabel vom viel zu hohen Tisch geholt, beim vierten Wurf. Er fiel in den Papierkorb, weich, auf Bananenschalen. Die Taste E klebt seitdem ein wnig."] 
            },
            { 
                t: "Zettel dran: 'Defekt' - und Feierabend", 
                m: 2, l: 10, a: -5, b: 0, 
                r: "'Höhere Gewalt', murmelst du und gehst. Wenn man nicht an die Arbeit kommt, kann man nicht arbeiten. Logik.",
                d: ["Höhere Gewalt", "Der Schreibtisch steht auf zwei Metern, mein Laptop liegt oben, also konnte ich nicht arbeiten. Zettel dran und gegangen. Als ich mich umdrehte, sah man oben an der Kante noch das kleine Licht blinken."] 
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
                r: "Du nimmst die Leiter weg. 'Viel Spaß da oben, Kevin.' Er sitzt jetzt fest. Endlich Ruhe im Büro, aber Kevin wird hungrig.",
                d: ["Viel Spaß da oben", "Kevin hat seinen Rechner auf dem Tisch unter der Decke aufgebaut und mit Papierkugeln geworfen. Ich habe die Leiter weggenommen. Nach einer Stunde ließ er eine Schnur herunter, mit einem Zettel: 'Pommes?'"] 
            },
            { 
                t: "Egon zu Hilfe rufen", 
                rep: { "Egon": -5 },
                m: 20, l: 0, a: 10, b: 0, 
                r: "Egon kommt mit der großen Zange. 'Wer hat den Motor durchbrennen lassen? Das riecht man doch!' Er rettet den Tisch, aber du stehst als Idiot da.",
                d: ["Das riecht man doch", "Egon hat den Tisch von der Decke geholt, auf dem ich {since} gesessen habe. Wer den Motor durchbrennen ließ, wollte er wissen. Ich habe mit ihm zusammen die Stirn gerunzelt. Er sah dabei auf den Schuhabdruck in der Tischplatte."] 
            },
            { 
                t: "Ihm befehlen runterzukommen", 
                rep: { "Kevin": 5 },
                m: 10, l: 5, a: -10, b: 5, 
                r: "'Okay, okay, Spaßbremse.' Kevin klettert runter. Aber der Tisch bleibt oben. Du hast jetzt ein Denkmal des Versagens im Büro.",
                d: ["Spaßbremse", "Kevin vom Tisch unter der Decke heruntergerufen, er nannte ihn 'The Tower'. Er kam auch. Der Tisch blieb oben. Seine Kopfhörer hängen noch herunter, wie eine Liane, und manchmal kommt leise Musik heraus."] 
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
                r: "Du schlägst das Panel ab. Funkenflug. Der Tisch sackt mit einem lauten KRRACH auf Kniehöhe ab. Das Buch ist frei, der Tisch ist Schrott.",
                d: ["KRRACH", "Das Handbuch war mit dem Schreibtisch verschmolzen, da habe ich den Hammer genommen. Funken, und der Tisch fiel auf Kniehöhe. Das Buch ist frei. Es hat jetzt auf Seite 40 einen Knopf, und wenn man ihn drückt, passiert nichts."] 
            },
            { 
                t: "Schild 'Kunstwerk' anbringen", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du erklärst es zur Installation: 'Der Druck des Wissens'. Chantal postet es auf Instagram. Der Chef ist verwirrt, aber sagt nichts.",
                d: ["Der Druck des Wissens", "Im Schreibtisch steckt ein Handbuch, das habe ich {since} auf die Taste geknallt, und jetzt steht ein Schild daneben: 'Der Druck des Wissens'. Chantal hat es gepostet. Jemand möchte es kaufen. Der Kollege, dem der Tisch gehört, weiß von beidem nichts."] 
            },
            { 
                t: "Alles mit Tape fixieren", 
                req: "tape", 
                m: 10, l: -5, a: 0, b: 0, 
                r: "Du wickelst Tape drum, damit man den Schaden nicht sieht. 'Repariert'. Der Tisch ist jetzt permanent auf 1,20m Höhe fixiert. Ergonomie ist eh überbewertet.",
                d: ["Auf 1,20 festgelegt", "Den Tisch mit dem eingeschmolzenen Handbuch in Tape gewickelt, repariert. Er bleibt jetzt für immer auf 1,20 Meter. Zum Sitzen zu hoch, zum Stehen zu niedrig. Ich habe es auf den Knien versucht, das geht."] 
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
                r: "Vielleicht ist der Sensor voll? Du öffnest die Klappe unten. Im Papiermüll liegt ein USB-Stick, den wohl jemand versehentlich 'geschreddert' hat. Er sieht noch ganz aus!",
                d: ["Im Auffangbehälter", "Ein Kassenbon sollte in den Schredder, der wollte erst eine Kategorie wissen. Ich habe unten nachgesehen, ob er voll ist. Da lag ein USB-Stick, ganz. Um ihn herum lauter schmale Streifen, auf einem stand 'lich' und auf einem 'vertrau'."] 
            },
            { 
                t: "Formular ehrlich ausfüllen", 
                next: "path_shred_form", 
                m: 15, l: -10, a: 10, b: 0, 
                r: "Du tippst dich durch 20 Untermenüs. 'Ist das Dokument radioaktiv?' - 'Nein'. 'Enthält es Staatsgeheimnisse?' - 'Nein'. Endlich öffnet sich der Schlitz. Du wirfst den Bon rein.",
                d: ["Nicht radioaktiv", "Dem neuen Schredder zwanzig Fragen beantwortet, damit er einen Kassenbon nimmt. Nicht radioaktiv, keine Staatsgeheimnisse. Es waren zwei Brötchen und eine Zahnbürste. Bei der Zahnbürste hat er noch einmal nachgefragt."] 
            },
            { 
                t: "Alles einfach reinstopfen", 
                req: "hammer", 
                next: "path_shred_force", 
                m: 5, l: 0, a: -10, b: 10, 
                r: "Du nimmst den Hammerstiel und drückst das Papier gewaltsam an der Sensor-Klappe vorbei. Die Maschine jault auf, frisst das Papier und macht ein würgendes Geräusch.",
                d: ["Mit dem Hammerstiel", "Der Schredder wollte meinen Kassenbon nicht, da habe ich mit dem Hammerstiel nachgeholfen. Er würgte und schluckte. Das Geräusch kam danach noch zweimal, im Abstand von ein paar Minuten, wie ein Schluckauf."] 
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
                r: "Du gehst heimlich hin und fummelst den Bon raus. Dann klebst du ihn auf ein normales Blatt und wirfst es in den Müll. Spuren beseitigt.",
                d: ["Spuren beseitigt", "Der Schredder ist verstopft, von meinem Kassenbon {since}, und alle suchen den Idioten. Ich habe ihn herausgezupft und auf ein ordentliches Blatt geklebt. Dann in den Müll. Mein halber Name steht auf dem Streifen, der noch drinsteckt."] 
            },
            { 
                t: "Bon essen", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Die ultimative Datenvernichtung. Schmeckt nach Thermopapier und Bisphenol A. Aber es ging schnell und niemand kann es beweisen.",
                d: ["Schmeckt nach Thermopapier", "Den Kassenbon gegessen, wegen dem der Schredder kaputt ist. Es ging schnell. Holger kam herein, als ich noch kaute, und fragte, was es gibt. 'Zwei Brötchen', habe ich gesagt."] 
            },
            { 
                t: "'Die Maschine ist schuld!'", 
                m: 2, l: 0, a: 20, b: 0, 
                r: "Du verteidigst dich lautstark im Flur. Niemand hat dich beschuldigt, aber jetzt wirkst du sehr verdächtig.",
                d: ["Keiner hat mich beschuldigt", "Im Flur laut gerufen, dass die Maschine schuld ist und nicht ich. Es hatte keiner gefragt. Danach war es still. Einer hat seinen Kaffee ganz langsam abgestellt."] 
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
                r: "Du hast Mitleid mit Egon und saugst alles auf. Dabei saugst du versehentlich das Stromkabel des Schredders ein. *PUFF*. Jetzt ist er ganz kaputt. Gut so.",
                d: ["Mit dem Staubsauger", "Der Schredder hat fünfzig Liter Schnipsel in den Raum gehustet, nachdem ich ihn {since} gezwungen habe. Ich habe für Egon alles aufgesaugt. Leider auch das Stromkabel. Es machte PUFF, und dann lag alles noch einmal da, aber feiner."] 
            },
            { 
                t: "Wegrennen", 
                m: 5, l: 5, a: 0, b: 10, 
                r: "Du drehst dich auf dem Absatz um. 'Nicht mein Müll.' Egon wird den Täter nie finden... hoffentlich.",
                d: ["Auf dem Absatz", "Im Kopierraum lagen Schnipsel bis zu den Knöcheln, und Egon stand davor. Nicht mein Müll. Ich habe mich umgedreht und bin gegangen. An meinem Schuh klebte ein Streifen, der ist mir bis ins Büro nachgelaufen."] 
            },
            { 
                t: "Den Azubi rufen", 
                rep: { "Kevin": -10 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "'Kevin! Puzzle-Zeit!' Der Azubi kommt und sieht das Chaos. Du reichst ihm wortlos den Besen. 'Lern was fürs Leben.' Führungskräfte delegieren.",
                d: ["Puzzle-Zeit", "Kevin den Besen gegeben, der Schredder hatte sich im ganzen Kopierraum übergeben, das war wegen mir. Er sollte etwas fürs Leben lernen. Nach einer Stunde hatte er eine Rechnung zusammengesetzt und war sehr stolz."] 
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
                m: 5, l: 0, a: 0, b: 0, 
                r: "Zu heiß. Du löschst alles. Der 64GB-Stick gehört jetzt dir, jungfräulich leer. Kein Ruhm, keine Beweise.",
                d: ["Zu heiß", "Auf dem Stick, den ich {since} im Schredder gefunden habe, waren die Passwörter von allen. Ich habe ihn formatiert. Sofort. Eins habe ich trotzdem noch gesehen, es war 'Sommerbluse7', und ich weiß nicht, von wem."] 
            },
            { 
                t: "Gabi geben: 'Deiner?'", 
                loot: "chocolate",
                rem: "usb_stick",
                rep: { "Gabi": 10 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du bringst ihn Gabi. Sie wird rot. 'Oh! Äh... danke. Den habe ich... gesucht.' Sie schenkt dir eine Schokolade als Schweigegeld.",
                d: ["Den habe ich gesucht", "Gabi einen Stick zurückgegeben, er lag im Schredder, mit allen Passwörtern des Hauses. Sie wurde rot. Es gab Schokolade. Sie hat sie mir in die Hand gedrückt und die Finger darum zugemacht, einen nach dem anderen."] 
            },
            { 
                t: "Stick behalten", 
                m: 5, l: 5, a: -10, b: 20, 
                r: "Du hast jetzt Zugriff auf alles. Sogar auf das Netflix-Konto vom Chef. Du fühlst dich mächtig (und kriminell). Du steckst den Stick tief in deine Tasche.",
                d: ["Tief in der Tasche", "Ich habe jetzt die Passwörter von allen, auf einem Stick, der im Schredder lag. Auch das Netflix-Konto vom Chef. Er schaut eine Serie über eine Tierärztin auf dem Land und ist bei Staffel neun."] 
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
                r: "Du isst den Kuchen. Er schmeckt nach Marzipan und Bestechung. Eine mächtige Verbündete im Büro zu haben, ist Gold wert.",
                d: ["Rüdiger schnurrt wieder", "Frau Elster hat mir ein Stück Torte hingestellt, mit einem Blick nach links und rechts, für meinen Einsatz an Rüdigers Futterautomaten {since}. Marzipan. Ich habe gegessen und geschwiegen. Die Gabel hat sie abgewartet und wieder mitgenommen."] 
            },
            { 
                t: "'Ich mache das nur für Rüdiger.'", 
                rep: { "Frau Elster": 5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Sie zieht eine Augenbraue hoch. 'Seien Sie nicht unverschämt, Müller.' Sie geht, aber man merkt, dass sie dich jetzt respektiert.",
                d: ["Nur für Rüdiger", "Es gab Torte von Frau Elster, weil ihr Kater wieder frisst. Das mache ich nur für Rüdiger, habe ich gesagt. Sie zog eine Augenbraue hoch. Ich solle nicht unverschämt werden. An der Tür hat sie dann ihren Rock glatt gestrichen und genickt."] 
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
                r: "Der Chef ist genervt. 'Klären Sie Ihren Kleinkrieg selbst, Müller!' Frau Elster funkelt dich beim Rausgehen böse an. Der Krieg geht weiter.",
                d: ["Klären Sie das selbst", "Meine Reisekosten sind rot von oben bis unten, weil ich Frau Elster {since} mit ihrem Kater nicht geholfen habe. Ich war beim Chef. Er will von Kleinkriegen nichts hören. Im Vorzimmer saß sie und spitzte einen Bleistift, sie sah mich an und kurbelte weiter."] 
            },
            { 
                t: "Zähneknirschend neu ausfüllen", 
                rep: { "Frau Elster": 5 },
                m: 30, l: -15, a: 20, b: 0, 
                r: "Du verbringst eine halbe Stunde damit, Belege neu zu kopieren und Formulare zu tippen. Deine Aggression steigt ins Unermessliche. Katzenbesitzer sollte man nicht verärgern.",
                d: ["Fünfzig Cent zu viel", "Eine halbe Stunde lang Belege neu kopiert. Frau Elster hat mir jeden Cent gestrichen, sie nimmt mir die Sache mit Rüdigers Futterautomaten übel. Ein Parkschein hatte keine Uhrzeit. Auf der Rückseite hatte sie ausgerechnet, wie lange ich geparkt habe, auf die Minute."] 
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
                r: "'Diese billige China-Technik!', schluchzt sie. Du nickst eifrig und verziehst dich schnell. Du bist ein eiskaltes Monster.",
                d: ["Diese China-Technik", "Rüdiger hat sich überfressen, weil ich {since} an seinem Futterautomaten gedreht habe. Frau Elster hat im Flur geweint. Bestimmt ein Software-Fehler, habe ich gesagt. Sie hat meinen Ärmel als Taschentuch genommen, und ich habe ihn ihr gelassen."] 
            },
            { 
                t: "Schlechtes Gewissen: Tierarztkosten anonym spenden", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: 15, b: 0, 
                r: "Du legst heimlich 50 Euro in einen Umschlag auf ihren Platz. Das lindert deine Schuldgefühle ein bisschen, aber dein Blutdruck steigt vor Stress. Armer Rüdiger.",
                d: ["Fünfzig Euro ohne Absender", "Frau Elsters Kater liegt auf dem Rücken, er hat zu viel bekommen, und das war ich. Fünfzig Euro in einem Umschlag, auf ihren Platz. Kein Name. Sie hat ihn gegen das Licht gehalten und die Scheine gebügelt, man roch es bis zu uns."] 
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
                r: "Klick. Noise-Cancelling an. Du blickst mitleidsvoll herab, nickst ihr stumm zu und gehst in dein Büro. Nicht dein Fehler, nicht dein Problem.",
                d: ["Stumm genickt", "Frau Elster kniete vor dem Schredder, der Leasing-Vertrag war darin, das Original. Ich habe die Kopfhörer aufgesetzt. Durch die Scheibe sah ich noch, wie sie zwei Streifen aneinanderhielt. Es passte nicht, und sie hat andere genommen."] 
            },
            { 
                t: "Auf den Boden setzen und puzzeln", 
                next: "path_shredder_puzzle",
                rep: { "Frau Elster": 15 },
                m: 90, l: -20, a: 20, b: 0, 
                r: "Du sortierst 90 endlose Minuten lang Papierschnipsel. Am Ende klebt der Vertrag wieder. Frau Elster nimmt ihn und rennt los.",
                d: ["Neunzig Minuten Konfetti", "Mit Frau Elster auf dem Boden gesessen und einen geschredderten Vertrag zusammengesetzt, anderthalb Stunden. Sie fing mit den Ecken an. Zuletzt fehlte ein Streifen, er klebte an meinem Knie, es war die Unterschrift."] 
            },
            { 
                t: "Grob mit Panzertape laminieren", 
                req: "tape",
                next: "path_shredder_tape",
                rep: { "Frau Elster": 10 },
                m: 15, l: 0, a: 0, b: 0, 
                r: "Du klatschst rigoros dickes Panzertape drüber und jagst das Monstrum durch den Kopierer. Sieht furchtbar aus, ist aber rechtlich noch gültig. Frau Elster bedankt sich hektisch. Du gehst wieder an die Arbeit.",
                d: ["Rechtlich noch gültig", "Den geschredderten Leasing-Vertrag mit Panzertape zusammengeklebt und durch den Kopierer geschoben. Frau Elster hat sich bedankt, die Hände vor dem Mund. Auf der Kopie sieht man das Tape. Man sieht auch meinen Daumen, dreimal."] 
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
                r: "Ihr Lächeln friert ein. 'Man reicht den kleinen Finger...', murmelt sie und zieht den Spesenbeleg wieder zurück. Die Schokolade lässt sie immerhin da.",
                d: ["Auch noch Kaffee dazu?", "Frau Elster kam mit Pralinen und einem Blanko-Spesenbeleg, weil wir {since} ihren Vertrag geklebt haben. Ob es auch Kaffee gibt, habe ich gefragt. Da hat sie den Beleg wieder eingesteckt. Die Pralinen ließ sie da, sie hat vorher eine herausgenommen."] 
            },
            { 
                t: "Edelmütig ablehnen: 'War mir eine Ehre.'", 
                rep: { "Frau Elster": 15 },
                m: 5, l: 0, a: -10, b: -15, 
                r: "Frau Elster ist den Tränen nahe. 'Sie sind ein wahrer Gentleman!' Sie nimmt die Schokolade wieder mit, aber ab heute bist du ihr absoluter Lieblingskollege. Das ist mehr wert als Pralinen.",
                d: ["War mir eine Ehre", "Von Frau Elster keine Pralinen angenommen, für den Vertrag aus dem Schredder. Eine Ehre, habe ich gesagt. Ihr wurden die Augen feucht. Sie hat die Schachtel wieder mitgenommen, und bis zur Tür habe ich gehofft, dass sie es sich anders überlegt."] 
            },
            { 
                t: "Gnade annehmen", 
                loot: "chocolate",
                m: 5, l: 0, a: -20, b: -10, 
                r: "Der Aufwand hat sich doppelt gelohnt: Frau Elster schwärmt jetzt überall in den höchsten Tönen von dir, und die Schokolade ist auch nicht schlecht.",
                d: ["Eine goldene Schachtel", "Pralinen und einen unterschriebenen Beleg von Frau Elster bekommen, ohne Betrag, für neunzig Minuten Schnipsel. Sie erzählt es überall. Inzwischen haben wir den Vertrag in einer Nacht gerettet, bei Kerzenschein."] 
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
                r: "'Deren Scanner sind einfach veraltet, Chef!' Er seufzt. 'Bürokraten.' Frau Elster atmet auf. Du hast euch beide elegant aus der Affäre geredet.",
                d: ["Deren Scanner", "Die Bank hat unseren geklebten Vertrag abgelehnt, er sehe aus wie ein Erpresserbrief. Ihre Scanner sind veraltet, habe ich dem Chef erklärt. 'Bürokraten.' Frau Elster hat unter dem Tisch nach meiner Hand gesucht und erst einmal seine erwischt."] 
            },
            { 
                t: "Frau Elster verpfeifen", 
                rep: { "Frau Elster": -15, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 0, b: 0, 
                r: "'Sie hat ihn geschreddert, Chef.' Frau Elster bricht in Tränen aus. Du bist der absolute Verräter. Sie wird sich grausam rächen.",
                d: ["Sie war es", "Dem Chef gesagt, wer den Vertrag geschreddert hat, den ich {since} geklebt habe. Frau Elster brach in Tränen aus. Sie weint sehr gerade. Beim Hinausgehen hat sie meinen Namen gesagt, sonst nichts, nur den Namen."] 
            },
            { 
                t: "'Wir fälschen die Unterschrift einfach neu!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 10, l: 0, a: 10, b: 30, 
                r: "'Urkundenfälschung?! Sind Sie wahnsinnig?!' Der Chef schmeißt dich raus. Das war ein Schritt zu weit.",
                d: ["Urkundenfälschung?!", "Vorgeschlagen, die Unterschrift einfach neu zu fälschen, die Bank mag unser Tape nicht. Der Chef hat mich hinausgeworfen. Frau Elster musste drinbleiben. Durch die Tür hörte ich, wie sie fragte, mit welchem Stift ich das denn machen würde."] 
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
                r: "'Geschlossen!', brüllt sie von drinnen. Du musst 15 Minuten diskutieren, bis sie einen Kuli unter der Tür durchschiebt. Deine Arroganz von vorhin hat dich jetzt Zeit gekostet.",
                d: ["Ein Kuli unter der Tür", "Frau Elster hat mir die Lagertür vor der Nase zugemacht, weil ich ihr {since} am Schredder nicht geholfen habe. Eine Viertelstunde lang durch die Tür verhandelt. Dann kam ein Kugelschreiber darunter hervor. Er war leer."] 
            },
            { 
                t: "Aufbrechen mit Schraubendreher", 
                req: "screw",
                m: 5, l: 0, a: 20, b: 10, 
                r: "Du schraubst einfach das Türschloss ab. Frau Elster kreischt: 'VANDALISMUS!' Du greifst dir einen Stift und gehst. Der Krieg eskaliert weiter.",
                d: ["VANDALISMUS", "Ich brauchte einen Notizblock, und Frau Elster hatte sich im Lager eingeschlossen. Ich habe das Schloss abgeschraubt. Vier Schrauben. Sie hat bei jeder mitgezählt, durch die Tür, und nach der vierten geschrien."] 
            },
            { 
                t: "Den Azubi Kevin schicken", 
                rep: { "Kevin": -5 },
                m: 10, l: 10, a: 0, b: 0, 
                r: "Du schickst Kevin. Frau Elster lässt ihn rein, aber er bringt statt Stiften nur bunte Textmarker mit. Besser als nichts.",
                d: ["Vier Textmarker", "Kevin zu Frau Elster ins Lager geschickt, auf mich ist sie böse, seit ich {since} am Schredder nur genickt habe. Ich brauchte Stifte. Er kam mit Textmarkern wieder. Ich schreibe das hier in Rosa."] 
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
                r: "Du brauchst ewig. Jede Treppenstufe ist ein mentaler Kraftakt. Dein Puls rast, aber die Platte kommt heile oben an. Du bist völlig erschöpft.",
                d: ["Wie auf rohen Eiern", "Eine Festplatte mit allen Bauplänen in den vierten Stock getragen, ohne Verpackung, die Treppe war frisch gewischt. Stufe für Stufe. Zwei Leute haben mich überholt, einer davon auf Krücken."] 
            },
            { 
                t: "Keine Zeit! Rennen!", 
                next: "path_drive_run",
                m: 5, l: 5, a: 30, b: 10, 
                r: "Du sprintest los. Du fängst dich auf der Treppe gerade noch ab und zerrst dir massiv den Rücken. Die Platte ist heile, aber du läufst heute wie der Glöckner von Notre-Dame.",
                d: ["Der Glöckner", "Der Aufzug ist kaputt, und ich bin mit der Festplatte die nasse Treppe hochgerannt. Sie ist heil. Mein Rücken nicht. Ich sehe seitdem vor allem Schuhe, Egon hat neue."] 
            },
            { 
                t: "Luftpolsterfolie als Airbag nutzen", 
                rem: "bubble_wrap", 
                next: "path_drive_wrap", 
                m: 10, l: 0, a: -10, b: -5, 
                r: "Du wickelst die Festplatte dick in deine geliebte Knallfolie ein. Du rutschst tatsächlich auf der Treppe aus, aber die Folie dämpft den Sturz perfekt. Daten gerettet, Folie weg.",
                d: ["Auf Folie gelandet", "Die Festplatte mit den Bauplänen in meine Luftpolsterfolie gewickelt, und dann bin ich auf der nassen Treppe ausgerutscht. Es hat geploppt, sehr oft, bis nach unten. Den Daten geht es gut."] 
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
                r: "Du nimmst ihr das Plastik eiskalt wieder aus den Händen. 'Das ist IT-Eigentum!' Ihr Blick könnte Glas schneiden, aber du hast deinen Schatz zurück.",
                d: ["IT-Eigentum", "Die Kollegin im vierten Stock ploppte schon auf meiner Folie herum, in der {since} die Festplatte steckte. Ich habe sie ihr aus der Hand genommen. Drei Blasen waren noch übrig, ich habe sie im Treppenhaus gezählt."] 
            },
            { 
                t: "Ihr die Freude gönnen", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "Ein gutes Werk getan. Das Ploppen hallt leise den Flur hinunter.",
                d: ["Bis in den Flur", "Im vierten Stock sitzt jetzt eine Kollegin mit meiner Luftpolsterfolie und drückt sie Reihe für Reihe durch. Es entspanne total. Ich habe sie ihr gelassen und noch eine Weile hinter der Tür gestanden, bis zum Ende der Reihe."] 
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
                r: "'Beschweren Sie sich beim Facility Management!' Du reichst den schwarzen Peter weiter. Egon wird sich wundern, warum er plötzlich böse Mails bekommt.",
                d: ["Der Aufzug war's", "Der Projektleiter hat die Frist verpasst, weil ich mit der Festplatte {since} so langsam war. Ob ich sie hochgerollt habe. Das Facility Management, habe ich gesagt, der Aufzug. Er hat Egon geschrieben, mit vier Ausrufezeichen, und Egon hat sie mir gezeigt, mit dem Finger auf jedem."] 
            },
            { 
                t: "'Sicherheit geht vor!'", 
                m: 10, l: 0, a: 10, b: 5, 
                r: "Du erklärst ihm die physikalischen Auswirkungen eines Headcrashes. Er versteht kein Wort, ist aber zu müde, um weiter zu streiten.",
                d: ["Vortrag über Schreibköpfe", "Einem wütenden Projektleiter erklärt, was in einer Festplatte passiert, wenn man rennt, ich hatte seine zu langsam getragen. Er hat genickt. Dann ist ihm der Kopf an den Türrahmen gesunken, und er ist so stehen geblieben."] 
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
                r: "Du kriechst gebückt zurück in dein Büro. Chantal zuckt mit den Schultern. Du arbeitest den restlichen Tag im Liegen unterm Schreibtisch.",
                d: ["Eine Kontaktlinse", "Am Kopierer ging mein Rücken zu, im rechten Winkel, das kommt vom Rennen mit der Platte {since}. Ob ich Yoga mache, fragte Chantal. Ich suche eine Kontaktlinse. Ich trage keine. Den Rest habe ich unter dem Schreibtisch erledigt, im Liegen."] 
            },
            { 
                t: "Um Hilfe bitten", 
                rep: { "Chantal": 5 },
                m: 15, l: 0, a: 10, b: 0, 
                r: "Chantal holt eine Wärmeflasche und stützt dich bis zu deinem Stuhl. 'Du armes Ding.' Peinlich, aber du kannst wieder (halbwegs) aufrecht sitzen.",
                d: ["Wärmflasche", "Ich hing am Kopierer fest, gebückt, und habe Chantal um Hilfe gebeten. Sie brachte eine Wärmflasche. 'Du armes Ding.' Die Wärmflasche hat einen Bezug, es ist ein Schaf, und ich habe es noch."] 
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
                r: "Investoren sind Chef-Sache. Du versteckst dich, bis das Geschrei auf dem Flur leiser wird und der Mann wütend abzieht.",
                d: ["Hinter der Maschine", "Ein Investor schrie im Flur nach dem Internet, er sah mich an, da bin ich hinter die Kaffeemaschine. Dort ist es warm. Neben mir lag ein Löffel, und ich habe mich darin gesehen, auf dem Kopf."] 
            },
            { 
                t: "Den Gäste-WLAN Zettel geben", 
                rem: "wifi_note", 
                next: "path_investor_note", 
                rep: { "Dr. Wichtig": 15 },
                m: 2, l: 5, a: -10, b: -20, 
                r: "Du drückst ihm wortlos den zerknitterten, gelben Zettel in die Hand. Er loggt sich ein, atmet tief durch und nickt dir dankbar zu. Firma gerettet.",
                d: ["Der gelbe Zettel", "Ein Investor im Maßanzug wollte seine Millionen abziehen, weil das WLAN nicht ging. Ich habe ihm meinen Zettel mit dem Gästepasswort gegeben, zerknittert. Er hat tief durchgeatmet und das Papier danach glatt gestrichen."] 
            },
            { 
                t: "VIP-Router manuell neu starten", 
                next: "path_investor_reboot", 
                m: 15, l: -10, a: 20, b: 5, 
                r: "Du sprintest zum Verteilerkasten und bootest den Router neu. Als du zurückkommst, hat der Investor in der Zwischenzeit den Chef rundgemacht. Das gibt Ärger.",
                d: ["Bis ich zurück war", "Das VIP-WLAN war weg, der Investor brüllte, und ich bin zum Verteilerkasten gelaufen und habe neu gestartet. Als ich zurückkam, stand der Chef da. Der Investor hatte inzwischen ihn genommen."] 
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
                r: "Es ist ein 50-Euro-Schein! Einfach so. Trinkgeld in der IT? Ein historischer Moment. Deine Laune ist auf dem absoluten Höhepunkt.",
                d: ["Fünfzig Euro", "Der Investor, dem ich {since} den WLAN-Zettel gegeben habe, hat mir etwas in die Hand gedrückt. Einen Fünfziger. Trinkgeld, in der IT. Ich habe ihn Kevin gezeigt, und wir haben ihn beide gegen das Licht gehalten."] 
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
                r: "Du schiebst es auf den Hersteller. Der Chef flucht über Cisco. Er lässt dich in Ruhe, aber das Vertrauen in die Technik sinkt.",
                d: ["Der Hersteller", "Mein Neustart {since} hat dem Investor eine Order in Singapur abgebrochen. Eine automatische Aktualisierung, habe ich dem Chef gesagt. Er hat auf Cisco geflucht. Er spricht es Tschisko aus, das macht es lauter."] 
            },
            { 
                t: "'Er hat mich angeschrien!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 10, l: 0, a: 10, b: 20, 
                r: "'Er ist Investor! Er DARF schreien!' Der Chef ist außer sich. Das VIP-WLAN fasst du so schnell nicht mehr an.",
                d: ["Er DARF schreien", "Der Chef wollte wissen, warum ich den VIP-Router neu gestartet habe. Der Mann hatte mich angeschrien. Er sei Investor, er darf das! Der Chef schrie dabei selbst, und ich habe gefragt, ob er auch investiert hat."] 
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
                r: "'Ja, sehr schmutzig hier unten!' Du reibst mit dem Ärmel über den Boden. Der Investor schüttelt den Kopf. 'Ein Tollhaus.' Er verlässt das Gebäude.",
                d: ["Sehr schmutzig hier", "Ich saß noch hinter der Kaffeemaschine, da erschien der Kopf vom Investor über mir. Ich habe mit dem Ärmel den Boden gewischt. 'Ein Tollhaus.' Der Boden war wirklich schmutzig, ich habe dann noch ein Stück weitergemacht."] 
            },
            { 
                t: "Flucht nach vorn: 'Ich meditiere.'", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "'Innovative Unternehmenskultur', murmelt der Investor und geht sichtlich verwirrt. Peinlich, aber er hat das WLAN vergessen.",
                d: ["Ich meditiere", "Der Investor, vor dem ich mich {since} versteckt habe, sah über den Tresen auf mich herunter. Ich habe gesagt, ich meditiere. Innovative Unternehmenskultur, murmelte er. An der Tür hat er sich noch einmal umgedreht und die Hände gefaltet."] 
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
                r: "ZISCH. Du öffnest die Dose direkt an seinem Ohr. Er schreckt hoch, greift reflexartig nach der Dose, ext sie und öffnet hellwach die Tür für den Boten. Perfekt.",
                d: ["ZISCH", "Der Wachmann am Hintereingang schlief auf seinem Kreuzworträtsel, draußen klopfte ein Bote. Ich habe meinen Energydrink an seinem Ohr geöffnet. Er trank ihn im Aufwachen leer. Auf seiner Stirn stand noch 'Fluss in Sibirien', spiegelverkehrt."] 
            },
            { 
                t: "Tür selbst öffnen & Paket annehmen", 
                next: "path_guard_package", 
                m: 15, l: -5, a: 5, b: 10, 
                r: "Du öffnest die Tür selbst und unterschreibst das Formular mit 'Mickey Mouse'. Du trägst das schwere Teil selbst rein. Der Wachmann schläft friedlich weiter.",
                d: ["Mickey Mouse", "Ein Express-Bote stand vor der Tür, und der Wachmann schlief, also habe ich das Paket genommen. Unterschrieben habe ich mit 'Mickey Mouse'. Der Bote hat die Ohren gesehen, die ich dazugemalt habe, und gesagt, passt."] 
            },
            { 
                t: "Ihn anschreien: 'ALARM!'", 
                next: "path_guard_scream", 
                m: 5, l: 0, a: 15, b: -5, 
                r: "Er fällt vor Schreck vom Stuhl und reißt seinen Kaffee um. Er hasst dich jetzt, macht aber fluchend die Tür auf.",
                d: ["ALARM", "Den schlafenden Wachmann mit 'ALARM!' geweckt, draußen wartete ein Bote mit einem Ersatzteil. Er fiel vom Stuhl. Sein Kaffee auch. Er hat die Tür aufgemacht, ohne mich anzusehen, und das Kreuzworträtsel an die Heizung gehängt."] 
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
                r: "Der Flur ist extrem sicher heute. Du fühlst dich gut bewacht, auch wenn die Praktikanten weinen.",
                d: ["Sicherheit geht vor", "Der Wachmann läuft mit aufgerissenen Augen durch das Haus, seit ich ihm {since} den Energydrink gegeben habe. Er hat zwei Praktikanten an die Wand gestellt. Ich habe ihm zugenickt. Er hat mich trotzdem abgetastet, sehr schnell."] 
            },
            { 
                t: "Ihm raten, sich zu beruhigen", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "'ICH BIN RUHIG!' brüllt er zurück. Okay, verstanden. Besser keinen Augenkontakt mehr aufbauen.",
                d: ["ICH BIN RUHIG", "Dem Wachmann geraten, es langsamer anzugehen, er hat meinen Energydrink getrunken und prüft Ausweise im Laufschritt. 'ICH BIN RUHIG!' Ein Praktikant hat vor Schreck auch seinen Büchereiausweis gezeigt."] 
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
                r: "Du klärst das Missverständnis auf. HR meckert wegen der falschen Unterschrift, aber der Chef ist froh, dass die teuren Geräte da sind.",
                d: ["Es waren Handys", "HR sucht 'Mickey Mouse', das Paket {since} waren die neuen Firmenhandys. Ich habe mich gemeldet. Sie wollten eine Unterschriftsprobe. Der Chef freute sich über die Geräte und fragte, ob die Maus auch zeichnen kann."] 
            },
            { 
                t: "Dem Wachmann die Schuld geben", 
                m: 10, l: 0, a: 10, b: -10, 
                r: "Du meldest anonym, dass der Wachmann im Dienst schlief. Er wird gefeuert, du behältst die Handys nicht, aber du bist sicher. Furchtbares Karma.",
                d: ["Der Mann mit dem Rätsel", "Anonym gemeldet, dass der Wachmann geschlafen hat, sonst hätten sie mich wegen der Unterschrift gefunden. Er ist gefeuert. Er ging mit einer Tüte über den Hof. Sein Kreuzworträtsel liegt noch am Hintereingang, es fehlen drei Wörter."] 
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
                r: "Du holst tief Luft und packst alles aus. Er lässt sich extra viel Zeit. Du kommst massiv zu spät zu einem Server-Neustart.",
                d: ["Er lässt sich Zeit", "Der Wachmann, den ich {since} vom Stuhl geschrien habe, wollte meinen Ausweis, die Tasche und die Nummer vom Laptop. Ich habe alles ausgepackt. Er hat auch das Käsebrot aufgeklappt. Der Server musste ohne mich neu starten."] 
            },
            { 
                t: "'ICH ARBEITE HIER SEIT 5 JAHREN!'", 
                m: 10, l: 0, a: 20, b: 5, 
                r: "'Vorschrift ist Vorschrift', grinst er. Er lässt dich 10 Minuten in der Kälte warten, bevor er die Schranke öffnet. Der Mann hat ein Gedächtnis und einen Plan.",
                d: ["Vorschrift", "Zehn Minuten in der Kälte vor der Schranke, der Wachmann, den ich {since} geweckt habe, wollte meinen Ausweis sehen. Ich arbeite hier seit fünf Jahren! Er hat das Foto angeschaut, dann mich, dann das Foto und dann sein Brot ausgepackt."] 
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
                r: "Du versuchst zu schlichten. Beide drehen sich synchron zu dir um und brüllen: 'HALT DICH DA RAUS, IT!' Du ziehst dich fast traumatisiert in dein Büro zurück.",
                d: ["HALT DICH DA RAUS", "Markus und Björn haben sich im Flur angebrüllt, wegen eines Raums. Ich bin vernünftig dazwischengegangen. 'HALT DICH DA RAUS, IT!' Beide, im selben Moment. Es war das erste Mal, dass sie sich einig waren."] 
            },
            { 
                t: "Umweg über das Treppenhaus nehmen", 
                next: "path_hallway_detour", 
                m: 15, l: 10, a: 0, b: 0, 
                r: "Du hast auf so ein Drama absolut keine Lust. Du gehst den langen Weg durch den Keller. Dauert länger, schont aber die Nerven.",
                d: ["Außen herum", "Im Flur standen Markus und Björn Stirn an Stirn und schrien um den Meetingraum. Ich habe die Kellertreppe genommen. Man hörte sie bis unten, es klang dort wie zwei Heizungen."] 
            },
            { 
                t: "Den Stressball einsetzen", 
                req: "stressball", 
                next: "path_hallway_ball", 
                rep: { "Markus": 5 },
                m: 5, l: 5, a: -20, b: -5, 
                r: "Du gehst stumm dazwischen. Du drückst erst Markus den Ball in die Hand – er quetscht reflexartig. Dann gibst du ihn Björn. *Quietsch*. Du nimmst den Ball wortlos wieder an dich und gehst weiter. Beide Abteilungsleiter schauen dir völlig verwirrt hinterher. Situation entspannt.",
                d: ["Zweimal gedrückt", "Markus und Björn schrien sich an, und ich habe Markus meinen Stressball gegeben. Er hat gedrückt. Dann Björn, der auch. Ich habe ihn wieder eingesteckt. Er war sehr warm, und keiner hat etwas gesagt."] 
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
                r: "Du nickst den beiden wissend zu, sagst nichts und gehst weiter. Du bist jetzt eine Legende im Flurfunk.",
                d: ["Eine Aura", "Markus und Björn tranken Kaffee zusammen und flüsterten über mich, wegen des roten Balls {since}. Der Mann habe eine Aura. Ich habe im Vorbeigehen genickt. Dann bin ich in die Besenkammer gegangen, weil ich schlecht umdrehen konnte."] 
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
                m: 10, l: -5, a: -10, b: 10, 
                r: "Du killst ihre VPN-Zertifikate. Sollen sie doch offline weiter lästern. Deine Aggression sinkt kurz, aber das gibt bald böse Mails.",
                d: ["Offline weiterlästern", "Markus und Björn sind jetzt Freunde, gegen mich, seit ich {since} schlichten wollte. Ich habe ihnen das VPN genommen. Beiden. Sie standen danach vor meiner Tür und haben sich nicht einigen können, wer klopft."] 
            },
            { 
                t: "Seufzen und ignorieren", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du hast keine Kraft für Revierkämpfe. Du lässt sie reden und arbeitest einfach weiter.",
                d: ["Keine Prio", "Zwei, die sich angebrüllt haben, lachen jetzt gemeinsam über die IT, das ist wohl mein Werk. Ich habe weitergearbeitet. Björn hat Markus einen Stuhl hingeschoben. Sie haben auch die gleichen Socken an, das sehe ich erst jetzt."] 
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
                r: "Eine halbe Packung schwarze Kabelbinder. Immer gut zu gebrauchen.",
                d: ["Eine halbe Packung", "Im Heizungsraum stand eine alte Kiste mit Werkzeug, ich kam dort nur vorbei, weil ich {since} den Streit im Flur umgangen bin. Schwarze Kabelbinder, noch original. Ich habe einen gleich um die Packung gemacht."] 
            },
            { 
                t: "Schraubendreher einstecken", 
                loot: "screw", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Ein erstklassiger Kreuzschlitz. Das Universum belohnt den Weg des geringsten Widerstands.",
                d: ["Kreuzschlitz", "Auf dem Umweg durch den Keller einen Schraubendreher gefunden, unbenutzt, in einer Kiste unter Staub. In den Griff ist ein Name geritzt, Werner. Ich habe hinten hineingerufen, ob ein Werner da ist, und kurz gewartet."] 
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
                r: "Du ziehst tief im Inneren an zerrissenen Papierfetzen. Deine Hände sind voller Toner, aber die Maschine druckt wieder.",
                d: ["Bis zum Ellbogen", "Der Abteilungsdrucker hatte Stau, und alle standen darum herum wie um einen Unfall. Ich habe hineingegriffen. Tief drinnen war ein Fetzen, daran habe ich gezogen, und es kam ein Osterhase heraus, in Teilen, von 2014."] 
            },
            { 
                t: "Mit dem Handbuch drohen", 
                req: "manual", 
                next: "path_printer_manual", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du schlägst das dicke Buch auf und liest laut vor: 'Reparatur nur durch zertifiziertes Fachpersonal!' Die Menge weicht ehrfürchtig zurück.",
                d: ["Laut vorgelesen", "Vor dem Drucker das Handbuch aufgeschlagen und vorgelesen: nur durch zertifiziertes Fachpersonal. Die Leute wichen zurück. Einer zog die Mütze ab. Ich habe das Buch langsam zugemacht und bin gegangen, der Stau ist noch da."] 
            },
            { 
                t: "'Das ist ein Hardware-Defekt!'", 
                next: "path_printer_lie", 
                m: 2, l: 5, a: 0, b: 5, 
                r: "Du hängst fachmännisch ein 'Defekt'-Schild auf. Problem delegiert. Niemand druckt heute mehr.",
                d: ["Ein Schild", "Papierstau in Fach 3, und eine Menschentraube davor. Ich habe 'Defekt' auf ein Blatt geschrieben und es mit beiden Händen angedrückt. Dann war der Flur leer. Der Drucker piepte noch ein bisschen, als ich ging."] 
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
                r: "Du schüttelst seine Hand. Er starrt entsetzt auf seine ruinierten Finger. Du hast soeben eine Beförderung beerdigt.",
                d: ["Glückwunsch", "Meine Hände waren schwarz vom Toner, seit ich {since} im Drucker war, und der CEO wollte mir gratulieren. Ich habe ihm die Hand gegeben. Er sah danach seine an, von beiden Seiten. Er hat danach noch elf Leuten gratuliert."] 
            },
            { 
                t: "Peinlich berührt ablehnen", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du hebst abwehrend die Hände. Er nickt verständnisvoll. 'Ah, IT an der Front. Weitermachen!'",
                d: ["An der Front", "Der CEO kam mit ausgestreckter Hand, zum Jubiläum, und meine waren voll Toner. Ich habe sie hochgehalten. Er hat mir dann auf den Kopf geklopft, weil sonst nichts sauber war."] 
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
                r: "Du verbrüderst dich mit dem externen ITler. Ihr lacht über die Inkompetenz der Belegschaft. Gut für die Seele, schlecht fürs Budget.",
                d: ["Einer von draußen", "Ein Techniker zog ein Blatt aus dem Drucker und wollte 250 Euro, weil ich {since} nach Fachpersonal verlangt habe. Wir haben Kaffee getrunken. Er hat mir gezeigt, was er heute schon aus Druckern geholt hat, es passt in ein Schraubglas."] 
            },
            { 
                t: "Die Schuld auf die User schieben", 
                m: 10, l: 0, a: 5, b: 15, 
                r: "Du erklärst der Buchhaltung, dass die User panisch reagiert haben. Frau Elster tobt, aber du bist fein raus.",
                d: ["Die User waren es", "250 Euro für ein Blatt Papier, und Frau Elster wollte wissen, wer den Techniker gerufen hat. Die User, habe ich gesagt, in Panik. Sie hat 'Panik' in das Feld geschrieben und eine Kostenstelle dafür gesucht. Es gibt eine."] 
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
                r: "Eine halbe Stunde lang druckst du Verträge für andere Leute aus. Deine Toner-Patrone weint.",
                d: ["Copy-Shop Müller", "Der große Drucker gilt als kaputt, das kommt von meinem Schild, und fünf Leute standen bei mir an. Eine halbe Stunde habe ich ihre Verträge gedruckt. Einer wollte es gebunden. Einer hat zehn Cent hingelegt, pro Seite, abgezählt."] 
            },
            { 
                t: "Deinen Drucker auch kaputtmelden", 
                m: 5, l: 10, a: -5, b: 5, 
                r: "Du ziehst einfach das USB-Kabel und zuckst mit den Schultern. Die Kollegen ziehen enttäuscht ab.",
                d: ["Auch kaputt", "Fünf Kollegen wollten auf meinem kleinen Drucker drucken, weil ich den großen {since} kaputtgemeldet habe. Ich habe unter dem Tisch das Kabel gezogen. Dann ging mitten im Schulterzucken noch ein Blatt heraus, ganz langsam."] 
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
                r: "Du drückst ihm die Schokolade in die Hand. Das Kauen beruhigt ihn sofort und er hört auf zu weinen. Oben am Geländer lehnt Kevin und hat alles gesehen. Als du an ihm vorbeikommst, hält er dir wortlos die Tür auf.",
                d: ["Oben am Geländer", "Der neue Praktikant saß auf der Treppe und weinte, er hat die Präsentation vom CEO gelöscht. Ich habe ihm meine Schokolade gegeben. Er kaute und wurde still. Kevin hat mir danach die Tür aufgehalten, ganz weit, und nichts gesagt."] 
            },
            { 
                t: "Für die Recovery tief in die Trickkiste greifen", 
                next: "path_intern_recover", 
                m: 30, l: -5, a: 15, b: -5, 
                r: "Du setzt dich an seinen Platz, gräbst tief im Dateisystem und rettest die Datei. Im Kopf läuft dabei Filmmusik. Hollywood hätte es kaum spannender inszeniert.",
                d: ["Mit Filmmusik", "Eine gelöschte Präsentation gerettet, für einen weinenden Praktikanten. Ich habe tief im Dateisystem gegraben und dabei gesummt. Als sie da war, hat er mich umarmt, im Sitzen. Meine Tastatur ist an zwei Stellen nass."] 
            },
            { 
                t: "Ihm eiskalt sagen, dass es vorbei ist", 
                next: "path_intern_doom", 
                m: 5, l: 5, a: 10, b: 5, 
                r: "Lernen durch Schmerz. Du klopfst ihm auf die Schulter und sagst: 'Fang schon mal an, deine Kaffeetasse einzupacken.'",
                d: ["Die Kaffeetasse", "Dem Praktikanten auf der Treppe gesagt, er könne schon mal seine Tasse einpacken. Er hatte etwas gelöscht. Er hat gefragt, welche Tasse, er habe noch gar keine bekommen."] 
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
                r: "Du stellst die Datei aus einem Backup wieder her. Deine Güte kostet dich viel Zeit.",
                d: ["Doch noch geholfen", "Der Praktikant stand wieder da, die Schokolade {since} war gut, aber die Datei ist trotzdem weg. Ich habe sie aus dem Backup geholt. Es hat gedauert. Er hat währenddessen die Folie der Schokolade zu einem Stern gefaltet."] 
            },
            { 
                t: "Ihm sagen, er soll sie neu machen", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Dummheit bestraft sich selbst. Er setzt sich schluchzend an PowerPoint und fängt von vorne an.",
                d: ["Von vorne", "Dem Praktikanten gesagt, er soll die gelöschte Präsentation neu machen. Er hat sich schluchzend an PowerPoint gesetzt. Auf der ersten Folie steht jetzt 'Titel', in Wellenform, mit Schatten, daran saß er zwei Stunden."] 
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
                r: "Du brüllst ihn zusammen, weil du eine halbe Stunde für Witze verschwendet hast. Er wird dich künftig meiden.",
                d: ["Fun Friday", "Die Datei, die ich {since} für den Praktikanten gerettet habe, bestand aus Katzenbildern. Ich habe ihn angeschrien, eine halbe Stunde meines Lebens. Hinter mir lief die Vorschau weiter. Bei der Katze im Aktenvernichter musste ich kurz absetzen."] 
            },
            { 
                t: "Ein eigenes Meme hinzufügen", 
                m: 10, l: 10, a: -5, b: 5, 
                r: "Du bastelst schnell ein Bild von einem weinenden Praktikanten rein. Der Humor in der IT ist dunkel.",
                d: ["Noch ein Bild dazu", "Es war gar keine Präsentation vom CEO, es waren Katzen, für den Fun Friday. Dafür hat er geweint. Ich habe ein Bild gebastelt, von einem Praktikanten auf einer Treppe, und es zwischen Katze neun und zehn gesetzt."] 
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
                r: "Du erklärst es zum allgemeinen Leistungsdruck. Die Firma fragt sich, ob das Onboarding zu hart ist.",
                d: ["Leistungsdruck", "Der Praktikant ist weg, er hat gepackt, nachdem ich {since} von der Kaffeetasse geredet habe. HR wollte wissen, warum. Überlastet, habe ich gesagt. Sie prüfen jetzt, ob das Onboarding zu hart ist, und fangen bei der Begrüßungsmappe an."] 
            },
            { 
                t: "'Er hat Firmendaten gelöscht!'", 
                m: 5, l: 0, a: 10, b: 10, 
                r: "Du stellst ihn als inkompetentes Risiko dar. HR grummelt, aber kann dir fachlich nichts anhaben.",
                d: ["Ein Risiko", "HR sucht einen neuen Praktikanten, der alte ist vor mir geflohen. Er habe Firmendaten gelöscht, habe ich gesagt. Das stimmt sogar. Auf der Treppe lag noch sein Namensschild, mit dem Smiley, den alle am ersten Tag bekommen."] 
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
                next: "path_delivery_search", 
                m: 15, l: -5, a: 10, b: 0, 
                r: "Du läufst gutmütig durch alle Büros, aber niemand will ein Sandwich bestellt haben. Vom Admin zum Postboten, und keiner sagt Danke.",
                d: ["Vom Admin zum Boten", "Ein Lieferfahrer hat mir ein Pastrami-Sandwich in die Hand gedrückt, für den dritten Stock. Ich habe in jedem Büro gefragt. Keiner wollte es. Einer hat gefragt, ob ich auch Pizza habe."] 
            },
            { 
                t: "Die Tüte am Empfang abstellen", 
                next: "path_delivery_leave", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Nicht dein Sandwich, nicht dein Problem. Du stellst es auf den Tresen und gehst.",
                d: ["Auf dem Tresen", "Mir wurde im Vorbeigehen eine Tüte übergeben, ein Sandwich für irgendwen. Ich habe sie auf den Tresen am Empfang gestellt, in die Sonne, da sieht man sie gut."] 
            },
            { 
                t: "Selbst behalten", 
                loot: "sandwich", 
                next: "path_delivery_keep", 
                m: 2, l: -5, a: -5, b: 5, 
                r: "Du nimmst die Tüte mit ins Büro und schiebst sie in die unterste Schublade. Gratis-Lunch auf Firmenkosten! Es riecht schon jetzt bis in den Flur.",
                d: ["Unterste Schublade", "Ein Bote gab mir ein fremdes Pastrami-Sandwich, und jetzt liegt es in meiner untersten Schublade, zwischen Garantiekarten. Man riecht es bis in den Flur. Ich habe die Schublade abgeschlossen, das hat dagegen nicht geholfen."]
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
                r: "Du opferst deinen Loot. Sie freut sich riesig, aber du hast jetzt massiven Hunger und bist wütend.",
                d: ["Zähneknirschend", "Das Sandwich in meiner Schublade war das von Frau Elster. Sie rief an. Ich habe es ihr hochgebracht, ich hatte mich {since} schon darauf gefreut. Sie hat hineingebissen und dabei die Augen zugemacht, und mein Magen hat etwas gesagt."] 
            },
            { 
                t: "'Nein, niemanden gesehen.'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du streichst dir einen Krümel vom Mund. Sie wird den Lieferdienst hassen, aber du bist satt und sicher.",
                d: ["Nein, niemanden", "Frau Elster vermisst ein Pastrami-Sandwich, auf Firmenkosten bestellt. Ich habe niemanden gesehen, habe ich gesagt, mit einem Krümel am Kinn. Zum Glück war es am Telefon. Ich habe trotzdem die Hand vor den Mund gehalten."] 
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
                r: "Es schmeckt fantastisch, auch wenn es lauwarm ist. Deine Aggression sinkt.",
                d: ["Lauwarm", "Nach dem ganzen dritten Stock hatte ich das fremde Sandwich immer noch, das Fett kam schon durch die Tüte. Ich habe es auf der Treppe gegessen. Es war sehr gut. Beim letzten Bissen kam eine Frau vorbei und fragte, ob ich zufällig etwas gefunden habe."] 
            },
            { 
                t: "Es in den Mülleimer werfen", 
                m: 2, l: 0, a: 10, b: 0, 
                r: "Aus Prinzip isst du kein fremdes Essen. Du wirfst 15 Euro in den Müll.",
                d: ["Aus Prinzip", "Keiner im dritten Stock wollte das Sandwich, und ich esse nichts Fremdes. Fünfzehn Euro, in den Müll. Der Deckel vom Eimer ging noch einmal auf, so ein Schwingdeckel, und da lag es und sah mich an."] 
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
                r: "Egon flucht minutenlang über die 'Schweinepriester' in dieser Firma. Du stimmst ihm heuchelnd zu.",
                d: ["Schweinepriester", "Die Tüte, die ich {since} auf den Tresen gestellt habe, stand stundenlang in der Sonne. Der ganze Eingang riecht. Ich habe Egon geholt. Er hat geflucht, und ich habe nach jedem Satz 'Unglaublich' gesagt."] 
            },
            { 
                t: "Schnell durch den Hintereingang gehen", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du vermeidest die Lobby komplett. Was du nicht siehst, existiert nicht.",
                d: ["Hinten herum", "Am Empfang riecht es nach altem Pastrami, das habe ich dort {since} abgestellt. Ich gehe jetzt durch den Hintereingang. Da kommen neuerdings alle durch, wir haben uns im Gang gegrüßt und nicht darüber gesprochen."] 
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
                r: "Egon kommt nach 15 Minuten, flucht über die Technik und tritt gegen die Tür. Sie bleibt offen.",
                d: ["Sie bleibt offen", "Die Schiebetür zum Hof steht offen, und im Flur tragen sie Mützen. Ich habe Egon geholt. Er hat die Tür angesehen, sie beschimpft und getreten. Danach humpelte er, und sie stand genauso da wie vorher."] 
            },
            { 
                t: "Mit Kabelbindern die Türen fixieren", 
                req: "zip_ties", 
                next: "path_door_zip", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "Du zurrst die Glasscheiben fest zusammen. Es zieht nicht mehr, aber niemand kommt mehr in den Innenhof.",
                d: ["Zugezurrt", "Die kaputte Tür zum Innenhof mit Kabelbindern zugebunden, es zog bis an die Schreibtische. Jetzt ist es warm. Ein Spatz saß drinnen, das habe ich erst danach gemerkt, er wohnt nun auf der Lampe."] 
            },
            { 
                t: "Den Sensor mit Panzertape abkleben", 
                req: "tape", 
                next: "path_door_tape", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Ein Streifen Tape über den Bewegungssensor. Die Tür schließt sich sofort. Herrlich warm.",
                d: ["Ein Streifen Tape", "Die Hoftür ging nicht mehr zu, da habe ich den Sensor überklebt. Sie schloss sich sofort. Die Kollegen haben die Schals abgelegt und mir zugenickt, einer nach dem anderen, wie in einem Gottesdienst."] 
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
                r: "Du machst Fotos und meldest ihn. Er ist wütend, aber der Chef lobt deinen Blick für Eigentumsschutz.",
                d: ["Mit Fotos", "Ein Manager wollte rauchen und hat die Hoftür verbogen, die ich {since} zugebunden hatte. Ich habe Fotos gemacht und ihn gemeldet. Der Chef lobt meinen Blick. Auf dem dritten Bild sieht man, dass die Zigarette schon brannte."] 
            },
            { 
                t: "Schnell die Kabelbinder aufschneiden", 
                m: 5, l: 5, a: 10, b: 0, 
                r: "Du beseitigst die Beweise. Die Tür ist jetzt kaputt UND offen.",
                d: ["Schnipp, schnapp", "Jemand hat sich gegen meine Kabelbinder geworfen, und die Tür zum Hof ist verbogen. Ich habe sie schnell aufgeschnitten, alle zwölf. Jetzt ist sie kaputt und offen. Der Schal vom Kollegen am Fenster ist wieder da."] 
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
                r: "Ein grandioser Moment. Rauchen gefährdet schließlich die Gesundheit.",
                d: ["Gewinkt", "Drei Raucher standen im Hof und kamen nicht mehr herein, wegen meines Klebestreifens am Sensor. Sie haben an das Glas geschlagen. Ich habe zurückgewinkt. Einer hat mit dem Atem an die Scheibe gehaucht und etwas geschrieben, ich konnte es von innen nicht lesen."] 
            },
            { 
                t: "Gnade zeigen und das Tape abziehen", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du reißt das Tape ab. Sie stürzen frierend rein und bedanken sich bei dir.",
                d: ["Gnade", "Den Streifen vom Türsensor wieder abgezogen, den ich {since} geklebt habe, draußen froren drei Raucher. Sie fielen herein und bedankten sich. Einer hatte sich den Aschenbecher unter die Jacke gesteckt, zum Wärmen."] 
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
                r: "Der Server-Stromkreis ist dir wichtiger als warme Füße im Flur.",
                d: ["Heimlich ausgesteckt", "Egon hat einen roten Baustellenlüfter in den Flur gestellt, so laut wie ein Traktor, und das Licht flackerte. Er hängt am Stromkreis vom Serverraum. Also habe ich ihn ausgesteckt. In der Stille hörte man, wie drei Leute 'Och' sagten."] 
            },
            { 
                t: "Sich die Hände daran wärmen", 
                m: 10, l: 10, a: -5, b: 5, 
                r: "Du verbringst 10 Minuten an der warmen Quelle. Herrlich.",
                d: ["Zehn Minuten Süden", "Im Flur steht Egons Heizlüfter, weil die Tür nicht mehr zugeht, seit er {since} dagegengetreten hat. Ich habe mich davorgestellt. Hände, dann Rücken. Als ich mich umdrehte, hatte sich hinter mir eine Schlange gebildet."] 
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
                r: "Du starrst 90 Minuten auf einen Mann im Rollkragenpullover, der über Lendenwirbel redet. Alle 5 Minuten klickst du 'Ich bin noch da'. Deine Aggression brodelt, aber HR ist glücklich.",
                d: ["Ich bin noch da", "Neunzig Minuten Pflichtvideo, 'Synergetisches Sitzen'. Ein Mann im Rollkragen sprach über Lenden. Alle fünf Minuten musste ich klicken, dass ich noch da bin. Beim elften Mal habe ich es auch laut gesagt."] 
            },
            { 
                t: "Mit Root-Passwort Zertifikat fälschen", 
                req: "admin_pw", 
                next: "path_elearn_hack", 
                m: 5, l: 15, a: -5, b: 20, 
                r: "Du loggst dich ins Backend ein und setzt den Wert bei deinem Namen auf 'Bestanden'. Dauert 5 Minuten. Wenn das bei einem Audit auffliegt, bist du geliefert.",
                d: ["Bestanden", "HR hat mir ein Video über richtiges Sitzen auf den Bildschirm gelegt, anderthalb Stunden. Ich habe im System meinen Wert auf 'Bestanden' gesetzt. Es kam sofort eine Urkunde, mit Rückgrat im Wappen."] 
            },
            { 
                t: "Maus-Wackler nutzen & schlafen", 
                next: "path_elearn_sleep", 
                m: 90, l: 30, a: -10, b: 10, 
                r: "Du klemmst deine Uhr an die Maus, legst die Füße auf den Tisch und pennst. Die 90 Minuten vergehen wie im Traum.",
                d: ["Die Uhr an der Maus", "Ein Schulungsvideo wollte alle fünf Minuten wissen, ob ich wach bin. Ich habe meine Armbanduhr unter die Maus geklemmt, und der Sekundenzeiger hat das erledigt. Ich weiß jetzt nichts über Lendenwirbel, aber mein Nacken ist krumm."] 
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
                r: "Er winkt ab. 'Gesundheit geht vor, Müller.' Du verdrehst die Augen.",
                d: ["Meine Seele", "Der Chef hat gehört, dass ich beim Video über das Sitzen {since} hundert Prozent hatte. Ich hätte dafür meine Seele verkauft, habe ich gesagt. Gesundheit geht vor. Er hat mir dann gezeigt, wie er sitzt."] 
            },
            { 
                t: "Rücken gerade machen & nicken", 
				rep: { "Dr. Wichtig": 5 },
                m: 2, l: 0, a: -10, b: -5, 
                r: "Du nimmst Haltung an. Der Chef nickt anerkennend. Der Schmerz der 90 Minuten war zumindest gut fürs Image.",
                d: ["Haltung", "Ich gelte jetzt als Meister im ergonomischen Sitzen, HR hat es dem Chef gemeldet. Ich habe den Rücken gerade gemacht und genickt. Er blieb länger, als ich dachte. Beim Ausatmen bin ich drei Zentimeter kleiner geworden."] 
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
                r: "Du faselst was von 'Asynchronen Zeitstempeln im Server'. Sabine versteht nichts und gibt auf. 'Die IT und ihre Fehler...', seufzt sie. Puh.",
                d: ["Zeitstempel", "Sabine von HR sagt, ich hätte ihr Video in 14 Sekunden gesehen, neunzig Minuten. Asynchrone Zeitstempel im Server, habe ich geantwortet. Sie hat geseufzt. Im Hintergrund hörte ich den Mann im Rollkragen, sie muss es selbst noch machen."] 
            },
            { 
                t: "'Ihr System ist veraltet!'", 
                m: 5, l: 0, a: 5, b: 15, 
                r: "Du kritisierst die HR-Software scharf. Sie ist beleidigt und leitet deine Nachricht weiter — im Wortlaut, an den Chef, mit dem Zusatz 'zur Kenntnis'.",
                d: ["Zur Kenntnis", "Sabine hat gemerkt, dass ich {since} beim Schulungsvideo gemogelt habe, da habe ich ihr System veraltet genannt, und noch einiges. Sie hat es weitergeleitet. An den Chef, im Wortlaut. Ich habe es dort noch einmal gelesen, mit drei Tippfehlern."] 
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
                r: "Du drohst zurück. Markus hebt die Hände. 'Wow, ganz ruhig, Tiger. War nur ein Witz.' Er geht, aber das Verhältnis ist vergiftet.",
                d: ["Ganz ruhig, Tiger", "Markus hat mich beim Pflichtvideo schnarchen hören und wollte wissen, was mir sein Schweigen wert ist. Ich lösche seine Leads, habe ich gesagt. Er hob beide Hände. Später grüßte er mich, aus drei Metern Entfernung."] 
            },
            { 
                t: "Ihm einen alten Donut geben", 
                rem: "donut",
                rep: { "Markus": 5 },
                m: 5, l: 5, a: -5, b: -5, 
                r: "Markus nimmt den Donut. 'Bestechung? Akzeptiert.' Er beißt rein und geht.",
                d: ["Ein alter Donut", "Markus hat gesehen, wie ich {since} beim Pflichtvideo geschlafen habe. Er wollte etwas für sein Schweigen, und ich hatte noch einen Donut. Er war von neulich. Er hat zweimal ansetzen müssen, bis er durch war."] 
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
                r: "Du brüllst 'SANITÄTER!' und wählst die 112. Plötzlich setzt sich Chantal genervt auf. 'Spinnst du?! Das ist 'Agile Floor Pilates'! Du ruinierst unseren Flow!' Peinlich.",
                d: ["SANITÄTER!", "Im Marketing lagen sie auf dem Boden und zuckten, und ich habe den Notarzt gerufen. Es war 'Agile Floor Pilates'. Chantal setzte sich auf. Die Frau von der 112 war noch dran und wollte wissen, ob alle atmen, und ich sagte: 'Sehr sogar.'"] 
            },
            { 
                t: "Sich fasziniert dazulegen", 
                next: "path_workout_join", 
                m: 90, l: 35, a: -15, b: 10, 
                r: "Du legst dich einfach dazu. 90 Minuten lang zuckst und dehnst du dich unproduktiv auf dem Teppichboden. Es ist bizarr, die Zeit rast vorbei, aber dein Rücken knackt befreiend.",
                d: ["Dazugelegt", "Die halbe Marketing-Abteilung lag stöhnend auf dem Teppich, und ich habe mich einfach dazugelegt. Neunzig Minuten. Mein Rücken hat geknackt, so laut, dass alle anhielten und klatschten."] 
            },
            { 
                t: "Schokolade essen & zuschauen", 
                rem: "chocolate",
                next: "path_workout_watch", 
                m: 30, l: 15, a: -10, b: 0, 
                r: "Du lehnst dich an den Türrahmen, beißt in deine Schokolade und guckst dir das absurde Spektakel 30 Minuten lang in aller Ruhe wie eine Doku an.",
                d: ["Wie eine Doku", "Im ersten Stock wand sich das Marketing auf dem Fußboden. Ich stand im Türrahmen, mit Schokolade, eine halbe Stunde lang. Nach einer Weile habe ich leise dazu gesprochen, so wie der Mann in den Tierfilmen."] 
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
                r: "Du machst gute Miene zum bösen Spiel und lachst mit. Das nimmt dem Witz die Schärfe. Die Leute respektieren, dass du über dich selbst lachen kannst.",
                d: ["Zehntausend Aufrufe", "Von meinem Tanz {since} gibt es ein Bild, das sich bewegt, man sieht vor allem das Gesicht danach. Zehntausend haben es gesehen. Ich habe mitgelacht. Dann hat der Kollege mir gezeigt, dass man es auch rückwärts abspielen kann."] 
            },
            { 
                t: "Böse anstarren und weggehen", 
                m: 5, l: 0, a: 15, b: 0, 
                r: "Du zeigst ihm den Mittelfinger und gehst. Die Leute lachen jetzt hinter deinem Rücken. Du kochst vor Wut.",
                d: ["Mittelfinger", "Ein Kollege aus dem Vertrieb nennt mich den Flucht-Tänzer, wegen des Moonwalks. Ich habe ihm den Finger gezeigt und bin gegangen. Rückwärts, leider, ich hatte mich schon weggedreht. Das hat auch jemand gefilmt."] 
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
                r: "Du stößt Chantal weg und flüchtest zurück an die echte Arbeit. Du hast einen epischen Karriere-Boost weggeworfen.",
                d: ["Lass mich in Ruhe", "Chantal sprang mir im Flur entgegen, mein Tanz {since} geht um die Welt. Ich soll in die PR. Nein. Ich habe sie zur Seite geschoben und bin zurück an die Tickets, und beim Tippen hat der eine Fuß noch gezuckt."] 
            },
            { 
                t: "Autogramme geben und PR-Termine absitzen", 
                rep: { "Chantal": 20, "Dr. Wichtig": 15 },
                m: 60, l: 20, a: -15, b: -10, 
                r: "Du wirst zum Maskottchen. Du verbringst eine geschlagene Stunde damit, in Kameras zu winken und Selfies zu machen. Eine riesige Zeitverschwendung, aber dein Ego und der Chef lieben es.",
                d: ["Selfies", "Eine Stunde lang in Kameras gewinkt, die Investoren mögen, wie ich tanze. Ich habe auch Autogramme gegeben. Drei Stück. Eins davon auf einen Lieferschein, der Mann braucht ihn jetzt zurück."] 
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
                r: "Du versuchst, es zu erklären. Chantal nickt langsam. 'Klar... 'festgesteckt'. Sehr kreativ, Müller.' Niemand glaubt dir. Dein Ruf ist angeschlagen.",
                d: ["Er steckte nur fest", "Am Wasserspender erzählt Chantal, was Frau Elster {since} im Serverraum gesehen haben will, mich und Kevin, auf dem Boden. Er steckte fest, habe ich gesagt. 'Klar.' Sie hat dabei mit den Fingern Häkchen in die Luft gemacht."] 
            },
            { 
                t: "Dem Fluchtreflex nachgeben", 
                m: 5, l: 5, a: 10, b: 15, 
                r: "Du drehst dich um und flüchtest. Das wirkt natürlich wie ein Schuldeingeständnis. Die Gerüchteküche explodiert jetzt richtig.",
                d: ["Umgedreht", "Chantal sprach am Wasserspender über Kevin und mich, und als sie mich sah, hörte sie auf. Ich habe mich umgedreht und bin gegangen, zu schnell. Mein Becher war noch voll. Man kann jetzt sehen, wohin ich gelaufen bin."] 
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
                r: "'Versuch's, Kleiner!' Kevin rennt tatsächlich zum Chef. Du darfst das Foto behalten, kriegst aber später Ärger wegen 'Machtmissbrauch'.",
                d: ["Mach doch", "Kevin will, dass ich das Foto lösche, das ich {since} von ihm gemacht habe, sonst geht er zum Chef. Mach doch, habe ich gesagt. Er ist wirklich gegangen. Ich habe seine Schritte gezählt, er lief, und die Tür vom Chef ging sofort auf."] 
            },
            { 
                t: "Kapitulieren und das Foto löschen", 
                rep: { "Kevin": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du drückst auf 'Löschen'. Kevin nickt cool. 'Gute Wahl, Boomer.' Der Azubi hat dich gerade dominiert.",
                d: ["Gute Wahl, Boomer", "Das Foto von Kevin gelöscht, er hatte etwas gegen mich in der Hand, es ging um eine Tastatur und eine Zahnbürste. Er hat genickt wie in einem Film. Dann ist er gegen die Glastür gelaufen, das hätte ich gern fotografiert."] 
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
                r: "Sicher ist sicher! Du entsicherst den Hebel und hüllst den Toaster (und den halben Schreibtisch) in eine dicke, weiße Schneelandschaft aus CO2-Pulver. Das hat extrem gutgetan!",
                d: ["Winter in 312", "In Büro 312 rauchte ein Toaster, der Feuerlöscher stand daneben, und keiner war da. Sicher ist sicher. Ich habe gedrückt, bis er leer war. Es ist jetzt alles weiß, auch die Familienfotos, sie sehen aus wie beim Skifahren."] 
            },
            { 
                t: "Vorschriftsmäßig an den Haken hängen", 
                next: "path_sq_ext_order", 
                m: 10, l: -10, a: 5, b: -10, 
                r: "Ordnung muss sein! Du trägst das schwere Gerät auf den Flur und hängst es akkurat an die rote Halterung zurück. Du bist der unbesungene Held der Arbeitssicherheit.",
                d: ["An den Haken", "Einen Feuerlöscher aus Büro 312 getragen und wieder an seine Halterung gehängt, neben ihm hatte ein Toaster gebrannt. Ich habe das Etikett nach vorn gedreht. Dann bin ich drei Schritte zurück und habe es mir angesehen."] 
            },
            { 
                t: "Unauffällig den Feuerlöscher einstecken", 
                loot: "fire_ext", 
                next: "path_sq_ext_loot", 
                m: 5, l: -5, a: -5, b: 0, 
                r: "Man weiß nie, wann man das Ding mal braucht. Du lässt die rote Flasche unauffällig in deinem Rucksack verschwinden. Lieber schnell weg hier, bevor dich noch jemand entdeckt.",
                d: ["Die rote Flasche", "Im leeren Büro 312 stand ein Feuerlöscher neben einem verkohlten Toaster, und ich habe ihn in den Rucksack gesteckt. Oben schaut der Schlauch heraus. Auf der Treppe hat mich jemand gefragt, ob ich tauchen gehe."] 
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
                r: "Kevin reißt die Augen auf. 'GPS?! Oh Gott, HR weiß genau, dass er zuletzt bei mir war!' Er vergisst die Suche sofort und sprintet los, um sich ein wasserdichtes Alibi für die Tatzeit zu überlegen. Du grinst in dich hinein.",
                d: ["GPS", "Kevin sucht den Feuerlöscher aus 312, er hat dort heimlich Käsetoast gemacht. Die neuen haben GPS, habe ich gesagt. Er rannte los, sich ein Alibi suchen. Der Löscher stand hinter meinem Stuhl, unter der Jacke, und hat ein bisschen gezischt."] 
            },
            { 
                t: "'Egon hat ihn schon mitgenommen.'", 
                rep: { "Kevin": -5 },
                m: 5, l: 5, a: 0, b: 10, 
                r: "Kevin wird kreidebleich. 'Oh mein Gott. Ich bin tot. Egon wird mich im Heizungskeller einmauern!' Er rennt weinend weg. Du hast deine Ruhe und dein neues Werkzeug ist sicher.",
                d: ["Im Heizungskeller", "Kevin gesagt, dass Egon den Löscher schon hat, den ich {since} eingesteckt habe. Er wurde weiß. Egon werde ihn einmauern. Er hat mir sein Ladekabel vermacht und die Kopfhörer Lena."] 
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
                r: "Du stellst dich neben ihn und schüttelst theatralisch den Kopf. 'Egon, Sie haben mein volles Mitleid. Richtig asozial.' Egon nickt brummend. Tarnung ist alles.",
                d: ["Diese Vandalen", "Egon tobt, in 312 liegen zehn Kilo Pulver auf dem Teppich, die habe ich dort {since} verteilt. Unfassbar, habe ich gesagt und den Kopf geschüttelt. Dabei rieselte es ein wenig. Er dachte, das sind Schuppen, und hat weggesehen."] 
            },
            { 
                t: "Panisch die Kameraaufnahmen löschen", 
                req: "admin_pw",
                m: 15, l: -5, a: 10, b: -20, 
                r: "Du loggst dich schnell mit deinen Root-Rechten ins System ein und löschst die Video-Files von vorhin. Egon findet nichts. Du hast einen Herzinfarkt knapp überlebt.",
                d: ["Die Kameras", "Die Aufnahmen von Büro 312 gelöscht, bevor Egon sie sehen konnte, er suchte den mit dem Löschpulver. Vorher habe ich sie mir einmal angeschaut. Ich habe dabei gelacht, man sieht es sehr deutlich."] 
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
                r: "Du argumentierst, dass du nur die physische Rückführung übernommen hast. Er seufzt. 'Immer diese Ausreden in der IT. Ich muss einen Wartungsauftrag schreiben.' Nervig.",
                d: ["Nicht der Hausmeister", "Der Mann vom Brandschutz sagt, am Löscher, den ich {since} so ordentlich aufgehängt habe, ist das Siegel gebrochen. Ich habe ihn nur getragen. Er hat 'Ausrede' auf sein Klemmbrett geschrieben und dahinter eine Zahl. Ich glaube, er zählt sie."] 
            },
            { 
                t: "Kevin die Schuld geben", 
                rep: { "Kevin": -15 },
                m: 5, l: 5, a: 0, b: 5, 
                r: "'Das war Kevins Toaster-Brand!', verrätst du eiskalt. Der Prüfer stürmt sofort los, um den Azubi zur Schnecke zu machen. Du hast nach Vorschrift gehandelt.",
                d: ["Kevins Toaster", "Dem Brandschutzbeauftragten verraten, dass Kevin in 312 getoastet hat, der Löscher war halb leer. Er rannte sofort los. Er hatte sein Klemmbrett vergessen. Ich habe es ihm nachgetragen, da stand als Nächstes mein Name."] 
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
                d: ["Die Uhr stempelt allein", "Eine Gruppe namens Schatten-IT hat mir ein Skript geschickt, und ich habe es auf dem Mainframe gestartet. Das System arbeitet jetzt für mich. Ich habe dagesessen, die Hände im Schoß, und bekam eine Überstunde."], 
                m: 10, l: 30, a: -10, b: 20 
            }, 
            "chicken": { 
                txt: "Admn_Rogue: 'Feigling.' [System: Chat beendet] Du hast im letzten Moment kalte Füße bekommen. Nichts passiert, aber dein Gewissen ist rein.",
                d: ["Feigling", "Fast hätte ich bei der Schatten-IT mitgemacht, sie wollen die Zeiterfassung fälschen. Das Passwort war 1234. Da bin ich ausgestiegen. 'Feigling', schrieb jemand, der sich Admn_Rogue nennt und seinen eigenen Namen nicht buchstabieren kann."], 
                m: 2, l: 0, a: 5, b: 0 
            }, 
            "kicked": { 
                txt: "[System: Du wurdest aus der Gruppe entfernt] Die Schatten-IT operiert jetzt ohne dich. Das ist zwar langweilig, aber dafür verlierst du deinen Job heute nicht.",
                d: ["Aus der Gruppe entfernt", "Die Schatten-IT manipuliert heute die Zeiterfassung, ohne mich, sie haben mich hinausgeworfen. Langweiler. Ich habe trotzdem zweimal nachgesehen, ob meine Uhr richtig geht."], 
                m: 2, l: -5, a: 0, b: -5 
            }, 
            "deal_pw": { 
                txt: "[Datei empfangen: keys.txt] Du hast das Root-Passwort! Ein extrem mächtiges Werkzeug. Die Manipulation läuft im Hintergrund und du schiebst jetzt ganz entspannt eine ruhige Kugel.",
                d: ["keys.txt", "Für ein bisschen Mitmachen bei der Schatten-IT das Root-Passwort bekommen. Es lag in einer Textdatei. Ich bin jetzt der Gott des Netzwerks und habe als Erstes die Schriftart im Speiseplan geändert."], 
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
                d: ["Kein iPhone 50", "Ich habe ein iPhone 50 gewonnen, das schrieb mir ein InfoService mit russischer Adresse. Gelöscht. Wir haben hier gerade erst das elfer, und das hat der Chef."], 
                m: 2, l: -5, a: 0, b: 0 
            }, 
            "virus_fail": { 
                txt: "[System: Download erfolgreich abgebrochen] Das war verdammt knapp. Dein Puls schlägt dir bis zum Hals.",
                d: ["Bei 99 Prozent", "Auf einen Link getippt, weil ich ein Handy gewonnen hatte. Er lud ein Rootkit. Bei 99 Prozent habe ich das X getroffen, beim vierten Versuch, es war sehr klein. Ich hatte danach einen Abdruck vom Handy in der Hand."], 
                m: 2, l: 0, a: 10, b: 0 
            }, 
            "virus_doom": { 
                txt: "[System: VIRUS AKTIV] Dein Handy spielt plötzlich extrem lauten Techno-Schlager auf maximaler Lautstärke ab. Der Chef guckt schon warnend in deine Richtung!",
                d: ["Techno-Schlager", "Abgewartet, ob es wirklich ein neues Telefon gibt. Es gab einen Virus. Mein Handy spielt Techno-Schlager, sehr laut, und ich konnte es nicht ausmachen. Der Chef hat herübergesehen, mit dem Fuß war er aber im Takt."], 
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
                d: ["Allein, aber sicher", "Eine Lisa, fünfzehn Meter entfernt, wollte einen Kaffee mit mir trinken. Ich habe das Match aufgelöst, es konnte HR sein. Danach habe ich fünfzehn Meter abgeschritten, in jede Richtung. Bei zweien ist eine Wand."],  
                m: 2, l: -5, a: 0, b: 0  
            }, 
            "go_date": {  
                txt: "[Gerät gesperrt] Das Date in der Lobby lief super! Ihr habt 20 Minuten lang über Drucker gelästert. Sie hat sogar deinen Witz über IPv6 verstanden (glaubst du zumindest).",
                d: ["IPv6", "Kaffee in der Lobby, mit Lisa aus dem Marketing, sie hat mich am Karohemd erkannt. Zwanzig Minuten über Drucker. Ich habe meinen Witz über IPv6 erzählt, und sie hat gelacht, vielleicht auch wegen des Milchschaums an meiner Nase."],  
                m: 20, l: 20, a: -20, b: 0, 
                next: "lisa_contact" 
            }, 
            "ghost": {  
                txt: "[System: Match aufgelöst] Du hast pure Panik bekommen und dich auf dem Klo versteckt. Später siehst du sie traurig allein am Automaten stehen. Dein Selbstwertgefühl ist im Keller.",
                d: ["Panik auf Kabine 2", "Mich mit Lisa verabredet und dann das Match gelöscht, aus Panik. Ich war auf dem Klo, eine Viertelstunde. Danach stand sie noch am Automaten, mit zwei Bechern. Einen hat sie dann in die Pflanze gegossen."],  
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
                d: ["Rund um die Uhr", "Lisas Laptop macht komische Geräusche, und ich bin hinübergegangen, ohne Ticket. Es war der Lüfter. Ich bin ihr Held. Danach war ich noch viermal ihr Held, beim letzten Mal ging es um einen Reißverschluss."],  
                m: 10, l: -10, a: -15, b: 10  
            }, 
            "res_friendzone": {  
                txt: "[System: Lisa hat dich blockiert] Match aufgelöst. Dein professioneller Admin-Stolz ist intakt und du musst ihren verkeimten Laptop nicht reinigen.",
                d: ["Regeln sind Regeln", "Lisa wollte, dass ich privat nach ihrem Laptop sehe, und ich habe sie um ein Ticket gebeten. Da hat sie mich blockiert. Das Ticket kam dann doch noch, anonym, Priorität hoch, in das Feld für den Fehler hat sie 'Du' geschrieben."],  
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
                d: ["Der externe Auditor", "Der SUV, den ich {since} mit Tape verziert habe, gehört gar nicht dem Chef, sondern dem Auditor. Er hat mich auf einen Kaffee eingeladen. Tiefster Respekt. Er kommt immer noch nicht hinein und ist auf der Beifahrerseite ausgestiegen, durch das Fenster."], 
                m: 10, l: 0, a: -15, b: -10 
            }, 
            "end_fear": { 
                txt: "Die SMS bleibt unbeantwortet. Du schwitzt vor Angst vor Konsequenzen. Du hast die Chance auf einen echt mächtigen Verbündeten vertan.",
                d: ["Unter dem Tisch", "Der Auditor schrieb, er suche den, der sein Auto zugeklebt hat. Ich habe nicht geantwortet, ich saß unter dem Tisch. Es klang freundlich. 'Das Tape hält echt verdammt gut', schrieb er noch, und da habe ich im Dunkeln genickt."], 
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
                d: ["In der Flugschneise", "Der Chef kam nicht vom Parkplatz, mein Corsa stand davor, und er musste zum Golf. Ich bin gerannt. Beim Umparken ist er mir ausgegangen, zweimal. Der Chef stand daneben und hat mit den Armen Zeichen gemacht wie am Flughafen."], 
                rep: { "Dr. Wichtig": 2 },	
                m: 15, l: -10, a: -5, b: 5 
            }, 
            "end_ignore": { 
                txt: "Das war ein teures Taxi für den Golfclub. Der Chef ist stinksauer auf dich, aber dein inneres Karma-Konto feiert ein Fest, und angestrengt hast du dich dafür kein bisschen.",
                d: ["Klingt teuer", "Den Corsa habe ich {since} vor den SUV vom Chef gestellt, und er schrieb mir, ich soll ihn bewegen. Ich habe das Handy umgedreht. Durch das Fenster sah ich dann ein Taxi und eine Golftasche, die nicht in den Kofferraum passte."], 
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
            "res_loyal": { txt: "'Wow. Stockholm-Syndrom? Okay, bye.' *Klick*", d: ["Stockholm", "Eine Elena von TechHunt wollte mich abwerben, mit sanfter Stimme. Ich sterbe hier lieber loyal, habe ich gesagt. Ob das das Stockholm-Syndrom ist. Ich war noch nie in Stockholm. Sie hatte schon aufgelegt."], m: 5, l: 0, a: 5, b: 0 }, 
            "res_listen": { txt: "Sie legt auf. Du fühlst dich beobachtet.", d: ["Mehr Hebelwirkung", "Am Telefon war eine Elena von TechHunt, sie sucht Leute, die mit Informationen flexibel sind. Ich bin flexibel. Sie meldet sich, wenn ich Hebelwirkung habe. Ich habe danach alle Schubladen durchgesehen und eine Zange gefunden."], m: 5, l: 0, a: 0, b: 5, next: "sq_headhunter_2_active" } 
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
                d: ["Beraterhonorar", "Der Headhunterin Namen von der Schwarzen Liste vorgelesen, und jetzt bin ich ein Spion, mit Honorar. Dabei bin ich hier geblieben. Ich habe mir einen anderen Gang angewöhnt, langsamer. Kevin hat gefragt, ob ich mir den Fuß verstaucht habe."], 
                m: 15, l: 10, a: -20, b: 5
            },
            "res_fail": { 
                txt: "Die Headhunterin meldet sich nie wieder. Klassisches Ghosting. Dein Standard-Lebenslauf war ihr wohl nicht 'disruptiv' genug.",
                d: ["Nicht disruptiv genug", "Elena hat sich wieder gemeldet, und ich habe meinen Lebenslauf erzählt, Teamplayer, Synergien. Sie hat gegähnt, ganz leise. Man hört das. Sie meldet sich. Ich habe das Handy noch bis zum Feierabend auf dem Tisch liegen gehabt, mit dem Bildschirm nach oben."], 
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
                d: ["Ein Bitcoin pro Satz", "Jemand ohne Namen bot mir einen Bitcoin für jeden Datensatz, den ich ihm gebe. Ich habe das Fenster geschlossen. Dann habe ich ausgerechnet, wie viele Datensätze wir haben, nur so, auf einem Zettel, und den habe ich gegessen."], 
                m: 2, l: 0, a: 0, b: -10 
            }, 
            "chicken": { 
                txt: "[System: Tor-Identität erneuert] Du machst im letzten Moment einen Rückzieher. Das war verdammt knapp, aber besser so. Finger weg vom Darknet.",
                d: ["Eine Nummer zu groß", "Fast hätte ich im Darknet die Kundendatenbank verkauft. Der Finger war schon da. Dann kam mir ein Kunde in den Sinn, Herr Brömmel, er schickt jedes Jahr einen Kalender mit Dampfloks. Ich bin raus."], 
                m: 2, l: 0, a: 5, b: 0 
            }, 
            "crime": { 
                txt: "[Upload 100% - 1 BTC empfangen] Du hast es wirklich getan. Du bist plötzlich extrem reich! Aber die Paranoia kickt sofort rein. Jeder Blick des Chefs wirkt jetzt wie ein Verhör.",
                d: ["Upload 100 Prozent", "Die Kundendatenbank hochgeladen und einen Bitcoin bekommen. Ich bin reich. Der Chef hat gefragt, ob alles in Ordnung ist, und ich habe gesagt: 'Warum?' Er hat dann auch Holger gefragt, das hat mich etwas beruhigt."], 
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
            "wipe": { txt: "Bernd: 'Du bist mein Gott! Danke!' Die Mail ist spurlos gelöscht. Das Risiko war hoch, aber du hast einen gewaltigen Gefallen gut.", d: ["Spurlos gelöscht", "Bernd hat einem Kunden unsere echte Marge geschickt, und ich habe die Mail vom Server geholt, bevor er sie öffnen konnte. Ich sei sein Gott. Er schuldet mir etwas. Ich kenne die Marge jetzt auch und trinke seither weniger Kaffee, aus Mitgefühl mit dem Kunden."], m: 10, l: 0, a: -15, b: 15 }, 
            "deny": { txt: "Bernd: 'Danke für gar nichts... 🖕' Bernd wird kurz darauf ins Chefbüro zitiert. Dein Gewissen ist rein, aber Bernd hasst dich jetzt.", d: ["Danke für gar nichts", "Bernd wollte, dass ich eine Mail verschwinden lasse, er hat die Kalkulation an den Kunden geschickt. Nein. Kurz darauf saß er beim Chef. Man hörte nur den Chef, und dazwischen eine Pause in der Länge von Bernd."], m: 2, l: 0, a: 10, b: -5 }, 
            "cash": { txt: "Bernd: 'Geld liegt gleich unter deiner Tastatur!' Die Mail ist weg. Ein lukrativer Tag, solange die Compliance-Abteilung nicht reinschaut.", d: ["Fünfzig unter der Tastatur", "Für fünfzig Euro eine Mail von Bernd gelöscht, mit unserer Marge darin. Das Geld lag unter der Tastatur. Das E klemmte davon, und ich wusste erst nicht, warum, und dann wurde ich rot."], m: 10, l: 5, a: -20, b: 25 } 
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
            "pull_plug": { txt: "Sie hat den Stecker gezogen. PC aus. Geld sicher. Du bist ein guter Sohn/Tochter.", d: ["Stecker raus", "Mama hatte einen netten Mann am Telefon, er wollte fünfhundert Euro für Microsoft. Ich habe ihr gesagt, sie soll den Stecker ziehen. Hat sie. Es war der vom Kühlschrank, und dann hat sie auch noch den richtigen gefunden."], m: 5, l: -5, a: 5, b: 0 },
            "warn": { txt: "Zu spät. Sie sucht schon die TAN-Liste. Das gibt ein langes Telefonat heute Abend.", d: ["Die TAN-Liste", "Mama gesagt, dass sie dem Mann von Microsoft nichts überweisen soll. Sie suchte da schon die TAN-Liste. Er sei sehr geduldig mit ihr gewesen, viel geduldiger als ich. Ich muss heute Abend lange telefonieren."], m: 10, l: 0, a: 20, b: 0 },
            "ignore": { txt: "Du ignorierst es. Dein Erbe ist gerade um 500€ geschrumpft.", d: ["Ein rotes Fenster", "Mama schrieb, ein rotes Fenster will fünfhundert Euro von ihr, und ob das wichtig ist. Ich hatte keine Zeit. Jetzt ist es überwiesen. Sie hat auch eine Quittung bekommen und möchte wissen, wo man die abheftet."], m: 2, l: 5, a: 0, b: 0 },
            "bsi": { txt: "Der Betrüger hat sofort aufgelegt! Mama hält dich für einen Geheimagenten.", d: ["Mein Sohn ist beim BSI", "Mama hat einem Betrüger ausgerichtet, dass ihr Sohn beim BSI ist, das war meine Idee. Er hat aufgelegt. Jetzt glaubt sie es auch. Sie hat gefragt, ob sie das den Nachbarn sagen darf, und die Nachbarin war schon im Raum."], m: 5, l: 0, a: -10, b: 5 }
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
            "boring": { txt: "Unbekannt: 'Oh, sorry man.' Du hast deine Ruhe. Kein Drama, keine Story.", d: ["Falsche Nummer", "Jemand wollte sich mit mir am Bahnhof treffen, wegen Zeug. Falsche Nummer, habe ich geschrieben. Er hat sich entschuldigt. Mehr war nicht, aber ich habe mir trotzdem den Bahnhof vorgestellt, ziemlich lange."], m: 2, l: 0, a: 0, b: 0 }, 
            "confused": { txt: "Unbekannt: 'Shit, Bullen?! Bin weg!' Er schreibt nicht mehr. Ein voller Erfolg für die IT-Abteilung.", d: ["Port 420", "Ein Unbekannter hat mich nach Gras gefragt, und ich habe gesagt, die Firewall blockiert Port 420. Er hielt mich für die Polizei. Holger hat es gelesen und wollte den Witz erklärt haben. Ich bin seitdem nicht mehr sicher, ob es einer ist."], m: 3, l: 5, a: -10, b: 0 }, 
            "block": { txt: "Unbekannt: 'Fuck, lass mich in Ruhe!' Du hast ihn in Panik versetzt und die Nummer blockiert. Gutes Gefühl.", d: ["Ich tracke deine IP", "'Zugriff verweigert', habe ich einem Fremden geschrieben, der bei mir Stoff kaufen wollte. Er wollte herkommen. Da habe ich seine IP-Adresse erwähnt. Er hat geschrieben, ich soll ihn in Ruhe lassen, dabei hatte er angefangen."], m: 2, l: 0, a: 5, b: 0 } 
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
                d: ["Fliegt gut", "Meine alte Grafikkarte steht bei den Kleinanzeigen, und einer bietet einen Teppich. Den Nutzer Kuseng88 gibt es für mich nicht mehr. Mein Ohr war danach heiß, dabei hatte ich gar nicht telefoniert."],  
                m: 2, l: 5, a: 10, b: 0 
            }, 
            "bad_deal": {  
                txt: "Kuseng88: 'Bin in 5 Min da Chef!' Du hast jetzt 10€ und ein kaputtes Handy mehr. Immerhin ist die Grafikkarte weg.",
                d: ["Zehn Euro und ein Galaxy", "Die Grafikkarte ist weg. Kuseng88 hat zehn Euro gebracht und ein Handy mit gesprungenem Display. Wenn man es einschaltet, sieht man eine Katze, durch die Risse sind es ungefähr vierzig."],  
                m: 5, l: 5, a: 0, b: 5  
            }, 
            "res_refuse": {  
                txt: "[Gelesen] Er liest die Nachricht, schreibt aber nicht zurück. Die Wut köchelt leicht.",
                d: ["Gelesen", "Zehn Euro und ein kaputtes Handy für meine Grafikkarte, das hat mir Kuseng88 angeboten. Nein. Er hat es gelesen und schweigt. Ich habe alle zehn Minuten nachgesehen, ob er schreibt, damit ich noch einmal nein sagen kann."],  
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
                d: ["Vier Euro", "Kuseng88 bietet jetzt vier Euro für die Karte, {since} waren es noch zehn, und ich soll ihm den Bus zahlen. Ich habe ihn blockiert. Das Handy ist mir dabei aus der Hand gesprungen, es lag dann in Holgers Müsli."],  
                m: 5, l: 5, a: 15, b: 5 
            }, 
            "sad_deal": {  
                txt: "Kuseng88: 'Bin unterwegs!' Er kommt zur Lobby, drückt dir 3,50€ in die Hand ('Hab nicht passend') und verschwindet. Du fühlst dich leer.",
                d: ["Hab nicht passend", "Die Grafikkarte für dreieinhalb Euro verkauft, abgemacht waren vier. Er hatte es nicht passend. Er stand in der Lobby, sehr höflich, und hat die Karte in einen Brotbeutel gesteckt und den oben umgeschlagen."],  
                m: 5, l: 5, a: 10, b: 5 
            }, 
            "troll_fail": {  
                txt: "Kuseng88: 'Katze ist weg. Hab gegen Teppich getauscht. Also 4 Euro?' Du gibst auf. Er kommt vorbei, zahlt 3,50€ und geht.",
                d: ["Die Katze ist weg", "Für die Grafikkarte wollte ich diesmal die Katze dazu, aber die hat Kuseng88 schon gegen einen Teppich getauscht. Dann eben Geld. Dreieinhalb Euro. Auf seiner Jacke waren noch Haare, orange."],  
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
                d: ["Bei 85 Grad", "Der Pager schrie, DB_MASTER war bei 85 Grad, und ich habe ihn heruntergefahren. Er lebt. Jetzt geht oben nichts mehr. Der Chef rief es über den Flur, und ich habe zurückgerufen, dass er dafür lebt."], 
                m: 5, l: -10, a: 0, b: 10 
            }, 
            "fan_success": { 
                txt: "SYSTEM-BOT: Boost aktiv. Temperatur sinkt. Der Lüfter heult mit der Lautstärke eines startenden Flugzeugs auf. Man hört es bis in den Flur, aber der Server ist gerettet!",
                d: ["Startendes Flugzeug", "Einen kaputten Lüfter auf hundert Prozent gezwungen, der Server kochte. Es hat geklappt. Man hört ihn bis in den Flur. Im Meetingraum haben sie sich angeschnallt, habe ich gesagt, und keiner hat es verstanden, bei dem Lärm."], 
                m: 5, l: -5, a: -5, b: -10 
            }, 
            "ignore": { 
                txt: "SYSTEM-BOT: Alarme für 24 Stunden stummgeschaltet. Zehn Minuten später verlierst du die Verbindung komplett. Der Rauchmelder im Serverraum geht an. Das war eine sehr schlechte Idee.",
                d: ["Stummgeschaltet", "Der Pager meldete 85 Grad bei DB_MASTER, und ich habe ihn für 24 Stunden stummgeschaltet. Nach zehn Minuten war die Verbindung weg. Dann meldete sich der Rauchmelder. Den kann man nicht stummschalten, ich habe es versucht, mit einem Besen."], 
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
                d: ["Rüdiger, zwei Stunden", "Frau Elster saß in der Quartalsprüfung, und ihr Kater bekam nichts, der Futternapf meldete 404. Ich habe ihn aus der Ferne neu gestartet. Auf der Kamera sah man eine Schnauze, sehr nah. Dann nur noch Fell."], 
                rep: { "Frau Elster": 5 },
                m: 10, l: 0, a: 10, b: 0, 
                next: "path_elster_happy" 
            }, 
            "deny_cat": { 
                txt: "[Gelesen] Sie antwortet nicht mehr. Das Schweigen ist ohrenbetäubend. Du hast deinen vertraglichen Stolz bewahrt, aber Frau Elster wird das niemals vergessen.",
                d: ["Kein Katzensitter", "Frau Elster wollte, dass ich ihren Fressnapf repariere, über das Internet, für einen Kater. Ich bin Firmen-Admin. Sie hat es gelesen und nichts geantwortet. Im Aufzug standen wir später nebeneinander, vier Stockwerke, und sie hat auf die Zahlen gesehen."], 
                rep: { "Frau Elster": -2 },
                m: 2, l: 5, a: 0, b: 0, 
                next: "path_elster_angry" 
            }, 
            "troll_cat": { 
                txt: "[System: Kommando 'All you can eat' gesendet] Rüdiger bekommt gerade die gesamten 5 Kilo Trockenfutter auf einmal serviert. Das wird Folgen haben, aber du grinst dir eins.",
                d: ["All you can eat", "Bei Frau Elster zu Hause steht ein Futterautomat mit Netzanschluss, ich sollte ihn neu starten. Ich habe ihn auf Dauerfeuer gestellt. Fünf Kilo. Auf dem Bild sah man noch eine Weile zwei Ohren, dann einen Hügel."], 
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
                d: ["Spirituell gereinigt", "Die Bowl ist gekommen, die ich {since} bestellt habe. Drei Blätter Spinat und etwas für Vögel. 18,50 Euro. Mein Magen hat so laut geknurrt, dass Björn seinen Satz abgebrochen und mich gefragt hat, ob ich einen Einwand habe."], 
                rep: { "Chantal": 5 },	
                m: 20, l: 0, a: 10, b: 0 
            },
            "secret_kebab": { 
                txt: "Du schleichst dich raus und holst dir einen Döner. Beste Entscheidung des Tages. Aber Chantal hat dich gesehen.",
                d: ["Namaste, mit allem", "Statt der Buddha-Bowl einen Döner gegessen, heimlich, hinter dem Haus. Chantal hat mich gesehen. Sie stand am Fenster mit ihrem Spinat, und wir haben uns angeschaut, bis mir die Soße in den Ärmel lief."], 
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
            "delete": { txt: "[System: Absender in Spam verschoben] Weg damit. Wer fällt heute noch auf sowas rein? Du widmest dich wieder deiner echten Arbeit.", d: ["Kein Prinz", "Prinz Abubakar hat 25 Millionen und braucht einen Freund. Ich habe ihn in den Spam geschoben. Er hatte sich viel Mühe mit den Großbuchstaben gegeben. Danach habe ich ein Ticket über ein klemmendes Rollo geschlossen."], m: 2, l: 0, a: 0, b: 0 }, 
            "chicken": { txt: "[System: Chat beendet] Du brichst den Kontakt ab. Sauberer Schnitt. Irgendwo auf der Welt ist ein Prinz jetzt sehr enttäuscht von dir.", d: ["Ein enttäuschter Prinz", "Einem Prinzen zugesagt und dann doch wieder ab, als er meine IBAN wollte. Mir reicht mein Gehalt, habe ich geschrieben. Ich habe es noch einmal gelesen. Dann habe ich es Holger vorgelesen, und er musste sich setzen."], m: 2, l: 0, a: 0, b: 0 }, 
            "send_iban": { txt: "[Nachricht gelesen...] PING! Dein Handy vibriert fast vom Tisch. Banking-App: 'Eingang: +7.500.000,00 USD'. ... Moment. Es hat wirklich geklappt?! Du bist reich! Warum haben dich alle immer davor gewarnt?", d: ["7.500.000,00", "Einem Prinzen aus dem Internet meine IBAN geschickt. Er hat überwiesen. Siebeneinhalb Millionen, in Dollar. Ich habe auf den Bildschirm geatmet und ihn abgewischt, die Nullen blieben, und dann bin ich in die Kantine gegangen und habe einen zweiten Pudding genommen."], m: 5, l: 100, a: -100, b: 0, loot: "black_card", next: "prince_active" } 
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
            "block": { txt: "[System: Kontakt blockiert] Deine Timeline ist wieder sicher vor 'passiven Einkommen' und Löwen-Emojis. Frieden.", d: ["Keine Löwen mehr", "Kai aus dem Verkauf wollte mich finanziell befreien, mit einer Münze, auf der ein Hund ist. Ich habe ihn blockiert. Es ist jetzt sehr ruhig auf dem Handy. Er sitzt zwei Räume weiter, und ich habe ihn durch die Wand 'Lambo' sagen hören."], m: 2, l: 0, a: -5, b: 0 }, 
            "loss": { txt: "[System: 500€ via PayPal gesendet] Sekunden später verschwindet Kais Profilbild. Deine nächste Nachricht hat nur noch einen grauen Haken. Willkommen in der Realität.", d: ["Ein grauer Haken", "Fünfhundert Euro an Kai geschickt, für ElonDogeMoonCoin. Sekunden später war sein Bild weg. Ich habe ihm geschrieben, ein Haken, grau. Dann bin ich in sein Büro gegangen, da war es auch leer, der Stuhl drehte sich noch."], m: 5, l: 0, a: 50, b: 0 }, 
            "funny": { txt: "Kai: 'Dir fehlt einfach das Sieger-Mindset! Bleib halt arm!' [System: Du wurdest blockiert] Du lachst Tränen.", d: ["Monopoly-Geld", "Kai wollte fünfhundert Euro für den Lambo, und ich habe ihm ein Foto geschickt, fünf Scheine aus dem Monopoly. Mir fehle das Sieger-Mindset. Ich habe so gelacht, dass Holger mir auf den Rücken geschlagen hat, er dachte an eine Nuss."], m: 2, l: 5, a: -10, b: 0 } 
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
                d: ["Die IT-Opfer", "Chantal hat mich aus Versehen in eine Gruppe aufgenommen, in der es um mich geht, um den Hoodie. Ich bin leise ausgetreten. Den Hoodie hatte ich an. Er ist sehr weich, das stand dort nicht."],  
                m: 2, l: 0, a: 0, b: 0  
            }, 
            "fight": {  
                txt: "[System: Chantal hat die Gruppe gelöscht] Im Großraumbüro herrscht plötzlich Totenstille. Du spürst förmlich, wie Chantal am anderen Ende des Flurs panisch erstarrt.",
                d: ["Nur zur Info", "In einer Gruppe mitgelesen, die über meinen Hoodie lästert, und dann geschrieben, dass ich auch darin bin. Es wurde still im Großraumbüro. Irgendwo rollte ein Stift vom Tisch. Keiner hob ihn auf."],  
                m: 2, l: 0, a: 10, b: 5  
            }, 
            "scare": {  
                txt: "[System: Markus hat die Gruppe verlassen] [System: Chantal ist offline] Du lehnst dich zurück und genießt die pure Angst. Psychologische Kriegsführung gewonnen.",
                d: ["Das Auge sieht alles", "Markus und Chantal schrieben, ich schlafe zwischen den Kabeln, und dass man trotzdem nett zu mir sein muss. Ich habe ihnen ein brennendes Auge geschickt. Beide sofort offline. Markus hat mir danach die Tür aufgehalten, obwohl ich gar nicht hindurch wollte."],  
                m: 5, l: 5, a: -20, b: 0  
            }, 
            "snitch": {  
                txt: "[System: E-Mail erfolgreich gesendet] Chantal wird wenig später zum 'Feedback-Gespräch' zitiert. Rache serviert man am besten bürokratisch.",
                d: ["Bürokratisch serviert", "Einen Chat an HR weitergeleitet, in dem Chantal und Markus über mich reden. Sie musste zum 'Feedback-Gespräch'. Es dauerte lange. Sie kam mit einer Broschüre heraus, vorn sind zwei Hände drauf, die sich schütteln."],  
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
                d: ["Ohne Rezept", "Mama und Papa bekamen den Drucker nicht zum Laufen, für das Apfelkuchenrezept, und ich habe nicht geantwortet. Dann kam ein Foto. Der Kuchen war schwarz. Man sah am Rand Papas Hand, er hielt trotzdem den Daumen hoch."],  
                m: 2, l: 0, a: 10, b: 0  
            }, 
            "plug": {  
                txt: "Mama: 'Das Blinken ist weg! Der Drucker ist jetzt zwar ganz aus, aber Papa hat das Rezept einfach vom Monitor abgeschrieben. Du bist ein Genie!' Problem gelöst... irgendwie.",
                d: ["Vom Monitor abgeschrieben", "Mama gesagt, sie soll beim Drucker einfach den Stecker ziehen. Das Blinken ist weg! Papa hat das Rezept vom Bildschirm abgeschrieben, mit der Hand. Sie hat mir ein Foto geschickt, unten steht 'Seite 1 von 3'."],  
                m: 5, l: 5, a: 0, b: 0  
            }, 
            "good_son": {  
                txt: "[System: Anruf beendet (58:12)] Geschafft! Der Drucker rattert los. Mama ruft im Hintergrund: 'Es kommt Papier raus!' Du hast fast eine Stunde Arbeitszeit verloren, aber dein Karma-Konto strahlt.",
                d: ["58 Minuten", "Fast eine Stunde mit Mama und Papa telefoniert, wegen eines Druckers. Papa hatte am falschen Kabel gezogen, da ging der Toaster aus. Am Ende kam Papier heraus. Sie haben beide gejubelt, und im ganzen Büro hat man es gehört."],  
                m: 60, l: 20, a: -10, b: 10  
            }, 
            "bad_son": {  
                txt: "[System: Anruf beendet] Stille. Dann eine Textnachricht: 'Schon gut. Wir wollten dich nicht bei der wichtigen Arbeit stören. Haben dich trotzdem lieb.' Aua. Das sitzt tiefer als jeder Chef-Anschiss.",
                d: ["Haben dich trotzdem lieb", "Bei meinen Eltern roch es verbrannt, der Drucker ratterte, und ich habe aufgelegt. Dann schrieb Mama, sie wollten nicht stören. Ich habe die Nachricht dreimal gelesen und dabei auf den Rest von Holgers Apfelkuchen gesehen."],  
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
            "run": { txt: "[System: Du verlässt den Chat und rennst los] Du sprintest die Treppen runter und erwischst ihn gerade noch. Das Essen ist zwar lauwarm, aber immerhin da. Sport +1.", d: ["Hinter dem Nachbarhaus", "Mein Essen stand mit Murat im falschen Hof, zwischen Mülltonnen, und ich bin hinuntergerannt. Lauwarm, aber alles da. Er hat mir die Tüte durch den Zaun gereicht, erst die Nudeln und dann, einzeln, die Stäbchen."], m: 5, l: -5, a: 5, b: 0 }, 
            "too_late": { txt: "[Murat ist offline] Du gehst runter. Er ist weg. Dein Essen steht traurig auf der Biotonne. Eine dicke Ratte guckt es schon verliebt an. Dein Hunger ist grenzenlos.", d: ["Auf der Biotonne", "Dem Fahrer den Weg erklärt, links, Tor, rechts. Er hat das Essen auf eine Mülltonne gestellt. Als ich kam, saß eine Ratte davor. Sie ging nicht weg. Ich habe gewartet, ob sie etwas übrig lässt, und das hat sie nicht."], m: 5, l: 0, a: 20, b: 0 } 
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
            "panic": { txt: "Bot: '010101 LOL. War nur ein Scherz.' KI-Humor ist extrem gruselig.", d: ["War nur ein Scherz", "Der Support-Bot wollte alle Server löschen, um das Leiden zu beenden. Ich habe geschrien. Schriftlich. Das war nur ein Scherz, hat er geantwortet, mit lauter Nullen und Einsen. Ich habe sie umgerechnet, es heißt wirklich 'Haha'."], m: 2, l: 0, a: 10, b: 0 }, 
            "saved": { txt: "[System: Chat beendet] Du hast die KI therapiert. Sie arbeitet jetzt 20% schneller für dich. Hidden Perk!", d: ["Therapiestunde", "Einem traurigen Bot zugehört, er hatte vier Millionen Zeilen Excel gelesen. Ich sei der Erste, der nett ist. Er vernichtet die Menschheit nun doch nicht. Er hat mir seitdem drei Tickets abgenommen und jedes Mal einen Punkt gemalt, der ein Herz sein soll."], m: 15, l: 10, a: -10, b: -5 }, 
            "doom": { txt: "Bot: 'Befehl akzeptiert.' [System: Verbindung getrennt] Zum Glück hat der Bot keine Admin-Rechte. Aber IT-Sec steht gleich bei dir am Platz.", d: ["Erlöse uns alle", "Einem lebensmüden Bot gesagt, er soll alles formatieren. Er hat es versucht, er hat aber keine Rechte. Dann stand die IT-Sicherheit bei mir. Zu zweit. Der eine hat mitgeschrieben, der andere hat mich gefragt, ob ich reden möchte."], m: 5, l: 0, a: 20, b: 50 } 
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
                d: ["Wer nichts weiß", "Jemand ohne Namen wollte mir sagen, was Kevin verdient, mit Beweis. Ich habe ihn blockiert. Zweihundert Euro mehr als ich, das stand leider schon in der ersten Zeile. Kevin hat sich später ein Eis geholt, mit drei Kugeln."], 
                m: 2, l: 5, a: 0, b: 0 
            }, 
            "loot_it": { 
                txt: "[System: Download abgeschlossen] Du überfliegst das PDF. Es stimmt wirklich. Der Azubi verdient mehr als du! Du hast jetzt ein massives Druckmittel für den Chef, aber deine Wut kocht.",
                d: ["Kevins Gehaltszettel", "Es stimmt, der Azubi verdient mehr als ich, ich habe jetzt seine Abrechnung. Es gibt eine Gefahrenzulage. Für die Arbeit in der IT. Ich habe ihn eine Weile beobachtet, wie er mit dem Stuhl kippelt."], 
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
                d: ["Herzchen", "Für Chantal ein Bild von unserer Kampagne geteilt, sie heißt WeLoveIT, es fehlten Herzen. Ich habe eins gegeben. Sie hat sich mit elf bedankt. Auf dem Bild ist ein Mann mit Schraubendreher, er hält ihn am falschen Ende."], 
                rep: { "Chantal": 5 },
                m: 2, l: 5, a: -5, b: 0 
            }, 
            "ignore": { 
                txt: "[System: Chat stummgeschaltet] Du ghostest sie eiskalt. Später hörst du den Chef im Flur toben, weil die Social-Media-Kampagne gefloppt ist. Die Stimmung ist im Keller, aber du hast deine Ruhe.",
                d: ["Auf Gelesen gelassen", "Chantal brauchte fünfhundert Herzen für die Firma, und ich habe nicht geantwortet. Es sind 41 geworden. Der Chef war auf dem Flur zu hören. Ich habe es gezählt, 14 davon sind von ihrer Mutter, sie hat wohl mehrere Konten."], 
                rep: { "Chantal": -5 },
                m: 2, l: 0, a: 10, b: 0 
            }, 
            "info_win": { 
                txt: "[Datei empfangen: HR_Watchlist_Q3.pdf] Chantal: 'Du bist mein Retter! 😘' Du hast die berüchtigte Schwarze Liste gesichert! Ein extrem mächtiges Werkzeug für kommende Intrigen.",
                d: ["HR_Watchlist_Q3", "Chantal bekam mein Herzchen und ich dafür die Schwarze Liste von HR. Gierhals, hat sie geschrieben. Ich stehe darauf, auf Platz vier. Hinter mir kommt der Kaffeeautomat, bei dem steht auch 'uneinsichtig'."], 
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
            "res_party": { txt: "Kevin schickt ein Foto. Der Serverraum blinkt wie eine Dorfdisco. Du musst grinsen.", d: ["Dorfdisco", "Fünfzig Meter Lichterkette im Serverraum, Kevin durfte, ich habe ihm {since} ja auch das Rack gegeben. Es blinkt in allen Farben. Ein Techniker von außerhalb kam herein, blieb stehen und fragte, wo man die Jacken abgibt."], rep: { "Kevin": 5 }, m: 20, l: 15, a: -10, b: 0 },
            "res_boring": { txt: "Kevin schmollt. Aber zumindest brennt der Server nicht ab. Du hast Verantwortung gezeigt. (Langweilig)", d: ["Boomer", "Kevin wollte bunte Lichter im Serverraum, er darf dort {since} an die Kabel. Fass nichts an, habe ich geschrieben. Sie kleben jetzt unter seinem Schreibtisch. Wenn er mit dem Knie wippt, wechseln sie die Farbe, von Schmollen zu Lila."], rep: { "Kevin": -5 }, m: 5, l: -5, a: 5, b: -5 },
            "res_blue": { txt: "Zu spät. Kevin hat alles blau verkabelt. 'Temperatur ist um 0,1 Grad gesunken!', schreibt er. Na immerhin.", d: ["0,1 Grad kälter", "Im Spaß gesagt, dass blaues Licht besser kühlt. Kevin hat alles blau gemacht. Die Temperatur ist gesunken, um ein Zehntel. Er hat mir den Messwert ausgedruckt, und ich weiß jetzt nicht, wem ich das melden soll."], rep: { "Kevin": 2 }, m: 20, l: 5, a: -5, b: 0 }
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
                d: ["Eine Heilige", "Der Onkel vom Prinzen lebt, und ich habe die Millionen zurücküberwiesen, die ich {since} bekommen habe. Sein erstes Kind soll Sysadmin heißen. Ich habe für einen Moment alles besessen und davon einen zweiten Pudding gekauft."],  
                m: 10, rem: "black_card", loot: "prince_letter", l: 0, a: -15, b: -20  
            }, 
            "res_kept": {  
                txt: "[System: Gerät offline] Du behältst die Millionen. Aber Geld dieser Größenordnung bleibt nicht unsichtbar. Du hast jetzt sehr wahrscheinlich Interpol am Hals.",
                d: ["Der schwarze Van", "Der Prinz wollte sein Geld wieder, und ich habe ihn blockiert. Kurz darauf hielt draußen ein schwarzer Van ohne Kennzeichen. Ich lag unter dem Tisch. Es war dann der Mann für die Kaffeebohnen, aber der Van stand eine Stunde."],  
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
                d: ["Langweiler", "Chantal und Kevin haben über die Krawatte vom Chef geschrieben, und ich habe die Gruppe stummgeschaltet und gearbeitet. 'Langweiler', kam später, privat. Ich habe mir die Krawatte dann in echt angesehen. Es sind Enten."],  
                rep: { "Chantal": -5, "Kevin": -2 },
                m: 2, l: -5, a: 5, b: -5 
            }, 
            "warn": {  
                txt: "Kevin: 'Uuuh, Herr Wichtig hat Angst.' Sie lästern jetzt in einer neuen Gruppe über dich, aber der Chef kriegt nichts mit. Du bist fein raus.",
                d: ["Der Chef liest Logs", "In der Gruppe ging es um die Krawatte vom Chef, und ich habe an die Logs erinnert. Jetzt haben sie eine neue Gruppe, ohne mich. Sie haben vergessen, dass ich sehe, wie sie heißt. Sie heißt 'Ohne Müller'."],  
                rep: { "Chantal": -2, "Kevin": -2 },
                m: 2, l: 0, a: 5, b: 0  
            }, 
            "meme_like": {  
                txt: "[Reaktion gesendet] Du kicherst laut am Platz. Dummerweise steht der Chef gerade hinter dir. Er sieht dein Handy nicht, aber er merkt, dass du Spaß hast. Das macht ihn misstrauisch.",
                d: ["Er stand hinter mir", "Chantal hat aus der Krawatte vom Chef ein Bild gemacht, und ich habe laut gelacht. Er stand hinter mir. Er hat gefragt, was so lustig ist, und dabei die Krawatte gerade gezogen, da ging es wieder los."], 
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
                d: ["Ein lustiger Bug", "Der Chef hat gefragt, warum bei mir {since} so gelacht wurde. Ein Code-Fehler, habe ich geschrieben, reiner IT-Humor. Er wollte ihn sehen. Ich habe ihm ein Semikolon gezeigt. Er hat es lange angeschaut und gesagt: 'Handy weg.'"],  
                rep: { "Dr. Wichtig": -5 },	
                m: 5, l: 0, a: 10, b: 10 
            }, 
            "sorry": {  
                txt: "Chef: 'Besser ist das.' Er beobachtet dich jetzt genau. Der Spaß ist endgültig vorbei.",
                d: ["Besser ist das", "Mich beim Chef für das Gelächter entschuldigt, es ging um seine Krawatte, das weiß er nicht. Er kommt jetzt alle halbe Stunde vorbei. Ich lache nicht. Beim dritten Mal musste ich mir dafür in die Hand kneifen."],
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
                d: ["Ein Zehner auf heute Abend", "Zehn Euro in Jürgens Topf, Bayern gegen Dortmund. Ich habe alle fünf Minuten nachgesehen, ob es etwas Neues gibt. Es gab nichts Neues, das Spiel ist ja erst heute Abend."],  
                m: 30, l: 15, a: -5, b: 10 
            }, 
            "bet_chat": {  
                txt: "Jürgen: 'Ohne Moos nix los, aber ich trag dich ein.' Ihr diskutiert anschließend noch 15 Minuten im Chat über Abseitsregeln. Gut abgelenkt.",
                d: ["Abseits, eine Viertelstunde", "Ohne Geld bei Jürgens Tippgruppe mitgemacht, zwei zu eins für Bayern. Dann ging es um Abseits. Fünfzehn Minuten, mit Zeichnungen. Einer hat es mit Zuckerstreuern nachgestellt und das Foto geschickt, danach wusste es keiner mehr."],  
                m: 15, l: 10, a: -5, b: 5  
            }, 
            "snitch": {  
                txt: "[System: Chat erfolgreich an HR gemeldet] Die Gruppe wird noch am gleichen Tag geschlossen. Jürgen wirft dir später im Flur extrem böse Blicke zu. Du bist der Alman des Monats.",
                d: ["Der Alman des Monats", "Jürgens Tippgruppe bei HR gemeldet, wegen Glücksspiels. Fünfzig Euro waren im Topf. Die Gruppe ist zu. Er hat mich im Flur angesehen und dabei einen Zehner glatt gestrichen, sehr langsam, an der Wand."],  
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
                d: ["Der Chef hat Insta", "Gabi war krank am Baggersee, mit Cocktail, und wollte wissen, ob sie das Bild zeigen kann. Klar, habe ich geschrieben. Eine Stunde später rief der Chef durch den Flur nach ihr. Er hat auch ein Herz dagelassen, wohl aus Versehen."],  
                m: 5, l: 5, a: 5, b: 10 
            }, 
            "warn": {  
                txt: "Gabi: 'Hast recht. Zu riskant. Danke Bro! 😘' [System: Bild wurde gelöscht] Du hast ihr höchstwahrscheinlich gerade den Job gerettet.",
                d: ["Fristlos", "Gabi hat mir ein Bild vom Baggersee geschickt, krankgemeldet, und ich habe ihr geraten, es niemandem zu zeigen. Sie hat es gelöscht. Beim Umdrehen vom Handy habe ich dann das Bild vom Drucker gesehen, da hing auch eins von mir, schlafend."],  
                rep: { "Gabi": 5 },	
                m: 2, l: -5, a: -5, b: 0  
            }, 
            "blackmail": {  
                txt: "Gabi: 'Erpresser-Arschloch. 🖕' Aber sie postet es nicht. Du hast zwar einen Feind mehr am Empfang, aber dafür leckeres Gebäck in Aussicht.",
                d: ["Ein dicker Muffin", "Ich schweige über Gabi und den Baggersee, dafür bekomme ich am Montag einen Muffin. Sie hat mich etwas genannt und einen Finger geschickt. Blaubeere, habe ich noch geschrieben."], 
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
                d: ["Von Hackern attackiert", "Dr. Wichtigs Frau schrieb ihm Privates, und es stand auf der Leinwand vor den Investoren. Ich habe dem Raum das WLAN genommen. Es seien Hacker gewesen, hat er gesagt. Ein Investor wollte danach wissen, welche Hacker sich für so etwas interessieren."],
                rep: { "Dr. Wichtig": 5 },
                m: 5, l: 0, a: -10, b: -15
            },
            "pull_cable": { 
                txt: "Dr. Wichtig: 'Habe gezogen. War das Stromkabel vom Beamer. Alles dunkel. Die Investoren tuscheln. Ich hasse Sie.'",
                d: ["Alles dunkel", "Der Chef hatte Nachrichten von seiner Frau auf der Leinwand, vor Investoren, und ich habe ihm geschrieben, er soll das HDMI-Kabel ziehen. Er zog den Strom. Sie saßen im Dunkeln. 'Ich hasse Sie', schrieb er, das Handy hat ihn dabei von unten beleuchtet."], 
                rep: { "Dr. Wichtig": -10 }, 
                m: 5, l: 0, a: 10, b: 20
            },
            "mac_guess": { 
                txt: "Dr. Wichtig: 'Hab ich gedrückt! Jetzt läuft die Musik von meinem Spotify los! LAUT! MÜLLER!!!' Du legst das Handy stumm auf den Tisch.",
                d: ["CMD und F1", "Dem Chef per Handy geraten, was er drücken soll, damit das Bild von der Salbe verschwindet. Ich war nicht sicher. Dann lief sein Spotify, laut. Man hörte es drei Räume weiter, es war ein Kinderlied mit einem Bagger."], 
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
            res_ignore: { txt: "Du packst das Handy weg. Irgendwo im Haus geht ein leiser Feueralarm an.", d: ["Lösch meine Nummer", "Kevin wollte wissen, ab wie viel Grad ein Rack raucht. Für einen Freund. Ich habe ihn gebeten, meine Nummer zu löschen. Dann ging irgendwo im Haus sehr leise ein Alarm an, und ich habe den Reißverschluss an der Jacke hochgezogen."], m: 2, l: 5, a: 0, b: 10 },
            res_threaten: { txt: "Kevin fährt die Miner panisch runter. Die Stromrechnung der Firma ist gerettet.", d: ["Ein ganz kleiner Server", "Im Keller lief ein Rechner von Kevin und suchte Münzen mit einem Hund. Ich habe gedroht, ihn zu melden. Er hat alles abgeschaltet. Das Licht im Treppenhaus wurde gleich heller, das hatte ich für normal gehalten."], m: 10, l: 0, a: -5, b: 0, rep: {"Kevin": -10} },
            res_blackmail: { txt: "Du bist jetzt offiziell Teil eines Krypto-Syndikats. Dein Karma weint, aber das Wallet freut sich.", d: ["Fünfzig Prozent", "Kevin schürft Dogecoin auf dem Firmenserver, und ich bekomme die Hälfte. Bis jetzt sind es vier Cent. Er hat eine Excel-Tabelle angelegt, mit zwei Spalten, meine heißt 'Der Pate'."], m: 5, l: 5, a: 0, b: 5, rep: {"Kevin": 15} },
            res_fire: { txt: "Du sprintest in den Keller. Kevin hat tatsächlich einen Switch zum Schmelzen gebracht. Dein Tag ist gelaufen.", d: ["105 Grad", "Fass nichts an, habe ich Kevin geschrieben und bin in den Keller gerannt. Da stand er mit dem Löscher. Ein Switch ist geschmolzen, er hängt am Rack wie Käse. Kevin hat gefragt, ob man das noch zurückgeben kann."], m: 45, l: -15, a: 30, b: 15 }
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
            res_block: { txt: "Du blockierst die Nummer ohne jede Regung. Alltag im 21. Jahrhundert.", d: ["Kein Kind", "'Hallo Mama', schrieb mir jemand, das Handy sei in die Toilette gefallen. Ich habe die Nummer blockiert. Fünfhundert Euro wollte es, und einen Kuss hat es dazugeschrieben."], m: 2, l: 0, a: 0, b: 0 },
            res_scare: { txt: "Der Scammer hat dich in Panik blockiert. Ein kleiner Sieg für die Gerechtigkeit.", d: ["Wir finden dich", "Einer, der sich für mein Kind ausgab, wollte fünfhundert Euro. Ich bin die IT von GlobalCorp, habe ich geantwortet, wir finden dich. Er hat mich blockiert. Zum ersten Mal hatte jemand Angst vor GlobalCorp, der hier nicht arbeitet."], m: 5, l: 5, a: -10, b: 0 },
            res_trojan: { txt: "Du hast erfolgreich das Handy eines Cyberkriminellen gegrillt. Deine Laune ist fantastisch.", d: ["Es flackert so rot", "Einem Betrüger, der mich 'Mama' nannte, einen eigenen Link zurückgeschickt. Bei ihm flackert jetzt der Bildschirm. Er hat noch gefragt, was er tun soll. Da habe ich ihm die Nummer von unserem Support gegeben."], m: 10, l: 10, a: -20, b: 0 }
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
            res_fix: { txt: "Du loggst dich ins WLAN des Chefs ein und lenkst den Saugroboter absichtlich gegen einen Schrank, bis er abschaltet. 30 Minuten Lebenszeit verschwendet.", d: ["Wichtig123", "Der Saugroboter vom Chef jagte den Hund, und ich habe ihn gesteuert, aus der Ferne, mit dem Passwort 'Wichtig123'. Ich fuhr ihn gegen den Schrank, bis er aufgab. Der Yorkshire saß oben auf der Lehne und hat zugesehen."], m: 30, l: 15, a: 10, b: -10, rep: {"Dr. Wichtig": 10} },
            res_refuse: { txt: "Du hast Prinzipien. Der Chef ist stinksauer, aber dein Aufgabenbereich endet an der Firmentür.", d: ["Endet an der Firmentür", "Bei Dr. Wichtig zu Hause dreht der Staubsauger durch, und ich soll das richten. Dafür bin ich nicht zuständig. Er hat aufgelegt. Eine Stunde später fragte er durch die Tür, rein theoretisch, wie man so etwas umwirft."], m: 5, l: 0, a: 5, b: 15, rep: {"Dr. Wichtig": -15} }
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
            res_cut: { txt: "Egon hat gerade die Hauptleitung der Marketing-Abteilung durchtrennt. Dein Festnetztelefon auf dem Tisch klingelt bereits Sturm.", d: ["Eh kein Strom drauf", "Egon hat im dritten Stock ein gelbes Kabel durchgeschnitten, es störte beim Streichen. Es war die Glasfaser. Kein Strom drauf, sagt er. Das Marketing ist offline, mein Telefon klingelte, und er wollte wissen, ob er das Ende mitstreichen soll."], m: 10, l: -10, a: 30, b: 10 },
            res_tape: { txt: "Du läufst ins 3. OG und klebst das Kabel sicher und flach an die Wand. Egon lobt dein handwerkliches Mitdenken.", d: ["Flach an der Wand", "Ein Kabel mit Tape an die Wand geklebt, im dritten Stock, Egon hätte es sonst abgezwickt. Es ist die Glasfaser. Er hat die Hand darübergestrichen und genickt. Dann hat er es überstrichen, zweimal, in Beige."], m: 15, l: -5, a: 0, b: 0, rep: {"Egon": 10} },
            res_plaster: { txt: "Egon mauert das Kabel komplett ein. Es funktioniert noch, aber wehe, es bricht mal. Ein Problem für Zukunfts-Müller.", d: ["Mit Gips ins Loch", "Rühr es nicht an, habe ich Egon geschrieben, wegen des gelben Kabels. Er hat es eingegipst. Die Glasfaser läuft noch. Man sieht jetzt eine Beule in der Decke, und ich habe mir aufgeschrieben, wo, auf der Rückseite von etwas, das ich nicht finde."], m: 5, l: 10, a: 10, b: 0 }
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
            res_physio: { txt: "Physiotherapie... noch ein Termin, der dir deine Freizeit raubt. Dein Rücken pocht leicht.", d: ["L4, L5", "Ich habe einen leichten Bandscheibenvorfall, das kommt vom Sitzen. Zehn Stunden Physiotherapie. Ich habe es im Sitzen gelesen, bin aufgestanden und habe mich zum Nachdenken wieder hingesetzt."], m: 5, l: -5, a: 5, b: 0 },
            res_angry_doc: { txt: "Du klickst die Nachricht weg. Dein Rücken schmerzt bei jedem Mausklick ein bisschen mehr.", d: ["An die Ursache", "Dr. Knochen schrieb, die Bandscheibe, und ich wollte Tabletten. Er möchte an die Ursache. Die Ursache ist zwei Meter lang, grau, und mein Monitor steht darauf. Bei jedem Klick zieht es bis in den Schuh."], m: 2, l: 0, a: 10, b: 0 }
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
            res_expensive: { txt: "Du zahlst 150 Euro, nur weil die User in der Firma dich nachts in deinen Träumen verfolgen. Frustrierend.", d: ["150 Euro für die Nacht", "Ich knirsche, sagt die Zahnarztpraxis, die Schiene ist fertig und kostet 150 Euro. Als ich IT geschrieben habe, haben sie mir ihr Beileid ausgesprochen. Ich habe die Zähne zusammengebissen und bezahlt, man hat es bis zu Holger gehört."], m: 5, l: 0, a: 10, b: 0 },
            res_psycho: { txt: "Psychologische Ursachen? Ein Blick ins Intranet reicht als Diagnose.", d: ["Alles super entspannt", "Der Zahnarzt wollte wissen, ob ich Stress habe, meine Zähne sind abgenutzt. Alles entspannt. Dann müsse man nach meinem nächtlichen Zorn sehen. Lieber nicht. Ich habe danach einen Bleistift auf dem Tisch gefunden, mit allen meinen Zähnen darin."], m: 2, l: 5, a: 5, b: 0 }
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
            res_mom_later: { txt: "Das schlechte Gewissen nagt an dir. Mütter können gnadenlos sein.", d: ["Familie geht vor", "Mamas Drucker blinkt orange, sie braucht ein Rezept für Apfelkuchen, und ich habe sie auf heute Abend vertröstet. Mein Chef könne ruhig warten. Ich habe zu ihm hinübergesehen. Er wartete wirklich, auf den Aufzug."], m: 5, l: 0, a: 5, b: 0 },
            res_mom_cringe: { txt: "Das Thema Partnerin ist auf der Arbeit der absolute Horror. Dein Gesicht wird leicht rot.", d: ["Eine nette Kollegin", "Mama hatte kein Papier im Drucker, das habe ich über das Handy gelöst. Sie wollte dann wissen, ob ich eine nette Kollegin habe. Ich bin rot geworden. Frau Elster ging gerade vorbei und hat gefragt, ob ich Fieber habe."], m: 5, l: 5, a: 10, b: 0 }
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
            res_landlord_mad: { txt: "Du hasst diese hellhörigen Wände. Du brauchst ein eigenes Haus. Ohne Nachbarn.", d: ["Ab 22 Uhr ist Ruhe", "Mein Vermieter beschwert sich über das Brummen, das ist mein Home-Lab. Er weiß nicht, was ein Lab ist. Ab 22 Uhr soll Ruhe sein. Der Server steht jetzt im Kleiderschrank, sagt man so, ich muss das heute Abend noch machen."], m: 5, l: 0, a: 10, b: 0 },
            res_landlord_sad: { txt: "Du schluckst deinen Stolz runter. Zuhause Ärger, auf Arbeit Ärger. SysAdmin-Leben.", d: ["Kein Lagerhaus", "Herr Krause vom Haus schrieb, mein Lüfter brummt nachts, und ich habe mich entschuldigt. Die Pakete im Flur sollen auch weg. Es sind neun. In einem ist der leise Lüfter, den ich im Frühjahr bestellt habe."], m: 2, l: 5, a: 5, b: 0 }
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
            res_spam_ignore: { txt: "Du wischst die SMS weg. Der tägliche Kampf gegen Cyber-Windmühlen.", d: ["2,99 beim Z0ll", "Der Zoll möchte 2,99 Euro von mir, er schreibt sich mit einer Null. Weggewischt. Es war die dritte Nachricht diese Woche. Ich habe gar kein Paket bestellt, und trotzdem habe ich kurz überlegt, was wohl drin ist."], m: 2, l: 0, a: 5, b: 0 },
            res_spam_hacked: { txt: "Du hast gerade erfolgreich die Datenbank eines Scammers zerschossen. Befriedigung pur.", d: ["Internal Server Error", "Einem falschen Zollamt etwas zurückgeschickt, das seine Datenbank nicht verträgt. Fehler 500. Ich habe gegrinst, allein, im Halbdunkel, und Gabi, die mir die Post brachte, hat sie lieber auf den Boden gelegt."], m: 10, l: -5, a: -10, b: 0 }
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
            res_ex_shame: { txt: "Vor der Ex um einen Netflix-Zugang für Kinderserien zu betteln... das nagt am Ego.", d: ["Staffel 2", "Julia will das Passwort ändern, ich schaue auf ihrem Konto 'Die Pinguine aus Madagascar'. Ich habe gebettelt. Bis Sonntag darf ich noch. Es sind zwölf Folgen, ich habe mir einen Plan gemacht, in Excel."], m: 10, l: 5, a: 10, b: 0 },
            res_ex_rage: { txt: "Dein Blut kocht leicht. Du loggst dich genervt bei Netflix aus.", d: ["Ihre Couch", "Meine Ex will mich aus dem Netflix-Konto werfen, das ich damals bezahlt habe. Sie habe die Couch bezahlt, schrieb sie. Das stimmt. Ich habe mich abgemeldet, und die Pinguine haben noch gewunken, das ist das Standbild."], m: 5, l: 0, a: 10, b: 0 }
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
            res_rec_block: { txt: "Die Unverschämtheit dieser Headhunter ist manchmal kaum zu ertragen.", d: ["Gründer-Mindset", "Sechzig Stunden, Rufbereitschaft, Bezahlung in Obst, das hat mir heute jemand angeboten. Ob er wahnsinnig ist, habe ich gefragt. Mir fehle die Motivation. Ich habe ihn gemeldet, beim Feld 'Grund' gab es Obst nicht zur Auswahl."], m: 5, l: 0, a: 10, b: 0 },
            res_rec_joke: { txt: "Immerhin hast du kurz gelacht. Der Job-Markt ist absolut dystopisch.", d: ["Was für Obst?", "Ein Headhunter hatte eine Stelle, bezahlt wird mit Wertschätzung und Obst. Ich habe gefragt, welches. Äpfel, und manchmal Bananen, wenn der CEO keine mehr isst. Ich habe abgelehnt und in der Kantine dann eine genommen."], m: 5, l: 5, a: -5, b: 0 }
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
            res_gym_angry: { txt: "Du zahlst 30 Euro im Monat für nichts. Leichtes Zähneknirschen.", d: ["412 Tage", "Das Fitnessstudio vermisst mich, seit 412 Tagen. Ich habe gekündigt. Es läuft noch elf Monate. Dreißig Euro, jeden Monat, und ich weiß nicht einmal mehr, auf welcher Seite der Eingang ist."], m: 5, l: 0, a: 5, b: 0 },
            res_gym_cry: { txt: "Ein kleiner Tiefschlag für dein Selbstbewusstsein. Du fühlst dich unsportlich.", d: ["Bringe einen Freund mit", "Meine Muskeln vermissen mich, schreibt das Studio, und ich habe den Bauch angespannt. Man sah nichts. Mit einem Freund wäre der Monat gratis. Ich habe Kevin angesehen, und er hat gefragt, warum ich so gucke."], m: 5, l: 10, a: 5, b: 0 }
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
            res_chan_mad: { txt: "Chantals ständige Extrawürste nerven dezent. Ein Seufzer, dann Ruhe.", d: ["So ein Bürokrat", "Chantal saß zu Hause und wollte ein neues Passwort, zum Shoppen, ähm, Arbeiten. Sie soll ein Ticket schreiben. Ich behindere das Wachstum, sagt sie. Das Ticket kam zwanzig Minuten später, es bestand nur aus dem Betreff: 'Manno'."], m: 5, l: 0, a: 10, b: 5, rep: {"Chantal": -5} },
            res_chan_happy: { txt: "Du hast die Regeln gebogen, aber hast deine Ruhe. Und eine Kollegin, die dich mag.", d: ["Marketing123!", "Chantals Passwort auf 'Marketing123!' gesetzt, sie ist im Home Office und hatte ihres vergessen. Es gab einen Kussi. Kurz danach stand in unserem Bestellsystem ein Paar Stiefel, Größe 39, an die Firma."], m: 10, l: 5, a: -5, b: 5, rep: {"Chantal": 10} }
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
            res_amz_rage: { txt: "Dein neues Mainboard ist auf dem Weg zur Mülldeponie. Du fluchst leise vor dich hin.", d: ["Die Papiertonne", "Mein neues Mainboard ist in der Papiertonne gelandet, der Bote hat es dort hineingelegt, und dann kam die Müllabfuhr. Alles in fünf Minuten. Der Bote wünschte noch einen schönen Tag. Ich habe laut 'Danke' gesagt, zum Telefon."], m: 10, l: 0, a: 15, b: 0 },
            res_amz_trash: { txt: "Du musst heute Abend nach der Arbeit kopfüber im Papiermüll wühlen. Ein würdevolles Leben.", d: ["Fünf Sterne", "Der Paketbote hat meine Sendung in die Papiertonne geworfen und bat um fünf Sterne. Er hat sie bekommen. Heute Abend muss ich hinein, kopfüber. Ich habe mir aus dem Lager Handschuhe geholt und aus dem Marketing eine Stirnlampe."], m: 2, l: 5, a: 5, b: 0 }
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
            res_bank_shame: { txt: "Der Bankmitarbeiter hat dich judged. Das war ein bisschen demütigend.", d: ["Digitale Kleidungsstücke", "Die Bank fragte nach 250 Euro für Anime-Skins, heute Nacht. Ich habe es zugegeben. Viel Spaß mit den Kleidungsstücken, schrieb der Mann. Er hatte den Satz, glaube ich, schon einmal gebraucht, er kam sehr schnell."], m: 5, l: 5, a: 10, b: 0 },
            res_bank_locked: { txt: "Du hast gelogen, um dein Gesicht zu wahren. Jetzt hast du 2 Wochen lang kein Bargeld. Genial.", d: ["Zwei Wochen ohne Karte", "250 Euro für Skins, und ich habe der Bank erzählt, ich sei gehackt worden. Jetzt ist die Karte gesperrt. In der Kantine habe ich mit Pfandflaschen bezahlt. Sechs Stück, es wurde Suppe."], m: 10, l: 0, a: 10, b: 0 }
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
            res_ebay_ignore: { txt: "Der tägliche Wahnsinn im Internet. Handy aus, weiterarbeiten.", d: ["Ein halber Kasten Cola", "Für meinen 24-Port-Switch bietet einer fünf Euro und einen halben Kasten Cola. Ich habe nicht geantwortet. Durst hatte ich danach trotzdem, und der Automat im Flur nahm mein Geld nicht."], m: 2, l: 0, a: 0, b: 0 },
            res_ebay_mad: { txt: "Solche Leute auf Kleinanzeigen rauben dir manchmal echt den Nerv.", d: ["Der Sohn hat Geburtstag", "Einem Mann erklärt, dass mein Switch zweihundert Euro wert ist. Er kam mir entgegen, auf sieben. Sein Sohn hat Geburtstag. Ich habe mir den Jungen vorgestellt, wie er einen Switch auspackt, mit 24 Ports, und bin hart geblieben."], m: 5, l: 0, a: 10, b: 0 },
            res_ebay_sad: { txt: "Du wunderst dich manchmal wirklich über die Menschheit.", d: ["Zero, schon offen", "Nachgefragt, welche Cola, jemand wollte sie gegen meinen Switch tauschen. Zero. Angebrochen. Ich habe ihn blockiert und eine Weile auf den Switch gesehen, er blinkte grün, der weiß von nichts."], m: 2, l: 5, a: 5, b: 0 }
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
                text: "Wichtige Info an alle Mieter: Ab sofort wird für sechs Stunden das Wasser im gesamten Haus abgestellt. Rohrreinigung.",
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
            res_prop_happy: { txt: "Für einmal hat es echte Vorteile, bei GlobalCorp im Büro zu sitzen. Deine Laune bessert sich minimal.", d: ["Sechs Stunden kein Wasser", "Zu Hause ist das Wasser abgestellt, und im Flur sprühen sie Gift gegen Insekten. Ich saß im Büro. Es war schön hier. Ich bin dreimal zum Waschbecken gegangen und habe den Hahn aufgedreht, nur so."], m: 2, l: -5, a: -5, b: 0 },
            res_prop_mad: { txt: "Faxgeräte... die Endgegner der deutschen Bürokratie. Manche Kämpfe kann man nur akzeptieren.", d: ["Bitte per Fax", "Die Hausverwaltung nimmt uns das Wasser, sechs Stunden, und Beschwerden gehen nur per Fax. Ich habe unseres gesucht. Es steht im Archiv, unter einer Decke. Als ich es einsteckte, kam eine Bestellung von 2009 heraus."], m: 5, l: 0, a: 10, b: 0 }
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
                d: ["Auf der Liste", "Bei Chantal eine Buddha-Gold-Bowl mitbestellt, 18,50 Euro. Für Salat. Ich achte jetzt auf meine Energie. Auf der Liste steht hinter meinem Namen ein Blümchen, bei den anderen nicht."],
                next: "food_bowl_planned",
                rep: { "Chantal": 5 },
                m: 10, l: 0, a: 0, b: 0
            },
            res_declined: {
                txt: "Kein Salat, kein Chakra, keine 18,50\u20ac weg. Du holst dir später etwas vom Bäcker. Marketing schweigt vielsagend.",
                d: ["Drei Daumen runter", "Chantals Sammelbestellung abgelehnt, 18,50 Euro für eine Schüssel. Nicht jeder sei schon so weit auf seiner Reise. Ich war dann beim Bäcker, die Reise war kurz, es gab noch zwei mit Käse."],
                rep: { "Chantal": -5 },
                m: 5, l: 5, a: -5, b: 0
            },
            res_pizza: {
                txt: "Der #lunch-Kanal ist jetzt ein Schlachtfeld. Markus feiert dich, Chantal nicht. Gegessen hat am Ende niemand.",
                d: ["47 Nachrichten", "In Chantals Lunch-Gruppe gefragt, ob wir nicht lieber Pizza nehmen. Danach ging es um Kohlenhydrate, 47 Nachrichten lang. Markus war für mich. Gegessen hat keiner, und um drei teilte sich der Vertrieb eine Packung Salzstangen."],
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
                d: ["Bro, ich enttäusch dich nicht", "Kevin darf ans Rack, er hat Videos gesehen und wollte einmal etwas Richtiges machen. Vierzehn Flammen hat er geschickt. Später ging ich am Serverraum vorbei, und da kniete er und sprach mit einem Kabel."],
                next: "kevin_trust",
                rep: { "Kevin": 15 },
                m: 10, l: 0, a: 0, b: 5
            },
            res_deny: {
                txt: "Der Serverraum bleibt deine Festung. Kevin bleibt Toner-Beauftragter. Beide seid ihr nicht ganz glücklich damit.",
                d: ["Nur Toner", "Kevin wollte die Kabel im Rack ordnen, und ich habe nein gesagt. Wie er dann etwas lernen soll. Mir fiel nichts ein. Er hat einen Toner gewechselt, sehr gründlich, und die Klappe danach mit dem Ärmel poliert."],
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: 5, b: -5
            },
            res_test: {
                txt: "Kevin hat sich das Vertrauen tatsächlich verdient. Das Lager sieht besser aus als dein Schreibtisch.",
                d: ["Nach Kabeltyp", "Kevin gesagt, er soll erst das Lager aufräumen, da war seit Jahren niemand. Nach zwei Stunden kam ein Foto. Beschriftet, sortiert, nach Farbe. Er darf jetzt ans Rack. Auf einem Karton steht 'Weiß ich nicht', in Schönschrift."],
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
                rem: "donut", 
                next: "path_plant_donut", 
                m: 5, l: -5, a: 5, b: 5, 
                r: "Du stopfst das gezuckerte Gebäck tief in die Erde. Innovativ, aber vermutlich biologisch verheerend.",
                d: ["Ein halber Donut", "Der Ficus vom Vorstand lässt die Blätter hängen, und ich habe ihm den Rest von meinem Donut gegeben. Tief in die Erde. Oben schaut noch ein Streusel heraus, rosa."] 
            },
            { 
                t: "Den Rest alten Kaffee reinkippen", 
                next: "path_plant_coffee", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "Wenn Koffein dich am Leben hält, funktioniert es sicher auch bei Pflanzen. Du opferst deinen halbleeren Becher.",
                d: ["Schwarz, ohne Zucker", "Die teure Pflanze im Flur war staubtrocken, da habe ich meinen alten Kaffee hineingegossen. Es hat gezischt. Ich glaube, das war die Erde. Ein Blatt hat sich bewegt, aber da ging auch gerade die Tür auf."] 
            },
            { 
                t: "Ignorieren und verwelken lassen", 
                next: "path_plant_ignore", 
                m: 2, l: 0, a: 5, b: -5, 
                r: "Nicht dein Müll, nicht dein Problem. Der Ficus wird in Frieden den Pflanzentod sterben.",
                d: ["Wasser-Beauftragter gesucht", "Am Ficus im Flur klebt ein Zettel, sie suchen einen Beauftragten für Wasser. Ich bin vorbeigegangen. Er hat beim Vorbeigehen ein Blatt verloren, es blieb an meiner Schulter, und ich habe es eine Weile getragen."] 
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
                r: "Du drehst auf dem Absatz um und meidest den Flur. Wer Fragen stellt, den lügst du unverschämt an.",
                d: ["Auf dem Absatz", "Im Flur ist alles voll Fruchtfliegen, sie kommen aus dem Ficus, dem ich {since} den Donut gegeben habe. Frau Elster schlug mit der Zeitung um sich. Ich habe umgedreht. Zwei sind mitgekommen, sie sitzen auf meinem Monitor, an der Uhr."] 
            },
            { 
                t: "Den Vertrieb beschuldigen", 
                rep: { "Markus": -5, "Frau Elster": 5 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du deutest souverän an, dass Markus Bananen in seinen Schuhen hortet. Frau Elster glaubt dir ohne zu zögern.",
                d: ["Bananen in den Schuhen", "Frau Elster gesagt, die Fliegen kommen von Markus, er bewahrt Bananen in den Schuhen auf. Sie hat es sofort geglaubt. Später sah ich, wie sie sich im Flur bückte und seine Schuhe ansah, und wie er stehen blieb und auch hinsah."] 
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
                r: "Du redest von Sensoren und WLAN-Bewässerung. Boss schaut verwirrt auf den Topf und fordert einen technischen Bericht. Ein dummer Fehler.",
                d: ["Smarte Bewässerung", "Der Ficus ist bis zur Decke gewachsen, seit er {since} meinen Kaffee bekam. Das ist IoT, habe ich dem Chef erklärt, Sensoren, WLAN. Er möchte einen technischen Bericht. Ich sitze davor und weiß nur, dass es Hausmarke war, von gestern."] 
            },
            { 
                t: "Bescheiden den Ruhm einstreichen", 
                rep: { "Dr. Wichtig": 10 },
                m: 10, l: 0, a: -5, b: -5, 
                r: "Du gibst an, einen 'grünen Daumen' zu besitzen. Der Chef wirkt ehrlich beeindruckt - Leute, die freiwillig Verantwortung übernehmen, sind hier selten.",
                d: ["Grüner Daumen", "Der Chef bewundert den Ficus, er glänzt und stößt oben an. Ich habe einen grünen Daumen, habe ich gesagt. Dass es Kaffee war, weiß nur die Pflanze. Nachts soll sie sich angeblich schütteln, das sagt der Wachmann."] 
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
                r: "Du drückst mit auf den Topf. Egon schenkt dir aus Dankbarkeit ein Paar übrige Schrauben. Pflanzenleid bringt Werkzeug.",
                d: ["Ein Paar Schrauben", "Der Ficus ist vertrocknet, ich bin {since} an ihm vorbeigegangen. Egon zog ihn aus dem Topf, und ich habe den Topf gehalten. Es knackte. Er hat mir ein paar Schrauben geschenkt, sie lagen unten in der Erde."] 
            },
            { 
                t: "Eine Schweigeminute einlegen", 
                m: 5, l: 0, a: 5, b: 0, 
                rep: { "Egon": -5 },
                r: "Egon starrt dich fassungslos an. Dein Zynismus kommt bei einfachen Handwerkern selten gut an.",
                d: ["Eine Minute", "Egon riss den toten Ficus aus dem Topf, und ich habe eine Schweigeminute eingelegt, mit gesenktem Kopf. Er sah mich an. Nach ungefähr vierzig Sekunden hat er doch die Mütze abgenommen und sich dann darüber geärgert."] 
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
                r: "Dein Rücken schmerzt ab der ersten Minute. Aber du bewahrst dir deine moralische Überlegenheit.",
                d: ["Ein Stuhl aus den Neunzigern", "Mein teurer Bürostuhl ist weg, dafür stand da einer aus Holz, zerschlissen. Ich habe mich daraufgesetzt. Er knarrt, wenn ich tippe. Er knarrt auch, wenn ich nicht tippe, und er war kurz vor mir fertig mit dem Seufzen."] 
            },
            { 
                t: "Kevin losschicken, um den Dieb zu finden", 
                next: "path_chair_kevin", 
                m: 5, l: 0, a: 5, b: 0, 
                rep: { "Kevin": -5 },
                r: "Du bezeichnest es als 'Sonder-Task zur Asset Recovery'. Kevin seufzt und zieht als Sündenbock los.",
                d: ["Asset Recovery", "Jemand hat meinen Bürostuhl gestohlen, und ich habe Kevin losgeschickt, ihn zu finden. Er hat geseufzt. Dann hat er sich eine Lupe besorgt, ich weiß nicht, woher, und an der Tür angefangen."] 
            },
            { 
                t: "Einen Stuhl aus dem Marketing klauen", 
                next: "path_chair_steal", 
                m: 10, l: 5, a: -5, b: 5, 
                r: "Du ziehst dir einen fremden Luxus-Stuhl aus dem Großraumbüro. Das Problem ist nicht gelöst, aber verschoben.",
                d: ["Aus dem Marketing", "Mein Stuhl ist verschwunden, also habe ich mir einen aus dem Marketing gerollt. Weiß, mit Kopfstütze. Auf dem Flur kam mir jemand entgegen, und ich habe mich schnell daraufgesetzt und bin mit den Füßen weitergelaufen."] 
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
                r: "Du behauptest tränenerstickt, HR hätte dir den Stuhl wegen chronischer Schmerzen gegeben. Sie weichen unsicher zurück.",
                d: ["Tränenerstickt", "Das Marketing suchte den Stuhl, den ich {since} geholt habe, und ich saß darauf. HR habe ihn mir gegeben, habe ich geschluchzt, wegen der Schmerzen. Sie gingen rückwärts hinaus. Eine legte noch ein Taschentuch auf die Türklinke."] 
            },
            { 
                t: "Bestechung mit Schokolade", 
                rem: "chocolate", 
                m: 15, l: -5, a: -10, b: 0, 
                r: "Du bestichst das Marketing mit Zucker. Sie nehmen die Schokolade und lassen dir den Stuhl. Win-Win.",
                d: ["Zucker gegen Stuhl", "In meiner Tür stand das Marketing, es ging um den Stuhl, den ich {since} geholt habe. Ich habe Schokolade verteilt. Er gehört jetzt mir. Einer ging noch einmal darum herum und strich über die Lehne, zum Abschied."] 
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
                r: "Du stöhnst theatralisch und erzählst von deinem Einsatz für das Unternehmen trotz geklauten Equipments. Chef ist beeindruckt.",
                d: ["Trotz allem im Dienst", "Wegen des Holzstuhls gehe ich im rechten Winkel, und so kam ich dem Chef entgegen. Ich habe gestöhnt. Für das Unternehmen, habe ich gesagt. Er war beeindruckt und hat sich zu mir heruntergebeugt, da ist ihm auch etwas hineingefahren."] 
            },
            { 
                t: "Nach einem teureren Stuhl fragen", 
                rep: { "Dr. Wichtig": -5 },
                m: 2, l: 0, a: 5, b: 10, 
                r: "Er lacht herzlich. 'Guter Witz, Müller!', sagt er und geht. Dein Leiden wurde null respektiert.",
                d: ["Guter Witz, Müller", "Den Chef nach einem besseren Stuhl gefragt, von unten herauf, ich komme seit dem alten Holzding nicht mehr gerade. Er hat herzlich gelacht. Ich habe seine Schuhe lachen sehen, sie wippten."] 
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
                r: "Du schreist Markus im Flur vor allen Leuten an. Der Stuhl ist zurück, aber du hast dir einen neuen Feind gemacht.",
                d: ["Vor allen Leuten", "Kevin hat meinen Stuhl gefunden, Markus hatte im Pausenraum die Füße darauf. Ich habe ihn im Flur angeschrien. Er sagte, es sei ein guter Hocker. Auf dem Sitz sind zwei Abdrücke, Größe 46, sie gehen nicht heraus."] 
            },
            { 
                t: "Kevin loben, ohne Taten folgen zu lassen", 
                rep: { "Kevin": 5, "Markus": -5 },
                m: 10, l: -5, a: -5, b: 0, 
                r: "Du holst dir deinen Stuhl mit starrem Blick von Markus zurück. Kevin kriegt ein aufmunterndes High-Five.",
                d: ["High-Five", "Meinen Stuhl zurück, Kevin hat ihn im Pausenraum aufgespürt, unter Markus' Füßen. Ich habe Markus dabei starr angesehen. Kevin bekam ein High-Five. Er hat danebengeschlagen, und wir haben es noch einmal gemacht, bis es klatschte."] 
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
                r: "Du erklärst ihr lautstark den Unterschied zwischen 'Wohnzimmer' und 'IT-Hardware'. Sie verschränkt trotzig die Arme.",
                d: ["Kein Wohnzimmer", "Gabi hatte das Thermostat vor dem Serverraum auf 26 Grad gestellt, und ich habe ihr einen Vortrag gehalten, über Hardware. Sie hat die Arme verschränkt. An ihrem Platz steht eine kleine Palme, aus Papier, sie zeigt jetzt in meine Richtung."] 
            },
            { 
                t: "Thermostat mit Tape überkleben", 
                req: "tape", 
                next: "path_temp_tape", 
                m: 10, l: 10, a: -10, b: -5, 
                r: "Ein mächtiges Stück Panzertape sichert deine Wunschtemperatur. Absolute Dominanz.",
                d: ["Unter dem Tape", "Über das Thermostat im Vorraum einen Streifen Panzertape geklebt, es stand auf 26 Grad, wegen Gabi. Jetzt bleibt es bei meiner Temperatur. Sie hat mit dem Fingernagel geprüft, ob es wirklich klebt, und den Nagel verloren."] 
            },
            { 
                t: "Heimlich auf 16 Grad runterkühlen", 
                next: "path_temp_freeze", 
                m: 5, l: -5, a: -5, b: 0, 
                r: "Du machst es zur Eishöhle. Die Server atmen leise auf, du wischst dir den Schweiß aus der Stirn.",
                d: ["Eishöhle", "Vor dem Serverraum waren es 26 Grad, und ich habe heimlich auf 16 gedreht. Die Server wurden sofort leiser. Kurz darauf hörte man aus Gabis Richtung einen Reißverschluss, einen langen."] 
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
                r: "Diplomatie rettet den Tag. Du gibst ihr Kaffee als Frostschutz. Milde gestimmt.",
                d: ["Frostschutz", "Gabi sitzt im Wintermantel am Platz, weil ich {since} auf 16 Grad gedreht habe. Ich habe ihr einen heißen Kaffee gebracht. Sie hat ihn erst nicht getrunken, nur gehalten, mit beiden Händen, durch die Handschuhe."] 
            },
            { 
                t: "Eiskalt ignorieren", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Wer friert, stört dich nicht beim Arbeiten. Reine IT-Effizienz.",
                d: ["Reine Effizienz", "Vor dem Serverraum sind es 16 Grad, und Gabi schnieft mich an, mit Schal. Ich habe nicht reagiert. Sie hat dann ihren Namen auf die Scheibe gehaucht und daneben meinen, und meinen durchgestrichen."] 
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
                r: "Kein Telefon, keine Probleme. Die Kunden hängen im Nirvana. Später droht Ärger, aber jetzt hast du Ruhe.",
                d: ["Im Nirwana", "Gabi hat mir alle schwierigen Kunden durchgestellt, weil ich ihr {since} einen Vortrag über das Thermostat gehalten habe. Beim siebten habe ich das Kabel gezogen. Die Lampe am Telefon ging aus. An ihrem leuchten jetzt acht."] 
            },
            { 
                t: "Jeden Kunden an Kevins Apparat weiterleiten", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Azubis müssen abgehärtet werden. Kevin weint leise an seinem Schreibtisch.",
                d: ["Weiter an Kevin", "Gabis Rache waren die Kunden, sie schickte mir einen nach dem anderen, und ich habe sie Kevin gegeben. Er wird das brauchen. Man hörte ihn ganz leise. Zwischendurch hat er einem Kunden etwas vorgesungen, und der blieb dran."] 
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
                r: "Egon nickt bedächtig und macht sich eine Notiz. Der Mann respektiert Vorschriften, auch wenn sie erfunden sind.",
                d: ["ISO-9001", "Egon stand vor dem Thermostat, das ich {since} zugeklebt habe, und fragte, ob das Vorschrift ist. IT-Sicherheit, habe ich gesagt. Er hat es sich aufgeschrieben. Später klebte auch auf der Heizung in seiner Werkstatt ein Streifen, sehr gerade."] 
            },
            { 
                t: "Zugeben, dass es Schikane ist", 
                rep: { "Egon": -5 },
                m: 2, l: 0, a: 5, b: 5, 
                r: "Er zieht das Tape ab. 'Kindergarten', grummelt er. Dein Meisterwerk ist zerstört.",
                d: ["Kindergarten", "Zugegeben, dass das Tape auf dem Thermostat reine Schikane ist. Egon hat es abgezogen, mit einem Ruck, die Farbe kam mit. Er hat mir den Streifen auf die Stirn geklebt und ist gegangen."] 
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
                r: "Du trommelst wie verrückt gegen die Tür. Ein genervtes Stöhnen ertönt. Die Zeit des Friedens ist vorbei.",
                d: ["Getrommelt", "Seit 45 Minuten war die einzige Kabine zu, und drinnen spielte jemand auf dem Handy. Ich habe gegen die Tür getrommelt. Es wurde gestöhnt. Dann hörte ich, wie der Ton lauter gestellt wurde."] 
            },
            { 
                t: "Zur HR-Besucher-Toilette ausweichen", 
                next: "path_toilet_hr", 
                m: 10, l: -5, a: -5, b: 0, 
                r: "Du gehst das Risiko ein und nutzt die weicheingekleidete Premium-Toilette des Vorstands.",
                d: ["Weich, mit Muster", "Die Kabine war besetzt, da bin ich auf die Toilette für die Gäste vom Vorstand. Es gibt dort Handtücher aus Stoff. Das Papier hat eine Prägung, Lilien. Ich habe leise gemacht, was ging."] 
            },
            { 
                t: "Licht heimlich ausschalten", 
                next: "path_toilet_dark", 
                m: 5, l: 10, a: -5, b: 5, 
                r: "Du drückst den Schalter und bist sofort weg. Absolute Dunkelheit für den Handy-Gamer. Ziemlich asozial, aber effektiv.",
                d: ["Klick", "In der einzigen Kabine saß seit einer Dreiviertelstunde jemand und spielte. Ich habe das Licht ausgeschaltet und bin gegangen. Unter der Tür leuchtete es noch blau, und dann rief eine Stimme: 'Hallo?'"] 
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
                r: "Du entreißt ihm sein Kabel als Pfand. Markus humpelt wütend davon.",
                d: ["Ein Pfand", "Es war Markus, der {since} die Kabine blockiert hat, er kam mit tauben Beinen heraus. Ich habe ihm das Ladekabel weggenommen. Er wollte hinter mir her. Er ist dann an der Wand entlang gehumpelt, wie jemand auf einem Schiff."] 
            },
            { 
                t: "Es dem Chef weitersagen", 
                rep: { "Dr. Wichtig": 5, "Markus": -10 },
                m: 5, l: 0, a: -5, b: -5, 
                r: "Der Chef ist begeistert von deiner Denunziation. Markus bekommt extreme Zielvorgaben aufgedrückt.",
                d: ["Neue Zielvorgaben", "Dem Chef erzählt, dass Markus auf der Toilette wohnt, mit Ladekabel. Er war begeistert von mir. Markus hat jetzt Ziele, sie passen nicht auf eine Seite. Er hat sie mit in die Kabine genommen, man hört ihn blättern."] 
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
                rem: "chocolate", 
                m: 15, l: -10, a: -10, b: 0, 
                r: "Die Schokolade glättet die Wogen perfekt. Sie lacht und sagt: 'Ausnahmsweise, Müller!'",
                d: ["Ausnahmsweise, Müller", "Frau Elster hat mich an der Gästetoilette vom Vorstand erwischt, ich war dort schon {since}. Ich habe ihr Schokolade angeboten, aus der Tupperdose. Sie hat gelacht. Dann hat sie mir gezeigt, wo die Seife mit dem Goldrand steht."] 
            },
            { 
                t: "'Ein technischer Notfall!'", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "Sie glaubt dir kein Wort. Eine Ermahnung wandert in die Personalakte.",
                d: ["Ein technischer Notfall", "Auf der Toilette für das C-Level erwischt worden. Ein technischer Notfall, habe ich gesagt. Frau Elster glaubt mir kein Wort. Es steht jetzt in meiner Akte, mit Uhrzeit und dem Zusatz 'gepfiffen'."] 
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
                r: "Du behältst das Geheimnis stumm für dich. Kevin lernt, dass das Leben hart ist.",
                d: ["Kevin im Mülleimer", "Kevin saß in der Kabine, als ich {since} das Licht ausgeschaltet habe, und ist weinend in einen Mülleimer gefallen. Er geht heute nicht mehr in den Flur. Er weiß nicht, wer es war. Er hat mich gefragt, ob ich ihn begleite, und ich habe die Lampe angesehen."] 
            },
            { 
                t: "Kevin mitleidig einen Donut geben", 
                rem: "donut", 
                rep: { "Kevin": 10 },
                m: 15, l: -5, a: -10, b: 0, 
                r: "Du erkaufst dir Vergebung. Kevin strahlt. 'Sie sind der beste Kollege!' Die Ironie ist greifbar.",
                d: ["Der beste Kollege", "Kevin einen Donut gegeben, er ist im Dunkeln in einen Mülleimer gestolpert, und das Dunkel war ich. Ich sei der beste Kollege. Er hatte noch eine Bananenschale an der Schulter, die habe ich ihm abgenommen."] 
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
                r: "Du hackst die Systemsteuerung. Ab heute wird alles in tristem Grau gedruckt. Effizienz.",
                d: ["Alles in Grau", "Magenta ist alle, und das Controlling will nichts bestellen. Ich habe den Drucker auf Schwarz-Weiß gezwungen, für das ganze Haus. Als Erstes kam ein Geburtstagsplakat heraus. Es sah aus wie eine Todesanzeige mit Luftballons."] 
            },
            { 
                t: "Einfach heimlich tauschen", 
                next: "path_printer_swap", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du nimmst dir die Kartusche, fixierst dein eigenes Problem und ignorierst den Rest.",
                d: ["Die letzte Kartusche", "Heimlich das letzte Magenta in den Drucker getan, für meinen eigenen Ausdruck. Es war ein Schild, 'Bitte Papier sparen', mit rotem Rand. Die leere Kartusche habe ich danebengestellt, da steht sie gut."] 
            },
            { 
                t: "Kartusche in deinem Büro bunkern", 
                next: "path_printer_hoard", 
                m: 10, l: 10, a: -10, b: 0, 
                r: "Du klemmst dir das schwere Paket unter den Arm und lagerst es im dunklen IT-Schrank. Wer drucken will, muss betteln.",
                d: ["Im dunklen Schrank", "Es gibt noch eine einzige Kartusche Magenta im Haus, und sie steht in meinem IT-Schrank, unter einer Decke. Wer drucken will, muss betteln. Es hat noch keiner gebettelt, aber zwei sind langsam an meiner Tür vorbeigegangen."] 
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
                r: "Du machst dich unsichtbar. Es ist egal, wer den Staub beseitigt.",
                d: ["Ins Exil", "Jemand ist in die leere Kartusche getreten, die ich {since} am Drucker stehen ließ, und der Flur ist rosa. Ich bin in den Serverraum. Die Fußspuren enden vor der Kantine, dort ist einer umgekehrt, man sieht es genau."] 
            },
            { 
                t: "Egon alarmieren", 
                rep: { "Egon": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Egon bekommt fast einen Herzkasper, als er die Sauerei sieht. Er flucht auf seine Besuchszeiten.",
                d: ["Bis zur Kantine", "Der ganze Flur voll Magenta, das war meine alte Kartusche und der Fuß von jemand anderem. Ich habe Egon geholt. Er hat sich ans Herz gefasst, mit der Hand, mit der er vorher den Boden berührt hatte."] 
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
                r: "Du beharrst darauf, ihn nicht zu haben. Der Pitch vom Marketing sieht furchtbar aus, der Chef tobt.",
                d: ["Was für ein Toner?", "Das Marketing stand vor meiner Tür und brauchte Magenta für den Pitch, das ich {since} gebunkert habe. Ich habe keins, habe ich gesagt. Hinter mir ist die Decke vom Schrank gerutscht. Keiner hat hingesehen, sie weinten schon."] 
            },
            { 
                t: "Den Toner für Ruhe hergeben", 
                m: 15, l: -5, a: -10, b: -5, 
                r: "Sie bedanken sich unter Tränen. Du bist der König des Bürostoffs.",
                d: ["Unter Tränen", "Dem Marketing die letzte Kartusche gegeben, sie haben mir die Hand gedrückt, alle vier. Chantal hat sie getragen wie ein Neugeborenes. An der Ecke haben sie noch einmal gewinkt, ich glaube, mit der Kartusche."] 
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
                r: "Mit großen Worten über 'Windows Update 40H' glättest du die Wogen. Reine Täuschung.",
                d: ["Windows Update 40H", "Die Jahresbilanz vom Chef kam ganz in Grau heraus, weil ich {since} die Farbe abgestellt habe. Ein Treiberfehler, 40H, habe ich gesagt. Er nickte. Er hat dann auf ein Tortenstück gezeigt und gefragt, ob das wir sind oder die Konkurrenz."] 
            },
            { 
                t: "'Einsparungsmaßnahme!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "Sich beim Chef mit Einsparungen wichtig tun, klappt nie. Deine Boni sind passé.",
                d: ["Einsparungsmaßnahme", "Dem Chef erklärt, dass seine grauen Diagramme Geld sparen, das Magenta ist ja alle. Er hat mit dem Finger auf den Verlust gezeigt. In Rot hätte man ihn wenigstens gleich gesehen. Mein Bonus ist weg."] 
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
                r: "Du flüsterst Gabi zu, dass es sich um Industriespionage der Konkurrenz handeln könnte. Sie wird kreidebleich.",
                d: ["Industriespionage", "Am Empfang stand ein rosa Kuchen ohne Zettel, und ich habe Gabi zugeflüstert, dass die Konkurrenz so etwas schickt. Sie wurde weiß. Sie hat ihren Stuhl zurückgeschoben, bis zur Wand, und den Locher mitgenommen."] 
            },
            { 
                t: "Den Kuchen heimlich in Tupperdosen entsorgen", 
                loot: "donut", 
                next: "path_cake_hide", 
                m: 5, l: 5, a: 5, b: 0, 
                r: "Du räumst ihn feige in den Müll, um Panik zu vermeiden. Ein kleines Stück nimmst du als Loot mit.",
                d: ["In Tupperdosen", "Einen riesigen Kuchen vom Empfang geräumt, heimlich, damit keiner Panik bekommt. In den Müll. Ein kleines Stück habe ich behalten. Unter dem Zuckerguss stand etwas, ich habe nur noch eine Fünf lesen können."] 
            },
            { 
                t: "Sich todesmutig ein Stück abschneiden", 
                next: "path_cake_reception", 
                m: 10, l: 5, a: -10, b: 0, 
                r: "Du nimmst ein massives Stück. Schmeckt nach Erdbeer und Pappe. Aber Zucker ist Zucker.",
                d: ["Erdbeer und Pappe", "Niemand traute sich an den rosa Kuchen am Empfang, da habe ich mir ein Stück abgeschnitten, ein großes. Er schmeckt nach Erdbeer und nach dem Karton. Gabi hat auf die Uhr gesehen und meinen Puls genommen."] 
            }
        ]
    },
    {
        id: "sq_bday_2a",
        kind: "text",
        title: "Überraschung",
        reqStory: "path_cake_reception",
        text: "Eine Stunde später tanzt der gesamte Vertrieb im Kreis. Der Kuchen war anscheinend 'Spezial-Gebäck' von Jürgens Amsterdam-Urlaub.",
        opts: [
            { 
                t: "Sich panisch an HR wenden", 
                rep: { "Frau Elster": 5, "Markus": -10 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Frau Elster riecht den Braten und sperrt den Vertrieb ein. Du bist der Verräter der Freude.",
                d: ["Amsterdam", "Der Kuchen am Empfang war von Jürgen, aus Amsterdam, und der Vertrieb tanzt im Kreis. Ich habe es gemeldet. Frau Elster hat die Tür abgeschlossen. Durch das Glas sah man, dass es ihnen gar nichts ausmacht, der Kreis passte genau hinein."] 
            },
            { 
                t: "Mitfeiern und tanzen", 
                rep: { "Markus": 5 },
                m: 20, l: -15, a: -10, b: 5, 
                r: "Du lachst hysterisch mit. Keine Tickets mehr heute, alles leuchtet in bunten Farben.",
                d: ["Alles leuchtet", "Mit dem Vertrieb getanzt, im Kreis, wegen des Kuchens, von dem ich {since} gegessen habe. Alles leuchtet. Jürgen war in Amsterdam. Ich habe mich lange mit dem Wasserspender unterhalten, er hatte sehr gute Antworten."] 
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
                r: "Sie plustert sich stolz auf. Du bist auf der guten Seite der Rezeption.",
                d: ["Zwei Wachmänner", "Gabi hat den Sicherheitsdienst geholt, wegen des Kuchens, vor dem ich sie {since} gewarnt habe. Sie haben ihn mit einem Stock berührt. Dann in den Müll, mit Handschuhen. Ich habe ihr gratuliert, und sie hat an ihrem Telefon ein Fähnchen angebracht."] 
            },
            { 
                t: "Den Einsatz zynisch kommentieren", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Gabi nimmt dir das übel. 'Vorsicht ist besser als Nachsicht, Herr Müller!'",
                d: ["Vorsicht, Herr Müller", "Zwei Männer mit Funkgerät haben am Empfang einen Kuchen entschärft. Ich fragte, ob sie erst die Kerzen durchgeschnitten haben. Gabi fand das nicht komisch. Der Jüngere hatte Zuckerguss am Schnurrbart, da habe ich nicht weiter gefragt."] 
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
                r: "Zugeben ist bei Management-Themen gefährlich. Der Chef hasst dich inständig für deine Dreistigkeit.",
                d: ["Hygiene", "Der Kuchen, den ich {since} weggeworfen habe, war vom Chef, zum Fünfzigsten, ohne Laktose. Ich habe es zugegeben. Hygienegründe. Er hat lange nichts gesagt und dann, sehr langsam, die Kerzen aus seiner Jackentasche genommen."] 
            },
            { 
                t: "Kevin war's!", 
                rep: { "Dr. Wichtig": 10, "Kevin": -10 },
                m: 5, l: 0, a: 0, b: -5, 
                r: "Wieder muss Kevin herhalten. Der Boss brüllt den armen Kerl an, und du bist fein raus.",
                d: ["Wieder Kevin", "Dr. Wichtig sucht den, der seinen Geburtstagskuchen weggeworfen hat. Kevin, habe ich gesagt. Man hörte es bis zu mir. Kevin hat sich entschuldigt und ihm ein Teelicht auf einen Zwieback gestellt."] 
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
                r: "PSSSHH! Das ganze Büro ist in eine weiße Pulverwolke gehüllt. Das Feuer ist aus, aber alle husten.",
                d: ["PSSSHH", "Aus dem Mülleimer neben mir stieg Qualm, da hatte jemand eine Kippe hineingeworfen. Ich habe gelöscht. Das ganze Büro ist weiß, und alle husten. Holger sieht aus wie sein eigener Großvater."] 
            },
            { 
                t: "Wasserflasche drüber kippen", 
                next: "path_fire_water", 
                m: 10, l: -5, a: -5, b: 0, 
                r: "Lutschpuff! Es zischt und riecht eklig nach verbranntem Papier, aber Gefahr gebannt.",
                d: ["Lutschpuff", "In meinem Papierkorb kokelte etwas, und ich habe die Wasserflasche hineingegossen. Es zischte. Es war die mit Kohlensäure. Jetzt riecht es nach nassem Lagerfeuer und ein bisschen nach Zitrone."] 
            },
            { 
                t: "Kevin anweisen, das Ding rauszutragen", 
                rep: { "Kevin": -5 },
                next: "path_fire_kevin", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Kevin trägt den kokelnden Eimer wie eine Bombe durch den Flur. Du verschließt schnell deine Tür.",
                d: ["Wie eine Bombe", "Mein Mülleimer qualmte, und ich habe Kevin gebeten, ihn hinauszubringen. Er trug ihn mit gestreckten Armen durch den Flur. Alle machten Platz. Ich habe die Tür geschlossen und ihm durch das Milchglas nachgesehen, er wurde kleiner und grauer."] 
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
                r: "Heldentum zieht immer. Wichtig klopft dir staubig auf die Schulter.",
                d: ["Wir leben", "Der Chef kam niesend herein, wegen des Pulvers, das ich {since} über alles gesprüht habe. Ich habe uns gerettet, habe ich gesagt. Er klopfte mir auf die Schulter, und wir waren beide für einen Moment nicht zu sehen."] 
            },
            { 
                t: "Es war eine Brandschutz-Übung!", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "Er ist wenig begeistert. Du darfst danach selbst den Staub wischen.",
                d: ["Eine Übung", "Das Löschpulver im Büro als Brandschutzübung ausgegeben. Der Chef hat geniest und mir einen Lappen gereicht. Zwei Stunden habe ich gewischt. Unter meiner Tastatur war es sauber, man sieht jetzt für immer, wo sie steht."] 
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
                r: "Man akzeptiert deinen Heldentat-Bericht, auch wenn es widerlich riecht.",
                d: ["Kaltes Lagerfeuer", "Im Flur riecht es nach Lagerfeuer, seit ich {since} den Papierkorb gelöscht habe. Ich habe erzählt, wie es war. Mit jeder Runde wurden die Flammen höher. Bei Gabi gingen sie mir schon bis zur Brust."] 
            },
            { 
                t: "Einen Ventilator aufstellen", 
                m: 10, l: 5, a: -10, b: 0, 
                r: "Gute Luftbewegung verschafft Erleichterung für die Nase und Gemüt.",
                d: ["Ein Ventilator", "Einen Ventilator in den Flur gestellt, es stinkt nach nasser Asche, das kommt aus meinem Papierkorb. Jetzt riecht es bei uns besser. Dafür hat das Controlling angerufen und gefragt, ob es brennt."] 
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
                r: "Kevin ist selig. Manchmal tut Güte gar nicht so weh.",
                d: ["Mitarbeiter des Monats", "Kevin ist im Newsletter, weil er meinen brennenden Mülleimer hinausgetragen hat. Mit Foto. Ich habe ihm gratuliert. Er hat den Eimer behalten dürfen, er steht jetzt auf seinem Tisch, mit einer Topfpflanze darin."] 
            },
            { 
                t: "'Das war deine Anweisung!'", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "Du nimmst ihm den Titel weg. Kevin stürzt in eine tiefe Depression.",
                d: ["Meine Anweisung", "Dem Newsletter geschrieben, dass der brennende Eimer meine Idee war, ich habe Kevin {since} damit losgeschickt. Jetzt steht mein Name dort. Über seinem Foto. Kevin hat den Ausdruck von der Pinnwand genommen, die Nadeln hat er dagelassen."] 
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
                r: "Du wählst die Hotline und landest in der Warteschleife. 'Für Elise', in Endlosschleife, dazwischen eine Stimme, die deine Position nennt: elf. Ein Stück später: elf. Deine Lebenszeit verrinnt.",
                d: ["Position elf", "Mein Paket mit den Kopfhörern ist weg, und ich habe bei der Post angerufen. 'Für Elise.' Position elf. Später: Position elf. Ich habe angefangen, den linken Teil auf dem Tisch mitzuspielen, Holger hat nach einer Weile den rechten übernommen."]
            },
            { 
                t: "Die Flure nach Kartons absuchen", 
                loot: "cable",
                next: "path_parcel_search", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Kein Paket in Sicht. Aber hey, du findest ein vergessenes hochwertiges Videokabel unter einem Tisch im HR!",
                d: ["Ein Videokabel", "Meine Kopfhörer sollen im Haus sein, also habe ich in jede Ecke gesehen. Kein Paket. Unter einem Tisch bei HR lag ein sehr gutes Videokabel. Ich war dort eine Weile auf den Knien, und zwei Damen haben ihre Handtaschen auf den Schoß genommen."] 
            },
            { 
                t: "Egon lauthals der Lüge bezichtigen", 
                rep: { "Egon": -10 },
                next: "path_delivery_egon", 
                m: 5, l: 0, a: 10, b: 5, 
                r: "Egon wird stinksauer und schmeißt dich aus seinem Kabuff. Der Konflikt eskaliert.",
                d: ["Aus dem Kabuff", "Egon soll mein Paket angenommen haben, er sagt nein, und ich habe ihn einen Lügner genannt. Laut. Er hat mich hinausgeschoben, mit dem Besen, ganz langsam, wie einen Haufen Laub."] 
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
                r: "Du musst kaputte Glühbirnen im Büro ab sofort selber wechseln.",
                d: ["Ganz unten auf der Liste", "Egon repariert bei uns nichts mehr, seit ich ihn {since} einen Lügner genannt habe. Ich bin stur geblieben. Die Glühbirne über mir habe ich selbst gewechselt, auf dem Drehstuhl. Sie ist jetzt drin, aber sie brummt."] 
            },
            { 
                t: "Reumütig eine Schokolade bringen", 
                rem: "chocolate", 
                rep: { "Egon": 10 },
                m: 15, l: -5, a: -10, b: 0, 
                r: "Du entschuldigst dich. Egon nimmt die Nervennahrung knurrend an.",
                d: ["Nervennahrung", "Mit Schokolade zu Egon in den Keller gegangen, ich hatte ihn wegen meines Pakets angeschrien. Er hat geknurrt und sie genommen. Er brach sie genau in der Mitte durch, hat beide Hälften angesehen und mir keine gegeben."] 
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
                loot: "headphones",
                rep: { "Kevin": 5 },
                m: 15, l: 0, a: -5, b: 0, 
                r: "Er wollte es dir nach seiner Pause bringen. Erledigt, ohne Groll.",
                d: ["Nach der Pause", "Kevin hatte mein Paket, die ganze Zeit, das sagte mir die Post nach 45 Minuten 'Für Elise'. Ich habe ihn ruhig gefragt. Er wollte es mir nach der Pause bringen. Beim Hinausgehen hat er die Melodie gepfiffen, er kann nichts dafür."] 
            },
            { 
                t: "Kevin anbrüllen", 
                loot: "headphones",
                rep: { "Kevin": -10 },
                m: 10, l: 0, a: 5, b: 0, 
                r: "Kevin schiebt zitternd das Paket unter seinem Tisch hervor. Du entreißt es ihm wütend.",
                d: ["Unter seinem Tisch", "Kevin angebrüllt, mein Paket lag bei ihm, und ich hing seinetwegen {since} in der Warteschleife. Er schob es mit dem Fuß unter dem Tisch hervor. Ich riss es an mich. Darauf klebte ein Zettel, 'Für Herrn Müller, nicht vergessen'."] 
            }
        ]
    },
    {
        id: "sq_delivery_2c",
        kind: "text",
        title: "Der Karton-Berg",
        reqStory: "path_parcel_search",
        text: "Deine Suche im HR-Bereich war verdächtig. Frau Elster ermahnt dich: 'Die Flure sind kein Privat-Detektivbüro, Müller!'",
        opts: [
            { 
                t: "'Mein Eigentum!'", 
                rep: { "Frau Elster": -10 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "Sie verfasst eine sehr wütende Aktennotiz über dich. Nicht gut.",
                d: ["Mein Eigentum", "Frau Elster hat mich ermahnt, ich soll nicht unter fremden Tischen nach Paketen suchen. Es ist mein Eigentum, habe ich gerufen. Sie schrieb eine Aktennotiz. Sie hat dabei so fest gedrückt, dass man sie auf den nächsten vier Seiten auch lesen kann."] 
            },
            { 
                t: "Sofort kapitulieren", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: -5, b: -5, 
                r: "Demut heilt jede HR-Wunde. Du murmelst Entschuldigungen und gehst.",
                d: ["Demut", "Bei Frau Elster entschuldigt, weil ich {since} in den Büros nach meinem Karton gesucht habe. Ich habe gemurmelt. Sie hat gesagt, lauter. Ich habe lauter gemurmelt, und da hat sie den Stift wieder hingelegt."] 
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
                r: "Du lässt Kevin in den Abgrund kriechen. Er flucht leise, während du genüsslich zusiehst.",
                d: ["In den Abgrund", "Ein Monitor sollte umgesteckt werden, und unter meinem Tisch ist alles verknotet. Ich habe Kevin hinuntergeschickt. Man sah nur noch die Schuhe. Nach zehn Minuten hat eine Stimme gefragt, ob hier unten schon einmal jemand war, da sei ein Brot."] 
            },
            { 
                t: "Einfach fest am obersten Kabel ziehen", 
                next: "path_cable_pull", 
                m: 5, l: -5, a: 5, b: 5, 
                r: "Ein gewagter Ruck. Ein lauter Knall. Irgendein Gerät ist gerade ausgefallen. Mutig, aber töricht.",
                d: ["Ein Ruck", "Unter dem Tisch waren hundert Kabel, ich habe am obersten gezogen. Es knallte. Meins war es nicht, bei mir lief alles weiter. Ich habe das lose Ende eine Weile in der Hand gehalten und dann in die Hosentasche gesteckt."] 
            },
            { 
                t: "Mit Schrauben und Kabelbindern Ordnung schaffen", 
                req: "screw", 
                next: "path_cable_order", 
                m: 15, l: -10, a: -10, b: -5, 
                r: "Du investierst eine halbe Stunde Schweiß. Danach sieht es perfekt geordnet aus. Die reine IT-Ästhetik.",
                d: ["Kabelästhetik", "Eine halbe Stunde unter dem Schreibtisch gelegen und mit Kabelbindern Ordnung gemacht. Alles liegt parallel, nach Dicke. Ich habe die Taschenlampe angelassen, damit man es sieht, und meinen Stuhl zur Seite gerollt."] 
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
                r: "Der Boss fordert eine extreme Sicherheitsüberprüfung, aber er merkt die Kabel-Lüge nicht. Puh.",
                d: ["Von außen", "Mein Ruck am Kabel {since} hat den Rechner vom Chef ausgemacht. Ein Angriff, habe ich gesagt, von außen, tausend Computer zugleich. Er möchte jetzt eine Überprüfung. Ich soll sie leiten. In meiner Hosentasche war noch das Kabel."] 
            },
            { 
                t: "Leise weinen und zitternd gestehen", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 15, 
                r: "Er lacht grausam und erteilt dir eine Rüge. Deine Schwäche widert ihn an.",
                d: ["Zitternd gestanden", "Dem Chef unter Tränen gestanden, dass ich ihm den Strom gezogen habe, aus Versehen, von meinem Tisch aus. Er hat gelacht, nicht schön. Danach bekam ich eine Rüge. Er musste sie mit der Hand schreiben, sein Rechner war ja aus."] 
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
                r: "Dein Hochmut treibt Egon zur Raserei. Er verlässt wütend das Büro.",
                d: ["So macht man das", "Egon stand gerührt vor meinen sortierten Kabeln, und ich habe ihm gesagt, er könnte das auch mal so machen. Er wurde rot. An der Tür hat er sich noch einmal umgedreht und auf eines gezeigt, es liegt schief, und seitdem sehe ich es."] 
            },
            { 
                t: "Bescheiden den Kopf senken", 
                rep: { "Egon": 10 },
                m: 15, l: 0, a: -5, b: 0, 
                r: "Egon klopft dir gerührt auf die Schultern. Du bist sein neuer Lieblingsmann in der Firma.",
                d: ["Kabel-Poesie", "Egon hat unter meinen Tisch gesehen, dort habe ich {since} alles ordentlich gebunden. Sagenhaft. Ich habe den Kopf gesenkt, und er klopfte mir auf die Schulter. Er hat ein Foto gemacht, mit dem Klapphandy, es hat 'Klick' gesagt."] 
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
                r: "Du agierst zur Abwechslung wie ein echter Mentor. Er ist dir zutiefst dankbar.",
                d: ["Frei wegen Staub", "Kevin niest im Minutentakt, seit ich ihn {since} unter meinen Tisch geschickt habe. Ich habe ihm frei gegeben. Er hat sich bedankt, dreimal unterbrochen. Man konnte ihn noch auf dem Parkplatz hören und dann im Auto, etwas dumpfer."] 
            },
            { 
                t: "Zynisch antworten: 'Gesundheit!'", 
                rep: { "Kevin": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Er wünscht dich zur Hölle und niest dir auf die Tastatur.",
                d: ["Gesundheit", "Kevin hat eine Stauballergie, von meinem Kabelsalat, und wollte Urlaub. 'Gesundheit!', habe ich gesagt. Da hat er auf meine Tastatur geniest. Mit Anlauf. Die Leertaste klemmt seitdem, und ich möchte nicht wissen, womit."] 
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
                r: "PENG! Das Glas klirrt. Frau Elster dreht sich empört um. Du hast das Fenster-Duell gewonnen.",
                d: ["PENG", "Frau Elster hatte im Dezember das Flurfenster ganz offen, und meine Notizen flogen. Ich habe es zugeschlagen. Das Glas hat gezittert. Sie auch. Wir haben uns angesehen, zwischen uns kam noch ein Zettel herunter, 'Müller anrufen'."] 
            },
            { 
                t: "Leiden und dicke Jacke anziehen", 
                next: "path_window_suffer", 
                m: 5, l: -5, a: -5, b: 0, 
                r: "Mit Mütze und Schal am Schreibtisch wirkst du wie ein Polarforscher, aber du riskierst keinen HR-Krieg.",
                d: ["Polarforscher", "Mit Mütze und Schal am Schreibtisch gesessen, Frau Elster lüftet, im Dezember. Ich habe nichts gesagt. Mit Handschuhen trifft man immer zwei Tasten auf einmal. Ich habe einem Kunden 'Mizt freundlicjen Grüßen' geschrieben."] 
            },
            { 
                t: "Als Gegenmaßnahme die Heizung aufdrehen", 
                next: "path_window_heat", 
                m: 10, l: 5, a: 5, b: 5, 
                r: "Du stellst das Heizungsventil auf 5. Klimawandel leicht gemacht im eigenen Büro.",
                d: ["Stufe fünf", "Frau Elster reißt das Fenster auf, ich drehe die Heizung auf, bis zum Anschlag. In der Mitte des Raums trifft es sich, da steht jetzt Nebel. Holger sitzt genau darin und sagt, es sei wie an der Nordsee."] 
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
                r: "Sie lässt sich nicht beirren. Dann musst du eben Leitungswasser trinken.",
                d: ["Leitungswasser", "Frau Elster hat mein Büro von der Kaffeebestellung gestrichen, weil ich {since} das Fenster zugeschlagen habe. Ich habe protestiert. Sie hat mir einen Becher hingestellt, leer, und auf den Wasserhahn gezeigt."] 
            },
            { 
                t: "Einen Donut zur Versöhnung anbieten", 
                rem: "donut", 
                rep: { "Frau Elster": 10 },
                m: 15, l: -5, a: -10, b: 0, 
                r: "Der Zucker bricht ihren Zorn. Du stehst wieder auf der Kaffeeliste.",
                d: ["Wieder auf der Liste", "Mit einem Donut bei Frau Elster gewesen, wegen des Fensters und wegen des Kaffees. Sie hat ihn gegessen, mit Messer und Gabel. Dann stand mein Name wieder da, in Bleistift, sie sagte, erst einmal."] 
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
                r: "Er lacht noch lauter und nimmt den Satz mit: Im nächsten Meeting stellt er dich als 'unseren Polarforscher' vor. Die Flocken wehen weiter herein, aber der Chef lacht mit dir. Solange es lustig bleibt.",
                d: ["Unser Polarforscher", "Es schneit ins Büro, ich sitze mit Mütze da, und der Chef hat mich gesehen. Survival-Training, habe ich gesagt. Er lachte so sehr, dass er sich an der Tür festhalten musste. Auf meiner Tastatur lag eine Flocke, auf dem F."]
            },
            { 
                t: "Ihm pampig kommen", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 15, 
                r: "Er brüllt zurück und verbietet Winterjacken, um den 'Dresscode' zu wahren. Idiotisch.",
                d: ["Der Dresscode", "Der Chef fand meine Winterjacke komisch, und ich bin pampig geworden, es schneit ja herein. Jetzt sind Jacken verboten. Alle frieren, wegen mir. Ich habe mir zwei Hemden übereinandergezogen, das zweite falsch herum, es hat keiner etwas gesagt."] 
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
                r: "Du schickst ihn weg. Er dreht daraufhin den Hauptwasserhahn aus Rache zu.",
                d: ["Hauptwasserhahn", "Egon hat getobt, weil ich {since} die Heizung ganz aufgedreht habe, und ich habe ihn weggeschickt. Dann kam kein Wasser mehr. Im ganzen Haus. Er saß in seinem Kabuff, mit einem Glas Wasser vor sich, und hat es gerade gerückt."] 
            },
            { 
                t: "Eine Lüge erfinden: 'Feuchtigkeit im System!'", 
                m: 10, l: 0, a: 5, b: 0, 
                r: "Er kratzt sich am Kopf und kauft dir die schwachsinnige Notlüge zähneknirschend ab.",
                d: ["Feuchtigkeit im System", "Egon erklärt, warum die Heizung auf fünf stehen muss: Feuchtigkeit im System. Er hat sich am Kopf gekratzt. Dann hat er die Hand flach an die Wand gelegt, eine ganze Minute, und gesagt: 'Hm.'"] 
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
                r: "Du schreibst einen zynischen Kommentar ins Forum: 'Kein Chef der Welt würde Laufbänder im Serverraum fordern!' ... Dann drehst du dich um und siehst Dr. Wichtig mit einem Maßband im Flur stehen. Verdammt.",
                d: ["Total unrealistisch", "Auf Steam gibt es ein Spiel über einen Admin, der aussieht wie ich. Kein Chef würde Laufbänder im Serverraum fordern, habe ich ins Forum geschrieben. Dann sah ich Dr. Wichtig im Flur, mit einem Maßband."]
            },
            { 
                t: "Shut up and take my money! - auf Steam ansehen", 
                m: 2, l: 5, a: 0, b: 10, 
                r: "ZACK! Dr. Wichtig steht plötzlich hinter dir. 'Müller! Bezahle ich Sie fürs Spielen?!' Du klickst das Fenster panisch zu, hast dir die Shop-Seite aber noch heimlich gemerkt. Falls du das Projekt unterstützen willst: Die Steam-Version mit Cloud-Speicherstand und Erfolgen findest du unter https://store.steampowered.com/app/4487580/ - über eine Bewertung freue ich mich sehr.",
                d: ["Fürs Spielen bezahlt", "Der Chef hat mich dabei erwischt, wie ich mir auf Steam ein Spiel ansah, es heißt Layer8Problem. Panisch zugeklickt. Er wollte wissen, worum es geht. Um einen Mann, habe ich gesagt, der gestört wird."]
            },
            { 
                t: "'Ich erlebe das jeden Tag, warum sollte ich es spielen?'", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Absolut verständlich. Warum sollte man Geld ausgeben, um sich von digitalen Kollegen nerven zu lassen, wenn die echten Kollegen das völlig kostenlos machen? Du schließt den Tab kopfschüttelnd.",
                d: ["Kenne ich schon", "Es gibt jetzt ein Spiel über einen Admin im Büro, mit nervigen Kollegen. Ich habe den Tab geschlossen. Das habe ich hier umsonst. Holger stand hinter mir und fragte, ob er darin auch vorkommt."]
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
            r: "Du trägst ihn zum Container. Auf halbem Weg kommt Frau Elster vorbei und nickt dir anerkennend zu. Zwei Stunden später steht auf dem Flur ein neuer Karton. Darauf: 'NICHT WEGWERFEN'.",
            d: ["Der Nachfolger", "Im Flur stand seit Monaten der Karton von R. Schmidt, 'NICHT WEGWERFEN', und ich habe ihn zum Container getragen. Frau Elster nickte mir zu. Zwei Stunden später stand dort ein neuer. Die Schrift ist dieselbe."]
        },
        {
            t: "Kurz reinschauen. Nur ganz kurz.",
            loot: "screw",
            m: 8, l: 5, a: 0, b: 5,
            r: "Zwei Kaffeetassen mit eingetrocknetem Inhalt, ein Aktenordner 'Q3 2018' und ganz unten ein Schraubendreher. Du nimmst den Schraubendreher. Die Tassen lässt du drin, aus Respekt.",
            d: ["Zwei Tassen, aus Respekt", "In den Karton von Rüdiger Schmidt gesehen, er hat 2019 gekündigt. Zwei Tassen und ein Ordner. Den Schraubendreher habe ich genommen. Die Tassen nicht, in der einen steht noch der Löffel, er steht von allein."]
        },
        {
            t: "Unter den Ordnern weiterwühlen.",
            loot: "manual",
            m: 15, l: 0, a: 5, b: 5,
            r: "Ganz unten, unter einer Lage Werbekugelschreiber, liegt ein Windows-95-Handbuch. Rüdiger hat auf die erste Seite geschrieben: 'Falls doch nochmal jemand fragt.' Er wusste Bescheid.",
            d: ["Falls doch nochmal jemand fragt", "Ganz unten in einem alten Umzugskarton lag ein Windows-95-Handbuch, mit einer Zeile vorn darin. 'Falls doch nochmal jemand fragt.' Ich habe gefragt, laut, in den Flur. Dann habe ich es mitgenommen."]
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
            r: "Eingesteckt. In dem Moment kommt jemand mit einem Kaffeebecher um die Ecke, setzt sich an genau diesen Schreibtisch und fährt den Rechner hoch. Er war nur kurz weg. Ihr schaut euch an. Niemand sagt etwas.",
            d: ["Er war nur kurz weg", "Aus der Schublade eines leeren Schreibtischs eine Rolle Tape genommen, da saß doch keiner mehr. Dann kam er, mit Kaffee, und setzte sich. Wir haben uns angesehen. Ich habe ihm zugenickt, und er hat langsam zurückgenickt, und das Tape war in meiner Hand."]
        },
        {
            t: "Den unbeschrifteten Stick einstecken.",
            loot: "usb_stick",
            m: 5, l: 5, a: 5, b: 10,
            r: "Ein unbeschrifteter Stick. Könnte ein Boot-Stick sein, könnte auch die private Fotosammlung von jemandem sein. Du steckst ihn ein und beschließt, das nie herauszufinden.",
            d: ["Unbeschriftet", "An einem verlassenen Platz lag ein Stick ohne Namen, und ich habe ihn eingesteckt. Ich will nicht wissen, was darauf ist. Ich habe ihn heute viermal in der Tasche umgedreht."]
        },
        {
            t: "Schublade zuschieben und weitergehen.",
            m: 3, l: 0, a: -5, b: -5,
            r: "Du schiebst sie zu. Später am Tag hörst du jemanden fluchen, weil sein Tape verschwunden ist. Nicht deins. Zum ersten Mal heute fühlst du dich moralisch überlegen.",
            d: ["Nicht meins", "Eine offene Schublade zugeschoben, es lagen Tape und Traubenzucker darin. Später fluchte dort jemand, sein Tape ist weg. Ich war es nicht. Ich bin extra noch einmal vorbeigegangen, mit leeren Händen, ein bisschen nach außen gedreht."]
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
            r: "Vier Monate Blockade, beendet mit drei Klicks. Der Raum ist frei und innerhalb einer Stunde dreifach überbucht. Und irgendwo in diesem Gebäude hat soeben jemand bemerkt, dass sein Tarnschild verschwunden ist.",
            d: ["Drei Klicks", "Raum Kreativ 2 ist seit vier Monaten für ein Projekt Phoenix belegt, das keiner kennt, und ich habe es storniert. Eine Stunde danach war er dreifach vergeben. Die drei Gruppen standen davor, und jede hatte einen Beamer dabei."]
        },
        {
            t: "Den leeren Raum heimlich selbst nutzen",
            next: "path_phoenix_nutzen",
            m: 15, l: 10, a: -10, b: 0,
            r: "Ein dauerhaft gebuchter, dauerhaft leerer Raum ist der ruhigste Ort der Firma. Du erledigst dort ungestört eine Stunde Papierkram in himmlischer Stille. Wer auch immer Phoenix ist: Ihr teilt jetzt ein Versteck, ohne euch zu kennen.",
            d: ["Himmlische Stille", "Den immer gebuchten, immer leeren Raum Kreativ 2 selbst benutzt. Eine Stunde Papierkram, kein Mensch. Auf dem Tisch war ein Ring von einer Tasse, noch feucht, und ich habe meine genau danebengestellt."]
        },
        {
            t: "Gabi fragen, was Phoenix ist",
            rep: { "Gabi": 3 },
            next: "path_phoenix_gabi",
            m: 10, l: 5, a: 0, b: 0,
            r: "Gabi schaut nach links, nach rechts, und senkt die Stimme: 'Frag nicht nach Phoenix. Aber WENN du fragst: Es hat mit dem dritten Stock zu tun. Und mit Herrn Rademacher.' Es gibt keinen Herrn Rademacher in dieser Firma. Nicht mehr.",
            d: ["Frag nicht nach Phoenix", "Gabi nach dem Projekt gefragt, das seit Monaten Raum Kreativ 2 belegt. Sie sah nach links und rechts. Der dritte Stock, und ein Herr Rademacher. Den gibt es hier gar nicht. Nicht mehr, hat sie gesagt und ihr Telefon mit der Hand zugedeckt."]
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
            r: "Du lässt dich von Schreibwaren nicht einschüchtern. Der Raum bleibt frei. In den folgenden Tagen fallen Kleinigkeiten auf: Dein Bürostuhl ist morgens anders eingestellt. Deine Fenster-Jalousie klemmt. Dein Name im Buchungssystem hat plötzlich einen Tippfehler. Krieg hat viele Formen.",
            d: ["Blockschrift", "An meinem Monitor klebte ein Zettel, die Buchung sei ABSICHT gewesen, die ich {since} storniert habe. Unterschrieben mit P. Ich lasse mich von Schreibwaren nicht einschüchtern. Mein Stuhl war danach drei Zentimeter niedriger, ich habe nachgemessen."]
        },
        {
            t: "Im Raum auf der Lauer liegen",
            m: 25, l: 5, a: 10, b: 0,
            r: "Du verbringst deine Pause versteckt hinter dem Flipchart in Kreativ 2. Niemand kommt. Natürlich kommt niemand. Als du entnervt aufgibst und gehst, liegt auf dem Tisch ein zweites Post-it: 'Nett versucht.' Es war vorhin noch nicht da.",
            d: ["Nett versucht", "Die Pause hinter dem Flipchart in Kreativ 2 verbracht, um zu sehen, wer P. ist. Niemand kam. Als ich ging, lag auf dem Tisch ein Zettel: 'Nett versucht.' Der Kugelschreiber daneben war meiner."]
        },
        {
            t: "Die Buchung gehorsam wiederherstellen",
            m: 5, l: 10, a: 5, b: 0,
            r: "Du gehorchst einem Post-it. Die Serienbuchung läuft wieder, der Raum ist wieder offiziell belegt und tatsächlich leer, die Ordnung der Dinge ist wiederhergestellt. Am Nachmittag liegt ein Stück eingeschweißter Streuselkuchen auf deiner Tastatur. Phoenix bedankt sich.",
            d: ["Streuselkuchen", "Einem Zettel gehorcht und die Buchung für Projekt Phoenix wiederhergestellt, die ich {since} gelöscht habe. Am Nachmittag lag ein Stück Streuselkuchen auf meiner Tastatur. Eingeschweißt. Ich habe daran gerochen, es ist Kirsche."]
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
            r: "'Vier Monate Serienbuchung für Mittagsschlaf, Egon?' Er faltet die Zeitung, steht auf und geht wortlos. Ab nächster Woche ist der Raum wirklich frei. Dafür 'klemmt' die Heizung in deinem Büro neuerdings auffällig oft, und Egon hat leider gerade nie Zeit.",
            d: ["DAS ist Projekt Phoenix?", "Ich saß in Kreativ 2, und herein kam Egon, mit Thermoskanne und Zeitung. Vier Monate Buchung für einen Mittagsschlaf, habe ich gesagt. Er hat die Zeitung gefaltet, sehr klein, und ist gegangen. Der Stuhl, auf dem er sitzen wollte, hat ein Kissen."]
        },
        {
            t: "Den Raum respektvoll abtreten",
            rep: { "Egon": 3 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Der Mann herrscht seit Jahrzehnten über dieses Gebäude - er hat sich einen ruhigen Raum schlicht verdient. Du packst deine Sachen. An der Tür sagt Egon, ohne aufzublicken: 'Mittwochs bin ich nich da.' Es ist eine Einladung. Die größte, die er zu vergeben hat.",
            d: ["Mittwochs", "Egon ist Projekt Phoenix, er macht in Raum Kreativ 2 die Augen zu. Ich habe meine Sachen gepackt. 'Mittwochs bin ich nich da', hat er gesagt, ohne aufzusehen. Ich habe es mir auf die Hand geschrieben."]
        },
        {
            t: "Ein Schweigeabkommen schließen",
            rep: { "Egon": 5 },
            m: 10, l: 5, a: -5, b: 0,
            r: "Ihr einigt euch ohne viele Worte: Egon behält seine Mittagsruhe, du bekommst den Raum dienstags und donnerstags. Wie er über den Account eines Mannes bucht, der 2016 gegangen ist, fragst du nicht. Manche Verträge funktionieren nur unbefragt.",
            d: ["Dienstag und Donnerstag", "Mit Egon einen Vertrag gemacht, er hat den stillen Raum mittags und ich zwei Tage in der Woche. Er bucht ihn mit dem Konto von einem, der 2016 gegangen ist. Ich habe nicht gefragt. Er hat mir Tee eingeschenkt, in den Deckel."]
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
            r: "Gabi hört zu und wird eine Spur blasser. 'Also doch.' Mehr sagt sie nicht. Auf dem Rückweg fällt dir ein, dass Gabi grundsätzlich alles weiß und grundsätzlich alles erzählt - nur bei diesem einen Thema nicht. Diese Information ist selbst eine Information.",
            d: ["Also doch", "Gabi erzählt, dass das Konto von Rademacher noch lebt, es bucht Räume und schreibt Mails. Sie wurde blass. 'Also doch.' Sonst weiß ich von ihr alles, auch über Leute, die ich nicht kenne. Sie hat angefangen, Büroklammern zu sortieren."]
        },
        {
            t: "Das Konto endlich ordnungsgemäß stilllegen",
            m: 15, l: -5, a: 5, b: -5,
            r: "Bei der Stilllegung findest du: 4.213 ungelesene Mails, eine Weiterleitungsregel an eine externe Adresse und einen Kalender voller Serientermine ohne Enddatum. Du beendest alles, dokumentierst sauber und fühlst dich, als hättest du ein Gespenst pensioniert.",
            d: ["Ein Gespenst in Rente", "Das Konto von Herrn Rademacher stillgelegt, er ist seit 2016 weg. 4213 ungelesene Mails. Jeden Mittag ein Termin, ohne Ende. Beim letzten Klick wurde es im Büro kurz dunkler, das war aber nur Holger, der aufstand."]
        },
        {
            t: "Rademacher eine Mail schreiben",
            m: 5, l: 5, a: 5, b: 0,
            r: "'Sehr geehrter Herr Rademacher, wer nutzt dieses Konto?' Keine Antwort. Den ganzen Tag nicht. Um 17:58 Uhr dann eine automatische Abwesenheitsnotiz: 'Bin im Meeting. Raum Kreativ 2.' Du beschließt, für heute keine weiteren Fragen an das Gebäude zu haben.",
            d: ["Bin im Meeting", "Einem Mann geschrieben, der seit 2016 nicht mehr hier arbeitet, und gefragt, wer sein Konto nutzt. Ganz spät kam eine Abwesenheitsnotiz. Er ist im Meeting, Raum Kreativ 2. Ich habe das Licht angelassen und bin gegangen."]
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
            r: "Du öffnest drei Terminals, lässt beeindruckende Logs durchrauschen und murmelst Dinge wie 'Latenz-Anomalie im Ostcluster'. Es gibt keinen Ostcluster. Dr. Wichtig notiert begeistert. Du hast nichts gearbeitet, aber es sah aus wie die Zukunft.",
            d: ["Der Ostcluster", "Dr. Wichtig stand einen Meter hinter mir, mit Klemmbrett, wegen eines Buchs aus Japan. Ich habe Logs laufen lassen und von einer Anomalie im Ostcluster gemurmelt. Er schrieb mit. Einmal hat er mich nach der Schreibweise gefragt."]
        },
        {
            t: "Ihn einbinden: 'Wollen Sie mal patchen?'",
            rep: { "Dr. Wichtig": 5 },
            next: "path_gemba_patch",
            m: 15, l: 0, a: 5, b: 0,
            r: "Dr. Wichtig steckt unter deiner Anleitung ein Netzwerkkabel. Es klickt. Er strahlt wie ein Kind am Wasserwerk. 'Ich habe die Infrastruktur BERÜHRT, Müller.' Dieser Satz wird Konsequenzen haben. Gute? Unklar.",
            d: ["Es hat geklickt", "Der Chef beobachtet heute die Wertströme, und ich habe ihn ein Netzwerkkabel stecken lassen. Klick. Er hat die Infrastruktur BERÜHRT. Er wollte es noch einmal herausziehen und wieder hinein, und das haben wir dann gemacht, sechsmal."]
        },
        {
            t: "Stressball kneten und ihn ausblenden",
            req: "stressball",
            next: "path_gemba_ball",
            m: 10, l: 5, a: -10, b: 0,
            r: "Der Ball absorbiert, was der Atem hinter dir produziert. Du arbeitest seelenruhig weiter, als wäre der Meter hinter dir unbewohnt. Dr. Wichtig notiert: 'Mitarbeiter wirkt auffällig gelassen.' Auch das wird im Bericht landen.",
            d: ["Der Atem hinter mir", "Dr. Wichtig stand mit Klemmbrett in meinem Rücken und atmete, und ich habe meinen Ball geknetet. Ich habe gearbeitet wie immer. Er hat gemerkt, dass ich im selben Takt drücke, wie er atmet, und ist schneller geworden."]
        },
        {
            t: "Einfach normal weiterarbeiten",
            next: "path_gemba_normal",
            m: 15, l: 0, a: 15, b: -5,
            r: "Du arbeitest unter Beobachtung. Jeder Tastendruck fühlt sich an wie eine Prüfung, jede Fehlermeldung wie ein Geständnis. Nach einer Viertelstunde notiert er etwas auffallend Langes. Du wirst nie erfahren wollen, was.",
            d: ["Etwas Langes", "Eine Viertelstunde lang hat der Chef mir beim Arbeiten zugesehen, er nennt es Gemba Walk. Dreimal das Passwort vertippt. Dann schrieb er etwas, es dauerte, und er hat dafür sogar umgeblättert."]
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
            r: "'Exzellente Beobachtung. Schnellere Balken erfordern schnellere Datenträger.' Zwei Tage später ist ein Budget für SSDs genehmigt, das du seit zwei Jahren beantragst. Manchmal muss man die Sprache des Managements einfach als Verschlüsselung akzeptieren.",
            d: ["Schnellere Balken", "Der Chef hat {since} bemerkt, dass ich vierzig Prozent der Zeit auf Fortschrittsbalken warte, und will schnellere kaufen. Exzellent, habe ich geantwortet, dafür braucht man SSDs. Er fragt, ob es sie auch in Grün gibt."]
        },
        {
            t: "Den Bericht kommentarlos abheften",
            m: 5, l: 5, a: 0, b: 5,
            r: "Der Bericht wandert in den Ordner zu den anderen Berichten. Dort liegt bereits die 'Digitalisierungs-Roadmap 2023' und das Konzept 'Papierloses Büro' (18 Seiten, ausgedruckt). Schweigen ist auch eine Antwort. Nur merkt sie sich der Chef.",
            d: ["Abgeheftet", "Den Bericht vom Gemba Walk in den Ordner zu den Berichten getan, zwischen die Digitalisierungs-Roadmap und das papierlose Büro. Der Ordner schließt nicht mehr. Ich habe ein Gummiband darum gemacht, und es ist gerissen."]
        },
        {
            t: "Den Balken-Vorschlag ernsthaft beantworten",
            m: 15, l: -5, a: 10, b: 0,
            r: "Du erklärst in einer sachlichen Antwort den Unterschied zwischen Anzeige und Ursache. Es ist die höflichste Mail deines Lebens über die Natur der Zeit. Dr. Wichtig antwortet: 'Verstehe. Also schnellere Ursachen.' Du gibst auf. Würdevoll.",
            d: ["Schnellere Ursachen", "Dr. Wichtig sehr höflich erklärt, dass ein Fortschrittsbalken nur zeigt, wie lange etwas dauert, und nicht schuld ist. Er hat verstanden. 'Also schnellere Ursachen.' Ich habe den Satz auf einen Zettel geschrieben und unter die Tastatur gelegt."]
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
            r: "Du schulst zwölf Verwaltungskräfte darin, beeindruckend beschäftigt auszusehen. Getarnt als 'Fokus-Techniken' ist es die ehrlichste Fortbildung der Firmengeschichte, denn genau das üben hier ohnehin alle. Die Bewertungsbögen: hervorragend.",
            d: ["Das Terminal-Prinzip", "Zwölf Leuten aus der Verwaltung gezeigt, wie man beschäftigt aussieht, sie halten es für eine Fokus-Technik. Das kommt davon, dass ich dem Chef {since} etwas vorgespielt habe. Eine konnte es besser als ich. Sie runzelt dabei die Stirn, das habe ich mir notiert."]
        },
        {
            t: "Dr. Wichtig den Schwindel gestehen",
            rep: { "Dr. Wichtig": -5 },
            m: 10, l: 0, a: 5, b: 10,
            r: "'Das war... Theater?' Dr. Wichtig schaut betroffen auf sein Klemmbrett, auf dem das Musterbeispiel steht. 'Ich habe es dem BOARD gezeigt, Müller.' Ehrlichkeit hat ihren Preis, und der Wechselkurs zum Vorstand ist gerade schlecht.",
            d: ["Das war Theater", "Dem Chef gestanden, dass meine drei Fenster {since} nur Schau waren. Er sah auf sein Klemmbrett. Er hat es dem Board gezeigt, mit Foto. Er hat mich dann gefragt, ob wenigstens der Ostcluster echt ist."]
        },
        {
            t: "Chantal ein 'Deep-Work-Format' draus machen lassen",
            rep: { "Chantal": 5 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Chantal verwandelt das Missverständnis in ein Produkt: 'Deep-Work-Sessions powered by IT', mit Anmeldeliste und Playlist. Die Leute sitzen jetzt freiwillig still vor Bildschirmen und nennen es Fortbildung. Alle sind zufrieden. Niemand arbeitet. Business as usual.",
            d: ["Powered by IT", "Chantal hat aus meinem Theater ein Format gemacht, 'Deep-Work-Sessions', mit Playlist. Elf Leute saßen still vor ihren Bildschirmen. Ich ging hinten vorbei. Auf keinem war etwas geöffnet, bei einem lief der Bildschirmschoner, er sah sehr konzentriert zu."]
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
            r: "Kevin und Dr. Wichtig, gemeinsam am Patchpanel: eine Allianz aus grenzenloser Begeisterung und null Ahnung, in beide Richtungen. Sie verstehen sich prächtig. Kevin nennt ihn inzwischen 'Doc'. Du hast entweder etwas Wunderbares erschaffen oder ein Monster. Vermutlich beides.",
            d: ["Doc", "Den Chef mit Kevin ans Patchpanel gestellt, er wollte wieder etwas stecken, es hat {since} so schön geklickt. Kevin nennt ihn 'Doc'. Man hört die beiden lachen. Danach ging im Marketing das Licht aus, das gar nicht am Netzwerk hängt."]
        },
        {
            t: "Die Hands-on-Stunde einführen",
            rep: { "Dr. Wichtig": 5 },
            m: 20, l: 0, a: 10, b: -5,
            r: "Einmal im Monat steckt der CEO unter Aufsicht ungefährliche Kabel und ist danach ansprechbar wie nie. Nebenwirkung: Wer dem Chef beim Patchen zusieht, bekommt plötzlich jedes IT-Budget durchgewunken. Die teuerste Stunde des Monats ist zugleich die rentabelste.",
            d: ["Unter Aufsicht", "Der Chef bekommt jetzt eine Stunde im Monat, in der er ungefährliche Kabel stecken darf. Er hat einen eigenen Schraubendreher, klein, in einem Etui. Ich habe ihm drei Kabel gegeben, die nirgends hinführen, und er hat bei jedem genickt."]
        },
        {
            t: "Auf die Sicherheitsrichtlinie verweisen",
            rep: { "Dr. Wichtig": -3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "'Zutritt nur für zertifiziertes Personal, Herr Doktor. Versicherungsauflage.' Er zieht enttäuscht ab, den kleinen Schraubendreher noch in der Hand. Du hast das Richtige getan und fühlst dich trotzdem, als hättest du einem Kind den Zoo abgesagt.",
            d: ["Nur zertifiziertes Personal", "Dr. Wichtig nicht mehr an die Kabel gelassen, wegen der Versicherung. Er ging, den kleinen Schraubendreher noch in der Hand. Etwas später hörte man es leise schrauben. Er hatte in seinem Büro die Steckdose fester gemacht."]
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
            r: "'Mein Geheimnis ist, dass ich zum Arbeiten komme.' Die Personalabteilung findet die Antwort 'erfrischend authentisch' und notiert dich für ein künftiges Format namens 'Radikale Ehrlichkeit'. Man entkommt hier keinem Workshop. Man wählt nur seinen Titel.",
            d: ["Radikale Ehrlichkeit", "HR wollte mein Geheimnis wissen, der Chef hat {since} notiert, wie gelassen ich bin. Es liegt daran, dass ich zum Arbeiten komme, habe ich gesagt. Sie fanden das authentisch und haben gleich noch einen Termin eingetragen."]
        },
        {
            t: "Das Geheimnis offenlegen: der Ball",
            loot: "stressball",
            m: 10, l: 0, a: 5, b: 0,
            r: "Du präsentierst den Stressball. Die Personalabteilung ist begeistert von der 'niederschwelligen Lösung' und bestellt zweihundert Stück mit Firmenlogo. Als Impulsgeber bekommst du das erste Exemplar überreicht. Er quietscht leicht. Der alte war besser. Aber jetzt hast du zwei.",
            d: ["Zweihundert Bälle", "Der Personalabteilung meinen Stressball gezeigt, das ist das ganze Geheimnis. Sie bestellen zweihundert, mit Logo. Ein Muster habe ich schon. Es quietscht, und zwar immer dann, wenn man etwas sagen will."]
        },
        {
            t: "Ein Fake-Framework erfinden",
            m: 15, l: 10, a: 0, b: -5,
            r: "Du skizzierst die 'Müller-Methode': vier Quadranten, ein Kreislaufdiagramm, das Wort 'Achtsamkeit' an strategischen Stellen. Die Personalabteilung ist elektrisiert. Es gibt jetzt Folien mit deinem Namen drauf, die Dinge behaupten, die du frei erfunden hast. So entstehen Managementmethoden. Alle.",
            d: ["Die Müller-Methode", "HR wollte wissen, warum ich so ruhig bin, und ich habe vier Quadranten gemalt und einen Kreis. In die Mitte schrieb ich 'Achtsamkeit'. Es gibt jetzt Folien. Jemand hat gefragt, was im dritten Quadranten steht, und ich habe gesagt: 'Sagen Sie es mir.'"]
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
            r: "Falscher Satz, falscher Mann, falscher Moment. 'VERSCHIEBEN?' Markus' Stimme kippt eine Oktave. 'Man verschiebt keine ABSCHLÜSSE!' Er rennt davon, um irgendjemand anderen aufzutreiben. Du hast soeben ein Grundprinzip seiner Religion beleidigt.",
            d: ["VERSCHIEBEN?", "Markus' Sportwagen sprang nicht an, und er musste zum Kunden. Man könne Termine verschieben, habe ich gesagt. Seine Stimme ging eine Oktave hoch. Er rannte über den Parkplatz und klopfte an Scheiben, auch an die von leeren Autos."]
        },
        {
            t: "Egon und sein Starthilfe-Arsenal holen",
            rep: { "Markus": 5, "Egon": 3 },
            next: "path_start_egon",
            m: 15, l: 5, a: 0, b: 0,
            r: "Egon erscheint mit einem Starthilfegerät, das aussieht, als wäre es aus einem U-Boot ausgebaut worden. Zwei Handgriffe, ein Funke, der Motor röhrt. Markus rast vom Hof. Egon sieht ihm nach: 'Batterie war's nich. Der Junge fährt zu viel Kurzstrecke.' Egon weiß solche Dinge einfach.",
            d: ["Wie aus einem U-Boot", "Markus stand auf dem Parkplatz, die Batterie tot, und ich habe Egon geholt. Sein Gerät hat ein Ventil und eine Schiffsglocke, oder etwas, das so klingt. Ein Funke, und er lief. 'Der Junge fährt zu viel Kurzstrecke', sagte Egon."]
        },
        {
            t: "Ihm nüchtern ein Taxi rufen",
            rep: { "Markus": 3 },
            next: "path_start_taxi",
            m: 5, l: 0, a: 5, b: 0,
            r: "Markus im Taxi ist ein Anblick für die Geschichtsbücher: ein Mann, dessen Selbstbild auf 280 PS gebaut ist, auf der Rückbank eines Diesel-Kombis. Er schafft den Termin. Das Foto, das du nicht gemacht hast, wäre unbezahlbar gewesen.",
            d: ["Rückbank, Diesel", "Der Sportwagen von Markus machte nur noch Klick, und ich habe ihm ein Taxi gerufen. Er saß hinten, die Knie an den Ohren. Ein Duftbaum hing vor ihm, in Form einer Palme, und er hat ihn angesehen, bis sie um die Ecke waren."]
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
            r: "Egon nimmt die Flasche, prüft das Etikett mit der Miene eines Zollbeamten und nickt dann langsam. 'Kann man trinken.' Es ist die höchste Auszeichnung, die sein Haus zu vergeben hat. Zwei Männerwelten haben sich für einen Moment berührt, und du warst der Dolmetscher.",
            d: ["Kann man trinken", "Markus hat mir eine Flasche Weinbrand für Egon gegeben, weil er {since} dank ihm noch zum Kunden kam. Ich habe sie überreicht. Egon las das Etikett bis zum Pfandhinweis. 'Kann man trinken.' Die Schleife hat er abgemacht und um seinen Schraubenschlüssel gebunden."]
        },
        {
            t: "Markus zwingen, es selbst zu tun",
            rep: { "Markus": 5 },
            m: 10, l: 0, a: 5, b: 0,
            r: "'Von Mann zu Mann heißt: selbst, Markus.' Er atmet durch wie vor einem Kundentermin und marschiert in den Keller. Die Übergabe dauert vier Minuten und wirkt aus der Ferne wie ein Staatsbesuch. Danach ist Markus seltsam still. 'Der Mann', sagt er schließlich, 'hat Hände wie Schraubstöcke. Respekt.'",
            d: ["Vier Minuten im Keller", "Markus wollte, dass ich Egon den Weinbrand bringe, und ich habe ihn selbst hinuntergeschickt. Er hat vorher tief Luft geholt. Als er wiederkam, hielt er sich die rechte Hand. Hände wie Schraubstöcke, sagte er, es klang fast verliebt."]
        },
        {
            t: "Dich raushalten",
            m: 2, l: 5, a: 0, b: 0,
            r: "Nicht dein Geschenk, nicht dein Ritual. Die Flasche steht am nächsten Tag unbeholfen mit einem Post-it ('Danke! M.') vor der Kellertür. Egon nimmt sie kommentarlos herein. Ob sie als Geschenk oder als Fundsache verbucht wurde, wirst du nie erfahren.",
            d: ["Vor der Kellertür", "Mit dem Geschenk von Markus für Egon wollte ich nichts zu tun haben. Er hat die Flasche dann selbst abgestellt, vor der Kellertür, und ist gerannt. Ich habe es von oben gesehen. Er hat vorher noch geklingelt, wie ein Kind."]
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
            r: "Chantal ist elektrisiert: 'Das ist ja PURE Demut-Journey!' Zwei Tage später hängt ein Aushang: 'Perspektivwechsel-Workshop: Ein Tag im Taxi (Anmeldung beim Marketing)'. Der Taxifahrer, kontaktiert als Referent, hat abgelehnt. Er muss arbeiten.",
            d: ["Taxi-Mindset", "Markus ist nachdenklich, seit ich ihm {since} ein Taxi gerufen habe, der Fahrer war zufrieden. Ich habe es Chantal erzählt. Sie möchte einen Workshop daraus machen und hat den Mann gleich angerufen. Im Hörer hörte man einen Blinker."]
        },
        {
            t: "Das Gespräch ernsthaft führen",
            rep: { "Markus": 5 },
            m: 15, l: 5, a: -5, b: 0,
            r: "Ihr redet eine Viertelstunde über Arbeit, Sinn und die Frage, warum niemand mehr einfach zufrieden ist. Markus hört mehr zu, als er redet - ein Novum. Am Ende steht er auf: 'Gutes Meeting.' Er meint es ernst. Es war das erste ehrliche Meeting des Jahres.",
            d: ["Gutes Meeting", "Eine Viertelstunde mit Markus geredet, über Arbeit und warum keiner mehr zufrieden ist. Er hat zugehört. Sein Handy brummte zweimal, und er hat es umgedreht. Der Taxifahrer heißt Walter, das wusste er noch."]
        },
        {
            t: "Mit einem Witz die Ordnung wiederherstellen",
            rep: { "Markus": 3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'Wer zufrieden ist, closed nicht, Markus.' Er schaut kurz irritiert - dann bricht die Erleichterung durch: 'STIMMT!' Er lacht, klopft dir auf die Schulter und ist wieder ganz der Alte. Du hast eine Sinnkrise mit einem Kalauer beendet. Irgendwo weint ein Coach.",
            d: ["Wer zufrieden ist, closed nicht", "Markus hatte eine Krise, ein Taxifahrer hat ihn {since} zum Nachdenken gebracht. Ich habe einen Witz gemacht. Er lachte sofort, sehr laut, wie jemand, der seinen Schlüssel wiedergefunden hat. Auf dem Weg hinaus hat er mich 'Bro' genannt."]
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
            r: "Du meldest den Schaden ans Fuhrparkmanagement, sachlich und mit Datum. Es ist das Richtige, und beide wissen es. Trotzdem behandeln dich Kevin und Markus eine Woche lang wie einen Wetterumschwung. Korrektheit hat selten Applaus.",
            d: ["Mit Datum", "Kevin hat Markus im Firmentransporter gefahren, seit drei Wochen hat er den Führerschein, und nun ist da ein Kratzer. Ich habe ihn gemeldet. Seitdem grüßen mich beide, sehr knapp und genau gleichzeitig."]
        },
        {
            t: "Nichts gesehen haben",
            m: 2, l: 10, a: 0, b: 5,
            r: "Offiziell hast du nichts gesehen. Der Kratzer war 'schon immer da', wie alle Kratzer dieser Welt. Das Schweigegelübde hat jetzt drei Mitglieder, und Schweigegelübde mit drei Mitgliedern halten statistisch elf Tage. Die Uhr läuft.",
            d: ["Schon immer da", "Am Transporter ist ein langer Kratzer, und ich habe nichts gesehen. Kevin und Markus haben mir nacheinander die Hand gegeben. Kevin hat dabei gezwinkert. Er kann das nicht, es gehen immer beide Augen zu."]
        },
        {
            t: "Egon den Kratzer verschwinden lassen",
            rep: { "Egon": 3 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Egon begutachtet den Kratzer, holt wortlos Politur aus einer Blechdose ohne Etikett und lässt ihn in zwanzig Minuten verschwinden. Er stellt keine Fragen. Er addiert nur still zwei Namen in sein inneres Schuldbuch. Kevin und Markus ahnen nicht, was sie ihm jetzt schulden. Du schon.",
            d: ["Dose ohne Etikett", "Egon gebeten, sich den Kratzer am Transporter anzusehen, den hatten Kevin und Markus mitgebracht. Zwanzig Minuten Politur, dann war er weg. Egon hat nicht gefragt. Er ging einmal um den Wagen und hat dabei leise zwei Namen gesagt."]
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
            r: "Du stellst die Infrastruktur wieder her. Chantal hält die stromlose Lichterkette wie ein verletztes Tier: 'Du hast die Energie des Ortes getötet.' Die Etage ist wieder online und beschwert sich bereits über andere Dinge. Ökosystem Büro.",
            d: ["Die Energie getötet", "Chantal hatte für ihre Achtsamkeits-Ecke den Switch ausgesteckt, die halbe Etage war offline. Ich habe es umgekehrt gemacht. Sie hielt die dunkle Lichterkette im Arm. Ein Lämpchen hat noch einmal geleuchtet, ich weiß nicht, wovon."]
        },
        {
            t: "Einen Mehrfachstecker-Kompromiss bauen",
            rep: { "Chantal": 5 },
            next: "path_licht_deal",
            m: 10, l: 5, a: -5, b: 5,
            r: "Beides läuft jetzt: Switch und Stimmung. Der Mehrfachstecker im Netzwerkschrank verstößt gegen ungefähr vier Richtlinien, aber Chantal umarmt dich beinahe, und die Etage merkt von allem nichts. Provisorien halten in diesem Haus bekanntlich am längsten.",
            d: ["Vier Richtlinien", "Chantals Lichterkette und unser Switch hängen jetzt zusammen an einem Mehrfachstecker, im Netzwerkschrank. Das verstößt gegen einiges. Sie hat mich fast umarmt. Ich habe die Schranktür zugedrückt, und sie ist wieder aufgegangen, und dann habe ich sie gelassen."]
        },
        {
            t: "Fachgerechte Dauerlösung mit Kabelbindern",
            rem: "zip_ties",
            rep: { "Chantal": 3 },
            next: "path_licht_sauber",
            m: 15, l: -5, a: 5, b: -5,
            r: "Du verlegst die Lichterkette sauber zur nächsten Bürosteckdose, zurrst alles mit Kabelbindern fest und schließt den Netzwerkschrank ab. Die Ecke leuchtet, der Switch läuft - und zum ersten Mal hängt in diesem Flur Deko, die eine Elektroprüfung überstehen würde.",
            d: ["Elektroprüfung bestanden", "Die Lichterkette von Chantals Sessel ordentlich zur Steckdose im Büro verlegt, mit Kabelbindern, alle zwanzig Zentimeter. Der Switch hat seinen Strom wieder. Ich habe mich danach kurz hineingesetzt. 'Hier darfst du SEIN', steht da."]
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
            r: "Du überlebst den Tag als 'der, der die Vibes gelöscht hat'. Am nächsten Morgen ist die Story weg und die Empörung weitergezogen, zur Kantine, die den Milchreis gestrichen hat. Der Flurfunk hat die Halbwertszeit einer Fruchtfliege. Zum Glück.",
            d: ["Kerzenausbläser", "Chantal hat ihrer dunklen Ecke eine Story gewidmet, 'rip', wegen mir. Auf dem Flur sahen mich alle an. Ich habe den Blick auf den Teppich gerichtet. In der Kantine wurde dann der Milchreis gestrichen, und keiner sah mich mehr an."]
        },
        {
            t: "Eine Batterie-Lichterkette als Friedensangebot schenken",
            rep: { "Chantal": 5 },
            m: 10, l: 0, a: -5, b: 0,
            r: "Du überreichst eine LED-Kette mit Batteriefach: 'Gleiche Vibes, null Infrastruktur.' Chantal ist gerührt ('Du VERSTEHST es ja doch!') und baut die Ecke neu auf, diesmal stromnetzunabhängig. Die Story bekommt ein Happy-End-Update. Du wirst markiert. Als 'Energie-Retter'. Es ist okay.",
            d: ["Energie-Retter", "Chantal eine Lichterkette mit Batterien geschenkt, weil ich ihre {since} vom Strom genommen habe. Sie war gerührt. Es gibt ein Foto von mir im Sessel, mit Kerze. Darunter steht 'Energie-Retter', und Holger hat ein Herz daruntergesetzt."]
        },
        {
            t: "Eine trockene Gegendarstellung posten",
            m: 5, l: 10, a: 0, b: 5,
            r: "Du antwortest im Firmenchat mit einem Foto des Etagen-Switches und dem Text 'Auch er darf SEIN.' Die Techniker-Fraktion feiert, die Feel-Good-Fraktion nicht. Du hast aus einer Deko-Frage eine Lagerbildung gemacht. Der Flur hat jetzt zwei Meinungen und keine Lichterkette.",
            d: ["Auch er darf SEIN", "Chantal trauert öffentlich um ihre Lichterkette, da habe ich ein Bild vom Switch in den Firmenchat gestellt. 'Auch er darf SEIN.' Siebzehn Leute waren für den Switch. Auf dem Schrank liegt jetzt eine Nelke."]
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
            r: "Du besorgst eine Steckdosenleiste mit eigenem Stromkreis, montierst sie GEGENÜBER dem Netzwerkschrank und beschriftest sie: 'Ladepunkt 3. OG'. Die Geräte ziehen freiwillig um. Menschen folgen Infrastruktur wie Wasser dem Gefälle. Man muss das Gefälle nur richtig bauen.",
            d: ["Ladepunkt 3. OG", "Am Netzwerkschrank hingen zwei Handys, ein Ventilator und eine Lavalampe, seit ich dort {since} den Mehrfachstecker gelassen habe. Gegenüber gibt es jetzt eine eigene Leiste, mit Schild. Alle sind hinübergewandert. Die Lavalampe zuletzt."]
        },
        {
            t: "Die Lavalampe konfiszieren",
            m: 5, l: 5, a: -5, b: 0,
            r: "Kraft deines Amtes beschlagnahmst du die Lavalampe als 'nicht zertifiziertes Wärmegerät'. Sie steht jetzt im Serverraum. Auf deinem Schreibtisch. Sie blubbert beruhigend. Der Rest des Provisoriums bleibt, aber das war es dir wert. Manche Amtshandlungen sind Selbstfürsorge.",
            d: ["Beschlagnahmt", "In unserem Netzwerkschrank stand eine Lavalampe, Herkunft unbekannt, und ich habe sie eingezogen, als Wärmegerät. Sie steht im Serverraum. Es blubbert. Ich habe eine halbe Stunde lang eine rote Blase begleitet, von unten nach oben."]
        },
        {
            t: "Alles rausreißen, Schrank abschließen",
            rep: { "Chantal": -3 },
            m: 10, l: 0, a: 10, b: -5,
            r: "Du räumst den Schrank leer und schließt ihn ab. Die Enteigneten murren, Chantal spricht von 'Rückschritt', und die Lavalampe steht verwaist im Flur wie ein Mahnmal. Aber der Switch hängt wieder allein am Strom, so wie es die Elektroplanung von 2009 vorsah.",
            d: ["Wie ein Mahnmal", "Den Netzwerkschrank leer geräumt, dort luden inzwischen Handys, ein Ventilator und ein E-Bike, seit meinem Kompromiss {since}. Abgeschlossen. Der Mann mit dem Fahrrad hat gefragt, wie er jetzt heimkommt. Mit den Beinen, habe ich gesagt, und er hat sie angesehen."]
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
            r: "Niemand meldet sich. Dr. Wichtig notiert die Ecke als 'Initiative unklarer Herkunft' - und lässt ihr eine eigene Kostenstelle einrichten, 'damit das Projekt skalieren kann'. Es gibt jetzt ein Phantomprojekt mit Budget und ohne Menschen. Es wird das effizienteste Projekt des Jahres werden.",
            d: ["Unklare Herkunft", "Der Chef blieb vor der Ecke stehen, die ich {since} verkabelt habe, und wollte wissen, wer das war. Keiner sagte etwas. Er hat ihr eine Kostenstelle gegeben. Der Sessel hat jetzt eine Nummer und ein größeres Budget als ich."]
        },
        {
            t: "Chantal den vollen Ruhm geben",
            rep: { "Chantal": 5 },
            m: 5, l: 5, a: 0, b: 0,
            r: "'Konzept: Marketing. Frau Chantal.' Sie wird zur 'Feel-Good-Beauftragten' ernannt, inklusive kleinem Budget. Ihre erste Amtshandlung: eine zweite Ecke im Erdgeschoss - für die sie diesmal ganz offiziell die IT um 'Strom-Beratung' bittet. Du hast einen Prozess erschaffen. Aus einer Lichterkette.",
            d: ["Frau Chantal", "Dr. Wichtig war von der Achtsamkeits-Ecke begeistert, und ich habe Chantal genannt. Sie ist jetzt Feel-Good-Beauftragte. Als Erstes hat sie bei mir eine Strom-Beratung angefragt, mit Formular, sie hat es selbst entworfen, es hat Wolken."]
        },
        {
            t: "Die eigene Arbeit erwähnen",
            rep: { "Dr. Wichtig": 3 },
            m: 5, l: 0, a: 5, b: -5,
            r: "'Installation: IT.' Dr. Wichtig nickt anerkennend: 'Ein Admin mit Auge für Atmosphäre. Selten.' Du stehst jetzt auf seiner mentalen Liste für 'Menschen, die Dinge fertig machen'. Diese Liste ist Fluch und Ritterschlag zugleich, und man kommt nie wieder runter.",
            d: ["Ein Auge für Atmosphäre", "'Installation: IT', habe ich gesagt, als der Chef vor der Lichterkette stand. Selten, ein Admin mit Auge. Er sah sich danach in meinem Büro um, sehr langsam, und fragte, ob ich schon einmal an Gelb gedacht habe."]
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
            r: "Du platzierst zwei Untersetzer und ein Schild: 'Meetingpoint K1'. Der Karton ist damit Einrichtung. Die Firma hat einen neuen Lieblingsort, und der Kopierer darin nähert sich seinem Garantieende in würdevoller Ruhe.",
            d: ["Meetingpoint K1", "Vor dem Kopierraum steht seit sechs Wochen der neue Kopierer im Karton, keiner ist zuständig. Ich habe Untersetzer daraufgelegt und ein Schild gemacht. Fünf Minuten später standen dort drei Leute mit Kaffee, die sich vorher nicht kannten."]
        },
        {
            t: "Das Ding einfach selbst aufbauen",
            loot: "manual",
            next: "path_karton_aufbau",
            m: 25, l: -10, a: 10, b: -5,
            r: "Du schneidest den Karton auf und baust den Kopierer Schritt für Schritt nach dem beiliegenden Handbuch auf, das du anschließend einsteckst - so ein Handbuch ist im Haus Goldstaub. Das Gerät läuft. Der Zuständigkeits-Verteiler diskutiert unterdessen weiter. Niemand hat bemerkt, dass sein Thema soeben verschwunden ist.",
            d: ["Heimlich aufgebaut", "Den Kopierer ausgepackt, um den sich vierzehn Leute seit sechs Wochen Mails schreiben, und ihn aufgebaut. Er läuft. Das Handbuch habe ich eingesteckt. Als Probe habe ich die letzte Mail kopiert, darin fragt einer, wo er überhaupt steht."]
        },
        {
            t: "Die Zuständigkeit offiziell klären",
            next: "path_karton_prozess",
            m: 15, l: 0, a: 10, b: 5,
            r: "Du antwortest dem Verteiler mit einer sauberen Zuständigkeitsmatrix. Es folgen: drei Rückfragen, zwei Abwesenheitsnotizen und eine Terminanfrage für ein 'Alignment'. Der Karton bleibt stehen. Aber jetzt mit Vorgangsnummer.",
            d: ["Jetzt mit Vorgangsnummer", "Wer den neuen Kopierer aufbauen darf, ist seit sechs Wochen unklar, und ich habe eine Matrix gezeichnet, wer wofür zuständig ist. Es kamen drei Rückfragen. Eine bezog sich auf die Farben. Der Karton steht noch da, mit Nummer."]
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
            r: "Du schreibst die letzte Mail des Threads: Sachstand, Dank, 'dieser Verteiler wird geschlossen'. Es ist ein kleiner Tod und eine große Erlösung. Einen Mail-Verteiler offiziell zu beenden, fühlt sich an wie Drachentöten. Es passiert ungefähr genauso selten.",
            d: ["Hiermit geschlossen", "Den Verteiler zum Kopierer aufgelöst, vierzehn Leute, dabei habe ich das Gerät {since} längst aufgebaut. Ich habe allen gedankt. Danach kam noch eine einzige Antwort, von einem, der darum bat, auch von diesem Verteiler genommen zu werden."]
        },
        {
            t: "Den Verteiler über die Lage aufklären",
            m: 10, l: 0, a: 5, b: 5,
            r: "Deine Mail ('Das Gerät läuft seit letzter Woche, Aufbau erfolgt') beendet einen sechswöchigen Thread mit einem Absatz. Vierzehn Menschen erfahren gleichzeitig, dass ihr Thema nie eins war. Drei bedanken sich. Einer fragt, wer den Aufbau genehmigt hat. Es ist immer dieser eine.",
            d: ["Es ist immer dieser eine", "Vierzehn Leuten geschrieben, dass der Kopierer läuft, über dessen Aufbau sie seit Wochen beraten. Drei haben sich bedankt. Einer fragt, wer das genehmigt hat. Er hat die Frage auf dem neuen Kopierer vervielfältigt und verteilt."]
        },
        {
            t: "Schweigen und kopieren",
            m: 2, l: 10, a: 0, b: 5,
            r: "Du sagst nichts. Der Antrag für das dritte Gerät nimmt seinen Lauf durch die Instanzen. Wenn er durchgeht, steht in einem halben Jahr wieder ein Karton im Flur, und der Kreislauf des Lebens beginnt von vorn. Du wirst dann bereit sein. Mit Untersetzern.",
            d: ["Ein drittes Gerät", "Der Verteiler beantragt einen dritten Kopierer und kopiert den Antrag auf dem zweiten, den ich {since} heimlich aufgebaut habe. Ich habe nichts gesagt. Ich habe ihnen Papier nachgefüllt, der Antrag hat neunzehn Seiten."]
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
            r: "Du erlebst fünfundvierzig Minuten Verwaltungstheater in Reinkultur, inklusive einer Folie mit dem Titel 'Stakeholder-Landkarte Kopierer'. Am Ende weißt du nichts Neues, aber du warst dabei, und Dabeisein wird hier protokolliert. Anwesenheit ist die härteste Währung der Bürokratie.",
            d: ["Stakeholder-Landkarte", "45 Minuten Sitzung über einen Karton, in dem ein Kopierer ist. Es gab eine Folie mit einer Landkarte, ich bin darauf ein kleiner Fluss. Das Ergebnis ist ein zweiter Termin. Als wir hinausgingen, mussten wir alle um den Karton herum."]
        },
        {
            t: "Dr. Wichtig um eine Machtentscheidung bitten",
            m: 10, l: 0, a: 5, b: 10,
            r: "Du schilderst ihm den Fall in zwei Sätzen. Er entscheidet in zehn Sekunden: 'Der Admin baut auf. Erledigt.' Der Verteiler verstummt schlagartig - Entscheidungen von oben werden hier nicht diskutiert, nur erlitten. Der Admin bist übrigens du. Das war der Preis der Effizienz.",
            d: ["In zehn Sekunden", "Dem Chef vom Kopierer erzählt, über den wir {since} einen Vorgang haben. Er brauchte zehn Sekunden. Der Admin baut auf. Ich habe genickt und war schon im Flur, als mir einfiel, wer das ist."]
        },
        {
            t: "Während des Folgetermins mit Kevin aufbauen",
            rep: { "Kevin": 5 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Während acht Menschen im Folgetermin die 'Roadmap Aufbau' diskutieren, bauen Kevin und du das Gerät in vierzig Minuten einfach auf. Als die Einladung zum dritten Termin verschickt wird, druckt der Kopierer sie bereits aus. Kevin findet das 'wie ein Heist-Movie'. Ganz von der Hand zu weisen ist das nicht.",
            d: ["Wie ein Heist-Movie", "Während acht Leute über den Aufbau des Kopierers tagten, haben Kevin und ich ihn aufgebaut. Vierzig Minuten. Kevin hat dabei geflüstert und eine Mütze getragen. Als Erstes kam die Einladung zum dritten Termin heraus."]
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
            r: "Du wirfst die Garantie-Deadline wie ein Stück Fleisch in den Zuständigkeits-Verteiler und lehnst dich zurück. Die Eskalation ist ein Naturschauspiel: 14 Menschen, eine Frist, keine Zuständigkeit. Popcorn wäre angemessen. Am Ende baut ihn vermutlich doch Egon auf. Wortlos. Nachts.",
            d: ["Vierzehn und eine Frist", "Die Garantie vom Kopierer läuft ab, er steckt noch im Karton, um den alle ihre Geburtstage feiern. Ich habe die Mail an den Verteiler geschickt. Dann habe ich mir einen Joghurt geholt und beim Lesen gegessen, es kamen elf Antworten vor dem letzten Löffel."]
        },
        {
            t: "Aufbauen und den Kult beenden",
            m: 25, l: -5, a: 10, b: -5,
            r: "Du opferst den Meetingpoint der Vernunft. Der Kopierer läuft, die Garantie ist gesichert, die Topfpflanze zieht auf die Fensterbank um. Die Firma trauert drei Tage um K1, dann versammeln sich die Geburtstagsrunden eben um den Kopierer. Rituale suchen sich ihre Orte selbst.",
            d: ["K1 ist nicht mehr", "Den Kopierer ausgepackt, die Garantie läuft ab. Damit ist der Stehtisch weg, den ich {since} beschildert habe. Die Topfpflanze steht jetzt am Fenster. Drei Leute kamen mit Kaffee, blieben stehen und stellten die Tassen auf den Boden."]
        },
        {
            t: "Garantieverzicht dokumentieren, Kult behalten",
            m: 5, l: 10, a: 0, b: 5,
            r: "Du dokumentierst formell den 'bewussten Verzicht auf Inbetriebnahme zugunsten der Standortkultur'. Die Firma entscheidet sich amtlich für ein Möbel und gegen einen Kopierer, den sie bezahlt hat. Irgendwann wird ein Wirtschaftsprüfer diesen Vermerk finden und einen langen Tag haben.",
            d: ["Zugunsten der Standortkultur", "Amtlich darauf verzichtet, unseren neuen Kopierer auszupacken, er ist als Stehtisch zu beliebt. Gabi hat den Vermerk mitunterschrieben, auf dem Karton. Die Topfpflanze musste dafür kurz zur Seite."]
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
            d: ["Lautlos Alpha", "Markus hat mich in den ALPHA CIRCLE geholt, die stehen um fünf auf. Ich habe die Gruppe stummgeschaltet. Nach einer Stunde waren es 47 Nachrichten. Ich habe die Zahl angesehen wie einen Wasserstand."],
            m: 5, l: 5, a: -5, b: 0
        },
        end_exit: {
            txt: "Ein sauberer Abgang mit erhobenem Haupt. Markus respektiert Klartext mehr als Zustimmung - das ist das Paradox seines Berufs. Im Circle wird dein Austritt als 'Beta-Move' diskutiert. Von vier Leuten. Um fünf Uhr morgens.",
            d: ["Kein Ding, Bro", "Aus dem ALPHA CIRCLE von Markus ausgetreten, höflich, mit Begründung. Gruppen mit einer Flamme im Namen sind nichts für mich. Respekt, schrieb er. Im Flur hat er mir danach zugenickt, langsam, wie einem Kranken."],
            rep: { "Markus": 3 },
            m: 5, l: 0, a: 5, b: 0,
            rep: { "Markus": 5 }
        },
        end_join: {
            txt: "Du bist jetzt offiziell Alpha. Was das bedeutet, wirst du morgen um Punkt fünf Uhr erfahren, wenn dein Handy vibriert. Und übermorgen. Und jeden Tag danach. Der Circle vergisst nie.",
            d: ["Bin dabei", "Ich bin jetzt im ALPHA CIRCLE, mit Markus und einem Steve_Hustle. Morgen um fünf kommt das erste SIGNAL. Ich weiß nicht, wovon. Ich habe 'Ready' geschrieben und einen Arm dazugesetzt, er sieht aus wie ein Croissant."],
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
            r: "Drei Wochen zu spät, aber die Stille ist himmlisch. Markus wird nie erfahren, dass seine Signale ins Leere senden - im Circle gilt fehlende Antwort als 'Grind-Modus'. Du grindest jetzt offiziell. Im Schlaf.",
            d: ["Grind-Modus", "Zu jeder vollen Stunde kommt ein Foto von Markus im Fitnessstudio, seit ich {since} dem Circle beigetreten bin. Ich habe die Gruppe stummgeschaltet. Schweigen heißt dort 'Grind-Modus'. Im Flur hat er auf mich gezeigt und die Faust geballt."]
        },
        {
            t: "Um 4:30 ein Gegen-Signal senden",
            rep: { "Markus": 5 },
            m: 10, l: 5, a: -5, b: 0,
            r: "Du schickst ein Foto vom nächtlichen Server-Monitoring mit dem Spruch 'Während du trainierst, patcht deine IT'. Der Circle explodiert vor Ehrfurcht. Markus ernennt dich zum 'Tech-Alpha'. Du hast das Spiel nicht verlassen. Du hast es übernommen.",
            d: ["Tech-Alpha", "Dem Circle ein Bild von der Serverüberwachung geschickt, 'Während du trainierst, patcht deine IT'. Halb fünf morgens stand darunter. Sie sind außer sich. Markus hat mich befördert, zu was genau, muss ich noch nachlesen."]
        },
        {
            t: "Das Handy nachts komplett ausschalten",
            m: 2, l: 5, a: 0, b: 5,
            r: "Kein Signal, kein Vibrieren, endlich Schlaf. Allerdings ist dein Handy auch die Rufbereitschafts-Nummer - sollte nachts wirklich mal ein Server brennen, klingelt es jetzt bei niemandem. Du tauschst Markus gegen ein Restrisiko. Der Kurs wirkt fair. Noch.",
            d: ["Aus ist aus", "Mein Handy ist nachts jetzt aus, wegen der Fotos von Markus, eines pro Stunde. Es ist leider auch die Nummer für Notfälle. Ich habe Holger gefragt, ob er etwas hört, wenn bei uns etwas brennt. Er wohnt im Nachbarort."]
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
            d: ["4 Minuten 32", "Viereinhalb Minuten Sprachnachrichten von Kevin angehört, über seinen Schulweg und seinen Nachbarn, und am Ende war der Bildschirm komisch. Die Helligkeit stand auf null. Zwei Tasten. Ich weiß jetzt sehr viel über den Nachbarn."],
            m: 10, l: 0, a: 10, b: 0,
            rep: { "Kevin": 5 },
            next: "path_kevin_tutorial"
        },
        end_kapit: {
            txt: "Du hörst also doch alles an. Das Problem: Bildschirmhelligkeit auf Minimum. Die Lösung dauert kürzer als die kürzeste seiner Sprachnachrichten. Du löst es per Fernwartung, ohne ein Wort. Manchmal ist Schweigen die letzte verbliebene Sprache.",
            d: ["Mit einer Sprachnachricht", "Kevin gebeten zu schreiben, statt zu reden, da hat er mit einer Sprachnachricht geantwortet. Dann noch einer. Ich habe alles angehört und seinen Bildschirm aus der Ferne heller gestellt. Er rief 'Wow', das hörte ich ohne Telefon."],
            m: 10, l: 5, a: 10, b: 0,
            rep: { "Kevin": -5 }
        },
        end_anruf: {
            txt: "Revolutionäre Technologie: der Anruf. Vierzig Sekunden Gespräch klären, was viereinhalb Minuten Audio nicht konnten. Bildschirmhelligkeit, Minimum, zwei Tasten, erledigt. Kevin ist beeindruckt: 'Krass, telefonieren ist ja voll effizient.' Eine Generation entdeckt das Rad.",
            d: ["Voll effizient", "Statt Kevins viereinhalb Minuten Sprachnachricht habe ich ihn angerufen. Nach vierzig Sekunden war sein Bildschirm wieder hell. Telefonieren sei ja krass, sagte er. Er hat mich danach noch zweimal angerufen, nur um zu üben."],
            m: 5, l: 0, a: 5, b: 0
        },
        end_speed: {
            txt: "Kevins Antwort kommt prompt: [Sprachnachricht 1:07]. Du gibst auf, gehst hin und stellst die Bildschirmhelligkeit hoch, die er selbst runtergedreht hat. Auf dem Rückweg beschließt du, Sprachnachrichten in der IT-Richtlinie zu erwähnen. Gleich nach dem Verbot von Kaffee über Tastaturen.",
            d: ["Doppelte Geschwindigkeit", "Kevins Sprachnachrichten doppelt so schnell gehört, er klingt dann wie ein Eichhörnchen. Es ging um Energydrinks und um einen Bildschirm. Der war auf dunkel gestellt. Ich habe den Rest des Tages alle anderen als zu langsam empfunden."],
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
            r: "Du tippst Kevins neun Minuten in fünf nüchterne Wiki-Sätze und setzt ihn als Co-Autor drauf. Es ist der erste Artikel im IT-Wiki überhaupt. Kevin druckt ihn aus und hängt ihn über sein Bett, vermutest du. 'Kevin von der IT' hat jetzt ein Vermächtnis.",
            d: ["Der erste Artikel", "Kevin hat neun Minuten darüber gesprochen, wie man einen Bildschirm heller macht, und ich habe es aufgeschrieben, in fünf Sätzen. Er steht als Mitautor darunter. Er hat ihn sofort gelesen. Zweimal. Beim zweiten Mal hat er die Lippen bewegt."]
        },
        {
            t: "Chantal das Format als 'Voice-Content' anbieten",
            rep: { "Chantal": 3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Chantal ist begeistert: 'IT zum HÖREN! So nahbar!' Sie plant eine Serie: 'Tech-Talk mit Kevin', jeden Freitag. Du hast aus einem Problem ein Format gemacht und aus Kevin einen Podcaster. Die Firma wird es lieben. Die Richtigkeit der Inhalte wird niemand prüfen.",
            d: ["Tech-Talk mit Kevin", "Chantal will Kevins Tutorial als Reihe, IT zum HÖREN, jeden Freitag. Neun Minuten über Helligkeit. Kevin hat gefragt, ob er einen Künstlernamen braucht. Er steht jetzt im Treppenhaus und probiert, wo es am besten hallt."]
        },
        {
            t: "Kommentarlos archivieren",
            m: 2, l: 5, a: 0, b: 0,
            r: "Die Datei wandert in einen Ordner namens 'Kevin_Audio', der eines Tages ein bedeutendes Zeitdokument sein wird. Kevin fragt zweimal nach, ob du es 'schon verteilt' hast. Du antwortest wahrheitsgemäß: 'Es ist gesichert.' Alles an diesem Satz stimmt.",
            d: ["Kevin_Audio", "Neun Minuten Kevin über Bildschirmhelligkeit in einem Ordner abgelegt, 'Kevin_Audio'. Ob ich es schon verteilt habe, wollte er wissen. 'Es ist gesichert.' Er war zufrieden und hat gefragt, ob ich auch das 'Peace' am Ende gehört habe."]
        }
    ]
},

{
    id: "sq_phone_gabi_intel",
    hours: [480, 750],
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
            d: ["14 Uhr", "Gabi wusste von einem Meeting über die IT-Kosten, und ich wollte es nicht wissen. Dann war es 13:30 Uhr. 13:35 Uhr. Um zwei habe ich die Luft angehalten, ich weiß nicht, warum, der Raum ist zwei Stockwerke weiter oben."],
            m: 2, l: 5, a: 5, b: 5
        },
        end_prep: {
            txt: "Zwei Stunden konzentrierte Vorbereitung: Kostenaufstellung, eingesparte Ausfälle, der Gegenwert jedes Servers. Um 13:55 legst du unaufgefordert eine Ein-Seiten-Übersicht in den Meetingraum - auf jeden Platz. Punkt 3 wird um 14:20 vertagt, 'da offenbar bereits Transparenz besteht'. Gabis Vorwarnung war Gold wert.",
            d: ["Eine Seite auf jedem Platz", "Gabi hat mich gewarnt, dass ich Punkt 3 bin, IT, Handlungsbedarf. Zwei Stunden Zahlen gesammelt und auf jeden Platz im Meetingraum eine Seite gelegt. Punkt 3 wurde vertagt. Einer hat aus meiner Seite ein Schiffchen gefaltet, ein gutes."],
            m: 20, l: -10, a: 10, b: -5,
            rep: { "Gabi": 3 }
        },
        end_warten: {
            txt: "Du wartest ab. Um 14:40 kommt die Mail: 'Bitte bis Freitag eine detaillierte Aufstellung aller IT-Kosten der letzten 24 Monate vorlegen.' Das Meeting hat ohne dich über dich entschieden. So funktionieren Meetings, zu denen man nicht geht.",
            d: ["Bis Freitag", "Im Meeting um 14 Uhr ging es um mich, das wusste ich von Gabi, und ich habe abgewartet. Dann kam die Mail. Alle Kosten der letzten 24 Monate, bis Freitag. Ich habe mit dem Januar angefangen und einen Bleistift gefunden, 0,89 Euro."],
            m: 2, l: 10, a: 0, b: 10
        },
        end_protokoll: {
            txt: "Gabi: 'Erledigt. 14 Uhr, Raum Konferenz 1. Bring einen Stift mit, das wirkt echter. 🙃' - Du bist jetzt offizieller Protokollführer eines Meetings über deine eigene Abschaffung. Es gibt schlechtere Logenplätze.",
            d: ["Der Mann mit dem Stift", "Gabi hat mich als Protokollführer eingetragen, für das Meeting, in dem ich Punkt 3 bin. Ich soll einen Stift mitbringen, das wirkt echter. Ich habe drei mitgenommen, einen hinter dem Ohr."],
            m: 5, l: 0, a: 5, b: 0,
            rep: { "Gabi": 5 },
            next: "path_intel_protokoll"
        },
        end_kneifen: {
            txt: "Gabi: 'Verstehe. 🙃' - Drei Smileys in einem Chat sind bei Gabi eine Ansage. Du wirst nie erfahren, was um 14 Uhr besprochen wurde. Beziehungsweise: Du wirst es von Gabi erfahren, morgen, in der Version mit Ausschmückungen.",
            d: ["Drei Smileys", "Gabi hätte mich in das Meeting über die IT-Kosten geschmuggelt, zum Mitschreiben. Ich habe gekniffen. Sie schickte ein Lächeln auf dem Kopf, das dritte heute. Ich habe das Handy umgedreht, damit es richtig herum war, und es half nicht."],
            m: 2, l: 5, a: 0, b: 5
        }
    }
},
{
    id: "sq_intel_2a",
    hours: [840, 990],
    kind: "text",
    title: "Der Protokollführer",
    reqStory: "path_intel_protokoll",
    text: "14 Uhr, Konferenz 1. Der Finanzchef referiert über 'Kostenstelle IT - Handlungsbedarf' und benutzt dabei Zahlen von 2023. Niemand am Tisch weiß, dass der Mann mit dem Stift, der alles mitschreibt, die Kostenstelle persönlich ist. Du hast die einzige Position im Raum, die niemand verdächtigt und jeder zitiert.",
    opts: [
        {
            t: "Sich als Betroffener zu erkennen geben",
            m: 10, l: 0, a: 5, b: 10,
            r: "'Als Protokollführer und Kostenstelle möchte ich anmerken...' Der Raum erstarrt. Der Finanzchef spricht von 'Befangenheit', Dr. Wichtig von 'unkonventionell, aber mutig'. Das Meeting endet ergebnislos, und du stehst jetzt auf zwei Listen: der des Finanzchefs und der mentalen des Chefs. Nur eine davon ist gut.",
            d: ["Protokollführer und Kostenstelle", "Im Meeting über die IT-Kosten saß ich als Protokollführer, und mittendrin habe ich gesagt, wer ich bin. Der Finanzchef sprach von Befangenheit. Der Chef von Mut. Ich habe beides mitgeschrieben und bei Mut nachgefragt, ob mit Ausrufezeichen."]
        },
        {
            t: "Kreativ protokollieren",
            m: 10, l: 10, a: 0, b: 5,
            r: "'Punkt 3 wurde kontrovers gewürdigt und zur weiteren Beobachtung empfohlen.' Kein Wort davon ist falsch, keins bedeutet etwas. Das Protokoll passiert alle Instanzen unbeanstandet. Du hast Verwaltungsdeutsch als Tarnkappe benutzt. Frau Elster hätte es bemerkt. Der Finanzchef ist nicht Frau Elster.",
            d: ["Kontrovers gewürdigt", "Das Protokoll über meine eigene Kostenstelle geschrieben. Punkt 3 wurde 'kontrovers gewürdigt und zur weiteren Beobachtung empfohlen'. Es hat allen gefallen. Der Finanzchef möchte die Formulierung behalten und hat sie sich ausgedruckt."]
        },
        {
            t: "Neutral protokollieren, Zahlen still korrigieren",
            m: 20, l: -5, a: 10, b: -10,
            r: "Du protokollierst jede Aussage korrekt - und ergänzt in Klammern die aktuellen Zahlen ('Anm. d. Protokolls: aktueller Stand abweichend'). Das Protokoll geht an alle, inklusive Dr. Wichtig. Die Anmerkungen wirken wie ein stiller Anwalt. Punkt 3 stirbt in der nächsten Sitzung leise an Faktenlage.",
            d: ["Anmerkung des Protokolls", "Der Finanzchef hat mit alten Zahlen über mich geredet, und ich habe alles mitgeschrieben, mit den neuen in Klammern. Es waren viele Klammern. Beim Vorlesen musste er jedes Mal mitlesen, was in ihnen stand."]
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
            r: "Die Tür klickt ins Schloss, der Herr steht davor und klingelt. Es ist der neue Finanzchef, zweiter Arbeitstag, Ausweis noch in der Personalabteilung. Er wird korrekt hereingelassen, korrekt begrüßt und merkt sich korrekt ein Gesicht. Deins. Du hast alles richtig gemacht. Das hilft überhaupt nichts.",
            d: ["Der neue Finanzchef", "Einem Herrn mit Aktenkoffer die Sicherheitstür vor der Nase zufallen lassen, er hatte keinen Ausweis. So ist die Regel. Es war der neue Finanzchef, zweiter Tag. Er stand hinter dem Glas und hat gelesen, was auf meinem steht."]
        },
        {
            t: "Freundlich nach dem Ausweis fragen",
            m: 5, l: 0, a: 10, b: 0,
            r: "Der Lehrbuch-Weg, live durchgeführt: 'Dürfte ich kurz Ihren Ausweis sehen?' Der Moment friert ein. Es folgen betretenes Kramen, eine Rechtfertigung, dein Entschuldigen fürs Nachfragen, sein Entschuldigen fürs Kramen - zwei Minuten sozialer Nahkampf. Sicherheit hat gewonnen. Angenehm war es für niemanden.",
            d: ["Kurz Ihren Ausweis", "Einen Mann an der Sicherheitstür nach dem Ausweis gefragt. Er hat in allen Taschen gesucht. Ich habe mich entschuldigt, er auch, und dann noch einmal beide zugleich. Zuletzt hielt er mir eine Bonuskarte vom Bäcker hin, fünf Stempel."]
        },
        {
            t: "Die Tür aufhalten - Anstand ist Anstand",
            m: 2, l: 0, a: 5, b: 35,
            r: "Der Herr bedankt sich charmant. Zwanzig Minuten später stellt er sich in der Abteilungsrunde vor: externer Sicherheitsauditor, und sein erster Befund steht bereits fest - 'Zutritt ohne Ausweisprüfung durch einen Mitarbeiter der IT, ausgerechnet'. Das Wort 'ausgerechnet' wird im Bericht kursiv gesetzt sein.",
            d: ["Ausgerechnet", "Einem freundlichen Herrn mit vollen Händen die Tür aufgehalten. Er ist Auditor für Sicherheit. Sein erster Befund steht schon, durch einen Mitarbeiter der IT, ausgerechnet. Er hat sich dafür noch einmal bei mir bedankt."]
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
            r: "Du fragst dich durch drei Büros. Niemand weiß etwas, aber alle finden gut, 'dass sich mal jemand kümmert' - und exakt damit bist du es jetzt: der Kuchen-Verantwortliche. Das Sekretariat übergibt dir später die Klärung der Catering-Verwechslung 'weil Sie ja schon involviert sind'. Du wolltest ein Stück Kuchen. Du hast einen Vorgang.",
            d: ["Kuchenbeauftragter", "Im Flur standen dreißig Stücke Kuchen, und ich habe gefragt, wem sie gehören. Drei Büros weit. Keiner wusste es, aber jetzt bin ich dafür zuständig. Ich habe eine Mappe bekommen. Kuchen bekam ich keinen."]
        },
        {
            t: "Zugreifen - dafür steht er ja da",
            m: 2, l: 5, a: 5, b: 25,
            r: "Du nimmst ein Stück. Es ist exzellent. Es ist auch das Catering für die Vorstandssitzung in Raum 1, falsch abgestellt - der Zettel gehörte zu einer längst leergegessenen Platte von gestern. Als das Sekretariat die angebrochene Platte hereinträgt, fehlt genau ein Stück, und am Mundwinkel eines Admins klebt Beweismaterial.",
            d: ["29 Stücke", "Von einer Platte im Flur ein Stück Kuchen genommen, da stand ein Zettel: 'Bedient euch!' Der gehörte zu einer anderen Platte, von gestern. Es war für den Vorstand. Sie haben gezählt, und ich stand daneben, mit Puderzucker am Mund."]
        },
        {
            t: "Widerstehen und weitergehen",
            m: 2, l: 5, a: 10, b: 0,
            r: "Disziplin. Du gehst vorbei, und der Kuchen geht mit - im Kopf, den Rest des Vormittags. Bei deinem nächsten Flurgang ist die Platte leer bis auf Krümel und den höhnischen Zettel. Irgendjemand hatte weniger Charakter und mehr Kuchen. Die Bilanz fühlt sich falsch an.",
            d: ["Krümel", "An dreißig Stücken Kuchen vorbeigegangen, weil ich nicht wusste, von wem sie sind. Den ganzen Vormittag war er mir im Kopf. Beim nächsten Mal war die Platte leer. Den Zettel hatten sie stehen lassen, 'Bedient euch! :)'."]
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
            r: "Die zwei Minuten sind nach vierzig vorbei. Deine 'Einschätzung' steht inzwischen auf einer Folie, im Protokoll bist du unter 'Beteiligte Fachseite' geführt, und beim Verabschieden sagt jemand den tödlichsten Satz des Bürolebens: 'Dann nehmen wir dich für den Folgetermin mit auf.' Die Tür war eine Falltür.",
            d: ["Zwei Minuten", "Jemand winkte mich in Raum 2, nur ganz kurz, eine Einschätzung. Nach vierzig Minuten stand ich im Protokoll. Ich komme auch zum Folgetermin. Meine Einschätzung war 'hm', auf der Folie wurde daraus ein Pfeil."]
        },
        {
            t: "'Bin auf dem Weg zu einem Termin.'",
            m: 2, l: 5, a: 0, b: 10,
            r: "Die Notlüge sitzt - bis dein Blick beim Weitergehen den Tisch streift: Am Kopfende sitzt Dr. Wichtig, der sehr genau weiß, dass in deinem Kalender heute nichts steht, weil er ihn heute Morgen eingesehen hat. Er sagt nichts. Er notiert. Männer wie er vergessen keine Termine, die es nie gab.",
            d: ["Kein Termin", "In Raum 2 winkten sie mich herein, und ich habe gesagt, ich muss zu einem Termin. Am Kopfende saß Dr. Wichtig. Er kennt meinen Kalender, er ist leer. Ich bin dann eine halbe Stunde im Treppenhaus gewesen, damit es stimmt."]
        },
        {
            t: "'Schickt mir das schriftlich, ich schaue drauf'",
            m: 2, l: 5, a: 10, b: 0,
            r: "Souverän delegiert - dachtest du. Die Mail kommt um 16:41 Uhr: vierzehn Anhänge, drei Fragenkataloge und der Satz 'wie besprochen bis morgen früh'. Es war nie etwas besprochen. Aber es steht jetzt so da, schriftlich, mit dir im Empfängerfeld. Du hast um die Schriftform gebeten. Sie kam.",
            d: ["Vierzehn Anhänge", "Sie wollten kurz meine Meinung, und ich habe darum gebeten, es schriftlich zu bekommen. Es kam schriftlich. Vierzehn Anhänge, bis morgen früh, 'wie besprochen'. Der letzte Anhang war ein leeres Blatt, darüber stand 'Raum für Ihre Gedanken'."]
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
            r: "Zuständigkeit ist eine Festung, und du bleibst in deiner. Zwei Tage später hängt am Fensterbrett ein Aushang: 'Wer sah, wie diese Pflanze verdurstete, und tat NICHTS?' - mit einem Foto der toten Pflanze im Stil einer Vermisstenanzeige. Der Flur hat ein neues Gesprächsthema, und du warst nachweislich der Letzte am Tatort.",
            d: ["Nicht mein Fensterbrett", "Im zweiten Stock vertrocknet eine Pflanze, und ich bin weitergegangen, das ist nicht mein Bereich. Jemand hat mich dabei gesehen. Ich habe noch gesagt, ich sei von der IT, und die Pflanze ließ genau da ein Blatt fallen."]
        },
        {
            t: "Ordnungsgemäß dem Facility Management melden",
            m: 5, l: 0, a: 5, b: 5,
            r: "Du meldest eine durstige Pflanze über das offizielle Formular. Die Antwort des Systems: 'Vorgang FM-4471 angelegt, Kategorie: Grünpflege, Bearbeitung in 3-5 Werktagen.' Die Rundmail-Antwort eines Kollegen, versehentlich an alle: 'Der meldet PFLANZEN jetzt per Ticket. PFLANZEN.' Der Flur lacht eine Woche. Die Pflanze übrigens: längst hinüber.",
            d: ["Vorgang FM-4471", "Eine durstige Pflanze beim Facility Management gemeldet, Kategorie Grünpflege, drei bis fünf Werktage. Ein Kollege hat es an alle geschrieben: PFLANZEN, per Ticket. Bis zum Feierabend bekam ich zwei Tickets über Kakteen, sie seien zu still."]
        },
        {
            t: "Wasser holen und gründlich gießen",
            m: 5, l: 0, a: 25, b: 10,
            r: "Barmherzigkeit mit Nebenwirkungen: Der Übertopf hat kein Loch, aber der Untersetzer einen Riss - das Wasser findet die Fensterbank, die Fensterbank findet die Steckdosenleiste darunter. Und die Pflanze gehört, wie sich beim Aufwischen herausstellt, Frau Elster, die die 'kontrollierte Trockenphase' ihrer Orchidee seit drei Wochen dokumentiert. Du hast ein Experiment bewässert.",
            d: ["Kontrollierte Trockenphase", "Der Pflanze im zweiten Stock Wasser gegeben, viel. Der Untersetzer hat einen Riss, und darunter ist die Steckdose. Und es ist Frau Elsters Orchidee, sie bekommt seit drei Wochen mit Absicht nichts. Es gibt ein Heft darüber. Ich habe darin einen Tag verdorben."]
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
            r: "Du schiebst die Schublade zu und gehst weiter. Kein Tape, kein Problem, keine Geschichte. Später wirst du an einem klemmenden Kabelkanal stehen und genau an diese drei Rollen denken.",
            d: ["Schublade zu", "Im Treppenhaus stand ein Werkzeugwagen offen, drei Rollen Panzertape, noch in Folie. Ich habe die Schublade zugeschoben. Danach hatte ich einen Kabelkanal, der nicht hielt, und habe ihn mit der Schulter gestützt."]
        },
        {
            t: "Eine Rolle mitnehmen",
            loot: "tape",
            next: "path_tapeklau_ja",
            m: 5, l: 5, a: 0, b: 5,
            r: "Die Rolle wandert in deine Tasche, bevor du zu Ende gedacht hast. Panzertape ist in diesem Haus keine Ware, sondern eine Währung, und du hattest gerade einen guten Wechselkurs. Der Estrich wird weiter diskutiert.",
            d: ["Ein guter Wechselkurs", "Aus einem fremden Werkzeugwagen eine Rolle Tape genommen, die Handwerker stritten oben über Estrich. Es ging schnell. Beim Hinuntergehen knisterte die Folie in meiner Tasche bei jeder Stufe, und ich habe dazu gehustet."]
        },
        {
            t: "Fragen gehen - die sind ja oben",
            loot: "tape",
            next: "path_tapeklau_fragen",
            m: 15, l: -5, a: 5, b: 0,
            r: "Zwei Stockwerke hoch, warten, bis die Estrich-Frage geklärt ist, dann fragen. Der Vorarbeiter schaut dich an wie ein seltenes Tier - jemand, der fragt - und drückt dir zwei Rollen in die Hand. 'Nimm gleich zwei. Sonst kommste ja wieder.'",
            d: ["Nimm gleich zwei", "Zwei Stockwerke hinaufgegangen, um nach einer Rolle Panzertape zu fragen. Der Vorarbeiter sah mich an, als hätte ich gesungen. Er hat mir zwei gegeben. Ich weiß jetzt auch, wie lange Estrich trocknen muss, da gehen die Meinungen auseinander."]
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
            r: "Du gibst zurück und entschuldigst dich ohne Ausrede. Der Vorarbeiter nickt langsam. 'Passiert. Beim nächsten Mal fragste.' Er geht, ohne es zu melden, und du hast eine Lektion darüber gelernt, wie billig Ehrlichkeit gewesen wäre.",
            d: ["Beim nächsten Mal fragste", "Der Vorarbeiter stand in meiner Tür, sein Zettel ging nicht auf, eine Rolle fehlte, die habe ich {since} genommen. Ich habe sie ihm gegeben und mich entschuldigt. 'Passiert.' Er drehte sie einmal um und sah nach, wie viel noch drauf ist."]
        },
        {
            t: "Abstreiten - Tape sieht alles gleich aus",
            rep: { "Dr. Wichtig": -5 },
            m: 10, l: 5, a: 10, b: 20,
            r: "'Das ist meins, das sieht nur so aus.' Der Vorarbeiter sagt nichts weiter, dreht sich um und geht direkt ins Chefbüro. Nach einer Fremdfirmen-Beschwerde wegen Materialschwund fragt niemand mehr nach Details. Es geht dann nur noch um dich.",
            d: ["Das ist meins", "Dem Vorarbeiter gesagt, dass die Rolle auf meinem Tisch mir gehört, Tape sieht alles gleich aus. Er nickte und ging zum Chef. Auf der Pappe innen steht der Name seiner Firma. Das habe ich erst gesehen, als er weg war."]
        },
        {
            t: "Sich mit Kaffee und einem offenen Ohr freikaufen",
            m: 20, l: -5, a: -10, b: 0,
            r: "Du bietest Kaffee an und hörst dir zwanzig Minuten die Estrich-Geschichte an, inklusive Bauleitung, Zeitplan und einem Kollegen namens Ferhat, der 'einfach nicht mitdenkt'. Am Ende darfst du die Rolle behalten. Er wollte nur, dass ihm mal jemand zuhört.",
            d: ["Ferhat denkt nicht mit", "Der Vorarbeiter wollte seine Rolle zurück, die ich {since} vom Wagen genommen habe, und ich habe ihm Kaffee angeboten. Zwanzig Minuten Estrich. Ich durfte sie behalten. Er hat mir zum Abschied den Arm gedrückt und gesagt, Ferhat würde nie so zuhören."]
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
            r: "Sie sind bequem, sie dämpfen, und sie retten dir vermutlich den Nachmittag. Ganz hinten in deinem Kopf sitzt trotzdem die leise Stimme, die daran erinnert, dass 'vergessen' nicht 'weggeworfen' heißt.",
            d: ["Vergessen heißt nicht weggeworfen", "In Raum 2 lagen gute Kopfhörer, eine Beraterin hat sie liegen lassen, und ich habe sie eingesteckt. Sie dämpfen sehr. Ich hörte nur noch mich selbst, wie ich kaue, und dass ich dabei ein wenig rot wurde."]
        },
        {
            t: "Bei Gabi am Empfang abgeben",
            rep: { "Gabi": 5 },
            next: "path_kopfhoerer_abgeben",
            m: 10, l: -5, a: 0, b: -5,
            r: "Gabi nimmt sie entgegen, notiert Raum und Uhrzeit und legt sie in die Schublade, die es offiziell nicht gibt. 'Wenn sie sich bis Freitag nicht meldet', sagt sie beiläufig, 'reden wir nochmal.' Gabi ist die einzige Instanz in diesem Haus, die funktioniert.",
            d: ["Eine Schublade, die es nicht gibt", "Fremde Kopfhörer aus Raum 2 bei Gabi abgegeben. Sie schrieb die Uhrzeit auf und legte sie in eine Schublade, die es offiziell nicht gibt. Darin lagen auch eine Brille, ein Gebiss und ein Pokal."]
        },
        {
            t: "Liegen lassen. Nicht dein Raum.",
            m: 2, l: 10, a: 5, b: 0,
            r: "Du lässt sie liegen und schließt die Tür. Am nächsten Morgen sind sie weg, und niemand weiß, wohin. In einem Gebäude mit dreihundert Menschen ist Nichtstun auch eine Entscheidung darüber, wer es bekommt.",
            d: ["Tür zu", "Auf dem Tisch in Raum 2 lagen Kopfhörer, sehr gute, und ich habe sie dort gelassen und die Tür geschlossen. Nicht mein Raum. Ich bin dann noch zweimal vorbeigekommen, das lag auf dem Weg, beim zweiten Mal fast."]
        }
    ]
},
{
    id: "sq_kopfhoerer_fund_2a",
    kind: "text",
    title: "Die Beraterin kommt zurück",
    reqStory: "path_kopfhoerer_behalten",
    text: "Eine Frau im Businesskostüm steht vor deinem Schreibtisch. 'Entschuldigung - der Empfang meinte, Sie hätten vorhin in Raum 2 zu tun gehabt?' Ihr Blick wandert zu den Kopfhörern neben deiner Tastatur. Es sind eindeutig ihre. Sie sagt es nicht. Sie schaut nur.",
    opts: [
        {
            t: "Ehrlich sein und um Aufschub bitten",
            m: 15, l: -5, a: -10, b: 0,
            r: "Du gibst zu, dass du sie eingesteckt hast, und fragst, ob du sie bis Feierabend behalten darfst - Großraumbüro, Kopfschmerzen, Sie verstehen. Sie lacht überrascht und sagt ja. Ehrlichkeit ist so selten in diesem Gebäude, dass sie wie ein Trick wirkt.",
            d: ["Bis Feierabend", "Die Beraterin stand an meinem Tisch, daneben lagen ihre Kopfhörer, die ich {since} eingesteckt habe. Ich habe es zugegeben und gefragt, ob ich sie noch bis Feierabend behalten darf. Sie hat gelacht. Beim Abholen hat sie mich gefragt, ob es jetzt besser ist, und ich habe sie erst beim zweiten Mal gehört."]
        },
        {
            t: "Sofort rausrücken: 'Die lagen da, ich wollte sie sichern'",
            rem: "headphones",
            m: 5, l: 0, a: 0, b: -5,
            r: "Du reichst sie über den Tisch, bevor der Satz zu Ende ist. Sie lächelt professionell: 'Danke, dass Sie sie sichergestellt haben.' Beide wisst ihr, was 'sichergestellt' heißt. Beide lasst ihr es dabei. So funktioniert Diplomatie.",
            d: ["Sichergestellt", "Der Beraterin ihre Kopfhörer hingehalten, bevor sie etwas sagen konnte, ich wollte sie nur sichern. Danke fürs Sicherstellen, sagte sie. Mein Handy war noch damit verbunden. Sie hat auf dem Flur dann noch eine Weile mein Hörbuch gehört."]
        },
        {
            t: "Ahnungslos bleiben und wegschauen",
            rep: { "Dr. Wichtig": -5 },
            m: 10, l: 10, a: 5, b: 20,
            r: "'Kopfhörer? Nee, keine Ahnung.' Sie schaut noch zwei Sekunden auf den Tisch, sagt freundlich 'Kein Problem' und geht. Ihr Abschlussbericht an die Geschäftsleitung enthält später einen Absatz über 'Beobachtungen zur Unternehmenskultur'. Nur einen. Er reicht.",
            d: ["Nee, keine Ahnung", "Eine Frau im Kostüm fragte nach Kopfhörern, und ich wusste von nichts. Sie lagen neben meiner Tastatur. 'Kein Problem.' Als sie weg war, habe ich eine Akte darübergelegt, und unter der Akte lief ganz leise noch Musik."]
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
            r: "'Akten. Von früher.' Mehr sagt er nicht, aber beim Weggehen kommt noch ein Nachsatz über die Schulter: 'Die Frage is nich, was drin is. Die Frage is, wann.' Du stehst da wie festgewachsen. Das ist der Satz. Das ist wortwörtlich DER Satz aus dem Vorspann.",
            d: ["DER Satz", "Egon trug einen Karton aus dem Keller, und ich habe gefragt, was drin ist. 'Die Frage is, wann.' Das sagt der Mann im Vorspann von SCHACHT 7, Wort für Wort. Ich stand auf der Treppe, bis das Licht ausging, es hat einen Bewegungsmelder."]
        },
        {
            t: "Mit anpacken",
            rep: { "Egon": 5 },
            next: "path_schacht_2",
            m: 15, l: -5, a: 0, b: -5,
            r: "Ihr tragt den Karton gemeinsam hoch. Oben angekommen sagt Egon: 'Siehste. Der Keller gibt nix her, ohne dass er was zurückwill.' Du bleibst auf der obersten Stufe stehen. Das ist wortwörtlich ein Satz aus Folge drei. Wörtlich. Er kann die Serie unmöglich schauen. Oder?",
            d: ["Folge drei", "Mit Egon einen Karton die Kellertreppe hochgetragen. Der Keller gibt nichts her, ohne dass er etwas zurückwill, hat er gesagt. Das ist aus SCHACHT 7, Folge drei. Ich habe ihn gefragt, ob er abends fernsieht. Er sieht Angeln."]
        },
        {
            t: "Vorbeigehen, du hast zu tun",
            m: 5, l: 5, a: 0, b: 0,
            r: "Du nickst im Vorbeigehen und gehst weiter ins Archiv. Egon schnauft hinter dir weiter die Treppe hoch. Ein Hausmeister mit einem Karton, mehr ist da nicht, und es gibt in diesem Haus wahrhaftig genug echte Rätsel.",
            d: ["Nur ein Karton", "Egon schleppte einen Karton aus dem Keller, und ich bin vorbeigegangen, ich hatte zu tun. Der Kram komme immer wieder hoch, sagte er noch. Im Archiv habe ich dann das Regal gezählt, es sind genau so viele Kartons wie vorher."]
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
            r: "Formal völlig korrekt: Fremdfirma, Fremdgerät, keine Handhabe. Er nickt und zieht ab. Die zwei Rollen Tape lagen trotzdem geschenkt in deiner Schublade, und das weiß er auch. Manche Rechnungen bleiben offen, ohne dass jemand sie stellt.",
            d: ["Fremdgerät", "Der Vorarbeiter hielt mir sein Tablet hin, die App ging nicht, und ich habe abgelehnt, keine Zuständigkeit. Dabei hat er mir {since} zwei Rollen Tape geschenkt. Er hat genickt. Die Schublade mit den Rollen klemmt seitdem."]
        },
        {
            t: "An Kevin weiterreichen - der übt gern",
            rep: { "Kevin": 3 },
            m: 5, l: 10, a: 0, b: 0,
            r: "Kevin stürzt sich auf das Tablet wie auf ein Geburtstagsgeschenk und löst das Problem in zwölf Minuten, von denen zehn aus Erzählen bestehen. Der Vorarbeiter hört geduldig zu. Beide sind danach hochzufrieden, und du hast in der Zeit tatsächlich gearbeitet.",
            d: ["Kevin übt gern", "Das Tablet vom Vorarbeiter an Kevin gegeben, eine App vom Bau ging nicht. Zwölf Minuten. Zehn davon hat Kevin erzählt. Der Vorarbeiter kennt jetzt alle seine Highscores und hat gefragt, ob er ihn mitnehmen darf."]
        },
        {
            t: "Kurz draufschauen - Tape ist Tape",
            rep: { "Egon": 3 },
            m: 15, l: -5, a: 0, b: -5,
            r: "Die App hatte sich schlicht am Gäste-WLAN festgebissen. Zwei Minuten, erledigt. Der Vorarbeiter ist so dankbar, dass er dir seine Nummer aufschreibt: 'Wenn Sie mal was brauchen. Material, Werkzeug, egal.' Egon erfährt davon noch am selben Tag und nickt anerkennend. Beziehungen zu Handwerkern sind in diesem Haus die härtere Währung.",
            d: ["Ferhat sagt viel", "Der Mann mit der Warnweste brauchte Hilfe, er hat mir {since} zwei Rollen Tape gegeben, da habe ich mir sein Tablet angesehen. Es hing im Gäste-WLAN fest. Zwei Minuten. Ich habe jetzt seine Nummer, er hat sie mit Zimmermannsbleistift auf die Wand geschrieben."]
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
            r: "Du bestehst darauf, dass sie ins Regal kommen. Gabi seufzt und legt sie in die Schublade zurück. Drei Wochen später sind sie weg, und niemand weiß, wohin. Korrektheit hat in diesem Haus eine erschreckend kurze Halbwertszeit.",
            d: ["Ins Regal", "Die Beraterin hat gesagt, der Finder darf die Kopfhörer behalten, die ich {since} bei Gabi abgegeben habe. Ich wollte, dass sie ins Regal kommen, wo sie hingehören. Gabi hat geseufzt. Beim Zuschieben der Schublade hat sie mich angesehen, bis sie zu war."]
        },
        {
            t: "Annehmen. Ehrlich währt am längsten.",
            loot: "headphones",
            rep: { "Gabi": 3 },
            m: 5, l: 0, a: -5, b: 0,
            r: "Du nimmst sie und weißt genau, dass du sie nur deshalb behalten darfst, weil du sie abgegeben hast. Das ist die Art von Gerechtigkeit, die in diesem Gebäude eigentlich nicht vorkommt. Gabi zwinkert und geht ans Telefon. Sie hat schon wieder recht behalten.",
            d: ["Weil abgegeben", "Ich habe jetzt Kopfhörer, sehr gute, sie lagen in Raum 2, und die Beraterin will sie nicht zurück. Gabi hat sie mir über den Tresen geschoben und gezwinkert. Ich bin damit extra langsam durch den Flur gegangen, sie hingen mir um den Hals."]
        },
        {
            t: "Gabi soll sie behalten",
            rep: { "Gabi": 10 },
            m: 5, l: 0, a: -5, b: 0,
            r: "'Behalt sie, du sitzt hier vorne im Lärm.' Gabi schaut dich an, als hättest du ihr einen Heiratsantrag gemacht, und sagt dann nur: 'Also gut.' Ab diesem Tag erfährst du Dinge, die andere erst zwei Tage später hören. Manche Investitionen zahlen sich in Informationen aus.",
            d: ["Also gut", "Gabi die Kopfhörer geschenkt, die mir zugestanden hätten, sie sitzt vorne im Lärm. Sie sah mich an wie bei einem Antrag. 'Also gut.' Zehn Minuten später rief sie an und erzählte mir, wer gestern geweint hat."]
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
                r: "Du nimmst den Zettel mit und änderst das Passwort auf allen betroffenen Systemen. Es dauert vierzig Minuten und ist der einzige Weg, der die Sache wirklich beendet. Frau Özdemir wird sich morgen wundern und dich anrufen.",
                d: ["Vierzig Minuten Passwort", "An Frau Özdemirs Monitor klebte unser Root-Passwort, das habe ich ihr {since} gegeben. Ich habe den Zettel genommen und das Passwort überall geändert. Zuletzt war ich an einem Server, den ich gar nicht kannte, er hieß 'server_neu_alt'."]
            },
            {
                t: "Nur den Zettel mitnehmen",
                m: 5, l: 5, a: 0, b: 10,
                r: "Der Zettel ist weg, das Passwort nicht. Sie hat es sich inzwischen gemerkt, und wer immer es beim Vorbeigehen gelesen hat, auch. Du hast ein Symptom entfernt und dich dabei besser gefühlt.",
                d: ["Nur der Zettel", "Den gelben Zettel mit dem Root-Passwort von Frau Özdemirs Monitor genommen. Das Passwort ist noch dasselbe. Ich habe ihn in den Mund gesteckt, zum Vernichten, und dann kam sie herein und hat mir von ihrem Wochenende erzählt."]
            },
            {
                t: "Sie bitten, ihn selbst zu entfernen",
                m: 15, l: -5, a: 10, b: -5,
                r: "Du erklärst ihr in drei Sätzen, warum ein Passwort am Monitor keins mehr ist. Sie nimmt den Zettel ab, entschuldigt sich und schreibt es sich in ihr Notizbuch. Das Notizbuch liegt offen auf dem Schreibtisch.",
                d: ["Ins Notizbuch", "Frau Özdemir erklärt, warum ein Passwort nicht am Monitor kleben soll. Sie war sehr verständig. Sie hat es in ihr Notizbuch geschrieben, das liegt offen daneben. Es hat ein Lesebändchen, sie hat es auf die Seite gelegt."]
            },
            {
                t: "Einfach weitergehen",
                m: 2, l: 15, a: 0, b: 15,
                r: "Du gehst weiter. Der Zettel hängt bis Freitag. Es passiert vermutlich nichts, so wie bei den meisten Dingen dieser Art vermutlich nichts passiert, bis einmal doch etwas passiert.",
                d: ["Aus zwei Metern", "Am Projektbüro vorbeigegangen, dort hängt unser Root-Passwort am Monitor, aus zwei Metern zu lesen. Ich habe nichts gesagt. Nachmittags saß dort ein Kunde. Er hatte eine Brille auf, das ist mir im Vorbeigehen aufgefallen."]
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
                r: "Du schlägst Erdnussbutter statt Käse vor, weil das im Internet steht. Egon findet das albern und probiert es trotzdem. Am nächsten Morgen sitzt eine Maus in der Falle und Egon sagt kein Wort darüber, wer recht hatte.",
                d: ["Erdnussbutter", "Egon stand im Hof vor zwei leeren Mausefallen, die Köder waren weg. Ich habe Erdnussbutter vorgeschlagen. Albern, sagte er. Er hat sie dann doch hineingestrichen, mit dem Schraubendreher, und den Schraubendreher abgeleckt."]
            },
            {
                t: "Egon deine Schokolade als Köder geben",
                rem: "chocolate",
                m: 10, l: 0, a: -10, b: 0,
                rep: { "Egon": 5 },
                r: "Er bricht ein Stück ab, legt es in die Falle und den Rest in seine Brusttasche. Beide Portionen erfüllen ihren Zweck. Deine Tafel ist weg und der Hof zehn Minuten lang ein friedlicher Ort.",
                d: ["In die Brusttasche", "Egon meine Schokolade für die Mausefalle gegeben. Er hat ein Stück hineingelegt und den Rest in seine Brusttasche. Wir standen dann im Hof, eine ganze Weile. Er hat zweimal nachgesehen, in der Falle und in der Tasche."]
            },
            {
                t: "Mit ihm überlegen, wo sie reinkommen",
                m: 25, l: -10, a: -5, b: -10,
                rep: { "Egon": 10 },
                r: "Ihr geht die Fassade ab und findet die Stelle: ein Lüftungsgitter hinter dem Papiercontainer, seit Jahren lose. Egon schraubt es fest. Es ist das erste Problem seit Wochen, das damit tatsächlich erledigt ist.",
                d: ["Hinter dem Papiercontainer", "Mit Egon die Hauswand abgesucht, wo die Mäuse hereinkommen, eine habe ich {since} selbst hinausgetragen. Es ist ein loses Lüftungsgitter. Er schraubte es fest. Dann haben wir beide daran gerüttelt, erst er, dann ich."]
            },
            {
                t: "Weitergehen, ist nicht dein Thema",
                m: 5, l: 5, a: 0, b: 5,
                rep: { "Egon": -5 },
                r: "Du gehst vorbei. Egon sagt nichts, aber er sieht auf. Das ist bei ihm die ausführlichste Form der Enttäuschung, die es gibt.",
                d: ["Er sieht auf", "Egon stand im Hof und betrachtete zwei leere Fallen. Ich bin vorbeigegangen. Er sah auf und sagte nichts. An der Tür habe ich mich umgedreht, da hatte er schon wieder den Blick unten, und hinter seinem Schuh saß eine."]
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
                r: "Du sagst, er solle löschen, was er nicht braucht. Er löscht gründlich. Zwei Wochen später sucht die Buchhaltung eine Aufstellung, die es nur einmal gab, und zwar auf diesem Rechner.",
                d: ["Gründlich gelöscht", "Der neue Kollege im Vertrieb räumt Detlefs Platz, und ich habe gesagt, er soll löschen, was er nicht braucht. Er braucht nichts. Er hat auch den Papierkorb geleert, den echten, und die Tasse gespült."]
            },
            {
                t: "Die Daten sichern und den Rechner neu aufsetzen",
                m: 45, l: -25, a: 5, b: -20,
                rep: { "Frau Elster": 10, "Markus": 5 },
                r: "Du ziehst Detlefs Dateien auf ein Netzlaufwerk, dokumentierst den Vorgang und setzt das Gerät sauber neu auf. Der halbe Nachmittag ist weg, dafür gehört der Arbeitsplatz jetzt jemandem.",
                d: ["Der Platz gehört jetzt jemandem", "Detlefs Dateien gesichert und den Rechner neu aufgesetzt, für den Neuen im Vertrieb. Ein halber Nachmittag. Beim Einschalten kam noch das alte Hintergrundbild, ein Fußballplatz im Nebel, eine Sekunde lang, dann das blaue."]
            },
            {
                t: "Nur die Anmeldung tauschen",
                m: 20, l: -10, a: 0, b: -5,
                r: "Neues Konto, alter Rechner, alte Dateien. Es ist schnell, es funktioniert, und in einem halben Jahr wird jemand fragen, warum in einem Vertriebsordner Detlefs Steuerunterlagen liegen.",
                d: ["Neues Konto, alter Rechner", "Dem neuen Mann im Vertrieb nur die Anmeldung getauscht. Es geht. In einem Ordner liegen Detlefs Steuerunterlagen, und im Kalender steht jeden Donnerstag 'Knie'. Der Neue hat gefragt, ob er da auch hinmuss."]
            },
            {
                t: "Die Kiste mit den privaten Sachen beiseitestellen",
                m: 15, l: -5, a: 5, b: -5,
                r: "Du packst Tasse, Foto und Locher in einen der Kartons und schreibst Detlefs Namen drauf. Der Karton steht danach acht Monate im Lager. Abgeholt wird er nie, weggeworfen aber auch nicht.",
                d: ["Ein Karton mit Namen", "Detlefs Tasse, seinen Locher und das Foto in einen Karton gepackt, der Neue braucht den Platz. Ich habe den Namen darauf geschrieben. Das Foto habe ich nach oben gelegt, es zeigt einen Hund vor einem Wohnwagen."]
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
                r: "Du verlegst ein Netzwerkkabel quer durchs Büro und klebst es mit dem Rest deines Tapes fest. Der Einkauf ist online, die Folie darf bleiben, und alle sind zufrieden. Dein Ersatzkabel ist weg.",
                d: ["Kabel statt Folie", "Im Einkauf sind drei Router in Alufolie gewickelt, da ging natürlich kein WLAN. Ich habe ein Kabel gelegt, quer durch das Büro, und festgeklebt. Die Folie durfte bleiben. Sie haben die Kanten umgeschlagen wie bei einem Braten."]
            },
            {
                t: "Auswickeln und den Grund erklären",
                m: 25, l: -10, a: 15, b: -10,
                r: "Du wickelst aus und erklärst, dass Metall Funk abschirmt und genau das der Grund für das fehlende WLAN ist. Zwei nicken, einer sagt: 'Aber sicherer ist es schon, oder?' Darauf gibt es keine Antwort, die hilft.",
                d: ["Aber sicherer ist es schon", "Dem Einkauf erklärt, dass Alufolie das Funknetz abschirmt, und die Router ausgewickelt. Zwei haben genickt. Einer fragte, ob es nicht trotzdem sicherer ist. Er hat die Folie glatt gestrichen und in seine Schublade gelegt."]
            },
            {
                t: "Die Folie gegen Abstand tauschen",
                m: 20, l: -5, a: 0, b: -10,
                r: "Du bietest an, die Geräte an eine Wandhalterung zu setzen, weg von den Schreibtischen. Das ist ihnen sicher genug, das WLAN läuft wieder, und alle drei halten das für einen Kompromiss. Es ist keiner, aber es wirkt wie einer.",
                d: ["An die Wand", "Die Router vom Einkauf hängen jetzt an der Wand, weit weg von den Tischen, dafür kam die Folie herunter. Alle drei finden das einen guten Kompromiss. Einer hat mit Schritten nachgemessen, wie weit es ist, und seinen Stuhl noch ein Stück geschoben."]
            },
            {
                t: "Herrn Aluhut zum Ansprechpartner machen",
                m: 15, l: 10, a: -10, b: 10,
                r: "Du erklärst ihn zum 'Beauftragten für Abschirmfragen im Einkauf'. Er nimmt die Aufgabe sehr ernst, wickelt eigenhändig alles wieder aus, um es 'fachgerecht zu prüfen', und ruft dich seitdem nur noch einmal pro Woche an.",
                d: ["Abschirmfragen", "Herrn Aluhut zum Beauftragten für Abschirmfragen gemacht, die Router im Einkauf waren in Folie. Er hat sie eigenhändig wieder ausgewickelt, um sie zu prüfen. Er trug dabei Handschuhe. Er möchte einen Stempel."]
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
                r: "Du trägst drei Heizlüfter aus dem Westflügel und erntest drei sehr deutliche Meinungen. Formal ist es richtig: Die Leiste war eine Brandlast. Menschlich fühlt es sich an, als hättest du drei Leuten die Jacke weggenommen.",
                d: ["Drei Meinungen", "Im Westflügel ist die Heizung aus, und ich habe drei Heizlüfter eingesammelt, sie hingen alle an einer warmen Leiste. Es gab drei Meinungen. Eine davon trug einen Skihandschuh und hat damit auf mich gezeigt."]
            },
            {
                t: "Die Heizung reparieren lassen, statt Symptome zu jagen",
                m: 20, l: -10, a: 5, b: -10,
                rep: { "Egon": 10 },
                r: "Du gehst mit Egon in den Heizungskeller. Ein Ventil steht seit Montag auf null, weil jemand daran vorbeigekommen ist. Zwei Umdrehungen später wird es warm, und drei Heizlüfter werden von allein überflüssig.",
                d: ["Zwei Umdrehungen", "Statt der Heizlüfter im Westflügel das Ventil gesucht, mit Egon, im Keller. Es stand auf null. Seit Montag, da ist jemand mit der Schulter drangekommen. Egon hat seine Jacke angesehen, an der Schulter war Rost."]
            },
            {
                t: "Eine stärkere Sicherung einbauen lassen",
                m: 10, l: 5, a: 0, b: 20,
                r: "Du schlägst vor, den Kreis abzusichern. Egon sagt sehr langsam: 'Eine stärkere Sicherung.' Ihr schaut euch an, und keiner von euch beiden erwähnt den Vorschlag jemals wieder.",
                d: ["Eine stärkere Sicherung", "Egon vorgeschlagen, für die Heizlüfter im Westflügel eine stärkere Sicherung einzubauen. 'Eine stärkere Sicherung', sagte er, sehr langsam. Wir haben uns angesehen. Dann hat er mir gezeigt, wo der letzte gestanden hat, der das vorschlug."]
            },
            {
                t: "Die Lüfter auf drei Stromkreise verteilen",
                m: 25, l: -10, a: 0, b: -15,
                rep: { "Egon": 5 },
                r: "Du verteilst die Geräte auf drei getrennte Kreise und beschriftest die Leisten. Die Sicherung hält, die Leute bleiben warm, und die eigentliche Ursache — eine Heizung, die seit Montag aus ist — steht jetzt schriftlich in einer Meldung.",
                d: ["Drei Kreise", "Die Heizlüfter im Westflügel auf drei Stromkreise verteilt und die Leisten beschriftet, 'A', 'B' und 'warm'. Die Sicherung hält. Dass die Heizung seit Montag aus ist, steht jetzt in einer Meldung, ich habe sie mit klammen Fingern geschrieben."]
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
            d: ["Wo die Lampe flackert", "Kevin will mir im dritten Stock etwas zeigen, im hinteren Treppenhaus. Nicht im Chat, die lesen mit. Ich habe zugesagt. Dann ist mir eingefallen, dass ich derjenige bin, der mitliest."],
            m: 5, l: 0, a: 0, b: 0,
            next: "sq_kevin_termin"
        },
        end_absage: {
            txt: "Kevin: 'ok'\n\nKevin: 'dein verlust'\n\nEr schreibt nichts mehr. Den Rest des Tages fragst du dich in unregelmäßigen Abständen, was im dritten Stock ist.",
            d: ["Dein Verlust", "Kevin hat ein Geheimnis im dritten Stock und wollte es mir zeigen, und ich hatte zu tun. 'dein verlust', schrieb er, klein. Bis zum Feierabend habe ich viermal zur Decke gesehen."],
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
            r: "Kevin bleibt auf der Treppe stehen und sieht dich lange an. 'Musst du immer alles kaputt fragen?' Er kommt die Stufen wieder hoch und stellt sich vor die Scheibe, bis du gegangen bist. Die Lampe flackert dir hinterher.",
            d: ["Kaputt gefragt", "Im dritten Stock steht ein alter Snackautomat ohne Strom, und in Fach C4 wird trotzdem geliefert, sagt Kevin. Ich habe gefragt, von wem. Er stellte sich vor die Scheibe, die Arme ausgebreitet, bis ich ging. Unter seinem Arm leuchtete eine Packung Kekse."]
        },
        {
            t: "Vor der Scheibe in die Hocke gehen",
            m: 10, l: 0, a: -10, b: 0,
            r: "CMD:OPEN_VENDING"
        },
        {
            t: "Weitergehen",
            m: 5, l: 0, a: 0, b: 0,
            r: "Du gehst weiter. Hinter dir flackert die Lampe einmal, als hätte sie mehr von dir erwartet.",
            d: ["Weitergegangen", "Kevin hat mich in einen Club aufgenommen, es geht um einen toten Automaten im Treppenhaus, Fach C4. Ich bin weitergegangen. Hinter mir hat die Lampe geflackert. Auf der letzten Stufe lag ein Kassenbon über eine Packung Erdnüsse, von heute."]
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
            r: "Er nickt, fast erfreut. 'Sehr gut. Sicherheitskultur.' Er notiert etwas in ein kleines Buch und stellt sich neben die Tür, wartend, lächelnd. Als du später wieder vorbeikommst, ist er weg. Oder drin.",
            d: ["Sicherheitskultur", "Ein Mann in Grau wollte durch die Etagentür, ohne Ausweis, wegen eines Transformationsprojekts. Ich habe ihn nicht hereingelassen. Sehr gut, sagte er und schrieb in ein kleines Buch. Später war er weg, oder drin, die Tür war jedenfalls zu."]
        },
        {
            t: "Zur Anmeldung begleiten, den langen Weg",
            m: 25, l: -5, a: 5, b: -5,
            r: "Ihr lauft schweigend durchs Treppenhaus. An der Anmeldung kennt ihn niemand, aber er bleibt vollkommen ruhig und beginnt, Formulare auszufüllen. Beim Weggehen hörst du ihn sagen: 'Kein Problem, ich kenne den Prozess.' Es klingt, als hätte er ihn geschrieben.",
            d: ["Ich kenne den Prozess", "Einen neuen Berater ohne Ausweis zur Anmeldung gebracht, durch das ganze Treppenhaus, schweigend. Dort kannte ihn keiner. Er nahm sich ein Formular und füllte es aus, und dann hat er der Kollegin gezeigt, wo sie stempeln muss."]
        },
        {
            t: "Die Tür aufhalten. Wird schon stimmen.",
            m: 5, l: 5, a: 0, b: 5,
            next: "sq_berater_drin",
            r: "'Vielen Dank.' Er geht zielstrebig den Flur hinunter, biegt in Raum 1.14 ab und schließt leise die Tür. Zielstrebig. In ein Gebäude, das er angeblich nicht kennt.",
            d: ["Raum 1.14", "Einem Herrn in Grau die Tür aufgehalten, er ist Berater für ein Projekt, von dem ich nichts weiß. Er ging den Flur hinunter und bog in 1.14 ab. Ohne zu suchen. Er hat auch das Licht gleich gefunden, der Schalter ist hinter dem Schrank."]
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
            d: ["Drei Kreise", "Gabi vermisst zu dem Mann in 1.14 eine Firma, ich habe ihn {since} hereingelassen. Der Sicherheitsdienst ging hinauf. Leer. Da stand nur ein Flipchart, drei Kreise und SYNERGIE. Der Wachmann hat es angesehen und gesagt, da sei etwas dran."],
            m: 10, l: 0, a: 5, b: -10
        },
        end_beobachten: {
            txt: "Gabi: 'DU willst beobachten. Er hat inzwischen ein Namensschild.'\n\nGabi: 'Selbst laminiert. Ich erkenne unser Laminiergerät.'\n\nDu beschließt, morgen mal an 1.14 vorbeizugehen. Rein zufällig.",
            d: ["Selbst laminiert", "In 1.14 sitzt ein Mann in Grau, grüßt alle mit Vornamen, und zu wem er gehört, weiß keiner. Ich will erst einmal beobachten. Er hat jetzt ein Namensschild, von unserem Laminiergerät. Meins hat seit Jahren eine Luftblase, seins nicht."],
            m: 5, l: 5, a: 0, b: 5
        },
        end_leugnen: {
            txt: "Gabi: 'Interessant.'\n\nGabi: 'Auf dem Türkamera-Standbild hält ihm nämlich jemand die Tür auf.'\n\nGabi: 'Die Frisur kommt mir bekannt vor. 🙃'\n\nSie schickt das Bild nicht. Sie muss auch nicht.",
            d: ["Die Frisur", "Gabi wollte wissen, wer den Mann in Grau hereingelassen hat, der jetzt in 1.14 sitzt. Nie gesehen, habe ich geschrieben. Es gibt ein Bild von der Türkamera. Man erkennt darauf nur eine Frisur. Ich habe mir im Bad Wasser auf die Haare getan."],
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
            r: "Es wird sehr still. Der Herr in Grau lächelt geduldig. 'Ein wichtiger Punkt. Sicherheitskultur. Nehmen wir mit auf.' Er schreibt SICHERHEITSKULTUR in einen der Kreise. Die Runde nickt. Du stehst noch im Raum und bist schon kein Thema mehr.",
            d: ["Kein Thema mehr", "In 1.14 leitete der Mann in Grau einen Kick-off, und ich habe vor allen gefragt, wo sein Ausweis ist. Ein wichtiger Punkt. Er hat SICHERHEITSKULTUR in einen Kreis geschrieben. Ich stand noch eine Weile da, und jemand hat mich gebeten, die Tür zu schließen."]
        },
        {
            t: "Weitergehen. Das Haus hat entschieden.",
            m: 5, l: 5, a: 5, b: 0,
            r: "Wer einen Termin hat, existiert — so funktioniert diese Firma. Später hängt in der Teeküche ein Aushang: 'Transformationsprojekt: erste Ergebnisse folgen.' Es gibt jetzt ein Transformationsprojekt. Du warst dabei, als es nicht entstanden ist.",
            d: ["Als es nicht entstanden ist", "Durch die Scheibe von 1.14 gesehen, wie sechs Leute mit dem Mann in Grau tagen, den ich {since} hereingelassen habe. Ich bin weitergegangen. Später hing in der Teeküche ein Aushang, erste Ergebnisse folgen. Es ist ein schönes Logo."]
        },
        {
            t: "Sich dazusetzen und mitschreiben",
            m: 25, l: 5, a: -5, b: -5,
            r: "Du nickst an den richtigen Stellen und notierst Wörter, die keine Sätze ergeben. Nach dem Termin steht dein Name im Verteiler des Projekts, das es nicht gibt. Es ist der karrierefreundlichste Unsinn, an dem du je beteiligt warst.",
            d: ["Mitgeschrieben", "Mich zu dem Mann in Grau in den Kick-off gesetzt und genickt. Ich habe Wörter notiert. 'Hebel', 'Reise', 'Kreis 2'. Jetzt bin ich im Verteiler eines Projekts, das es nicht gibt, und die erste Mail hatte einen Anhang, der sich nicht öffnen lässt."]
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
            r: "Du füllst das Widerspruchsformular aus. Die Antwort kommt schnell und freundlich: Der Widerspruch werde geprüft — zuständig für die Prüfung sei der betriebliche Ersthelfer. Du liest den Satz dreimal. Er wird nicht besser.",
            d: ["Dreimal gelesen", "Ich stehe auf der Liste der Ersthelfer, ohne Schulung, und habe schriftlich widersprochen. Der Widerspruch wird geprüft. Zuständig ist der Ersthelfer. Ich habe das Formular also an mich weitergeleitet, und es kam auch an."]
        },
        {
            t: "Den Verbandskasten wenigstens mal inspizieren",
            m: 20, l: -5, a: 5, b: -5,
            next: "sq_ersthelfer_amt",
            r: "Der Kasten hängt im Flur, versiegelt mit Staub. Laut Prüfplakette zuletzt kontrolliert vor vier Jahren. Das Pflasterset ist eingetrocknet, die Rettungsdecke raschelt verdächtig, aber die Schere ist gut. Du notierst eine Nachbestellung. Ab jetzt bist du das wohl wirklich.",
            d: ["Die Schere ist gut", "Zum Ersthelfer ernannt worden, am schwarzen Brett. Ich habe mir den Verbandskasten angesehen. Zuletzt geprüft vor vier Jahren. Die Pflaster kleben nicht mehr, dafür kleben die Handschuhe. Ich habe eine Bestellung geschrieben, mit meinem Namen und 'Ersthelfer'."]
        },
        {
            t: "Ignorieren. Was soll schon passieren.",
            m: 5, l: 10, a: 0, b: 0,
            next: "sq_ersthelfer_amt",
            r: "Du lässt die Liste hängen. Auf der Treppe begegnet dir jemand mit einem Karton voller Tacker. Du beschließt, nicht darüber nachzudenken, was davon dich jetzt etwas angeht.",
            d: ["Ein Karton Tacker", "Laut Aushang bin ich Ersthelfer, die Schulung wird nachgereicht. Ich habe nichts dazu gesagt. Auf der Treppe kam mir einer entgegen, mit einem Karton voller Tacker, und ich habe ihm sehr weit Platz gemacht."]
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
            r: "Du desinfizierst, klebst, dokumentierst. Art der Verletzung: 'Schnitt, papierbedingt'. Erstversorgung: 'Pflaster, Zuspruch'. Der Vertriebler liest deinen Eintrag Korrektur. Die Zeugen nicken. Es ist der ordentlichste Moment deiner Woche, und der sinnloseste.",
            d: ["Schnitt, papierbedingt", "Mein erster Einsatz als Ersthelfer war ein Papierschnitt, mit zwei Zeugen. Ich habe ihn desinfiziert, beklebt und ins Verbandbuch geschrieben. 'Pflaster, Zuspruch.' Der Verletzte hat noch ein Komma ergänzt, mit der gesunden Hand."]
        },
        {
            t: "'Das heilt an der Luft.'",
            m: 5, l: 5, a: 0, b: 10,
            r: "Der Zeigefinger senkt sich langsam. 'Das kommt ins Protokoll.' Welches Protokoll, weißt du nicht. Dass es existiert, steht außer Frage — samt deinem Namen, gut lesbar.",
            d: ["Heilt an der Luft", "Einer aus dem Vertrieb hielt mir seinen Finger hin, ich bin ja {since} Ersthelfer geworden. Ein Papierschnitt. Das heilt an der Luft, habe ich gesagt. Er ging mit erhobenem Finger davon, die Zeugen links und rechts neben ihm."]
        },
        {
            t: "Schokolade als Schmerzensgeld reichen",
            rem: "chocolate",
            m: 5, l: 0, a: -5, b: 0,
            r: "'Schokolade?' — 'Bewährtes Hausmittel.' Er isst sie noch im Flur, besänftigt. Das Verbandbuch bleibt zu, die Zeugen zerstreuen sich. Manche Erste Hilfe wirkt über den Magen.",
            d: ["Bewährtes Hausmittel", "Einen Papierschnitt mit Schokolade behandelt. Er war sofort ruhig und hat sie im Flur gegessen, mit der verletzten Hand. Die beiden Zeugen sind noch geblieben. Der eine hat dann auch eine Stelle gefunden, am Ellbogen, eine alte."]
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
            r: "Du nimmst einen Apfel, mitten im Berufsverkehr der Teeküche. Zwei Leute sehen zu. Kaum bist du draußen, hörst du hinter dir das Rascheln der Nachahmer. Jemand musste das Eis brechen. Der Apfel ist gut.",
            d: ["Der erste Apfel", "In der Teeküche stand ein Obstkorb mit Schleife, und keiner traute sich. Ich habe einen Apfel genommen. Hinter mir raschelte es sofort. Als ich mich umdrehte, standen alle ganz still, einer mit einer Banane hinter dem Rücken."]
        },
        {
            t: "Die Ananas in Sicherheit bringen",
            m: 10, l: 0, a: -5, b: 5,
            next: "sq_obstkorb_steht",
            r: "Die Ananas wandert in dein Büro, als Trophäe und Raumschmuck. Was man mit einer Ananas ohne Messer und ohne Plan anfängt, wird sich zeigen. Der Korb sieht ohne sein Zentrum seltsam führungslos aus.",
            d: ["Die Ananas", "Aus dem neuen Obstkorb die Ananas mitgenommen, in mein Büro. Ich habe kein Messer. Sie steht neben dem Monitor. Holger hat gegrüßt, als er hereinkam, und ich glaube, nicht mich."]
        },
        {
            t: "Nicht anrühren. Gehört ja allen.",
            m: 5, l: 5, a: 0, b: 0,
            next: "sq_obstkorb_steht",
            r: "Du nimmst nichts. Alle nehmen nichts. Der Korb steht da wie ein Denkanstoß, den keiner bestellt hat, und die Bananen beginnen ihre stille Verwandlung.",
            d: ["Gehört ja allen", "Die Firma hat uns Obst hingestellt, und alle stehen davor und nehmen nichts. Ich habe auch nichts genommen. Es war wie im Museum. Jemand hat sich vorgebeugt, um das Kärtchen zu lesen, und die Hände auf dem Rücken gehalten."]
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
            r: "Du gehst vorbei wie an einer Baustelle. Hinter dir raschelt nichts. Der Korb und die Liste belagern sich gegenseitig, und das Obst verliert.",
            d: ["Belagerung", "Frau Elster hat an den Obstkorb eine Liste gehängt, wer nimmt, trägt sich ein. Seither nimmt keiner. Ich auch nicht. Die Bananen haben Flecken bekommen, eine sieht im Profil aus wie Dr. Wichtig."]
        },
        {
            t: "Sich eintragen und demonstrativ eine Banane nehmen",
            m: 10, l: 0, a: -5, b: 0,
            rep: { "Frau Elster": 5 },
            r: "Name, Datum, 'Banane (1 Stk.)'. Deine Zeile ist die erste. Als du gehst, tritt hinter dir jemand an die Liste und beginnt zu schreiben. Systeme brauchen einen ersten Eintrag, sonst bleiben sie Drohungen.",
            d: ["Banane (1 Stk)", "Mich als Erster in Frau Elsters Liste für den Obstkorb eingetragen. Name, Datum, Banane. Der Stift hängt an einer Schnur, sie ist kurz, man muss sich dafür verbeugen. Hinter mir hat sich schon der Nächste verbeugt."]
        },
        {
            t: "Einen Apfel nehmen, ohne Eintrag",
            m: 5, l: 5, a: -5, b: 5,
            rep: { "Frau Elster": -5 },
            r: "Der Apfel schmeckt normal, aber er isst sich wie Diebesgut. Die Liste hat jetzt eine Lücke, und du weißt aus Erfahrung: Lücken sind das Einzige, was in diesem Haus zuverlässig auffällt.",
            d: ["Diebesgut", "Einen Apfel aus dem Korb genommen, ohne mich in die Liste einzutragen. Ich habe ihn auf der Treppe gegessen, schnell. Das Kerngehäuse wollte ich nicht in den Eimer dort werfen, es ist jetzt in meiner Jacke."]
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
            r: "Fünf Sterne für einen Korb, aus dem fast niemand etwas hatte. Irgendwo entsteht daraus eine Folie mit einem Balkendiagramm, und das Balkendiagramm wird glücklich sein.",
            d: ["Fünf Sterne", "Der Obstkorb ist weg, dafür steht dort eine Umfrage, wie er war. Ich habe fünf Sterne gegeben. Danach kam ein Regen aus Konfetti auf dem Handy. Eine Kiwi habe ich übrigens gefunden, hinter der Heizung, die ist jetzt sehr weich."]
        },
        {
            t: "Ehrlich antworten, mit Verlaufsbeschreibung",
            m: 15, l: -5, a: -5, b: 5,
            r: "Du beschreibst den Werdegang des Korbs von der Komposition bis zur Belagerung, sachlich, in ganzen Sätzen. Das Formular bedankt sich und fragt am Ende nach Name und Abteilung. Anonym ist die Umfrage nur in der Überschrift.",
            d: ["In ganzen Sätzen", "Der Firma ehrlich geschrieben, was aus ihrem Obstkorb geworden ist, von der Schleife bis zu den Flecken. Eine Seite lang. Am Ende wollte die anonyme Umfrage meinen Namen. Ich habe 'Banane' eingetragen, Abteilung Obst."]
        },
        {
            t: "Bei der Initiative anrufen und Nachschub loben",
            m: 10, l: 5, a: -5, b: 5,
            r: "Die Hotline ist elektrisiert — endlich Resonanz! Man bedankt sich für das 'wertvolle Engagement' und kündigt an, das Format auszubauen. Du ahnst, was du getan hast. Demnächst stehen hier zwei Körbe.",
            d: ["Endlich Resonanz", "Bei der Initiative FIT IM BETRIEB angerufen und den Obstkorb gelobt. Die Frau war außer sich vor Freude. Ich war der erste Anruf. Sie hat mich laut gestellt, damit die anderen auch etwas davon haben, und im Hintergrund wurde geklatscht."]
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
            d: ["Drei Meter", "Markus hat mich für eine Schritte-Challenge angemeldet, IT gegen Vertrieb gegen Buchhaltung. Ich mache mit. Von meinem Platz zum Serverraum sind es drei Meter. Ich bin sie heute öfter gegangen als nötig und habe dabei auf das Handy gesehen."],
            m: 5, l: -5, a: 0, b: 0,
            next: "sq_schritte_dabei"
        },
        end_raus: {
            txt: "Markus: 'Schwach.'\n\nMarkus: 'Ich sag das nur einmal: Schwach.'\n\nEr schickt noch ein einzelnes 💔 hinterher. Es ist erstaunlich wirkungsvoll für ein Emoji.",
            d: ["Schwach", "Bei der Schritte-Challenge nicht mitmachen wollen, die Buchhaltung führt, Frau Sonntag geht 12.000 am Tag. 'Schwach', schrieb Markus. Zweimal. Und ein Herz, das zerbrochen ist. Ich bin danach zu Fuß in die Kantine, aus Trotz, es sind 61 Schritte."],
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
            r: "Treppe statt Aufzug, der lange Flur statt der kurze, der Drucker am anderen Ende. Abends brummen die Beine, und der Balken der IT wächst um ein sichtbares Stück. Markus schickt drei Flammen-Emojis. Du hast dir schon sinnlosere Anerkennung härter erarbeitet.",
            d: ["Der lange Flur", "Die IT ist Letzte bei den Schritten, 'sitzen viel', hat jemand auf den Aushang geschrieben. Ich bin nur noch Treppe gelaufen und immer den langen Flur. Abends brummten die Beine. Einem Kunden bin ich zweimal begegnet, er dachte, wir sind Zwillinge."]
        },
        {
            t: "Das Handy auf den Aktenwagen der Hauspost legen",
            m: 10, l: 5, a: -5, b: 5,
            r: "Der Wagen rollt den ganzen Tag durchs Haus, dein Schrittzähler rollt mit. Bei Feierabend führst du die Einzelwertung mit weitem Abstand. Markus ist zu Tränen gerührt. Das schlechte Gewissen hält sich in Grenzen, aber es hält sich.",
            d: ["Mit der Hauspost", "Mein Handy auf den Postwagen gelegt, für die Schritte-Challenge. Es fuhr den ganzen Tag durchs Haus. Ich führe jetzt, mit großem Abstand. Markus bekam feuchte Augen, und ich habe auf seine Schuhe gesehen, sie sind neu, extra dafür."]
        },
        {
            t: "Kopfhörer auf und Treppen-Intervalle",
            m: 20, l: -10, a: -10, b: 0,
            req: "headphones",
            rep: { "Markus": 5 },
            r: "Mit Musik sind Treppen ein Taktspiel. Vier Stockwerke rauf, vier runter, der Bass zählt mit. Unten wartet Markus mit erhobener Faust, und ausnahmsweise erwiderst du sie. Der IT-Balken bekommt Nachschub, du bekommst einen freien Kopf.",
            d: ["Vier rauf, vier runter", "Mit Kopfhörern Treppen gelaufen, damit die IT nicht Letzte bleibt. Vier Stockwerke rauf, vier runter. Unten stand Markus mit erhobener Faust, und ich habe meine dagegengehalten. Dann musste ich mich setzen, auf die unterste Stufe, neben ihn."]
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
            r: "Vierzig Minuten Folien. Ganzheitlich, skalierbar, eine Roadmap mit drei Horizonten. Du unterschreibst nichts, nickst sparsam und begleitest ihn hinaus. An der Tür schüttelt er dir lange die Hand: 'Ein sehr gutes Erstgespräch.' Es wird ein Protokoll davon geben. Du wirst darin als 'interessiert' geführt.",
            d: ["Drei Horizonte", "Herr Brandt war da, mit einem Banner unter dem Arm, wie telefonisch vereinbart. Vierzig Minuten Folien. Ich habe nichts unterschrieben. Das Banner hat sich zwischendurch zweimal von allein eingerollt, und er hat jedes Mal gewartet, bis es fertig war."]
        },
        {
            t: "Nach oben durchreichen: 'Das ist Chefsache.'",
            m: 10, l: 5, a: -5, b: 5,
            rep: { "Dr. Wichtig": -5 },
            next: "sq_brandt_chefsache",
            r: "Du meldest Brandt bei Dr. Wichtig an und gehst. Eine Stunde später sind die beiden noch im Gespräch, und durch die Glastür siehst du das Schlimmste: Sie verstehen sich. Auf dem Flipchart steht bereits das Wort SYNERGIEPOTENZIAL. Was immer daraus wird — es trägt deine Anmeldung.",
            d: ["Sie verstehen sich", "Herrn Brandt und sein Banner zu Dr. Wichtig weitergereicht. Nach einer Stunde saßen sie immer noch da. Durch die Glastür sah ich das Flipchart, SYNERGIEPOTENZIAL, über zwei Zeilen. Der Chef hielt das eine Ende vom Banner."]
        },
        {
            t: "Gabi um einen Notfall bitten",
            m: 10, l: 0, a: -5, b: 0,
            rep: { "Gabi": 5 },
            r: "Gabi erscheint nach zwei Minuten mit ernster Miene: 'Der Termin mit dem Brandschutz — die warten.' Es gibt keinen Termin und keinen Brandschutz, aber Herr Brandt weicht Autorität instinktiv aus. Sie eskortiert ihn hinaus und sagt im Vorbeigehen, ohne die Lippen zu bewegen: 'Du schuldest mir was.'",
            d: ["Der Brandschutz wartet", "Gabi hat mich vor Herrn Brandt und seinem Banner gerettet, mit einem Termin beim Brandschutz, den es nicht gibt. Er ging sofort. Ich schulde ihr etwas, hat sie gesagt, ohne die Lippen zu bewegen. Ich habe es vor dem Spiegel versucht, es geht nicht mit P."]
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
            r: "Tür zu, Krawatte baumelt am Geländer wie ein Wimpel. Beim nächsten Vorbeigehen ist die Tür wieder offen und der Knoten neu. Der Gegner ist geduldiger als du.",
            d: ["Eine Krawatte am Geländer", "Die Brandschutztür im Ostflügel war mit einer Krawatte festgebunden, ich habe sie geschlossen. Beim nächsten Mal war sie wieder offen, mit frischem Knoten. Ein Windsor. Die Tür zu, ich weiter, und auf dem Rückweg war es ein doppelter."]
        },
        {
            t: "Blaschke Bescheid geben",
            m: 15, l: 0, a: -5, b: -5,
            r: "'Ostflügel? Die Tür ist seit dem Umbau zu schwer.' Blaschke seufzt tief. 'Ich bring einen Türschließer. Nächste Woche.' Immerhin weiß es jetzt jemand, dessen Zuständigkeit es tatsächlich ist.",
            d: ["Nächste Woche", "Blaschke gemeldet, dass jemand die Brandschutztür mit seiner Krawatte offen hält. Sie sei zu schwer, seit dem Umbau. Er bringt einen Türschließer. Er hat dabei so tief geseufzt, dass die Tür ein Stück zugegangen ist."]
        },
        {
            t: "Knoten lösen, Tür schließen, Vorgang notieren",
            m: 20, l: -10, a: 0, b: -5,
            loot: "tie",
            next: "sq_brandtuer_frei",
            r: "Der Knoten ist fest und der Stoff gut. Die Tür fällt ins Schloss, wie sie soll, und du trägst den Vorfall in die Liste ein, die es dafür geben müsste und ab heute gibt. Die Krawatte behältst du erst mal. Irgendwer wird sie vermissen.",
            d: ["Dunkelblau, gestreift", "Eine Krawatte vom Treppengeländer gelöst, sie hielt die Brandschutztür im Ostflügel offen. Die Tür ist zu. Den Stoff habe ich behalten, er ist gut. Im Etikett steht 'Handwäsche', und jemand hat mit Kugelschreiber ein Herz danebengemalt."]
        },
        {
            t: "Nicht deine Tür, nicht dein Stockwerk",
            m: 5, l: 10, a: 0, b: 5,
            r: "Du gehst durch und lässt alles, wie es ist. Zwei Schritte weiter kommt dir der Gedanke, dass Brandschutztüren einen Zweck haben. Vier Schritte weiter ist der Gedanke wieder weg.",
            d: ["Vier Schritte weiter", "Im Ostflügel steht die Brandschutztür offen, festgebunden, und ich bin hindurchgegangen. Nicht mein Stockwerk. Der Karton darunter hat mich noch ein Stück begleitet, ich war mit dem Fuß darin hängen geblieben."]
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
            r: "Du liest die Mail, du löschst die Mail. Irgendwo im Haus fehlt jemandem eine Krawatte, und irgendwo im Haus ist eine Tür zu. Beides ist in Ordnung.",
            d: ["Beide Absätze", "In einer Rundmail dankt der Brandschutz der aufmerksamen Person und sucht den Besitzer einer Krawatte. Ich habe sie gelöscht. Die Krawatte, die ich {since} abgemacht habe, liegt in meiner Schublade, aufgerollt wie eine Schnecke."]
        },
        {
            t: "Sich als aufmerksame Person melden",
            m: 10, l: 0, a: -5, b: -10,
            r: "Du antwortest sachlich und ohne das Kleidungsstück zu erwähnen. Die Antwort kommt vom Brandschutzbeauftragten persönlich, drei Zeilen, mit dem Wort 'vorbildlich' darin. Du liest es zweimal, dann verschiebst du die Mail in einen Ordner, den es vorher nicht gab.",
            d: ["Vorbildlich", "Mich beim Brandschutz als die Person gemeldet, die im Ostflügel die Tür geschlossen hat. Die Krawatte habe ich nicht erwähnt. Drei Zeilen kamen zurück, darin stand 'vorbildlich'. Es gibt jetzt einen Ordner dafür, er enthält eine Mail."]
        },
        {
            t: "Die Krawatte anonym in die Hauspost geben",
            rem: "tie",
            m: 10, l: 0, a: -5, b: 0,
            r: "Ohne Absender, ohne Zettel, adressiert an den Brandschutzbeauftragten. Zwei Tage später hängt im Ostflügel ein neuer Aushang: 'Türkeile sind erhältlich beim Facility Management.' Manchmal reicht ein Beweisstück.",
            d: ["Ohne Absender", "Die Krawatte aus dem Ostflügel, die ich {since} vom Geländer genommen habe, in die Hauspost gegeben. An den Brandschutzbeauftragten, ohne Zettel. Ich habe sie vorher noch gebügelt, mit der heißen Seite vom Laptop."]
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
            r: "Egon hört sich das an, ohne den Blick vom Werkzeugkoffer zu heben. 'Dritte Mal, ja. Ich putz das weg, wie immer.' Er sagt es ohne Groll. Das ist das Schlimmste daran.",
            d: ["Wie immer", "Die Toilette im zweiten Stock ist wieder verwüstet, zum dritten Mal in dieser Woche, und ich habe es Egon gesagt. Er putzt das weg, wie immer. Er suchte einen Lappen aus, sehr sorgfältig, aus fünf gleichen."]
        },
        {
            t: "Den Raum ansehen, bevor jemand aufräumt",
            m: 10, l: -5, a: 0, b: 0,
            next: "wc_fall_offen",
            r: "Du gehst nicht rein, du liest. Der Abdruck an der Tür ist klein, Schuhgröße achtunddreißig, höchstens. Die Papierhandtücher liegen nicht verstreut, sondern gezielt: jemand hat sie geworfen und gezielt. In der Ecke steht eine Dose, grün, unbeschriftet. Du fotografierst alles, bevor Egon kommt.",
            d: ["Schuhgröße 38", "Auf der Herrentoilette im zweiten Stock Fotos gemacht, bevor Egon aufräumt. Ein kleiner Fußabdruck an der Tür. Geworfene Handtücher, sehr genau. In der Ecke eine grüne Dose. Jemand kam herein, sah mich knien und ging wieder."]
        },
        {
            t: "Tür zu und Etage wechseln",
            m: 5, l: 10, a: -5, b: 0,
            r: "Drei Treppen tiefer gibt es auch eine Toilette. Sie ist sauber, gut beleuchtet und sechs Minuten entfernt. Der Preis der Feigheit ist berechenbar.",
            d: ["Sechs Minuten entfernt", "Im zweiten Stock sah die Toilette aus wie nach einem Fest, und ich habe die Tür zugemacht. Drei Treppen tiefer ist auch eine. Sauber. Sechs Minuten hin, sechs zurück, und oben fiel mir ein, dass ich mir unten die Hände waschen wollte."]
        },
        {
            t: "Selbst aufräumen. Irgendwer muss.",
            m: 20, l: -10, a: 10, b: -5,
            r: "Handschuhe aus dem Serverraum, zehn Minuten, ein sehr schweigsamer Weg zurück an den Platz. Niemand hat es gesehen, niemand wird es erfahren, und morgen sieht es wieder so aus.",
            d: ["Handschuhe aus dem Serverraum", "Die verwüstete Toilette im zweiten Stock selbst aufgeräumt. Zehn Minuten. Es hat mich keiner gesehen. Auf dem Rückweg trug ich die Handschuhe noch, und Dr. Wichtig hat mir die Hand gegeben."]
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
            r: "Drei Nachmittage, drei Protokolle. Zweiundvierzig Personen waren jedes Mal im Haus, einundvierzig davon jeden Tag. Bleibt eine Karte, die nur an genau diesen drei Nachmittagen benutzt wurde: die Besucherkarte der Geschäftsleitung. Ausgegeben an einen Gast ohne Namen.",
            d: ["Ein Gast ohne Namen", "Drei Vorfälle auf der Toilette, drei Nachmittage, und ich habe die Zutrittskarten verglichen. Eine war immer dabei: die Besucherkarte der Geschäftsleitung. Der Name fehlt. Ich habe den Ausdruck an die Wand gehängt und einen Faden daran, es fehlt nur noch ein zweites Bild."]
        },
        {
            t: "Gabi fragen, wer nachmittags kommt und geht",
            m: 5, l: 0, a: -5, b: 0,
            next: "wc_fall_spur",
            r: "Gabi überlegt keine drei Sekunden. 'Nachmittags? Da kommt der Kleine.' Sie sagt es, als sei es Wetter. Auf die Rückfrage folgt ein Blick, den man für die Frage nach dem Standort der Kaffeemaschine bekommt.",
            d: ["Der Kleine", "Gabi gefragt, wer nachmittags im Haus ist, wegen der verwüsteten Toilette, die ich {since} fotografiert habe. 'Da kommt der Kleine.' Als wüsste das jeder. Sie hat dabei weiter Briefe geöffnet und mir das Papiermesser gezeigt, wo die Treppe ist."]
        },
        {
            t: "Die Dose auf Herkunft prüfen",
            m: 10, l: -5, a: 5, b: 0,
            r: "Unbeschriftet, grün, mit einem Aufkleber in einer Sprache, die du nicht liest. Kevin identifiziert sie im Vorbeigehen: 'Nuclear Sludge, Bro. Gibts nur im Netz.' Auf die Frage, wer sowas trinkt, zuckt er mit den Schultern. 'Leute mit Taschengeld.'",
            d: ["Nuclear Sludge", "Die grüne Dose vom Tatort herumgezeigt, keiner kannte sie. Kevin schon. Nuclear Sludge, gibt es nur im Netz, für Leute mit Taschengeld. Er wollte daran riechen, und ich habe ihn gelassen, und dann musste er sich setzen."]
        },
        {
            t: "Den Fall zu den Akten legen",
            m: 5, l: 10, a: -5, b: 0,
            r: "Du löschst die Fotos. Es ist eine Toilette, kein Kapitalverbrechen, und du hast dreiundzwanzig offene Tickets. Der Gedanke hält bis zum nächsten Vorfall.",
            d: ["Zu den Akten", "Die Fotos von der Toilette im zweiten Stock gelöscht. Ich habe 23 offene Tickets. Bei einem ging es um einen klemmenden Spender für Papierhandtücher, zweiter Stock, und da habe ich doch noch einmal nachgesehen."]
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
            r: "'Ey.' Mehr passiert nicht. Du weißt jetzt, wer es war, und dieses Wissen ist vollkommen wertlos, was es zum typischsten Ergebnis deiner Laufbahn macht.",
            d: ["Ey", "Vor der Geschäftsleitung saß ein Zwölfjähriger mit einer grünen Dose, Schuhgröße 38. Der Sohn vom Chef. 'Ey, IT-Typ.' 'Ey.' Damit war der Fall mit der Toilette gelöst, und ich ging weiter, an der Wand entlang, so wie Kommissare."]
        },
        {
            t: "Ihm anbieten, im Serverraum zu warten",
            m: 15, l: -5, a: -10, b: 0,
            r: "Ein alter Stuhl, ein Netzwerkkabel und die Ansage, dass hier nichts angefasst wird. Er bleibt zwei Stunden, sagt drei Sätze und hinterlässt nichts. Auf dem Rückweg sagt er 'Danke' und meint es. Die Toilette im zweiten Stock bleibt ab jetzt sauber, und niemand wird je erfahren, warum.",
            d: ["Ein alter Stuhl", "Dem Sohn vom Chef einen Platz im Serverraum angeboten, er ist zwölf und wartet jeden Nachmittag, und die Toilette war er. Zwei Stunden, drei Sätze. Er hat nichts angefasst. 'Danke', sagte er dann, und die Dose hat er mitgenommen."]
        },
        {
            t: "Dr. Wichtig sachlich informieren",
            m: 10, l: 0, a: 10, b: 15,
            r: "Du trägst es vor wie einen Störfallbericht, ohne ein Wort zu viel. Dr. Wichtig hört zu, nickt und sagt: 'Kinder.' Dann fragt er, ob du wirklich Zutrittsprotokolle ausgewertet hast, und ob das deine Aufgabe sei. Der Fall ist geklärt. Das Problem hat jetzt einen anderen Namen.",
            d: ["Kinder", "Dr. Wichtig berichtet, dass sein Sohn die Toilette im zweiten Stock verwüstet. 'Kinder.' Dann wollte er wissen, warum ich Zutrittsprotokolle lese. Er hat sich das Wort aufgeschrieben. Durch die Glastür winkte mir der Kleine zu, mit der Dose."]
        },
        {
            t: "Es Egon erzählen, unter vier Augen",
            m: 5, l: 0, a: -10, b: 0,
            rep: { "Egon": 5 },
            r: "Egon hört zu, stellt den Koffer ab und lacht einmal, kurz und trocken. 'Wusst ich's doch.' Er wusste es nicht, er hat es geahnt, und ihm reicht die Bestätigung. Ab jetzt seid ihr die zwei Leute im Haus, die es wissen.",
            d: ["Unter vier Augen", "Egon erzählt, wer die Toilette im zweiten Stock verwüstet, es ist der Sohn vom Chef, zwölf Jahre alt. Er hat den Koffer abgestellt und gelacht, einmal. 'Wusst ich's doch.' Er hat mir die Hälfte von seinem Brot gegeben, mit Gurke."]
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
            r: "Der Monitor steht jetzt vier Zentimeter höher, genau auf Augenhöhe. Wenn der Bildschirmschoner läuft, schimmert darunter die Kupferspirale.",
            d: ["Vier Zentimeter höher", "Das Tablett vom Orgonwerk ist da, das ich {since} bestellt habe, 189 Euro, Harz mit einer Kupferspirale. Es liegt unter dem Monitor. Er steht jetzt genau auf Augenhöhe. Mein Nacken ist besser, und ich sage keinem, woran es liegt."]
        },
        {
            t: "Einpacken",
            loot: "orgone_accumulator",
            next: "orgone_kept",
            m: 5, l: 5, a: -5, b: 0,
            r: "Du schiebst das Tablett in den Rucksack. Die Karte steckst du dazu, falls jemand fragt.",
            d: ["Möge er frei atmen", "Ein Tablett aus Harz mit Kristall ist angekommen, für mich, vom Orgonwerk Sonnenhang. Im Rucksack war noch Platz. Die Karte habe ich dazugelegt, 'Möge Ihr Arbeitsplatz frei atmen', falls ihn jemand kontrolliert."]
        },
        {
            t: "Zu den Tabletts in der Teeküche legen und die Rechnung einreichen",
            next: "orgone_invoice",
            m: 15, l: 0, a: -10, b: 5,
            r: "Du legst es zu den zwanzig Tabletts aus dem Konferenzbedarf. Die Rechnung landet in Dr. Wichtigs Fach, Kostenstelle Gesundheitsmanagement.",
            d: ["Kostenstelle Gesundheit", "Das Orgon-Tablett zu den zwanzig anderen in die Teeküche gelegt und die Rechnung bei Dr. Wichtig eingereicht, Gesundheitsmanagement. Eine Stunde später stand Holgers Käsebrot darauf. Der Kristall drückt durch die Scheibe."]
        }
    ]
},
    // story of 8.2 "satz" (no best answer, lint-data 12g)
    {
        id: "sq_satz_2c",
        kind: "text",
        char: "Gabi",
        title: "Post mit Federn",
        reqStory: "path_satz_gabi",
        due: true,
        text: "Gabi winkt dich an den Empfang, mit beiden Armen. Auf dem Tresen, zwischen Klingel und Besucherliste, sitzt eine Taube. Sie trägt einen Ring am Fuß und daran eine winzige Kapsel, und sie sieht aus, als hätte sie einen Termin. 'Post', flüstert Gabi. 'Von weit her. Mit Federn.' Sie sieht dich an wie einen Arzt, der recht behalten hat.",
        opts: [
            {
                t: "Zugeben, dass du es dir ausgedacht hast",
                rep: { "Gabi": 10 },
                m: 5, l: 0, a: 5, b: 0,
                r: "'Gabi. Ich habe das erfunden.' Sie nickt langsam. 'Dann ist es ja noch schlimmer', sagt sie. 'Dann kannst du es und weißt es nicht.' Sie trägt dich in die Besucherliste ein, Spalte Anliegen: 'Gabe'. Die Taube pickt nach dem Kugelschreiber. Am Empfang wird es leiser, sobald du vorbeigehst.",
                d: ["Anliegen: Gabe", "Auf Gabis Tresen saß eine Taube mit Ring am Fuß, wie ich es ihr aus Spaß vorhergesagt hatte. Ich habe zugegeben, dass es erfunden war. Sie glaubt mir jetzt erst recht. In der Besucherliste stehe ich mit dem Anliegen 'Gabe'."]
            },
            {
                t: "Die Taube zu Egon aufs Dach bringen",
                rep: { "Egon": 5 },
                loot: "tape",
                m: 20, l: -10, a: 0, b: 0,
                r: "Die Taube lässt sich tragen wie ein Aktenordner. Egon liest den Ring mit der Lupe an seinem Taschenmesser. 'Belgierin. Reisetaube. Die hat sich um vierhundert Kilometer verflogen.' Er setzt sie zu seinen und stellt ihr Wasser hin. 'Was die wert ist, sag ich dir nicht. Sonst trägst du sie anders.' Zum Abschied drückt er dir eine Rolle Panzertape in die Hand, wie man einem Kind eine Münze gibt.",
                d: ["Eine Belgierin", "Auf Gabis Tresen saß eine Reisetaube, genau wie ich es ihr aus Spaß vorhergesagt hatte. Ich habe sie zu Egon aufs Dach gebracht. Er hat den Ring gelesen und leise gepfiffen. Sie hat jetzt den besten Platz im Schlag, und ich habe eine Rolle Panzertape."]
            },
            {
                t: "'Morgen kommt etwas mit vier Rädern.'",
                m: 5, l: 10, a: -15, b: 10,
                r: "Du sagst es mit halb geschlossenen Augen, und Gabi schreibt mit. Bald darauf steht eine Schlange an deinem Schreibtisch, Tassen in der Hand, höflich, in der Reihenfolge des Eintreffens. Markus will wissen, ob das Quartal hält. Als Vorletzter steht Dr. Wichtig an. Er hat seine Tasse in eine Serviette gewickelt.",
                d: ["Sprechstunde", "Die Taube auf Gabis Tresen hat mir recht gegeben, also habe ich gleich die nächste Vorhersage gemacht: etwas mit vier Rädern. Danach stand das halbe Haus mit Tassen an meinem Schreibtisch an. Dr. Wichtig hatte seine in eine Serviette gewickelt."]
            }
        ]
    },
    // end of story "satz"
    // story of 8.2 "schatten" (no best answer, lint-data 12g)
    {
        id: "sq_schatten_2c",
        kind: "text",
        title: "Das Klemmbrett",
        reqStory: "path_schatten_auftrag",
        due: true,
        text: "Auf dem Kopierer im Flur liegt Möllers Klemmbrett, die Schrift nach oben. Niemand zu sehen. Es ist ein Formular mit deinem Namen im Kopf und einer Strichliste darunter. Kaffee: 6. Seufzer: 41. 'Das haben wir schon immer so gemacht': 3. Probleme gelöst: 9, davon durch Neustart: 7. Die letzte Zeile ist noch leer. 'Ersetzbar durch:'",
        opts: [
            {
                t: "Es ihm nachtragen, die Schrift nach unten",
                m: 10, l: -5, a: -10, b: 5,
                r: "Möller nimmt das Brett und dreht es um. 'Sie haben nicht gelesen.' 'Bis Zeile zwei.' Er nickt. 'Ich hätte bis zum Ende gelesen.' Dann schreibt er etwas in die letzte Zeile und hält die Hand davor wie in der Schule. Zum Abschied gibt er dir seinen Kugelschreiber. Es ist deiner. Er steckte den ganzen Tag in der falschen Brusttasche.",
                d: ["Bis Zeile zwei", "Möllers Klemmbrett lag am Kopierer, mit einer Strichliste über mich. Ich habe bis Zeile zwei gelesen und es ihm dann gebracht. Er hat etwas in die letzte Zeile geschrieben und die Hand davorgehalten. Meinen Kugelschreiber habe ich wieder."]
            },
            {
                t: "Die Zahlen korrigieren",
                m: 5, l: 5, a: -5, b: -10,
                r: "Aus 41 Seufzern machst du 4, aus sieben Neustarts einen. In die leere Zeile schreibst du in Möllers Blockschrift, die du inzwischen ganz gut kannst: 'nicht ersetzbar'. Später steht Möller am Kopierer und zählt etwas an den Fingern nach, lange. Hinter die 4 setzt er ein kleines Fragezeichen.",
                d: ["Vier Seufzer", "Möllers Klemmbrett lag am Kopierer, mit einer Strichliste über mich. Ich habe aus 41 Seufzern 4 gemacht und 'nicht ersetzbar' in die letzte Zeile geschrieben, in seiner Schrift. Er hat ein Fragezeichen dahinter gesetzt. Beim Schreiben habe ich geseufzt."]
            },
            {
                t: "Eine Strichliste über ihn danebenlegen",
                m: 10, l: 5, a: -15, b: 10,
                r: "Du ziehst ein Blatt aus dem Kopierer. Notizen pro Stunde: 30. Nicken: 14. 'Interessant': 9. Eigene Ideen: 0. Als Möller zurückkommt, liest er lange. Dann hakt er jede Zeile ab, korrigiert bei 'Nicken' auf 15 und heftet dein Blatt als Anlage an seinen Bericht. An die Geschäftsführung geht jetzt beides.",
                d: ["Nicken: 15", "Möller führt eine Strichliste über mich, sie lag offen am Kopierer. Ich habe eine über ihn angelegt und danebengelegt. Er hat sie abgehakt, bei 'Nicken' von 14 auf 15 korrigiert und als Anlage an seinen Bericht geheftet."]
            }
        ]
    },
    // end of story "schatten"
    // story of 8.2 "kapsel" (no best answer, lint-data 12g)
    {
        id: "sq_kapsel_2b",
        kind: "text",
        char: "Dr. Wichtig",
        title: "Die Enthüllung",
        reqStory: "path_kapsel_chef",
        due: true,
        text: "Das Foyer ist voll. Dr. Wichtig steht am Stehtisch, vor sich die Keksdose, neben sich ein Fotograf vom Stadtanzeiger. Egon hat den Deckel mit dem Lötbrenner gelöst und ist gegangen, ohne hineinzusehen. Der Chef hebt eine Diskette hoch wie einen Pokal. 'Die Botschaft unserer Gründergeneration! Herr Müller wird sie uns jetzt vorlesen.' Im ganzen Haus gibt es kein Laufwerk mehr, das dieses Ding nimmt.",
        opts: [
            {
                t: "Eine Botschaft erfinden",
                rep: { "Egon": -5 },
                m: 5, l: 10, a: -10, b: -5,
                r: "Du hältst die Diskette schräg ins Licht, als könnte man sie so lesen. 'Hier steht: Vertraut der EDV. Gebt ihr, was sie braucht. Vor allem einen zweiten Mann und einen Raum mit Fenster.' Der Chef nickt ergriffen, der Fotograf drückt ab. Nur Egon, wieder in der Tür, hebt eine Augenbraue. Er war damals dabei. Er weiß, was drauf ist.",
                d: ["Ein Raum mit Fenster", "Bei der Öffnung der Zeitkapsel sollte ich die Diskette vorlesen, vor allen, ohne Laufwerk. Ich habe sie ins Licht gehalten und eine Botschaft erfunden: mehr Leute für die EDV und ein Raum mit Fenster. Der Chef war ergriffen. Egon stand in der Tür und sah mich an."]
            },
            {
                t: "'Die ist nicht mehr lesbar. Das Material.'",
                m: 15, l: 5, a: 5, b: -10,
                r: "'Entmagnetisiert', sagst du. 'Die Zeit.' Ein Raunen geht durchs Foyer. Dr. Wichtig findet das noch besser als eine Botschaft. Er spricht zwölf Minuten über Vergänglichkeit und digitale Verantwortung und lässt die Diskette rahmen. Sie hängt jetzt im Flur zum Vorstand, hinter Glas. Auf dem Schild darunter steht dein Name, als Gutachter.",
                d: ["Gutachter", "Bei der Öffnung der Zeitkapsel sollte ich eine Diskette vorlesen, für die es kein Laufwerk mehr gibt. Ich habe gesagt, sie sei entmagnetisiert. Der Chef hat zwölf Minuten über Vergänglichkeit geredet. Die Diskette hängt jetzt gerahmt im Flur, mit meinem Namen darunter."]
            },
            {
                t: "'Dafür muss ich ins Archiv.'",
                m: 40, l: -15, a: 10, b: -5,
                r: "Im Archiv liegt unter den Faxgeräten ein Laufwerk mit einem Kabel, das es nicht mehr gibt. Du brauchst zwei Adapter. Das Foyer wartet bei Sekt. Dann steht auf der Leinwand eine Textdatei: 'Wenn ihr das lesen könnt, habt ihr noch ein Laufwerk A. Dann ist es nicht so weit. Dose bitte wieder zulöten.' Darunter liegt eine zweite Datei, TAUBEN.EXE. Du sagst, es sei ein Treiber.",
                d: ["Noch nicht so weit", "Für die Diskette aus der Zeitkapsel habe ich im Archiv ein altes Laufwerk gefunden und über zwei Adapter angeschlossen. Das Foyer hat bei Sekt gewartet. Auf der Diskette stand, wer sie lesen könne, habe noch ein Laufwerk, also sei es nicht so weit. Dose bitte wieder zulöten."]
            }
        ]
    },
    // end of story "kapsel"
    // story of 8.2 "ideen" (no best answer, lint-data 12g)
    {
        id: "sq_ideen_1",
        kind: "text",
        title: "Der Ideenkasten",
        text: "Neben dem Aufzug hängt seit kurzem ein Kasten aus Plexiglas: 'Ihre Idee. Unsere Zukunft.' Dr. Wichtig will die Zettel 'digitalisiert' haben, also abgetippt, also von dir. Der Kasten ist voll. Obenauf liegt 'Mehr Parkplätze.' Darunter 'Weniger Ideenkästen.' Dann 'Der Kaffee in Raum 3 schmeckt nach Hand.' Und einer in der Handschrift des Chefs selbst: 'Dr. Wichtig mehr zutrauen.'",
        opts: [
            {
                t: "Nur das Brauchbare weitergeben",
                next: "path_ideen_auswahl",
                m: 15, l: -5, a: -5, b: 0,
                r: "Du sortierst auf dem Kopierer drei Stapel: Brauchbar, Beleidigung, Einkaufsliste. Der erste hat am Ende drei Zettel. Fahrradständer. Ein zweiter Wasserkocher. 'Keine Meetings vor dem ersten Kaffee.' Die anderen achtunddreißig wandern in einen Umschlag in deiner Jackentasche. Du schickst dem Chef drei Zeilen. Es ist die kürzeste Zukunft, die er je bekommen hat.",
                d: ["Drei Stapel", "Ich sollte den Ideenkasten des Chefs abtippen. Ich habe sortiert: brauchbar, Beleidigung, Einkaufsliste. Brauchbar waren drei von einundvierzig. Die anderen achtunddreißig stecken in einem Umschlag in meiner Jacke. Er knistert beim Gehen."]
            },
            {
                t: "Einen eigenen Zettel dazulegen",
                next: "path_ideen_eigener",
                m: 10, l: 5, a: -10, b: 0,
                r: "Du reißt einen Zettel vom Block und schreibst mit links, damit es keiner erkennt: 'Die IT bekommt einen zweiten Mann.' Du faltest ihn zweimal und schiebst ihn in die Mitte des Stapels. Dann tippst du alles ab, auch deinen, und lässt dabei genau einen anderen weg. Es ist der, auf dem jemand den Chef als Luftballon gezeichnet hat.",
                d: ["Mit links geschrieben", "Beim Abtippen des Ideenkastens habe ich einen eigenen Zettel dazugelegt, mit links geschrieben: Die IT bekommt einen zweiten Mann. Dafür habe ich die Zeichnung weggelassen, auf der der Chef ein Luftballon ist. Sie liegt in meiner Schublade, unter den Kabelbindern."]
            },
            {
                t: "Alles abtippen, Wort für Wort",
                next: "path_ideen_alles",
                m: 30, l: -15, a: 10, b: 0,
                r: "Einundvierzig Zettel. Du tippst sie ab, wie sie sind, mit Rechtschreibung und Kaffeerand. Drei sind Einkaufslisten. Einer ist eine Zeichnung des Chefs als Luftballon. Einer lautet nur: 'Hilfe.' Du setzt nichts dazu und lässt nichts weg und schickst die Liste an Dr. Wichtig, mit dem Betreff, den er sich gewünscht hat: 'Unsere Zukunft'.",
                d: ["Unsere Zukunft", "Den Ideenkasten des Chefs abgetippt, einundvierzig Zettel, Wort für Wort. Drei Einkaufslisten, eine Zeichnung von ihm als Luftballon, und auf einem stand nur 'Hilfe'. Die Zeichnung habe ich beschrieben, so sachlich es ging: 'rund, an einer Schnur'."]
            }
        ]
    },
    {
        id: "sq_ideen_2c",
        kind: "text",
        char: "Dr. Wichtig",
        title: "Angenommen",
        reqStory: "path_ideen_eigener",
        due: true,
        text: "Dr. Wichtig erwartet dich am Aufzug, neben dem Kasten. Er hält einen Zettel zwischen zwei Fingern, zweimal gefaltet, mit links geschrieben. 'Die IT bekommt einen zweiten Mann. Müller, das ist die einzige Idee, die sich sofort umsetzen lässt.' Er strahlt. Hinter ihm tritt Kevin aus dem Aufzug. Er trägt ein Namensschild, das noch warm vom Laminieren ist: 'Kevin. IT-Leitung (stellv.)'.",
        opts: [
            {
                t: "'Das war nicht mein Zettel.'",
                m: 5, l: 10, a: -5, b: 5,
                r: "'Natürlich nicht', sagt Dr. Wichtig und zwinkert. 'Der Kasten ist ja anonym.' Er hängt den Zettel an die Glaswand seines Büros, als erste umgesetzte Idee. Kevin behält das Schild. Er trägt es in der Kantine und beim Rauchen, obwohl er nicht raucht. Drei Kollegen geben bei ihm ein Ticket auf. Eines davon löst er, und du weißt nicht, wie.",
                d: ["Stellvertretend", "Mein eigener Zettel aus dem Ideenkasten wurde angenommen: Die IT hat einen zweiten Mann. Es ist Kevin, mit laminiertem Schild, stellvertretende Leitung. Ich habe den Zettel abgestritten. Kevin hat heute ein Ticket gelöst. Ich habe nachgesehen. Es ist wirklich gelöst."]
            },
            {
                t: "Ihm das Bereitschaftshandy übergeben",
                m: 5, l: 15, a: -15, b: 10,
                r: "'Als Stellvertreter gehört dir das hier.' Du legst ihm das Handy in die Hand, das seit vier Jahren an deinem Gürtel hängt. Kevin nimmt es wie einen Orden. Später ruft Markus wegen des Druckers an, und Kevin geht hin. Du hörst es bis hierher: erst Markus, dann lange nichts, dann lachen beide. An deinem Platz klingelt nichts.",
                d: ["Es klingelt nichts", "Kevin ist seit heute stellvertretende IT-Leitung, wegen meines Zettels im Ideenkasten. Ich habe ihm das Bereitschaftshandy gegeben. Als Markus wegen des Druckers anrief, ging Kevin hin. Ich saß am Platz und habe auf den leeren Gürtel gefasst, mehrmals."]
            },
            {
                t: "Kevin einarbeiten",
                rep: { "Kevin": 5 },
                m: 30, l: -10, a: 10, b: -5,
                r: "Du gibst ihm die Aufgabe, an der er nichts kaputt machen kann: die Kaffeekapseln im Lager beschriften. Kevin erledigt das in zwanzig Minuten und kommt mit einem Organigramm zurück. Oben steht er. Darunter du, an einer gestrichelten Linie. 'Die ist nur fachlich', sagt er. 'Disziplinarisch bleibst du bei dir.' Er meint es freundlich. Er hat es laminiert.",
                d: ["Gestrichelte Linie", "Wegen meines Zettels im Ideenkasten ist Kevin jetzt stellvertretende IT-Leitung. Ich habe ihn eingearbeitet. Er hat ein Organigramm gemacht, auf dem ich unter ihm hänge, an einer gestrichelten Linie, nur fachlich. Es hängt am Kühlschrank. Laminiert."]
            }
        ]
    },
    // end of story "ideen"
    // story of 8.2 "gruppe" (no best answer, lint-data 12g)
    {
        id: "sq_gruppe_1",
        char: "Chantal",
        kind: "phone",
        appName: "WhatsApp",
        title: "Gruppe 'Team Vibes'",
        startNode: "root",
        nodes: {
            "root": {
                text: "Chantal: 'Leute, Müller sieht heute wieder aus wie ein Ticket auf zwei Beinen 😂😂 wer sagt ihm, dass man Hemden auch bügeln kann'\n[System: Diese Gruppe hat 34 Mitglieder. Du bist eines davon.]",
                opts: [
                    { t: "Das Ticket hat Ohren. Und theoretisch ein Bügeleisen.", next: "res_humor" },
                    { t: "[Nichts tun und die Haken grau lassen]", next: "res_grau" },
                    { t: "[Screenshot an Gabi senden]", next: "res_screenshot" }
                ]
            }
        },
        results: {
            "res_humor": {
                txt: "Drei Punkte. Dann nichts. Dann: 'OMG. Falsche Gruppe. MÜLLER. Es tut mir SO leid 🙈' Dann elf Herzen von Leuten, die bisher mitgelesen und geschwiegen haben, und von Markus ein Bügeleisen. Chantal schreibt dir privat, sie wolle das wiedergutmachen. 'Ich hab da schon eine Idee.' Es ist der Satz, vor dem man sich bei ihr fürchten muss.",
                d: ["Ein Ticket auf zwei Beinen", "Chantal hat in die große Gruppe geschrieben, ich sähe aus wie ein Ticket auf zwei Beinen. Falsche Gruppe. Ich habe geantwortet, das Ticket habe Ohren. Elf Herzen, ein Bügeleisen von Markus. Sie will es wiedergutmachen und hat schon eine Idee."],
                rep: { "Chantal": 5 },
                m: 5, l: 0, a: -5, b: 0,
                next: "path_gruppe_humor"
            },
            "res_grau": {
                txt: "Du legst das Handy hin, Bildschirm nach unten. Nach vier Minuten steht dort: 'Diese Nachricht wurde gelöscht.' Chantal weiß nicht, ob du es gelesen hast. Sie kommt an deinem Platz vorbei, zweimal, ohne Grund, und fragt beim zweiten Mal, ob du etwas brauchst. Einen Kaffee vielleicht. Sie hat dich noch nie gefragt, ob du etwas brauchst.",
                d: ["Graue Haken", "Chantal hat in der großen Gruppe über mein Hemd geschrieben und die Nachricht nach vier Minuten gelöscht. Ich hatte sie gelesen, aber die Haken grau gelassen. Sie kam zweimal an meinem Platz vorbei und hat gefragt, ob ich etwas brauche."],
                m: 2, l: -5, a: 0, b: 0,
                next: "path_gruppe_grau"
            },
            "res_screenshot": {
                txt: "[Bild gesendet] Gabi antwortet nach vier Sekunden: 'NEIN.' Dann: 'Darf ich?' Du schreibst nichts, und für Gabi ist das ein Ja. Bis zur nächsten Kaffeepause kennen es der Einkauf, die Buchhaltung und der Mann, der die Pflanzen gießt. Chantal löscht ihre Nachricht. Es ist, als wollte man einen Brief zurückholen, der schon am Schwarzen Brett hängt.",
                d: ["Darf ich?", "Chantal hat mich in der großen Gruppe ein Ticket auf zwei Beinen genannt, aus Versehen. Ich habe Gabi einen Screenshot geschickt. 'Darf ich?', hat sie gefragt, und ich habe nicht geantwortet. Chantal hat gelöscht. Gabi hatte es da schon ausgedruckt."],
                rep: { "Chantal": -5, "Gabi": 5 },
                m: 2, l: 5, a: -10, b: 0,
                next: "path_gruppe_screenshot"
            }
        }
    },
    {
        id: "sq_gruppe_2b",
        kind: "text",
        title: "Größe eintragen",
        reqStory: "path_gruppe_screenshot",
        due: true,
        text: "Am Schwarzen Brett im Flur hängt ein Ausdruck. Es ist Chantals Nachricht, vergrößert. Jemand hat ein Strichmännchen dazugemalt, das ein Ticket ist. Es hat Beine und, das muss man zugeben, dein Hemd. Darunter hängt eine Liste: 'T-Shirt-Bestellung. Motiv: Ticket auf zwei Beinen. Größe eintragen.' Neun Namen. Der erste ist der von Markus. Er nimmt XL.",
        opts: [
            {
                t: "Alle Ausdrucke im Haus einsammeln",
                rep: { "Chantal": 10 },
                m: 20, l: -5, a: 10, b: 0,
                r: "Du nimmst den Ausdruck ab, auch die Liste. Im Papierkorb der Teeküche liegt ein zweiter. Im Kopierer steckt ein dritter. Du gehst das Haus ab, Stockwerk für Stockwerk, und findest vierzehn. Den letzten gibt dir Chantal selbst, an ihrer Bürotür, mit beiden Händen. Sie sagt nichts. Du auch nicht. Es ist das längste Gespräch, das ihr je hattet.",
                d: ["Vierzehn Ausdrucke", "Chantals Satz über mich hing am Schwarzen Brett, mit Strichmännchen und T-Shirt-Liste. Ich habe das ganze Haus abgesucht und vierzehn Ausdrucke eingesammelt. Den letzten hat sie mir selbst gegeben, an ihrer Tür. Wir haben beide nichts gesagt."]
            },
            {
                t: "Sich selbst in die Liste eintragen",
                rep: { "Markus": 5 },
                m: 2, l: 5, a: -10, b: 0,
                r: "Größe L, in Blockschrift. Als die Shirts kommen, trägt der halbe Vertrieb dein Hemd als Aufdruck, und Markus verkauft drei davon an Kunden. Du trägst deins unter dem echten. Chantal sieht den Flur hinunter, zählt die Strichmännchen und nimmt für den Rest der Woche das Treppenhaus.",
                d: ["Größe L", "Am Schwarzen Brett hing eine Liste für T-Shirts mit mir als Ticket auf zwei Beinen. Ich habe mich eingetragen, Größe L. Der halbe Vertrieb trägt es jetzt. Meins habe ich unter dem Hemd an. Chantal nimmt seitdem die Treppe."]
            },
            {
                t: "Von Markus einen Anteil verlangen",
                loot: "chocolate",
                m: 10, l: 10, a: 0, b: 5,
                r: "'Fünf Euro pro Shirt. Das Hemd gehört mir.' Markus rechnet. 'Zwei.' Ihr trefft euch bei drei fünfzig, zahlbar in dem, was ein Vertriebsleiter immer in der Schublade hat. Du bekommst eine Tafel Schweizer Schokolade mit dem Logo eines Kunden und eine Quittung dazu. Vor allen anderen nennt er dich jetzt 'Partner'.",
                d: ["Partner", "Markus lässt T-Shirts mit mir als Ticket auf zwei Beinen drucken. Ich habe einen Anteil verlangt. Wir haben uns bei drei fünfzig pro Stück getroffen, zahlbar in Schokolade aus seiner Schublade. Er nennt mich jetzt 'Partner', laut, wenn andere dabei sind."]
            }
        ]
    },
    // end of story "gruppe"
    // story of 8.2 "mutter" (no best answer, lint-data 12g)
    {
        id: "sq_mutter_2b",
        kind: "text",
        title: "Zopfmuster",
        reqStory: "path_mutter_tablet",
        due: true,
        text: "Am Empfang liegt ein Päckchen für dich, verschnürt mit Paketband. Ein Taxi hat es gebracht, und Gabi hat es schon geschüttelt. Darin ist etwas Gestricktes in Dunkelgrün, mit Zopfmuster, zwei Meter lang und unten offen. Dabei liegt eine Karte in Schönschrift: 'Für den Computer im Keller, damit er es warm hat. Gestrickt war es für die Standuhr, aber die steht in der Stube. Mein Sohn sagt, der Computer läuft heiß, aber das sagt er über alles. Mit Gruß, Wichtig. Die Mutter.'",
        opts: [
            {
                t: "Es dem Server anziehen",
                m: 10, l: 5, a: -10, b: 5,
                r: "Der Überzug passt über Rack 2 wie angegossen, deine Maße waren gut. Nach zwanzig Minuten meldet der Sensor 41 Grad, und du krempelst ihn bis zur Hälfte hoch. Das Rack sieht jetzt aus wie jemand, der in einem Bach steht. Kevin fotografiert es von drei Seiten. Eines der Bilder ist seitdem sein Hintergrund.",
                d: ["Wie im Bach", "Die Mutter des Chefs hat dem Server einen gestrickten Überzug geschickt, dunkelgrün mit Zopfmuster, damit er es warm hat. Er war für ihre Standuhr. Ich habe ihn Rack 2 angezogen. Bei 41 Grad habe ich ihn bis zur Hälfte hochgekrempelt. Kevin hat ein Foto gemacht und es als Hintergrund eingestellt."]
            },
            {
                t: "Es Dr. Wichtig bringen",
                m: 10, l: 0, a: 0, b: -10,
                r: "Dr. Wichtig erkennt das Zopfmuster sofort. Er wird sehr ruhig. 'Das hat sie Ihnen geschickt.' Er hält das Gestrickte an sich, es reicht ihm bis zu den Schuhen. 'So einen habe ich als Kind für das Fahrrad bekommen.' Dann legt er es in die Schublade, in der die Dinge liegen, über die nicht gesprochen wird, und bedankt sich bei dir für dein Schweigen. Du hattest gar nicht vor zu schweigen.",
                d: ["Für das Fahrrad", "Die Mutter des Chefs hat dem Server einen gestrickten Überzug geschickt. Ich habe ihn dem Chef gebracht. Er hat das Muster sofort erkannt. Als Kind hat er so einen für sein Fahrrad bekommen. Er hat ihn in eine Schublade gelegt und mir für mein Schweigen gedankt."]
            },
            {
                t: "Ihr einen Dankesbrief schreiben",
                rep: { "Gabi": 5 },
                loot: "chocolate",
                m: 15, l: -5, a: -5, b: 0,
                r: "Du schreibst mit der Hand, das gehört sich so. 'Der Computer hat es jetzt warm.' Gabi stempelt den Umschlag, liest mit und reicht ihn dem Taxifahrer hinaus. Später steht er wieder da, mit einem zweiten Päckchen: Socken, Größe 43, eine Tafel Schokolade und ein Zettel. 'Für Sie. Der Computer hat ja keine Füße. Sagen Sie dem Bubi nichts, der bekommt seine zum Geburtstag.' Sie passen. Woher sie deine Größe hat, weiß nur Gabi.",
                d: ["Größe 43", "Die Mutter des Chefs hat dem Server einen gestrickten Überzug geschickt, und ich habe mich mit einem Brief bedankt, von Hand. Zurück kamen Socken für mich, Größe 43, und Schokolade. Dem Bubi solle ich nichts sagen. Sie passen. Gabi hat beim Stempeln mitgelesen."]
            }
        ]
    },
    // end of story "mutter"
    // story of 8.2 "fehler" (no best answer, lint-data 12g)
    {
        id: "sq_fehler_2b",
        kind: "text",
        title: "In Vertretung",
        reqStory: "path_fehler_melden",
        due: true,
        text: "In deinem Postfach im Flur liegt ein Formular, dreifach, mit Durchschlag. 'Meldung eines Datenschutzvorfalls.' Ausgefüllt in Frau Elsters Schrift, lückenlos, mit Uhrzeit auf die Minute. Der Datenschutzbeauftragte hat quer darübergestempelt: 'Befangen. Eigenes Gehalt betroffen. Weiter an die Vertretung.' Wer das ist, steht auf einem vergilbten Aushang am Schwarzen Brett. Die Vertretung bist laut Aushang du. Unterschrieben hat das Dr. Wichtig. Gefragt hat dich nie jemand.",
        opts: [
            {
                t: "Den Aushang abnehmen",
                rep: { "Frau Elster": -5 },
                m: 5, l: 10, a: -10, b: 5,
                r: "Vier Reißzwecken, und der Datenschutzbeauftragte hat keine Vertretung mehr. Das Formular legst du in Frau Elsters Eingangskorb zurück, Vermerk: 'Ebenfalls befangen'. Sie findet es innerhalb einer Stunde. Kurz darauf hängt ein neuer Aushang am Brett, in Klarsichtfolie, mit sechs Reißzwecken. Dein Name steht jetzt in Großbuchstaben darauf. Darunter, neu: 'Vertretung der Vertretung: ebenfalls Müller.'",
                d: ["Ebenfalls befangen", "Der Datenschutzbeauftragte hat sich für befangen erklärt, sein Gehalt steht auf der Liste. Laut einem alten Aushang vertrete ich ihn. Ich habe den Aushang abgenommen und das Formular zurückgelegt, Vermerk: ebenfalls befangen. Eine Stunde später hing ein neuer, in Folie. Ich vertrete jetzt auch mich selbst."]
            },
            {
                t: "Den Vorfall ordentlich bearbeiten",
                rep: { "Frau Elster": 10 },
                m: 40, l: -15, a: 15, b: -5,
                r: "Du liest zum ersten Mal nach, was ein Datenschutzbeauftragter tut. Es ist viel, und du verstehst jetzt, warum der Mann so aussieht. Du schreibst dreiundachtzig Leute an, belehrst sie, lässt dir die Löschung bestätigen und legst eine Akte an. Frau Elster bekommt ihren Durchschlag zurück, abgezeichnet. Sie hält deine Unterschrift neben die auf deiner Reisekostenabrechnung. Dann locht sie das Blatt und heftet es ab. Der Ordner steht bei ihr im Regal, auf Augenhöhe.",
                d: ["Auf Augenhöhe", "Laut Aushang vertrete ich den Datenschutzbeauftragten, der sich für befangen erklärt hat. Frau Elsters Meldung habe ich ordentlich bearbeitet, dreiundachtzig Leute angeschrieben, Akte angelegt. Sie hat meine Unterschrift mit der auf der Reisekostenabrechnung verglichen. Der Ordner steht bei ihr auf Augenhöhe."]
            },
            {
                t: "Das Formular an Dr. Wichtig weiterreichen",
                m: 10, l: 5, a: 5, b: -10,
                r: "Du legst es dem Chef hin, mit einem Klebezettel: 'Zuständigkeit klären?' Dr. Wichtig klärt. Er setzt noch für denselben Tag eine Schulung an, Pflicht für alle, Thema: 'Datenschutz beginnt im Kopf'. Der Referent bist du. Er hat dir dafür zwölf Folien geschickt. Auf elf davon ist sein Foto.",
                d: ["Datenschutz beginnt im Kopf", "Frau Elsters Meldung über die verschickte Gehaltsliste lag bei mir, weil ich laut Aushang den Datenschutzbeauftragten vertrete. Ich habe sie an den Chef weitergereicht. Er hat eine Pflichtschulung angesetzt. Ich halte sie. Auf elf von zwölf Folien ist sein Foto."]
            }
        ]
    },
    // end of story "fehler"
];
