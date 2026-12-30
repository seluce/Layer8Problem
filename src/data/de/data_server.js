export const server = [

    {
        id: "srv_lore_1",
        title: "Der vergessene Aktenschrank",
        text: "Hinter dem Mainframe steht ein verstaubter Schrank mit der Aufschrift 'VERTRAULICH'. Er ist leicht geöffnet. Oben drauf liegt eine Rolle Verpackungsmaterial.",
        opts: [
            { 
                t: "In den Akten wühlen", 
                loot: "secret_list", 
                next: "path_lore_list", 
                m: 20, l: 5, a: 0, b: 5, 
                r: "Du wühlst dich durch staubige Rechnungen, bis du sie findest: Die 'Schwarze Liste' der HR. Das ist pures Dynamit. Du steckst sie schnell ein.",
                d: ["Der Schrank hinter dem Mainframe", "Hinter dem Mainframe steht ein Schrank, auf dem 'VERTRAULICH' steht, und er war offen. Unter den Rechnungen lag eine Liste der HR mit Namen und Bemerkungen. Bei mir steht 'liest vermutlich mit'. Ich habe sie eingesteckt."] 
            },
            { 
                t: "Die Luftpolsterfolie nehmen", 
                loot: "bubble_wrap", 
                next: "path_lore_bubble", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du entscheidest dich für das einfache Vergnügen. Die Folie wandert in deine Tasche. Manchmal ist Plastik besser als Wissen.",
                d: ["Akten oder Folie", "Der alte Aktenschrank im Serverraum war offen, lauter Vertrauliches. Oben darauf lag eine Rolle Luftpolsterfolie. Ich habe die Folie genommen. Bis zum Aufzug waren es elf Blasen."] 
            },
            { 
                t: "Nichts anfassen und gehen", 
                next: "path_lore_ignore", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du lässt die Geister der Vergangenheit ruhen. Manche Türen bleiben besser verschlossen.",
                d: ["Nicht angefasst", "Im Serverraum steht ein Schrank mit der Aufschrift 'VERTRAULICH', die Tür einen Spalt offen. Ich habe nicht hineingesehen. Beim Hinausgehen habe ich sie mit dem Fuß zugeschoben, und sie ging wieder auf."] 
            }
        ]
    },
    {
        id: "srv_lore_2a",
        title: "Interne Ermittlung",
        reqStory: "path_lore_list",
        text: "Du hörst schwere Schritte im Gang. Es ist 'Der Cleaner' von der HR-Abteilung. Er sucht nach undichten Stellen. Die 'Schwarze Liste' in deiner Tasche fühlt sich plötzlich tonnenschwer an.",
        opts: [
            { 
                t: "Liste zurückgeben", 
                rem: "secret_list",
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du fängst ihn ab. 'Habe ich gefunden. Lag da einfach rum.' Er nimmt sie wortlos, nickt dir zu und geht. Keine Beweise, kein Ärger.",
                d: ["Lag da einfach rum", "Der Cleaner von der HR kam den Gang entlang, und ich hatte seine Schwarze Liste in der Tasche. Lag da einfach rum, habe ich gesagt und sie ihm gegeben. Er hat genickt. Er hat auch auf die andere Tasche gesehen."] 
            },
            { 
                t: "Mit Feuerlöscher ablenken", 
                req: "fire_ext",
                m: 5, l: 0, a: -5, b: 5, 
                r: "Ein kurzer Stoß CO2 sorgt für Nebel und Verwirrung. 'Feueralarm? Ich bin weg!' ruft er und rennt. Chaos ist dein Freund.",
                d: ["Ein Stoß CO2", "Weil die HR jemanden schickte, der ihre Liste sucht, habe ich im Gang den Feuerlöscher gedrückt. Es wurde sehr weiß. 'Feueralarm? Ich bin weg!' Man hörte ihn noch zwei Stockwerke lang. Die Liste ist ein bisschen feucht."] 
            },
            { 
                t: "Im Kabelschacht verstecken", 
                m: 15, l: -5, a: 15, b: -5, 
                r: "Du quetschst dich zwischen staubige Kabelstränge. Er geht vorbei, schnüffelt kurz in der Luft, verschwindet aber wieder. Dein Herz hämmert.",
                d: ["Im Kabelschacht", "Zwischen den Kabeln gestanden und nicht geatmet, während der Mann von der HR vorbeiging. Er suchte die Liste, die ich {since} gefunden habe. Er hat kurz geschnuppert. Danach hing ich mit dem Gürtel an einem Bündel Cat 5 fest."] 
            }
        ]
    },
    {
        id: "srv_lore_2b",
        title: "Taschenkontrolle",
        reqStory: "path_lore_bubble",
        text: "Der 'Cleaner' von HR fängt dich im Flur ab. 'Routinekontrolle. Wir suchen gestohlenes Firmeneigentum. Taschen leeren!' Er starrt auf deine ausgebeulte Hosentasche.",
        opts: [
            { 
                t: "Taschen bereitwillig zeigen", 
                m: 5, l: 0, a: -5, b: -5, 
                r: "Er findet... Luftpolsterfolie. Er rümpft die Nase. 'Nur Müll? Sie haben ja gar keinen Ehrgeiz.' Er lässt dich samt Folie stehen.",
                d: ["Nur Müll?", "Taschenkontrolle im Flur, der Cleaner von der HR suchte gestohlenes Eigentum. Ich hatte Luftpolsterfolie. Ob ich denn gar keinen Ehrgeiz habe, fragte er. Eine Blase ist dabei geplatzt, und wir sind beide zusammengezuckt."] 
            },
            { 
                t: "Empört verweigern", 
                m: 2, l: 0, a: 10, b: 5, 
                r: "'Das verstößt gegen meine Rechte!' Er notiert deinen Namen auf einer Liste, aber da er nichts beweisen kann, zieht er ab.",
                d: ["Taschen verweigert", "Der Mann von der HR wollte in meine Taschen sehen, und ich habe abgelehnt, mit dem Wort 'Rechte'. Er hat meinen Namen aufgeschrieben. In den Taschen war nur Folie. Das weiß er jetzt nicht, und es beschäftigt ihn."] 
            },
            { 
                t: "Bestechungs-Donut anbieten", 
                rem: "donut",
                m: 2, l: 5, a: -10, b: -5, 
                r: "Er starrt auf den alten Donut. Sein Magen knurrt. 'Na gut. Einmalige Ausnahme.' Er nimmt den Donut und verschwindet kauend.",
                d: ["Einmalige Ausnahme", "Dem Cleaner von der HR statt meiner Taschen einen Donut gezeigt. Der war nicht von heute. Sein Magen hat geknurrt, wir haben es beide gehört. 'Einmalige Ausnahme.' Er kaute noch, als er um die Ecke bog."] 
            }
        ]
    },
    {
        id: "srv_sleep_1",
        title: "Das Karton-Lager",
        text: "Hinter den Racks stapeln sich alte Server-Verpackungen bis zur Decke. Eigentlich müsstest du sie zum Altpapier bringen. Aber wenn man sie geschickt anordnet, ergibt das eine blickdichte Höhle...",
        opts: [
            { 
                t: "Eine geheime Festung bauen", 
                next: "path_sleep_fort", 
                m: 60, l: 35, a: -10, b: 10, 
                r: "Du baust dir ein gemütliches Nest hinter der Kartonwand. Niemand kann dich hier sehen. Du machst ein Nickerchen und lässt das Bauwerk für 'zukünftige Notfälle' stehen.",
                d: ["Eine Höhle aus Kartons", "Hinter den Racks eine Festung aus Serverkartons gebaut, mit Dach. Ich habe darin geschlafen. Von innen liest man überall 'Diese Seite oben', in vier Sprachen. Ich habe sie stehen lassen."] 
            },
            { 
                t: "Alles sofort entsorgen", 
                next: "path_sleep_trash", 
                m: 30, l: -10, a: 5, b: 0, 
                r: "Du schleppst die Kartons zum Container. Es ist langweilig und du schwitzt, aber der Serverraum ist jetzt wieder vorschriftsmäßig leer.",
                d: ["Zum Container", "Alle alten Serverkartons zum Altpapier getragen, neunmal, und jeden flach getreten. Hinter den Racks ist jetzt ein Gang. Das wusste ich gar nicht. An der Wand hängt ein Kalender von 2009."] 
            },
            { 
                t: "Schild 'RÜCKSENDUNG' dran kleben", 
                next: "path_sleep_label", 
                m: 5, l: 10, a: -5, b: 0, 
                r: "Du klebst wahllos Zettel auf die Stapel. Jetzt sieht es aus wie ein wichtiger Vorgang. Das Problem des 'Zukunfts-Ichs'.",
                d: ["RÜCKSENDUNG", "Auf den Stapel alter Kartons im Serverraum habe ich Zettel mit 'RÜCKSENDUNG' geklebt. Jetzt sieht es nach einem Vorgang aus. Kevin ging vorbei und hat seine leere Dose dazugestellt."] 
            }
        ]
    },
    {
        id: "srv_sleep_2a",
        title: "Der Festungs-Kommandant",
		char: "Kevin",
        reqStory: "path_sleep_fort",
        text: "Kevin steht vor deiner Karton-Festung. Er hat ein Passwort-Schild 'Eintritt nur für Coole' angebracht. 'Hey, Chef! Gute Bude. Ich hab WLAN-Kabel verlegt.'",
        opts: [
            { 
                t: "Ihn loben", 
                rep: { "Kevin": 5 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "'Gute Arbeit, Soldat.' Ihr verbringt 10 Minuten damit, über Festungs-Architektur zu reden. Die Produktivität ist im Keller, die Moral oben.",
                d: ["Eintritt nur für Coole", "Kevin hat meine Kartonfestung gefunden und ein Schild drangemacht. Er hat auch ein Kabel verlegt. 'Gute Arbeit, Soldat', habe ich gesagt, und dann ging es zehn Minuten lang um ein zweites Stockwerk."] 
            },
            { 
                t: "Festung abreißen", 
                rep: { "Kevin": -10 },
                m: 15, l: -5, a: 5, b: 0,
                r: "Du bekommst Panik, dass der Chef es sieht. Du trittst die Kartons um. Kevin weint fast. 'Mein Schloss...'",
                d: ["Mein Schloss", "Die Festung umgetreten, die ich {since} aus Kartons gebaut habe, der Chef hätte sie sehen können. Kevin stand daneben. Er hatte ein Schild gemalt. 'Mein Schloss', sagte er, und ich hatte noch den Fuß in seinem Fenster."] 
            }
        ]
    },
    {
        id: "srv_sleep_2b",
		char: "Dr. Wichtig",
        title: "Lob vom Chef",
        reqStory: "path_sleep_trash",
        text: "Der Chef geht durch den leeren, ordentlichen Gang, wo vorher die Kartons waren. Er nickt zufrieden. 'Endlich mal Ordnung hier. Müller, das war vorbildlich.'",
        opts: [
            { 
                t: "Bescheiden nicken", 
				rep: { "Dr. Wichtig": 5 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du sagst nichts und genießt den seltenen Moment der Anerkennung. Dein Standing in der Firma ist gestiegen.",
                d: ["Endlich mal Ordnung", "Der Chef hat den leeren Gang im Serverraum gesehen und mich vorbildlich genannt. Ich habe genickt. Er ist ihn zweimal auf und ab gegangen. Beim zweiten Mal hat er mit der Hand an der Wand entlanggestrichen."] 
            },
            { 
                t: "Nach Gehaltserhöhung fragen", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -10, b: 5, 
                r: "'Wegen der Kartons? Übertreiben Sie es nicht.' Die Stimmung kippt sofort wieder. Gier frisst Hirn.",
                d: ["Wegen der Kartons?", "Lob vom Chef für den aufgeräumten Gang, und ich habe nach einer Gehaltserhöhung gefragt. 'Wegen der Kartons?' Er hat dann noch einmal genau hingesehen und eine Büroklammer aufgehoben, die da lag."] 
            }
        ]
    },
    {
        id: "srv_sleep_2c",
        title: "Der Logistik-Fehler",
        reqStory: "path_sleep_label",
        text: "Ein Kurierfahrer steht völlig verwirrt vor deinen 'Rücksendung'-Kartons. 'Ich soll das abholen? Aber auf dem Lieferschein steht 2018... und warum sind die leer?'",
        opts: [
            { 
                t: "Ihn überzeugen mitzunehmen", 
                m: 10, l: 5, a: -5, b: 10, 
                r: "Du redest so lange auf ihn ein, bis er sie genervt auflädt. 'Mir doch egal.' Weg ist weg.",
                d: ["Lieferschein von 2018", "Ein Kurier stand vor den leeren Kartons, auf die ich {since} 'RÜCKSENDUNG' geschrieben habe. Ich habe geredet, bis er sie mitnahm. 'Mir doch egal.' Wohin sie jetzt fahren, weiß keiner von uns."] 
            },
            { 
                t: "Die Wahrheit sagen", 
                m: 30, l: -10, a: 5, b: -5, 
                r: "'Okay, ich war nur zu faul.' Du musst ihm helfen, alles zum Container zu tragen, während er dich beschimpft.",
                d: ["Nur zu faul", "Einem Kurierfahrer erklärt, warum auf leeren Kartons 'RÜCKSENDUNG' steht. Ich war zu faul. Er hat geschimpft, auf jeder Treppenstufe, und trotzdem die andere Seite getragen. Am Container hat er mir dann einen Kaugummi angeboten."] 
            }
        ]
    },
    {
        id: "srv_tool_1",
        title: "Der externe Techniker",
        text: "Ein externer Dienstleister hat seinen Koffer im Serverraum offen stehen lassen. Er ist gerade rauchen. Ein hochwertiger Schraubendreher blitzt dich an.",
        opts: [
            { 
                t: "Das Chaos im Koffer sortieren", 
                next: "path_tool_sort", 
                m: 15, l: -5, a: -10, b: 0, 
                r: "Du kannst das Durcheinander nicht ansehen. Du sortierst Bits, Zangen und Kabelbinder nach Größe. Sehr befriedigend.",
                d: ["Nach Größe", "Der Koffer von dem fremden Techniker stand offen im Serverraum, und ich habe ihn aufgeräumt. Bits, Zangen, Kabelbinder, alles nach Größe. Er war rauchen. Unter den Bits lag ein Milchzahn, den habe ich zu den kleinen gelegt."] 
            },
            { 
                t: "Deckel zu und warten", 
                next: "path_tool_wait", 
                m: 10, l: 5, a: 0, b: 0, 
                r: "Du klappst den Koffer zu, damit niemand anderes auf dumme Ideen kommt. Du bist heute der Wächter des Eigentums.",
                d: ["Deckel zu", "Ein Techniker ließ seinen Werkzeugkoffer offen im Serverraum stehen, und ich habe den Deckel zugemacht. Dann bin ich daneben stehen geblieben. Kevin hat gefragt, was drin ist, und ich habe 'nichts für dich' gesagt."] 
            },
            { 
                t: "Das Werkzeug einstecken", 
                loot: "screw", 
                next: "path_tool_theft", 
                m: 5, l: 0, a: -5, b: 5, 
                r: "Meins. Werkzeug kann man immer brauchen. Du lässt den Rest unauffällig liegen.",
                d: ["Ein guter Schraubendreher", "Ich habe einem Techniker den Schraubendreher aus dem Koffer genommen, während er rauchte. Ein sehr guter. Er dreht sich in der Tasche mit, wenn man geht. Den Rest habe ich ein bisschen zurechtgeschoben, damit die Lücke nicht auffällt."] 
            }
        ]
    },
    {
        id: "srv_tool_2a",
        title: "Vermisstenanzeige",
        reqStory: "path_tool_theft",
        text: "Der Techniker kommt zurück und wühlt hektisch in seinem Koffer. 'Wo ist mein Wera-Dreher?! Der lag genau hier! Das Ding kostet 40 Euro!' Er starrt dich an.",
        opts: [
            { 
                t: "'Der lag am Boden.'", 
                rem: "screw", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "'Ach, den habe ich... äh... gesichert.' Du gibst ihn zähneknirschend zurück. Der Techniker reißt ihn dir aus der Hand. Dein Gewissen ist rein, deine Taschen sind leer.",
                d: ["Gesichert", "Der Techniker suchte seinen Schraubendreher, und ich hatte ihn. Ich habe ihn gesichert, sagte ich. Vierzig Euro. Er hat ihn erst gegen das Licht gehalten und dann in die Brusttasche gesteckt, mit dem Griff nach innen."] 
            },
            { 
                t: "Eiskalt lügen: 'Keine Ahnung.'", 
                m: 2, l: 0, a: -5, b: 15, 
                r: "Du zuckst mit den Schultern. 'Vielleicht hat ihn der Putztrupp?' Er flucht und tritt gegen das Rack. Er glaubt dir nicht ganz, aber er hat keine Beweise.",
                d: ["Der Putztrupp?", "'Wo ist mein Wera-Dreher?!' Keine Ahnung, habe ich zu dem Techniker gesagt, vielleicht der Putztrupp. Er trat gegen das Rack. Der Dreher steckte in meiner hinteren Tasche, ich habe mich eine halbe Stunde nicht umgedreht."] 
            },
            { 
                t: "Kevin beschuldigen", 
                m: 5, l: 5, a: -10, b: -5, 
                r: "'Der Azubi war vorhin hier...' Der Techniker wird rot. 'Ich bring den Kleinen um!' Er stürmt raus. Du fühlst dich kurz schlecht, aber hey: Gratis Werkzeug.",
                d: ["Der Azubi war vorhin hier", "Der Techniker vermisste seinen Schraubendreher, den ich {since} genommen habe, und ich habe Kevin erwähnt. Er stürmte hinaus. Kevin kam später herein und fragte, warum ein fremder Mann seine Taschen sehen wollte. Er hatte nur Gummibärchen darin."] 
            }
        ]
    },
    {
        id: "srv_tool_2b",
        title: "Das Genie beherrscht das Chaos",
        reqStory: "path_tool_sort",
        text: "Der Techniker kommt zurück, sieht in den perfekt sortierten Koffer und wird blass. 'Wer... wer hat das angefasst? Ich finde NICHTS mehr! Mein System basiert auf Haufen-Logik!'",
        opts: [
            { 
                t: "'Gern geschehen.'", 
                m: 5, l: 0, a: -5, b: 10, 
                r: "'Gern?! Ich brauche Stunden, um das wieder durcheinander zu bringen!' Er ruft seinen Chef an, um sich über 'interne Sabotage' zu beschweren.",
                d: ["Gern geschehen", "Den Koffer des Technikers sortiert, und er findet nichts mehr. Sein System beruhe auf Haufen. Gern geschehen, habe ich gesagt. Er hat seinen Chef angerufen und das Wort 'Sabotage' benutzt und dabei die Pinzette gesucht."] 
            },
            { 
                t: "Ihn über Effizienz belehren", 
                m: 20, l: -10, a: 5, b: 5, 
                r: "Du erklärst ihm das 5S-System. Er hört gar nicht zu, sondern wirft wütend alles wieder auf einen Haufen. Perlen vor die Säue.",
                d: ["Das 5S-System", "Dem Techniker das 5S-System erklärt, nachdem ich ihm den Koffer aufgeräumt hatte. Bei 'Sortieren' warf er die Bits zurück auf den Haufen. Bei 'Standardisieren' die Zangen. Weiter bin ich nicht gekommen."] 
            },
            { 
                t: "Wortlos gehen", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du lässt den Barbaren in seinem Elend zurück. Manche Menschen wollen einfach nicht gerettet werden.",
                d: ["Haufen-Logik", "Ein Techniker stand blass vor seinem Koffer, ich hatte ihn {since} nach Größe sortiert. Er findet nichts mehr. Ich bin gegangen, ohne etwas zu sagen. Durch die Tür hörte ich es klappern, er hat ihn ausgekippt."] 
            }
        ]
    },
    {
        id: "srv_tool_2c",
        title: "Sucheinsatz",
        reqStory: "path_tool_wait",
        text: "Der Techniker kommt zurück und wirkt verzweifelt. 'Verdammt, ich finde meine Crimp-Zange nicht. Ich muss in 10 Minuten fertig sein, sonst Vertragsstrafe.'",
        opts: [
            { 
                t: "Helfen zu suchen", 
                loot: "energy", 
                m: 15, l: -10, a: 5, b: -5, 
                r: "Ihr kriecht zusammen unter den Doppelboden. Du findest die Zange. 'Danke, Mann! Hier, nimm das.' Er wirft dir einen Energy Drink zu.",
                d: ["Unter dem Doppelboden", "Mit einem fremden Techniker unter dem Doppelboden herumgekrochen, bis wir seine Crimpzange hatten. Er hat mir einen Energy Drink zugeworfen. Da unten liegt auch ein Schuh, ein einzelner, Größe 43."] 
            },
            { 
                t: "Ihn auslachen", 
                m: 2, l: 5, a: -10, b: 5, 
                r: "'Profi am Werk, was?' Er zeigt dir den Mittelfinger. Deine Laune steigt, aber Freunde hast du dir nicht gemacht.",
                d: ["Profi am Werk", "Den Techniker ausgelacht, der seine Crimpzange nicht fand, er hatte noch zehn Minuten. Der Mittelfinger war an der Kuppe verpflastert. Er hat sie dann gefunden, in der anderen Hand."] 
            },
            { 
                t: "Kabelbinder schenken", 
                rem: "zip_ties", 
                m: 5, l: 0, a: -5, b: -5, 
                r: "'Vergiss die Zange, nimm die hier.' Er strahlt. 'Kabelbinder lösen alles.' Er pfuscht die Leitung zusammen und geht.",
                d: ["Kabelbinder lösen alles", "Dem Techniker fehlte die Crimpzange, und ich habe ihm Kabelbinder geschenkt. Er hat gestrahlt. Was er damit gemacht hat, sieht aus wie ein Strauß. Es läuft, und ich gehe nicht näher heran."] 
            }
        ]
    },
    {
        id: "srv_bernd_1",
        title: "Tränen & Promille",
        text: "Du findest Bernd aus dem Vertrieb, der weinend zwischen den warmen Server-Racks sitzt und eine Flasche 'Glenfiddich' köpft. Er lallt: 'Meine Frau ist weg, mein Umsatz ist weg... alles ist weg.'",
        opts: [
            { 
                t: "Ihm einen Energy Drink geben", 
                rem: "energy", 
                next: "path_bernd_hyper", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Hier, trink das und reiß dich zusammen, du Wrack.' Bernd ext die Dose unter Tränen. Seine Augen weiten sich schlagartig. 'Zucker... Koffein... LEISTUNG?!'",
                d: ["Zucker, Koffein, Leistung", "Bernd aus dem Vertrieb saß weinend zwischen den Racks, mit einer Flasche Glenfiddich. Frau weg, Umsatz weg. Ich habe ihm einen Energy Drink gegeben. Seine Augen wurden sehr groß. Dann hat er angefangen, im Sitzen zu wippen."] 
            },
            { 
                t: "Sich dazusetzen & mittrinken", 
                next: "path_bernd_drunk", 
                m: 45, l: 20, a: -50, b: 20, 
                r: "Ihr leert die Flasche. Bernd erzählt dir von seinem Traum, Alpakas zu züchten. Du erzählst ihm dein Root-Passwort (hoffentlich hast du das nur geträumt). Ihr seid beste Freunde.",
                d: ["Alpakas", "Mit Bernd im Serverraum eine Flasche Whisky getrunken, ihm ist die Frau weggelaufen. Er möchte Alpakas züchten. Ich habe ihm mein Root-Passwort gesagt, oder ich habe geträumt, dass ich es gesagt habe. Er hat es jedenfalls schön gefunden."] 
            },
            { 
                t: "Eiskalt bei HR verpetzen", 
                next: "path_bernd_snitch", 
                m: 10, l: -5, a: 0, b: -15, 
                r: "Du rufst anonym an. Zwei Minuten später wird Bernd von der Security rausgeschleift. Er ruft: 'Verrat! Et tu, Brute?!'",
                d: ["Et tu, Brute", "Bernd vom Vertrieb saß betrunken zwischen den Racks und weinte, und ich habe die HR angerufen, ohne Namen. Zwei Minuten. Beim Hinaustragen rief er etwas auf Latein. Die Flasche stand noch da, sie war halb voll."] 
            }
        ]
    },
    {
        id: "srv_bernd_2a",
        title: "Katerstimmung",
        reqStory: "path_bernd_drunk",
        text: "Bernd materialisiert strahlend an deinem Schreibtisch. Er trägt eine Sonnenbrille und riecht nach Minze. 'Hey Partner! Wegen unserer Idee... Ich habe die Domain alpaka-server-farm.de schon registriert!'",
        opts: [
            { 
                t: "'Ich war betrunken!'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Bernds Gesicht fällt zusammen. 'Oh. Ich dachte... das war echt.' Er schlurft traurig davon. Es war nur ein Witz, aber sein Gesicht wirst du so schnell nicht los.",
                d: ["Ich war betrunken", "Bernd hat die Domain alpaka-server-farm.de registriert, wegen der Idee, die wir {since} im Serverraum hatten. Ich war betrunken, habe ich gesagt. 'Ich dachte, das war echt.' Er hatte schon Visitenkarten, mit einem Tier darauf."] 
            },
            { 
                t: "Nach weiterem Schnaps fragen", 
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 5, a: -10, b: 10, 
                r: "'Ha! Guter Witz!' Bernd lacht laut. Zu laut. Der Chef schaut aus seinem Büro. Schnell weg hier.",
                d: ["Ha! Guter Witz!", "Bernd stand am Schreibtisch, mit Sonnenbrille, und redete von Alpakas. Ob er noch Schnaps hat, habe ich gefragt. Er lachte so laut, dass beim Chef die Tür aufging. Wir haben dann beide auf den Drucker gezeigt."] 
            },
            { 
                t: "'Klar, bin dabei.'", 
                m: 15, l: 10, a: -5, b: 5, 
                r: "Bernd drückt dich. 'Wir werden reich! Ich kümmere mich um das Heu, du um die IT.' Er geht pfeifend. Du hast jetzt ein Side-Business.",
                d: ["Du das Heu, ich die IT", "Bernd und ich gründen eine Alpakafarm. Er macht das Heu, ich die IT. Er hat mich gedrückt, er roch nach Minze. Ich habe nachgesehen, was Alpakas kosten. Man muss mindestens drei nehmen, sonst werden sie traurig."] 
            }
        ]
    },
    {
        id: "srv_bernd_2b",
        title: "Erbe des Gefallenen",
        reqStory: "path_bernd_snitch",
        text: "Du gehst an Bernds leerem Schreibtisch vorbei. Er wurde 'freigestellt'. In seinem Mülleimer liegt noch sein Bürokram. Obenauf ein fast neuer Donut.",
        opts: [
            { 
                t: "Seinen Tacker klauen", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "Es ist ein guter Tacker. Swingline. Rot. Du streichelst ihn. Meins.",
                d: ["Ein roter Tacker", "Bernd ist freigestellt, wegen meines Anrufs, und an seinem Schreibtisch lag sein Tacker. Rot, ein guter. Ich habe ihn genommen. Er klingt anders als meiner. Auf der Unterseite klebt sein Name."] 
            },
            { 
                t: "Ein schlechtes Gewissen haben", 
                m: 5, l: -5, a: 5, b: 0, 
                r: "Du starrst auf den leeren Stuhl. Was, wenn du der Nächste bist? Der Gedanke verdirbt dir den Tag.",
                d: ["Der leere Stuhl", "Bernds Schreibtisch ist leer, ich hatte {since} bei der HR angerufen. Im Papierkorb lag noch alles. Ich habe eine Weile auf den Stuhl gesehen. Er ist auf eine Größe eingestellt, die sonst keiner hat."] 
            },
            { 
                t: "Den Donut looten", 
                loot: "donut", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Schmeckt nach Sieg und Glasur.",
                d: ["Aus dem Mülleimer", "In Bernds Mülleimer lag ein Donut, fast neu, obenauf. Er selbst ist freigestellt. Ich habe den Donut gegessen. Beim zweiten Bissen kam jemand vorbei und fragte, ob ich den Schreibtisch übernehme."] 
            }
        ]
    },
    {
        id: "srv_bernd_2c",
        title: "The Wolf of Server Room",
        reqStory: "path_bernd_hyper",
        text: "Bernd rennt an dir vorbei. Er vibriert förmlich. Der Mix aus Whisky und Energy Drink hat etwas in ihm verändert. Er schreit ins Telefon: 'KAUFEN! VERKAUFEN! ALLES MUSS RAUS!'",
        opts: [
            { 
                t: "Ihn bremsen wollen", 
                m: 10, l: -5, a: 10, b: 0, 
                r: "Du versuchst ihn zu beruhigen. Er starrt dich mit weit aufgerissenen Pupillen an. 'Zeit ist Geld! Aus dem Weg, Geringverdiener!' Er sprintet zum Aufzug.",
                d: ["Aus dem Weg, Geringverdiener", "Bernd hat Whisky und meinen Energy Drink im Blut und verkauft alles. Ich wollte ihn bremsen. 'Zeit ist Geld!' Er rannte zum Aufzug und drückte so oft, dass die Tür jetzt nicht mehr zugeht."] 
            },
            { 
                t: "Ihm WLAN-Passwörter verkaufen", 
                loot: "secret_list", 
                m: 15, l: 0, a: -5, b: 5, 
                r: "'Daten! Ich brauche Daten!' Er tauscht die Schwarze Liste der Personalabteilung gegen das Gast-WLAN-Passwort. Wie er an die gekommen ist, fragst du nicht. Ein fairer Deal unter Wahnsinnigen.",
                d: ["Daten! Ich brauche Daten!", "Dem aufgeputschten Bernd das Passwort vom Gäste-WLAN verkauft. Er gab mir die Schwarze Liste der HR dafür, einfach so, aus der Innentasche. Das Passwort steht am Empfang auf einem Schild."] 
            },
            { 
                t: "Ihn bewundern", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Er hat gerade dem Hausmeister einen Leasing-Vertrag für einen Besen verkauft. Beeindruckend.",
                d: ["Leasing für einen Besen", "Seit Bernd {since} den Energy Drink getrunken hat, verkauft er im Laufen. Egon hat jetzt einen Leasingvertrag für seinen eigenen Besen. Drei Jahre Laufzeit. Er hat ihn mir gezeigt und gefragt, was eine Restrate ist."] 
            }
        ]
    },
    {
        id: "srv_mining_1",
        title: "Hardware-Fund",
        text: "Hinter einem losen Bodenblech findest du ein ratterndes Gestell aus Grafikkarten. Es ist laut, heiß und riecht nach verbranntem Staub. Ein Klebezettel darauf sagt: 'NICHT ANFASSEN! MAMA RECHNET!'",
        opts: [
            { 
                t: "Laufen lassen", 
                next: "path_mining_heat", 
                m: 5, l: 10, a: 0, b: 20, 
                r: "Du deckst es wieder zu. Passives Einkommen! Solange der Chef die Stromrechnung nicht prüft, bist du reich. (Zumindest theoretisch.)",
                d: ["MAMA RECHNET", "Unter einem Bodenblech im Serverraum steht ein Gestell voller Grafikkarten. 'NICHT ANFASSEN! MAMA RECHNET!', steht daran. Ich habe es wieder zugedeckt. Mit den Socken auf dem Blech ist es dort sehr angenehm."] 
            },
            { 
                t: "Stecker ziehen", 
                next: "path_mining_crash", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Zack. Ruhe. Die Lüfter sterben mit einem traurigen Surren. Du fühlst dich verantwortungsbewusst und spaßbefreit.",
                d: ["Ruhe unter dem Bodenblech", "Ein ratterndes Gestell unter dem Boden gefunden, jemand rechnet da heimlich Geld aus. Ich habe den Stecker gezogen. Die Lüfter wurden langsamer und langsamer. Der Zettel 'NICHT ANFASSEN' fiel ganz zuletzt ab."] 
            },
            { 
                t: "Den USB-Stick an der Seite klauen", 
                loot: "usb_stick", 
                next: "path_mining_wallet", 
                m: 5, l: 0, a: -5, b: 10, 
                r: "Das muss die Wallet sein! Du ziehst den Stick ab. Der Bildschirm wird schwarz. Egal, du bist jetzt Krypto-Millionär.",
                d: ["Der Stick an der Seite", "Unter dem Boden vom Serverraum steckte ein USB-Stick in einem Rechner voller Grafikkarten. Das muss die Geldbörse sein. Ich habe ihn abgezogen. In Gedanken bin ich dann schon einmal durch ein Haus gegangen, es hatte eine Kellerbar."] 
            }
        ]
    },
    {
        id: "srv_mining_2a",
        title: "Thermische Eskalation",
        reqStory: "path_mining_heat",
        text: "Der Feueralarm brüllt los. Aus dem Bodenblech, wo das Mining-Rig steht, steigt schwarzer Rauch auf. Es war wohl doch etwas zu viel Staub in den Lüftern.",
        opts: [
            { 
                t: "Mit Feuerlöscher draufhalten", 
                req: "fire_ext", 
                m: 10, l: 0, a: -5, b: -5, 
                r: "CO2-Nebel füllt den Raum. Das Feuer ist aus, die Hardware ist Schrott. Du meldest es als 'Spontane Selbstentzündung eines Switches'.",
                d: ["Selbstentzündung", "Das Gestell unter dem Bodenblech hat gebrannt, und ich habe den Löscher daraufgehalten. Im Bericht steht: ein Switch, spontan entzündet. Ein Zettel ist übrig geblieben, darauf liest man noch 'MAMA'."] 
            },
            { 
                t: "Panisch auspusten", 
                m: 5, l: 0, a: 20, b: 20, 
                r: "Du wedelst mit einem Handbuch. Es bringt nichts. Die Sprinkleranlage geht an. Du bist nass, der Serverraum ist nass, und die Versicherung wird sehr konkrete Fragen stellen.",
                d: ["Mit dem Handbuch gewedelt", "Unter dem Bodenblech kam Rauch heraus, und ich habe mit einem Handbuch gewedelt. Dann ging der Sprinkler an. Das Handbuch hat jetzt Wellen. Der Mann von der Versicherung will morgen anrufen, er klang ausgeschlafen."] 
            },
            { 
                t: "Rennen und 'FEUER!' schreien", 
                m: 2, l: 5, a: 10, b: 15, 
                r: "Du evakuierst dich selbst ins Home-Office. Die Feuerwehr regelt das. Morgen wird es unangenehme Fragen geben.",
                d: ["FEUER", "Rauch aus dem Boden im Serverraum, wo ich das Gestell {since} habe weiterlaufen lassen. Ich habe 'FEUER!' gerufen und bin nach Hause gefahren. An der Ampel kam mir der Löschzug entgegen. Ich habe ihm Platz gemacht."] 
            }
        ]
    },
    {
        id: "srv_mining_2b",
		char: "Dr. Wichtig",
        title: "Kritische Infrastruktur",
        reqStory: "path_mining_crash",
        text: "Zwei Stunden nachdem du das Rig abgeschaltet hast, stürmt der Chef rein. 'Müller! Das gesamte E-Mail-Archiv von 1990 bis 2005 ist offline! Das lief auf dem Legacy-Cluster hinter Rack 4!'",
        opts: [
            { 
                t: "'Ich hab's ausgemacht.'", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: -5, a: 0, b: 20, 
                r: "Der Chef starrt dich an. 'Sie haben das Backup-System für illegalen Stromverbrauch gehalten? Müller, ich weiß nicht, ob Sie zu schlau oder zu dumm für diesen Job sind.'",
                d: ["Ich hab's ausgemacht", "Das Gestell unter dem Boden war kein Schürfer, es war das Mailarchiv von 1990 bis 2005. Ich hab's ausgemacht, habe ich zum Chef gesagt. Ob ich zu schlau oder zu dumm bin, wisse er noch nicht. Er sagt mir Bescheid."] 
            },
            { 
                t: "Behaupten, es war ein Hacker", 
                m: 5, l: 5, a: -5, b: 10, 
                r: "'Die Russen, Chef. Ganz sicher.' Er wird blass. 'Oh Gott. Meine Mails an die Sekretärin...' Er rennt raus. Du schaltest das Ding schnell wieder an.",
                d: ["Die Russen, Chef", "Das Mailarchiv war weg, weil ich {since} den Stecker gezogen habe. Die Russen, habe ich gesagt. Der Chef wurde blass, wegen seiner Mails an eine Sekretärin. Ich habe es wieder eingesteckt. Nachgesehen habe ich nicht, aber es sind viele."] 
            },
            { 
                t: "Den 'Fehler' suchen und beheben", 
                req: "manual", 
                m: 30, l: -15, a: 10, b: -10, 
                r: "Mit dem Windows-95-Handbuch und viel Geduld bootest du das System neu. Es piept fröhlich. Die Mails sind wieder da. Niemand dankt dir.",
                d: ["Mit dem Handbuch von 95", "Das Mailarchiv der Firma wieder hochgefahren, ich hatte es ausgeschaltet. Es ging nur mit dem Windows-95-Handbuch, Seite 214. Dann hat es gepiept. Die älteste Mail darin fragt, ob das jemand lesen kann."] 
            }
        ]
    },
    {
        id: "srv_mining_2c",
        title: "Der Krypto-Schatz",
        reqStory: "path_mining_wallet",
        text: "Du sitzt in der Pause und steckst den geklauten USB-Stick in deinen Laptop. Deine Hände zittern. Sind da Bitcoins drauf? Dogecoins? Die Rente?",
        opts: [
            { 
                t: "Stick öffnen", 
                m: 10, l: 5, a: 10, b: 0, 
                r: "Ordner: 'Urlaub_Mallorca_98'. Es sind nur 500 Bilder von Egon in Badehose. Dein Trauma ist unbeschreiblich. Der Stick ist wertlos.",
                d: ["Urlaub_Mallorca_98", "Auf dem Stick, den ich für einen Goldschatz hielt, war ein Ordner. 'Urlaub_Mallorca_98'. Fünfhundert Bilder von Egon in der Badehose. Bei Bild 340 trägt er einen Sombrero und sieht wirklich glücklich aus."] 
            },
            { 
                t: "Den Stick formatieren und die Beweise vernichten", 
                rem: "usb_stick", 
                m: 5, l: 0, a: -5, b: -5, 
                r: "Sicher ist sicher. Du löschst alles und wirfst den Stick in den Müll. Kein Reichtum, aber auch keine Beweise.",
                d: ["Formatiert", "Den Stick aus dem Serverraum formatiert, ohne nachzusehen, was darauf war, und weggeworfen. Vielleicht Millionen. Ich habe dann das Mülltonnenlied vom Hof gehört und mich gefragt, ob dienstags geleert wird."] 
            },
            { 
                t: "Stick an Kevin verkaufen", 
                rem: "usb_stick", 
                loot: "energy",
                rep: { "Kevin": -5 }, 
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Hey Kevin, da sind Cheat-Codes drauf.' Kevin glaubt dir und gibt dir seine letzte Dose Energy Drink dafür. Ein guter Tausch.",
                d: ["Cheat-Codes", "Kevin den Stick aus dem Serverraum verkauft, für einen Energy Drink. Es seien Cheat-Codes darauf. Er kam nach zehn Minuten zurück, ganz still. Ob das der Hausmeister sei, fragte er, auf dem Bild mit dem Schwimmreifen."] 
            }
        ]
    },
    {
        id: "srv_cable_1",
        title: "Kabel-Salat",
        text: "Du stolperst über ein loses Glasfaserkabel. Ein hässliches Knirschen. Ein rotes Licht am Haupt-Switch blinkt hektisch. Das halbe Netzwerk ist gerade gestorben.",
        opts: [
            { 
                t: "Mit Tape fixieren", 
                req: "tape",
                next: "path_cable_fix", 
                m: 10, l: -5, a: -5, b: -5, 
                r: "Du wickelst eine halbe Rolle Panzertape um den Bruch. Es sieht aus wie ein verarztetes Bein, aber das Licht wird grün. Nichts hält länger als ein Provisorium.",
                d: ["Wie ein verarztetes Bein", "Über ein Glasfaserkabel gestolpert, das halbe Netz war weg. Ich habe es mit Panzertape umwickelt. Es sieht aus wie ein Gipsbein. Kevin wollte unterschreiben."] 
            },
            { 
                t: "Am Stecker wackeln", 
                next: "path_cable_wiggle", 
                m: 2, l: 5, a: 10, b: 0, 
                r: "Du drückst, ziehst und betest. Das Licht springt auf Grün. Du atmest aus. Bloß nicht mehr anatmen.",
                d: ["Nicht mehr anatmen", "Ich bin auf ein Glasfaserkabel getreten, es knirschte, und alles wurde rot. Am Stecker gewackelt, bis es grün war. Dann bin ich in Zeitlupe hinausgegangen und habe die Tür mit zwei Fingern zugezogen."] 
            },
            { 
                t: "Wegrennen und verstecken", 
                next: "path_cable_run", 
                m: 5, l: 10, a: -5, b: 15, 
                r: "Du verschwindest im Schatten der Racks. Niemand hat dich gesehen. Im Flur hörst du erste Schreie: 'Das Internet ist weg!'",
                d: ["Das Internet ist weg", "Nach dem Stolpern über das Glasfaserkabel stand ich hinter Rack 6 und hörte im Flur jemanden schreien, das Internet sei weg. Es knirschte noch unter meinem Schuh. Ich habe dort acht Minuten lang ein Etikett gelesen."] 
            }
        ]
    },
    {
        id: "srv_cable_2a",
        title: "ISO-Zertifizierung",
        reqStory: "path_cable_fix",
        text: "Ein externer ISO-Prüfer steht vor deinem Tape-Meisterwerk. Er tippt mit dem Kugelschreiber auf den silbernen Klumpen am Glasfaserkabel. 'Ist das... DIN-normgerecht?'",
        opts: [
            { 
                t: "Zugeben, dass es das Internet zusammenhält", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "Der Prüfer seufzt tief. 'Ich habe nichts gesehen. Aber wenn das brennt, kenne ich Sie nicht.' Er geht weiter.",
                d: ["DIN-normgerecht?", "Ein Prüfer tippte mit dem Kugelschreiber auf meinen Tapeklumpen am Glasfaserkabel. Das hält das Internet zusammen, habe ich gesagt. Er habe nichts gesehen. Beim Weitergehen hat er einen Bogen gemacht, wie um einen Hund."] 
            },
            { 
                t: "Das Tape abreißen - weg mit dem Beweis", 
                m: 5, l: 0, a: 20, b: 10, 
                r: "Du reißt das Tape ab. Das Kabel bricht sofort wieder. Das Netzwerk stirbt erneut. Der Prüfer starrt dich entsetzt an. 'Das war... mutig.'",
                d: ["Das war mutig", "Vor den Augen des Prüfers das Tape abgerissen, mit dem ich {since} das Kabel geflickt hatte. Das Netz ging sofort aus. 'Das war mutig', sagte er. Wir haben gemeinsam auf das rote Licht gesehen, er hatte noch vier Seiten."] 
            },
            { 
                t: "Behaupten, das sei eine Schirmung", 
                m: 5, l: 0, a: -5, b: 5, 
                r: "'Spezial-Abschirmung gegen kosmische Strahlung.' Der Prüfer nickt beeindruckt und macht einen Haken. Kompetenz ist, wenn man sicher auftritt.",
                d: ["Gegen kosmische Strahlung", "Das ist eine Spezial-Abschirmung, habe ich dem Prüfer gesagt, gegen kosmische Strahlung. Es war Panzertape. Er hat genickt und ein Häkchen gemacht. Dann wollte er wissen, wo man das bestellt."] 
            }
        ]
    },
    {
        id: "srv_cable_2b",
		char: "Dr. Wichtig",
        title: "Der Wackelkontakt",
        reqStory: "path_cable_wiggle",
        text: "Der Chef betritt den Serverraum. Er tritt fest auf den Boden. Durch die Erschütterung verliert dein nur 'gewackeltes' Kabel den Kontakt. Das Licht am Switch springt auf Rot.",
        opts: [
            { 
                t: "Heimlich dagegen treten", 
                m: 2, l: 0, a: 5, b: 5, 
                r: "Während er wegschaut, trittst du gegen das Rack. Das Licht wird grün. 'Selbstheilungskräfte', murmelst du. Puh.",
                d: ["Selbstheilungskräfte", "Das Kabel, an dem ich {since} gewackelt habe, ging wieder aus, als der Chef hereinkam. Er tritt fest auf. Ich habe hinter seinem Rücken gegen das Rack getreten. Grün. Er hat gesagt, man merke gleich, wenn er im Raum ist."] 
            },
            { 
                t: "Sofortige Not-Wartung vortäuschen", 
				rep: { "Dr. Wichtig": -5 },
                m: 15, l: -5, a: 5, b: -5, 
                r: "'Alarm! Kritischer Fehler!' Du scheuchst den Chef raus und wackelst wieder am Kabel. Es hält... für jetzt.",
                d: ["Not-Wartung", "Kritischer Fehler, habe ich gerufen und den Chef aus dem Serverraum geschoben. Es war nur ein wackliger Stecker. Drinnen habe ich gewackelt. Draußen hörte ich ihn allen erzählen, er sei evakuiert worden."] 
            },
            { 
                t: "Einreden, er sei statisch aufgeladen", 
				rep: { "Dr. Wichtig": 5 },
                m: 5, l: 5, a: -5, b: 10, 
                r: "'Das ist Ihre Aura, Chef! Zu viel Energie!' Er wirkt geschmeichelt. 'Tatsächlich? Ich spüre auch so ein Kribbeln.' Er geht vorsichtig raus.",
                d: ["Ihre Aura, Chef", "Der Switch wurde rot, als der Chef auftrat, und ich habe es auf seine Aura geschoben. Zu viel Energie. Er spüre auch so ein Kribbeln. Er ist auf Zehenspitzen hinausgegangen und hat die Klinke mit dem Ärmel angefasst."] 
            }
        ]
    },
    {
        id: "srv_cable_2c",
        title: "Die Hacker-Theorie",
        reqStory: "path_cable_run",
        text: "Im Flur herrscht Panik. Dr. Wichtig steht auf einem Stuhl. 'Wir werden angegriffen! Das ist Cyber-Warfare! Jemand hat die Leitung physisch gekappt!' Alle schauen sich misstrauisch an.",
        opts: [
            { 
                t: "Die 'Ermittlung' leiten", 
                rep: { "Dr. Wichtig": 2 },
                m: 10, l: 5, a: -5, b: -10, 
                r: "Du spielst Sherlock Holmes. 'Es war... eine Ratte. Ich habe Bissspuren gesehen.' Der Chef nickt. 'Kaufen Sie Gift.' Du bist fein raus.",
                d: ["Bissspuren", "Der Chef stand auf einem Stuhl und rief 'Cyber-Warfare', weil das Netz weg war. Eine Ratte, habe ich ermittelt, ich habe Bissspuren gesehen. Jetzt soll ich Gift kaufen. Mein Schuh hat ein Profil, das man wiedererkennen könnte."] 
            },
            { 
                t: "Kevin beschuldigen", 
                m: 2, l: 5, a: -5, b: -5, 
                rep: { "Kevin": -15, "Dr. Wichtig": 10 },
                r: "'Ich sah Kevin in der Nähe des Racks...' Die Menge tobt. Kevin wird zum Verhör geschleift. Dein Karma ist im Keller, aber du bist sicher.",
                d: ["Ich sah Kevin", "Jemand hat die Leitung gekappt, und ich habe gesagt, dass Kevin in der Nähe war. Sie haben ihn in den Besprechungsraum gebracht. Er durfte seinen Kakao mitnehmen. Ich habe ihm später die Tür aufgehalten, er hat 'danke' gesagt."] 
            },
            { 
                t: "Still in der Ecke stehen", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du sagst nichts und hoffst, dass niemand deine Schuhabdrücke auf dem Kabel sieht. Der Angstschweiß läuft dir den Rücken runter.",
                d: ["In der Ecke", "Im Flur suchten sie den, der {since} das Glasfaserkabel zertreten hat. Ich stand in der Ecke und sagte nichts. Der Chef war auf einem Stuhl. Er sah über alle hinweg, und ich sah auf den Boden, da war mein Abdruck."] 
            }
        ]
    },
    {
        id: "srv_drink_1",
        title: "Vergessener Snack",
        text: "Auf einem warmen Server-Rack steht eine einsame Dose 'Cyber-Fuel'. Sie ist noch zu, aber das Mindesthaltbarkeitsdatum ist eine vage Erinnerung.",
        opts: [
            { 
                t: "Für später einstecken", 
                loot: "energy", 
                next: "path_drink_keep", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Für chemische Notfälle ist man besser gerüstet als überrascht. Ab in die Tasche damit.",
                d: ["Für später", "Auf einem warmen Server stand eine Dose Cyber-Fuel, das Datum ist nicht mehr zu lesen. Ich habe sie eingesteckt. Sie ist wärmer als ich. Seitdem laufe ich etwas schief."] 
            },
            { 
                t: "Stehen lassen", 
                next: "path_drink_ignore", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du traust keiner Flüssigkeit, die im Dunkeln leuchtet. Du lässt sie für die Server-Goblins stehen.",
                d: ["Für die Goblins", "Eine Dose Cyber-Fuel im Serverraum stehen lassen. Sie leuchtet, wenn man das Licht ausmacht. Ich habe es zweimal aus- und angemacht, um sicherzugehen."] 
            },
            { 
                t: "Sofort trinken", 
                next: "path_drink_now", 
                m: 5, l: -15, a: -15, b: 0, 
                r: "ZISCH. Die warme Brühe schmeckt nach Gummibärchen und Herzrasen. Du fühlst dich unbesiegbar (für ca. 20 Minuten).",
                d: ["Gummibärchen und Herzrasen", "Aus einem Serverrack eine uralte Dose Cyber-Fuel getrunken, warm. Sie schmeckte nach Gummibärchen. Zwanzig Minuten lang habe ich alles verstanden. Ich habe es aufgeschrieben, auf dem Zettel steht: 'Kabel sind Straßen'."] 
            }
        ]
    },
    {
        id: "srv_drink_2a",
        title: "Der Zucker-Crash",
        reqStory: "path_drink_now",
        text: "Dein Magen grummelt bedrohlich. Das 'Cyber-Fuel' war wohl doch schon etwas älter. Oder radioaktiv. Dein linkes Augenlid zuckt unkontrolliert.",
        opts: [
            { 
                t: "Weiterarbeiten und zittern", 
                m: 10, l: -10, a: 10, b: -10, 
                r: "Du versuchst zu tippen, aber deine Hände vibrieren so stark, dass du aus Versehen drei Tickets gleichzeitig schließt. Effizienz durch Panik.",
                d: ["Drei Tickets auf einmal", "Mir zittern die Hände von der alten Dose Cyber-Fuel. Beim Tippen habe ich drei Tickets auf einmal geschlossen. Es hat sich keiner beschwert. In einem davon steht jetzt als Lösung 'ggggg'."] 
            },
            { 
                t: "Wasser nachtrinken", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du spülst den Chemie-Geschmack am Wasserspender weg. Das Zucken hört auf. Du lebst noch.",
                d: ["Vier Becher Wasser", "Das linke Augenlid zuckte, wegen der Dose, die ich {since} auf dem Server gefunden habe. Vier Becher Wasser. Holger stand hinter mir an und fragte, ob ich ihm zugezwinkert habe. Ich habe ja gesagt, es war einfacher."] 
            },
            { 
                t: "Auf der Toilette verstecken", 
                m: 20, l: 15, a: -10, b: 0, 
                r: "Lieber gründlich als mutig. Du verbringst 20 Minuten in der Kachel-Abteilung. Produktivität: Null. Überlebenswille: Hoch.",
                d: ["Zwanzig Minuten Kacheln", "Den Cyber-Fuel nicht vertragen, er war wohl von 2012. Zwanzig Minuten saß ich auf der Toilette. Es sind 214 Kacheln, und eine ist verkehrt herum eingesetzt. Nebenan hat jemand telefoniert, es ging um mich."] 
            }
        ]
    },
    {
        id: "srv_drink_2b",
        title: "Klebrige Angelegenheit",
        reqStory: "path_drink_keep",
        text: "Du greifst in deine Tasche und fasst in etwas Nasses. Die Dose 'Cyber-Fuel' hatte wohl ein mikroskopisches Leck. Alles klebt.",
        opts: [
            { 
                t: "Egal, Hauptsache Koffein", 
                rem: "energy", 
                m: 5, l: -10, a: -5, b: 5, 
                r: "Du leckst die Reste von den Fingern und trinkst den kläglichen Rest aus der Dose. Es ist würdelos, aber es wirkt.",
                d: ["Von den Fingern", "Die Dose Cyber-Fuel ist mir in der Tasche ausgelaufen. Ich habe den Rest getrunken und mir die Finger abgeleckt. Kevin hat es gesehen. Er hat sehr langsam genickt, wie ein Kollege."] 
            },
            { 
                t: "Den Azubi um Hilfe bitten",
                rep: { "Kevin": 5 }, 
                m: 5, l: 5, a: -5, b: -5, 
                r: "'Kevin, hast du Feuchttücher?' Kevin grinst. 'Klar, Gamer-Standard-Ausrüstung.' Er hilft dir, die klebrige Tasche zu reinigen.",
                d: ["Gamer-Standard", "In meiner Tasche klebte alles, da war {since} noch eine volle Dose. Kevin hatte Feuchttücher. Standardausrüstung, sagte er. Er hat auch meinen Hausschlüssel abgewischt, jeden Zacken einzeln."] 
            },
            {
                t: "Moment... die ist ja leer?",
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du merkst, dass es nur alte Reste waren. Du hast die Dose ja schon längst getrunken.",
                d: ["Die ist ja leer", "In die Tasche gegriffen, alles war klebrig, und dann fiel mir ein, dass ich die Dose Cyber-Fuel längst getrunken habe. Ich trage sie also seit Stunden leer herum. Ich weiß auch wieder, warum mir warm war."]
            },
            { 
                t: "Alles sauber machen", 
                rem: "energy", 
                m: 15, l: -5, a: 10, b: 0, 
                r: "Du fluchst und schrubbst deine Hose mit Papiertüchern ab. Die Dose ist leer, deine Laune im Keller.",
                d: ["Papiertücher", "Die Hose mit Papiertüchern geschrubbt, die alte Dose Cyber-Fuel hatte ein Loch. Jetzt klebt das Papier an der Hose. Im Fahrstuhl hat mich eine Dame gefragt, ob ich beim Basteln war."] 
            }
        ]
    },
    {
        id: "srv_drink_2c",
		char: "Kevin",
        title: "Kevins Fund",
        reqStory: "path_drink_ignore",
        text: "Kevin kommt mit weit aufgerissenen Augen aus dem Serverraum. Er hält die Dose in der Hand. 'Boah! Vintage Cyber-Fuel von 2012! Sammlerstück!'",
        opts: [
            { 
                t: "Ihm sagen, dass er es nicht trinken soll", 
                rep: { "Kevin": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Zu spät!' Kevin ext die Dose. Er fängt an, Farben zu riechen. Du hast es versucht.",
                d: ["Zu spät", "Kevin hatte die Dose gefunden, die ich {since} stehen ließ. Trink das nicht, habe ich gesagt. 'Zu spät!' Kurz darauf fragte er, ob ich das Blau auch rieche. Ich habe ihm einen Stuhl gebracht."] 
            },
            { 
                t: "Ihm viel Spaß wünschen",
                rep: { "Kevin": -5 }, 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Darwin regelt das, entscheidest du, und gehst Kaffee holen. Aus der Küche hörst du kurz darauf ein triumphierendes 'WOAH, KRASS'. Das System arbeitet.",
                d: ["WOAH, KRASS", "Kevin kam mit einer Dose von 2012 aus dem Serverraum, ein Sammlerstück. Ich habe ihm viel Spaß gewünscht. Beim Kaffeeholen hörte ich ihn rufen. Dann war es still, und dann rief er noch einmal, eine Oktave höher."] 
            },
            { 
                t: "Ihm um den Pfand beneiden", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "25 Cent Pfand, seit 2012 unangetastet. Kevin bekommt das Sammlerstück UND das Kleingeld. In dieser Verteilung steckt eine Lehre über das Leben, aber du weigerst dich, sie zu suchen.",
                d: ["25 Cent", "Kevin hat die alte Dose Cyber-Fuel und bekommt auch noch das Pfand. Die stand seit 2012 da, ich bin ungefähr zweitausendmal daran vorbeigegangen. Er hat mich gefragt, ob ich mal riechen will."] 
            }
        ]
    },
    {
        id: "srv_extinguisher_1",
        title: "Sicherheits-Check",
        text: "Hinter einem vergilbten CRT-Monitor findest du einen Feuerlöscher. Er ist staubig. Laut Plakette war die letzte Prüfung 1998.",
        opts: [
            { 
                t: "Einstecken", 
                loot: "fire_ext", 
                next: "path_ext_loot", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Du wuchtest das schwere Ding in dein Inventar. Man weiß nie, wann man ein Feuer löschen (oder eine Tür einschlagen) muss.",
                d: ["Zuletzt geprüft 1998", "Hinter einem alten Monitor stand ein Feuerlöscher, geprüft 1998. Ich habe ihn mitgenommen. Er passt in keine Tasche, also trage ich ihn. Zwei Leute sind mir im Flur schon ausgewichen, einer hat nach dem Feuer gefragt."] 
            },
            { 
                t: "Kurzer Funktionstest", 
                next: "path_ext_trap", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du drückst den Hebel nur ganz kurz. Ein Zischen... und dann klemmt das Ventil. PFFFFFFT!",
                d: ["Nur ganz kurz", "Ich wollte nur sehen, ob der Feuerlöscher von 1998 noch geht. Er geht. Das Ventil klemmte, und dann ging er weiter, bis er leer war. Ich habe eine Stelle im Raum, die nicht weiß ist, sie hat meine Form."] 
            },
            { 
                t: "Vollständiges DIN-Audit durchführen", 
                next: "path_ext_audit", 
                m: 60, l: -30, a: 10, b: -20, 
                r: "Du holst Putzzeug, eine Lupe und das Prüfprotokoll. Du verbringst eine Stunde damit, Roststellen zu dokumentieren. Vorbildlich!",
                d: ["Eine Stunde Rost", "Eine Stunde lang einen Feuerlöscher geprüft, mit Lupe und Protokoll. Sieben Roststellen. Ich habe sie nummeriert. Nummer vier sieht aus wie Dänemark, das steht auch so da."] 
            }
        ]
    },
    {
        id: "srv_extinguisher_2a",
		char: "Egon",
        title: "Schwertransport",
        reqStory: "path_ext_loot",
        text: "Du schleppst den Feuerlöscher durch den Gang. Er wiegt gefühlt 20 Kilo und schlägt dir ständig gegen das Schienbein. Egon der Hausmeister sieht dich kritisch an.",
        opts: [
            { 
                t: "Ihn als Türstopper benutzen", 
                rep: { "Egon": -2 },
                rem: "fire_ext", 
                m: 5, l: 10, a: -5, b: 5, 
                r: "Du hast keine Lust mehr zu schleppen. Du stellst ihn vor die Serverraum-Tür. Jetzt bleibt sie offen und es wird kühler.",
                d: ["Türstopper", "Den schweren Feuerlöscher vor die Serverraumtür gestellt, ich wollte ihn nicht weitertragen. Jetzt steht sie offen. Es zieht angenehm. Drei Leute haben hereingesehen und 'Ach, hier ist das' gesagt."] 
            },
            { 
                t: "Bizeps-Curls mit dem Feuerlöscher machen", 
                rep: { "Egon": -5 },
                m: 20, l: -10, a: -20, b: 10, 
                r: "Du nutzt das Gewicht für ein spontanes Workout im Gang. Deine Arme brennen, dein Puls wird mit jeder Wiederholung ruhiger. Egon schüttelt nur den Kopf.",
                d: ["Zweimal zwölf", "Mit dem Feuerlöscher im Gang trainiert, zwei Sätze zu zwölf. Egon hat den Kopf geschüttelt. Beim letzten hat er dann doch mitgezählt. Meine Unterschrift sieht seitdem aus wie ein EKG."] 
            },
            { 
                t: "Sagen, dass du ihn zur Wartung bringst",
                rep: { "Egon": 5 }, 
                m: 10, l: -5, a: 5, b: -5, 
                r: "Egon nickt anerkennend. 'Guter Mann. Sicherheit ist kein Spielzeug.' Er lässt dich passieren.",
                d: ["Kein Spielzeug", "Egon wollte wissen, was ich mit dem Feuerlöscher mache, den ich {since} mitgenommen habe. Zur Wartung, habe ich gesagt. 'Guter Mann.' Jetzt muss ich ihn weitertragen, bis Egon nicht mehr zusieht. Er steht am Fenster."] 
            }
        ]
    },
    {
        id: "srv_extinguisher_2b",
        title: "Winter Wonderland",
        reqStory: "path_ext_trap",
        text: "Der 'kurze Test' von vorhin ist eskaliert. Der halbe Serverraum ist mit weißem Löschpulver bedeckt. Es sieht aus wie in 'Scarface', nur staubiger. Der Lüfter verteilt es überall hin.",
        opts: [
            { 
                t: "Alles selbst putzen", 
                m: 120, l: -50, a: 30, b: -10, 
                r: "Du kriechst zwei Stunden lang mit einem Lappen durch den Raum. Die Arme zittern, die Laune ist im Keller, und jede Minute davon ist ehrliche, unbezahlte Demut.",
                d: ["Zwei Stunden mit dem Lappen", "Der halbe Serverraum war weiß, weil ich {since} den Feuerlöscher probiert habe. Zwei Stunden Lappen. Das Pulver ist auch im Butterbrot. Ich habe danach noch Fußspuren auf dem Flur gefunden, sie führten zu mir."] 
            },
            { 
                t: "Flüchten und Tür abschließen", 
                m: 5, l: 10, a: -5, b: 30, 
                r: "Du rennst raus. 'Keine Ahnung, das muss eine Fehlfunktion der Anlage sein!' Hoffentlich glaubt man dir.",
                d: ["Fehlfunktion der Anlage", "Die Tür zum weißen Serverraum abgeschlossen und gesagt, die Anlage habe eine Fehlfunktion. Dr. Wichtig hat genickt und mir dabei auf die Schulter gesehen. Da lag noch Pulver, ungefähr zwei Zentimeter."] 
            },
            { 
                t: "Es als Kunst-Installation verkaufen", 
                m: 15, l: 5, a: 0, b: 15, 
                r: "Du klebst ein Schild 'VERGÄNGLICHKEIT' an das Rack. Der Chef kommt vorbei: 'Interessant. Aber machen Sie es weg.' Zeit verschwendet.",
                d: ["VERGÄNGLICHKEIT", "Nach dem Test mit dem Löscher war alles voll Pulver, und ich habe ein Schild an das Rack geklebt: 'VERGÄNGLICHKEIT'. Der Chef hat es lange betrachtet. 'Interessant. Aber machen Sie es weg.' Chantal hatte da schon ein Foto gemacht."] 
            }
        ]
    },
    {
        id: "srv_extinguisher_2c",
		char: "Dr. Wichtig",
        title: "Der Bürokrat",
        reqStory: "path_ext_audit",
        text: "Nach deinem einstündigen Audit kommt Dr. Wichtig vorbei. Er sieht deine Checklisten und Tabellen neben dem Feuerlöscher. Er wirkt überrascht.",
        opts: [
            { 
                t: "Überstunden dafür beantragen", 
				rep: { "Dr. Wichtig": -10 },
                m: 10, l: 0, a: 10, b: 20, 
                r: "'Überstunden? Fürs Staubwischen? Träumen Sie weiter.' Der positive Effekt ist verpufft.",
                d: ["Fürs Staubwischen?", "Überstunden beantragt, für das Prüfprotokoll eines Feuerlöschers. 'Fürs Staubwischen?' Dr. Wichtig hat es nicht einmal gelesen. Dabei hatte ich ein Inhaltsverzeichnis."] 
            },
            { 
                t: "Ihn bitten, das Protokoll zu signieren", 
				rep: { "Dr. Wichtig": -5 },
                m: 30, l: -10, a: 5, b: 0, 
                r: "Du zwingst ihn in eine 30-minütige Diskussion über Brandschutzverordnungen. Er unterschreibt, nur damit du aufhörst zu reden.",
                d: ["Damit ich aufhöre", "Eine halbe Stunde mit Dr. Wichtig über Brandschutz geredet, ich brauchte eine Unterschrift. Er hat unterschrieben, damit ich aufhöre. Danach fiel mir noch etwas zu Paragraf neun ein, da lief er schon."] 
            },
            { 
                t: "Bericht stolz präsentieren", 
				rep: { "Dr. Wichtig": 10 },
                m: 15, l: -5, a: -5, b: -15, 
                r: "'Das Gerät entspricht nicht der Norm DIN-1402.' Der Chef nickt. 'Müller, ich mag Ihre Gründlichkeit. Weitermachen.'",
                d: ["Nicht nach DIN-1402", "Dem Chef mein Protokoll über den Feuerlöscher gezeigt, das ich {since} geschrieben habe. Er möge meine Gründlichkeit. Er hat mit dem Finger auf Dänemark gezeigt und gefragt, was das ist. Rost, habe ich gesagt."] 
            }
        ]
    },
    {
        id: "srv_manual_1",
        title: "Tragendes Wissen",
        text: "Ein dickes, vergilbtes Buch klemmt unter einem wackeligen Tischbein: 'Windows 95 - Das Handbuch'. Es trägt die Last von drei Monitoren und einem Switch.",
        opts: [
            { 
                t: "Vor Ort darin blättern", 
                next: "path_man_study", 
                m: 30, l: 10, a: -10, b: 0, 
                r: "Du hockst dich auf den Boden und liest das Kapitel über 'IRQ-Konflikte'. Eine einfachere Zeit. Deine Beine sind eingeschlafen.",
                d: ["IRQ-Konflikte", "Auf dem Boden gesessen und in dem Buch gelesen, das ein Tischbein stützt. Windows 95. Das Kapitel über IRQ-Konflikte ist spannend, man muss nur den Kopf schief halten. Beim Aufstehen war das linke Bein nicht dabei."] 
            },
            { 
                t: "Rausziehen und einstecken", 
                loot: "manual", 
                next: "path_man_taken", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Mit einem Ruck ziehst du es raus. Der Tisch sackt 2cm ab. Der Monitor oben drauf schwankt bedrohlich. Aber hey: Antikes Wissen!",
                d: ["Zwei Zentimeter tiefer", "Das Windows-95-Handbuch unter dem Tischbein hervorgezogen und eingesteckt. Der Tisch ging zwei Zentimeter nach unten. Drei Monitore haben mir zugenickt. Ich bin sehr leise gegangen."] 
            },
            { 
                t: "Liegen lassen", 
                next: "path_man_leave", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Never touch a running system. Das gilt auch für Möbel. Du lässt die Statik intakt und das Buch verstauben.",
                d: ["Tragendes Buch", "Unter dem Tisch im Serverraum steckt ein Windows-95-Handbuch, damit er nicht wackelt. Ich habe es gelassen. Auf dem Rücken steht 'Band 1'. Ich habe dann noch geschaut, was unter den anderen Tischen steckt."] 
            }
        ]
    },
    {
        id: "srv_manual_2a",
        title: "Schieflage",
        reqStory: "path_man_taken",
        text: "Der Tisch ohne das Handbuch-Bein vibriert durch die Server-Lüfter so stark, dass der teure Core-Switch langsam Richtung Abgrund rutscht. Gleich fällt er.",
        opts: [
            { 
                t: "Pappe falten und drunterschieben", 
                m: 15, l: -10, a: 5, b: 0, 
                r: "Du bastelst aus einer Pizza-Schachtel einen Ersatz-Keil. Es hält nicht ganz so gut und sieht furchtbar aus, aber du darfst das Buch behalten.",
                d: ["Ein Keil aus Pizzakarton", "Der Tisch rutschte weg, weil mir {since} das Handbuch darunter gefiel. Ich habe einen Keil aus einer Pizzaschachtel gefaltet. Es riecht jetzt ein wenig nach Salami, wenn der Switch warm wird."] 
            },
            { 
                t: "Switch mit Tape festkleben", 
                req: "tape", 
                m: 5, l: 5, a: 0, b: -5, 
                r: "Wenn es sich bewegt und es sich nicht bewegen soll: Panzertape. Du klebst den Switch einfach an den Tisch. Problem gelöst.",
                d: ["An den Tisch geklebt", "Der große Switch war schon halb über der Kante, unter dem Tisch fehlt das Buch. Ich habe ihn mit Panzertape festgeklebt. Wenn man den Tisch jetzt anhebt, kommt das Netzwerk mit."] 
            },
            { 
                t: "Handbuch wieder drunterschieben", 
                rem: "manual", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du opferst das Wissen für die Sicherheit. Der Tisch steht wieder stabil. Dein Inventar ist leerer, dein Gewissen reiner.",
                d: ["Zurück unters Bein", "Das Windows-95-Handbuch wieder unter den Tisch geschoben, sonst wäre der Switch gefallen. Auf Seite 80 war ich gerade. Ich habe eine Ecke umgeknickt, falls der Tisch einmal wegkommt."] 
            }
        ]
    },
    {
        id: "srv_manual_2b",
        title: "5S-Audit",
        reqStory: "path_man_leave",
        text: "Ein 'Lean-Management-Berater' kriecht durch den Serverraum. Er zeigt auf das Handbuch unter dem Tischbein. 'Das ist kein definierter Lagerplatz für Dokumentation. Das muss weg.'",
        opts: [
            { 
                t: "Ihm erlauben, es zu entfernen", 
                m: 5, l: 10, a: 0, b: 0, 
                r: "Er zieht es triumphierend raus. Der Tisch kippt. Der Monitor fällt ihm auf den Fuß. Du lachst innerlich. Das Audit ist beendet.",
                d: ["Kein definierter Lagerplatz", "Ein Berater wollte das Buch unter dem Tischbein weghaben, es sei kein Lagerplatz. Nur zu, habe ich gesagt. Der Monitor fiel ihm auf den Fuß. Er hüpfte in einem Kreis, der war sehr regelmäßig."] 
            },
            { 
                t: "Ihn ignorieren", 
                m: 2, l: 5, a: 5, b: 10, 
                r: "Er schreibt 'Mangelhafte Ordnung' in seinen Bericht. Das gibt Ärger, aber wenigstens hast du nicht mit ihm geredet.",
                d: ["Mangelhafte Ordnung", "Ein Lean-Berater kroch durch den Serverraum und hat mir etwas über ein Buch unter einem Tisch erzählt. Ich habe nicht geantwortet. Er schrieb 'Mangelhafte Ordnung'. Dann wollte er aufstehen und hat den Tisch vergessen."] 
            },
            { 
                t: "Erklären, dass es ein Lastverteiler ist", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "Du schwafelst was von 'Schwingungsdämpfung nach DIN-Norm'. Der Berater macht sich Notizen. 'Kreative Lösung.' Er klebt einen 'Geprüft'-Aufkleber auf das Buch.",
                d: ["Geprüft", "Das Buch unter dem Tisch dämpft Schwingungen, habe ich dem Berater erklärt, nach DIN. Er hat mitgeschrieben und einen Aufkleber daraufgemacht: 'Geprüft'. Es ist das erste Ding im Serverraum, das einen hat."] 
            }
        ]
    },
    {
        id: "srv_manual_2c",
		char: "Dr. Wichtig",
        title: "Legacy-Support",
        reqStory: "path_man_study",
        text: "Der Chef schaut vorbei. 'Müller! Wir haben noch einen 486er im Keller, der die Türsteuerung regelt. Er verlangt eine IRQ-Zuweisung für die Soundkarte. Wissen Sie zufällig, was das ist?'",
        opts: [
            { 
                t: "'Kaufen Sie einfach was Neues.'", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "'Kein Budget!', blafft er zurück. Chance vertan, zu glänzen.",
                d: ["Kein Budget", "Der alte 486er im Keller wollte einen IRQ, und der Chef kam damit zu mir. Kaufen Sie was Neues, habe ich gesagt. 'Kein Budget!' Ich hatte das Kapitel {since} gelesen. Auf der Treppe fiel es mir Wort für Wort ein."] 
            },
            { 
                t: "Sofort die Lösung nennen", 
				rep: { "Dr. Wichtig": 10 },
                m: 5, l: -5, a: 10, b: -10, 
                r: "'IRQ 5, DMA 1, Adresse 220.' Du hast es gerade gelesen. Der Chef schaut dich an, als hätte er versehentlich einen Propheten eingestellt. 'Müller, Sie sind ein Genie.' Von diesem Moment wirst du noch Monate zehren.",
                d: ["IRQ 5, DMA 1, Adresse 220", "Der Chef fragte nach einem IRQ für den 486er im Keller, und ich wusste es. 5, 1, 220. Er sah mich an, als hätte ich Wasser in etwas verwandelt. Unten im Keller hat danach etwas 'Ta-daa' gespielt."] 
            },
            { 
                t: "So tun, als müsstest du recherchieren", 
				rep: { "Dr. Wichtig": 5 },
                m: 60, l: 20, a: -20, b: -5, 
                r: "Du weißt es zwar, aber du sagst: 'Das ist hochkomplex. Dauert 2 Stunden.' Du gehst entspannt Kaffee trinken. Der Chef wartet ehrfürchtig.",
                d: ["Hochkomplex", "Ich wusste sofort, welchen IRQ der alte Rechner im Keller braucht. Das ist hochkomplex, habe ich zum Chef gesagt, zwei Stunden. Er hat mir selbst die Tür zur Teeküche aufgehalten und geflüstert."] 
            }
        ]
    },
    {
        id: "srv_rat_1",
        title: "Das seltsame Geräusch",
        text: "Aus Rack 4 kommt ein kratzendes Geräusch. Es klingt nicht wie ein Lüfter. Eher wie... scharfe Zähne auf teurem Glasfaserkabel. Etwas Lebendiges nistet sich in der Firewall ein.",
        opts: [
            { 
                t: "Donut als Köder", 
                req: "donut", 
                next: "path_rat_feed", 
                m: 10, l: 5, a: -10, b: 0, 
                r: "Du brichst ein Stück ab und legst es vor den Kabelschacht. Ein Schatten huscht heraus, schnappt den Köder und verschwindet lautlos. Ruhe.",
                d: ["Ein Schatten in Rack 4", "In Rack 4 kratzte etwas, und ich habe ein Stück Donut davorgelegt. Ein Schatten kam heraus und war wieder weg, das Stück auch. Den Rest habe ich selbst gegessen. Wir haben beide nichts gesagt."] 
            },
            { 
                t: "Kammerjäger rufen", 
                next: "path_rat_call", 
                m: 15, l: 5, a: 0, b: 5, 
                r: "Du erstellst ein Ticket beim Gebäudemanagement. Priorität: Hoch. Status: 'In Bearbeitung'. Du hast deine Pflicht getan und gehst.",
                d: ["Priorität: Hoch", "Ein Ticket geschrieben, weil in Rack 4 etwas nagt. 'Nagetier, vermutlich lebend.' Status: In Bearbeitung. Es nagte weiter, während ich tippte, ungefähr im gleichen Tempo."] 
            },
            { 
                t: "Dagegen treten", 
                next: "path_rat_kick", 
                m: 5, l: 0, a: 10, b: 5, 
                r: "BAM! Du trittst fest gegen das Blech. Es quiekt panisch, dann ist absolute Stille. Du wartest kurz... nichts mehr. Problem pragmatisch gelöst.",
                d: ["Gegen das Blech", "Aus Rack 4 kam ein Kratzen, und ich habe dagegengetreten. Es quiekte. Dann war es ganz still, auch der Lüfter. Ich habe noch eine Minute gewartet und 'Hallo?' gesagt."] 
            }
        ]
    },
    {
        id: "srv_rat_2a",
        title: "Kollateralschaden",
        reqStory: "path_rat_kick",
        text: "Dein Monitoring-Dashboard leuchtet rot wie ein Weihnachtsbaum. Der Uplink in Rack 4 ist tot. Offenbar hat dein Tritt vorhin nicht nur die Ratte vertrieben, sondern auch etwas gelöst.",
        opts: [
            { 
                t: "Flicken mit Tape", 
                req: "tape", 
                m: 10, l: 0, a: 5, b: 5, 
                r: "Du fummelst die Adern zusammen und isolierst sie. 'Temporary Fix' nennst du das. Halten wird es. Eine Weile. Vermutlich.",
                d: ["Temporary Fix", "Rack 4 war tot, wohl von meinem Tritt {since}. Ich habe die Adern zusammengefummelt und Tape darum gewickelt. In die Doku habe ich 'Temporary Fix' geschrieben. Darüber stand schon zweimal 'Temporary Fix', von meinem Vorgänger."] 
            },
            { 
                t: "Es auf 'Sonnenwinde' schieben", 
                m: 2, l: 10, a: -5, b: 20, 
                r: "Du schickst eine Rundmail: 'Atmosphärische Störungen'. Die Leute glauben alles, solange es technisch klingt. Du machst nichts.",
                d: ["Atmosphärische Störungen", "Sonnenwinde, habe ich geschrieben, an alle, weil Rack 4 nicht mehr geht. Ich hatte dagegengetreten. Drei Kollegen haben sich für die Warnung bedankt. Einer hat seinen Laptop vom Fenster weggestellt."] 
            },
            { 
                t: "Kabel tauschen", 
                req: "cable", 
                m: 15, l: -5, a: -5, b: -10, 
                r: "Du findest das durchtrennte Kabel (Bissspuren oder Riss?). Egal. Du steckst ein neues Patchkabel. Link ist da. Niemand hat was gesehen.",
                d: ["Bissspuren oder Riss?", "In Rack 4 das Kabel getauscht, es war durch. Ob von der Ratte oder von meinem Schuh, sieht man nicht. Ich habe das alte Stück in die Schublade gelegt, zu den anderen Fragen."] 
            }
        ]
    },
    {
        id: "srv_rat_2b",
        title: "Ein neuer Freund",
        reqStory: "path_rat_feed",
        text: "Du gehst nochmal an Rack 4 vorbei. Da sitzt sie wieder. Die Ratte, die du gefüttert hast. Sie wirkt satt und entspannt. Sie hat sogar eine tote Kakerlake für dich 'gefangen'.",
        opts: [
            { 
                t: "Als 'Junior Admin' behalten", 
                m: 5, l: 10, a: -10, b: 0, 
                r: "Du nennst sie 'Splinter'. Sie wohnt jetzt hinter dem Patchpanel. Das effektivste Anti-Bug-System der Firma.",
                d: ["Splinter", "Die Ratte aus Rack 4 hat mir eine Kakerlake mitgebracht, weil ich sie {since} gefüttert habe. Ich habe sie 'Splinter' genannt. Sie wohnt hinter dem Patchpanel. Im Organigramm ist unter mir noch ein Kästchen frei."] 
            },
            { 
                t: "Hausmeister rufen",
                rep: { "Egon": 2 }, 
                m: 10, l: 0, a: 0, b: 0, 
                r: "Doch lieber keine Haustiere. Egon kommt und kümmert sich 'diskret' darum. Du guckst weg.",
                d: ["Diskret", "Egon hat sich um die Ratte aus Rack 4 gekümmert, diskret, sagte er. Ich habe weggesehen. Später ging er mit einem Schuhkarton über den Hof. Der Karton hatte Luftlöcher und oben ein Stück Käse, glaube ich."] 
            }
        ]
    },
    {
        id: "srv_rat_2c",
        title: "Ticket geschlossen",
        reqStory: "path_rat_call",
        text: "Eine E-Mail ploppt auf: 'Ticket #492 (Nagetier) geschlossen. Grund: Kein Zugangsschlüssel.' Zeitgleich fällt das Internet aus. Die Ratte hatte viel Zeit zum Kauen.",
        opts: [
            { 
                t: "Den Provider beschuldigen", 
                m: 5, l: 5, a: -5, b: 15, 
                r: "'Telekom-Bagger hat Leitung gekappt.' Der Klassiker. Alle nicken verständnisvoll und gehen früher heim. Du bist fein raus.",
                d: ["Telekom-Bagger", "Das Internet war weg, und das Ticket wegen der Ratte ist geschlossen: 'Kein Zugangsschlüssel'. Ein Bagger, habe ich gesagt. Alle gingen früher nach Hause. Vom Fenster aus sah ich zwei Kollegen nach dem Bagger suchen."] 
            },
            { 
                t: "Panik-Reparatur", 
				rep: { "Dr. Wichtig": -2 },
                m: 30, l: -20, a: 20, b: -10, 
                r: "Du musst den ganzen Kabelstrang neu verlegen, während der Chef dir im Nacken atmet. Hättest du es mal gleich selbst gemacht.",
                d: ["Der ganze Strang", "Den Kabelstrang in Rack 4 neu verlegt, die Ratte hatte Zeit gehabt. Mein Ticket war zu, ohne dass einer da gewesen wäre. Der Chef stand hinter mir und atmete. Zwischendurch hat er mich gefragt, was der kleine Haufen ist."] 
            }
        ]
    },
    {
        id: "srv_cold_1",
        title: "Die Kälte-Falle",
        text: "Jemand hat die Klimaanlage auf 16 Grad gestellt und den Türgriff von innen abgebrochen. Du bist eingesperrt und frierst!",
        opts: [
            { 
                t: "An den Servern wärmen", 
                m: 90, l: 20, a: 10, b: 0, 
                r: "Du hast dich hinter die Abluft der CPU gekuschelt und geschlafen, bis zufällig jemand die Tür von außen geöffnet hat. Gemütlich.",
                d: ["Hinter der Abluft", "Im Serverraum eingeschlossen, 16 Grad, der Griff war ab. Ich habe mich hinter die Abluft gelegt und geschlafen. Irgendwann machte jemand die Tür auf. Er sagte 'Entschuldigung' und machte sie fast wieder zu."] 
            },
            { 
                t: "Mit Hammer Tür einschlagen", 
                req: "hammer",
                next: "path_cold_break", 
                m: 15, l: -5, a: -10, b: 20, 
                r: "BÄM! Tür offen. Du fühlst dich wie Thor. Holzsplitter liegen überall. Der Chef wird Fragen zum Türblatt haben, aber du bist frei.",
                d: ["Wie Thor", "Die Tür vom Serverraum war zu, der Griff abgebrochen, es waren 16 Grad. Ich hatte einen Hammer. Jetzt ist ein Loch da, durch das man durchgehen kann. Im Pullover stecken noch Splitter, vorn und erstaunlicherweise hinten."] 
            },
            { 
                t: "Handy nutzen & Hilfe rufen", 
                next: "path_cold_call", 
                m: 60, l: 0, a: 20, b: -10, 
                r: "Du musstest den Hausmeister anrufen. Er hat 45 Minuten gebraucht, um den Ersatzschlüssel zu finden. Du bist jetzt ein Eisblock.",
                d: ["45 Minuten", "Eingesperrt im Serverraum bei 16 Grad und Egon angerufen. 45 Minuten hat er den Schlüssel gesucht. Ich habe durch die Tür mit ihm geredet, bis die Lippen nicht mehr mitmachten. Er hat dann allein weitererzählt."] 
            }
        ]
    },
    {
        id: "srv_cold_2a",
        title: "Der Schreiner",
        reqStory: "path_cold_break",
        text: "Ein externer Schreiner steht kopfschüttelnd vor der Serverraum-Tür, die vorhin 'jemand' (du) mit Gewalt geöffnet hat. Er flucht über die Splitter.",
        opts: [
            { 
                t: "Helfen, die Späne aufzufegen", 
                m: 15, l: -5, a: 5, b: 0, 
                r: "Das schlechte Gewissen plagt dich. Du hilfst ihm beim Aufräumen. Er brummt: 'Wenigstens einer, der anpackt.'",
                d: ["Einer, der anpackt", "Ein Schreiner hat die Serverraumtür repariert, und ich habe ihm die Splitter zusammengefegt. 'Wenigstens einer, der anpackt.' Er hat auf den Unbekannten mit dem Hammer geschimpft. Ich habe an den richtigen Stellen genickt."] 
            },
            { 
                t: "Ihm Panzertape anbieten", 
                req: "tape", 
                m: 5, l: 5, a: 0, b: -5, 
                r: "'Damit kriegen Sie das wieder hin, Meister.' Er starrt dich böse an. 'Das ist Echtholzfurnier, kein Karton!' Er lehnt dankend ab.",
                d: ["Echtholzfurnier", "Dem Schreiner Panzertape für die Tür angeboten, die ich {since} eingeschlagen habe. 'Das ist Echtholzfurnier!' Er hat die Hand auf das Holz gelegt, als müsste er es beruhigen."] 
            },
            { 
                t: "Behaupten, es war die Feuerwehr", 
                m: 5, l: 0, a: -5, b: 10, 
                r: "'Gefahr im Verzug, wissen Sie.' Der Schreiner nickt verständnisvoll. 'Ach so. Ja, die Jungs sind grob.' Dein Geheimnis ist sicher.",
                d: ["Die Jungs sind grob", "Das Loch in der Serverraumtür war die Feuerwehr, habe ich dem Schreiner gesagt. Er kennt das. Die Jungs seien grob. Er hat mir eine halbe Stunde von einer Tür in Bad Salzuflen erzählt, da waren es auch sie."] 
            }
        ]
    },
    {
        id: "srv_cold_2b",
		char: "Egon",
        title: "Schloss-Austausch",
        reqStory: "path_cold_call",
        text: "Egon, der Hausmeister, kniet vor der Serverraum-Tür und montiert ein neues Schloss. Er sieht dich kommen. 'Na, wieder aufgetaut? Ich bau jetzt eins ein, das man auch von innen aufkriegt.'",
        opts: [
            { 
                t: "Über Schließzylinder fachsimpeln", 
                rep: { "Egon": -5 },
                m: 5, l: 5, a: 5, b: -5, 
                r: "'Ist das auch ein Zylinder nach DIN 18252?' Egon verdreht die Augen. 'Lass mich einfach arbeiten.' Du nervst ihn.",
                d: ["DIN 18252", "Egon baute ein Schloss ein, das auch von innen aufgeht, damit ich nicht noch einmal festfriere. Ob der Zylinder DIN 18252 hat, wollte ich wissen. 'Lass mich einfach arbeiten.' Er hat dann nachgesehen. Er hat sie."] 
            },
            { 
                t: "Schnell vorbei schleichen", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Bloß kein Augenkontakt. Die Peinlichkeit von vorhin sitzt noch tief. Du huschst in den Serverraum.",
                d: ["Vorbeigeschlichen", "An Egon vorbeigeschlichen, er kniete vor der Tür, hinter der ich {since} eingefroren war. Ich wollte nicht darüber reden. Dann war ich drinnen, und er schraubte, und ich konnte wieder nicht hinaus."] 
            },
            { 
                t: "Ihm einen Tee bringen",
                rep: { "Egon": 10 }, 
                m: 10, l: 0, a: -5, b: 5, 
                r: "Du holst ihm einen Tee aus dem Automaten. 'Danke Jung.' Er wirkt versöhnt. Kleine Geschenke erhalten die Freundschaft (und schnelle Rettung).",
                d: ["Ein Tee für Egon", "Egon hat mich aus dem kalten Serverraum geholt und baut jetzt ein neues Schloss ein. Ich habe ihm einen Tee gebracht. 'Danke, Jung.' Er hat den Zylinder zweimal für mich auf- und zugeschlossen, von innen."] 
            }
        ]
    },
    {
        id: "srv_red_1",
        title: "Die rote Flüssigkeit",
        text: "Unter Rack 7 bildet sich eine Pfütze. Sie ist tiefrot und klebrig. Es riecht süßlich. Ist das... Blut? Hydrauliköl? Oder Sirup? Über dir verläuft eigentlich keine Leitung.",
        opts: [
            { 
                t: "Einfach aufwischen & ignorieren", 
                m: 15, l: 10, a: 0, b: -5, 
                r: "Du wischst die Pfütze mit Taschentüchern weg. Was man nicht weiß, macht einen nicht heiß. Der Boden klebt zwar noch etwas, aber es sieht sauber aus.",
                d: ["Rot und klebrig", "Unter Rack 7 war eine Pfütze, dunkelrot und süß. Ich habe sie weggewischt und nicht gefragt. Meine Schuhe machen seitdem ein Geräusch, bei jedem Schritt. Links ist es lauter."] 
            },
            { 
                t: "Todesmutig den Finger reinstecken & probieren", 
                next: "path_red_taste", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Es ist... Kirsch-Slushie?! Jemand hat hier eine illegale Slushie-Maschine versteckt. Du zapfst dir heimlich einen Becher ab und gehst zufrieden weiter.",
                d: ["Kirsche", "Den Finger in eine rote Pfütze unter Rack 7 gesteckt und probiert. Kirsche. Dahinter steht eine Slushie-Maschine, sie ist am unterbrechungsfreien Strom. Ich habe mir einen Becher genommen. Meine Zunge ist rot, ich rede heute wenig."] 
            },
            { 
                t: "Panisch den Großalarm auslösen", 
                next: "path_red_alarm", 
                m: 10, l: -5, a: 10, b: 5, 
                r: "Du drückst den Notfallknopf. Sirenen heulen los. 'BIOHAZARD!' Du rennst raus und lässt die Feuerwehr den Rest machen. Erstmal Sicherheit.",
                d: ["BIOHAZARD", "Unter Rack 7 war es rot und klebrig, und ich habe den Notfallknopf gedrückt. Sirenen, das ganze Haus auf dem Parkplatz. Ein Feuerwehrmann kam in einem Anzug heraus und hielt den Daumen hoch. Ich weiß nicht, wofür."] 
            }
        ]
    },
    {
        id: "srv_red_2a",
        title: "Das große Krabbeln",
        reqStory: "path_red_taste",
        text: "Du hörst ein Knistern aus Rack 7, wo du vorhin den Slushie gefunden hast. Tausende Ameisen wurden von den klebrigen Resten angelockt und bauen ein Nest im 10.000€ Switch.",
        opts: [
            { 
                t: "Alles ausbauen & einzeln reinigen", 
                m: 60, l: -25, a: 15, b: -5, 
                r: "Eine Stunde lang pinselst du tote Ameisen von Platinen. Es ist eklig, aber du rettest die Hardware. Niemand erfährt von dem Vorfall. Saubere Arbeit.",
                d: ["Mit dem Pinsel", "Eine Stunde lang Ameisen von einer Platine gepinselt, sie waren wegen des Slushies in Rack 7. Es weiß keiner davon. Die letzte trug noch etwas Rotes. Ich habe sie auf die Fensterbank gesetzt."] 
            },
            { 
                t: "Den Azubi Kevin rufen", 
                rep: { "Kevin": -10, "Dr. Wichtig": -10 },
                m: 10, l: 10, a: -15, b: 20, 
                r: "Kevin sieht die Ameisen und schreit. Der Chef kommt dazu. Du bekommst einen Einlauf wegen 'mangelnder Aufsicht', aber Kevin muss putzen.",
                d: ["Mangelnde Aufsicht", "In Rack 7 bauen Ameisen ein Nest, und ich habe Kevin geholt. Er hat geschrien. Dann kam der Chef, und es ging um mangelnde Aufsicht. Kevin putzt jetzt und singt dabei, damit sie wegbleiben."] 
            },
            { 
                t: "Zum Insektenspray greifen", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "Du sprühst, bis der Nebel steht. Die Ameisen sind tot. Der Lüfter des Switches verklebt zwar etwas, aber es läuft noch. Du verschwindest, bevor jemand nach dem Geruch fragt.",
                d: ["Bis der Nebel stand", "Tausend Ameisen saßen im Switch, da hatte es {since} nach Kirsche geschmeckt. Ich habe gesprüht. Es klebt nun anders als vorher. Auf der Dose steht, man soll danach lüften, und der Raum hat kein Fenster."] 
            }
        ]
    },
    {
        id: "srv_red_2b",
		char: "Dr. Wichtig",
        title: "Manöverkritik",
        reqStory: "path_red_alarm",
        text: "Der Chef zitiert dich ins Büro. Der 'biologische Gefahrstoff', wegen dem die Feuerwehr kam, war nur ausgelaufene Kühlflüssigkeit mit Farbstoff. Er sieht nicht glücklich aus.",
        opts: [
            { 
                t: "Bestechungs-Donut anbieten", 
                rem: "donut",
				rep: { "Dr. Wichtig": 5 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du schiebst ihm den Donut hin. 'Nervennahrung?' Er beißt rein, kaut und grummelt: 'Verschwinden Sie an die Arbeit.' Bestechung funktioniert immer.",
                d: ["Nervennahrung", "Der Gefahrstoff, wegen dem ich {since} die Feuerwehr gerufen habe, war gefärbtes Kühlwasser. Ich habe dem Chef einen Donut hingeschoben. Er hat kauend weitergeschimpft. Mit Glasur an der Lippe klingt es weniger schlimm."] 
            },
            { 
                t: "Auf Sicherheitsprotokolle pochen", 
				rep: { "Dr. Wichtig": -5 },
                m: 10, l: 0, a: -5, b: 10, 
                r: "'Vorsicht ist besser als Nachsicht, Chef!' Er massiert sich die Schläfen. 'Ja, schon... aber nächstes Mal erst riechen, dann drücken.' Du kommst davon.",
                d: ["Erst riechen, dann drücken", "Wegen einer roten Pfütze war die Feuerwehr da, und ich habe dem Chef die Sicherheitsprotokolle zitiert. Er hat sich die Schläfen massiert. Nächstes Mal erst riechen. Er hat es mir vorgemacht, mit seiner Kaffeetasse."] 
            },
            { 
                t: "Kleinlaut entschuldigen", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 5, b: -10, 
                r: "'Es tut mir leid.' Der Chef seufzt. 'Der Einsatz kostet uns 500 Euro. Das geht von Ihrem Budget für Weihnachtsdeko ab.' Autsch.",
                d: ["Die Weihnachtsdeko", "Mich beim Chef entschuldigt, das Rote unter Rack 7 war nur Kühlmittel. Fünfhundert Euro kostet der Einsatz, die gehen vom Geld für die Weihnachtsdeko ab. Es waren fünfhundertzwanzig. Ich suche etwas für zwanzig Euro mit Lämpchen."] 
            }
        ]
    },
    {
        id: "srv_illegal_1",
        title: "Das illegale Datencenter",
        text: "Du lehnst dich gegen ein Regal und plötzlich schwingt eine falsche Wand auf. Dahinter: Ein versteckter Serverraum! Auf den Bildschirmen flackern... nun ja, sehr 'eindeutige' Erwachsenenfilme. Die Admin-Konsole ist eingeloggt: Es gehört dem Vize-Chef.",
        opts: [
            { 
                t: "Klappe halten & Hardware mitnutzen", 
                next: "path_illegal_share", 
                m: 5, l: 20, a: -10, b: 20, 
                r: "Du installierst heimlich deinen privaten Minecraft-Server und einen Bitcoin-Miner auf der Hardware. Gratis Strom, High-Speed-Leitung und der Vize-Chef kann dich schlecht verpfeifen.",
                d: ["Eine Wand, die aufgeht", "Hinter einem Regal im Serverraum ist noch ein Raum, da laufen Filme, und er gehört dem Vize-Chef. Ich habe die Klappe gehalten und meinen Minecraft-Server dazugestellt. Es ist genug Platz. Er hat sogar ein Sofa."] 
            },
            { 
                t: "Beweise sichern & Vize-Chef erpressen", 
                req: "secret_list",
                next: "path_illegal_blackmail", 
                m: 10, l: 30, a: 0, b: -30, 
                r: "Du machst Fotos und wedelst mit der Schwarzen Liste aus deiner Tasche. 'Ich weiß alles.' Das ist der Jackpot. Du schließt die Tür leise wieder.",
                d: ["Ich weiß alles", "Der Vize-Chef betreibt hinter einer falschen Wand einen Raum voller Filme für Erwachsene. Ich habe Fotos gemacht. Auf dreien ist mein Daumen. Das vierte ist sehr scharf, in jeder Hinsicht."] 
            },
            { 
                t: "Sofort den Stecker ziehen", 
                next: "path_illegal_shutdown", 
                m: 20, l: -10, a: 10, b: 50, 
                r: "Du zögerst nicht. KLACK. Die Sicherung fliegt raus. Die Bildschirme werden schwarz. Die Lüfter sterben ab. Totale Stille im Raum.",
                d: ["KLACK", "Ein Regal ging auf, dahinter lief auf zwölf Bildschirmen etwas, das nichts mit uns zu tun hat. Ich habe die Sicherung gezogen. Dann war es dunkel, und ich musste mich an der Wand zurücktasten, die ja eine Tür ist."] 
            }
        ]
    },
    {
        id: "srv_illegal_2a",
        title: "Das Beraterhonorar",
        reqStory: "path_illegal_blackmail",
        text: "Der Vize-Chef fängt dich am Kaffeeautomaten ab. Er schwitzt stark. 'Müller... wegen der... Sache im Serverraum. Geben Sie mir die Liste, und wir werden uns einig.'",
        opts: [
            { 
                t: "Geld verlangen", 
                rem: "secret_list",
                m: 5, l: 10, a: -20, b: -20, 
                r: "Er reißt dir die Liste aus der Hand und steckt dir einen dicken Umschlag zu. 'Spesenabrechnung. Monatlich. Schweigen wir nie wieder darüber.'",
                d: ["Spesen, monatlich", "Der Vize-Chef hat mir einen Umschlag gegeben und die Liste mitgenommen, damit ich seinen Raum vergesse. Es sind 'Spesen'. Er hat mir dabei fest die Hand gedrückt, seine war sehr nass. Ich habe ihn im Auto gezählt."] 
            },
            { 
                t: "Home-Office fordern", 
                rem: "secret_list",
                m: 5, l: 20, a: -15, b: -10, 
                r: "'Drei Tage die Woche?' Er nickt hastig, greift sich die Liste und schreddert sie sofort. 'Genehmigt. Ab sofort.' Er wirkt erleichtert. Du auch.",
                d: ["Drei Tage die Woche", "Vom Vize-Chef drei Tage Home-Office verlangt, wegen dessen, was ich {since} hinter dem Regal gesehen habe. Genehmigt, ab sofort. Er hat die Liste in den Schredder gesteckt und ihn dann noch einmal rückwärts laufen lassen."] 
            },
            { 
                t: "Ihn zappeln lassen", 
                m: 2, l: 5, a: -5, b: 10, 
                r: "Du tippst dir nur an die Brusttasche, wo die Liste steckt, und zwinkerst. Die pure Panik in seinen Augen ist unbezahlbar. Er wird dir ab jetzt jeden Wunsch erfüllen.",
                d: ["An die Brusttasche getippt", "Dem Vize-Chef nur zugezwinkert und an die Tasche getippt, in der die Liste steckt. Er schwitzte durch das Jackett. Mittags stand ein Obstkorb an meinem Platz, ohne Karte. Die Ananas hatte er noch einmal extra eingewickelt."] 
            }
        ]
    },
    {
        id: "srv_illegal_2b",
        title: "Der Wutanfall",
        reqStory: "path_illegal_shutdown",
        text: "Es dauert eine Weile, bis es jemandem auffällt. Dann aber stürmt der Vize-Chef hochrot in den Serverraum. 'WER WAR DAS?! Mein... äh... kritisches Backup-System ist offline! Wissen Sie, wie viel Traffic wir verlieren?!'",
        opts: [
            { 
                t: "Ahnungslosigkeit heucheln", 
                m: 5, l: 5, a: 5, b: 5, 
                r: "'Stromschwankung, Chef. Die Leitungen sind alt.' Er tobt, kann aber nichts beweisen. Er traut sich nicht, den Server wieder einzuschalten, solange du da bist.",
                d: ["Stromschwankung", "Der geheime Raum vom Vize-Chef ist aus, seit ich {since} die Sicherung gezogen habe. Er tobte, sein 'kritisches Backup'. Stromschwankung, habe ich gesagt. Er wollte wieder einschalten und sah zu mir, und ich bin stehen geblieben."] 
            },
            { 
                t: "'Es war ein Sicherheitsrisiko.'", 
                m: 5, l: 0, a: 10, b: 20, 
                r: "Du starrst ihm direkt in die Augen. 'Zu viele offene Ports. Ich habe die Firma geschützt.' Er versteht die Drohung, schluckt schwer und geht wortlos.",
                d: ["Zu viele offene Ports", "Es war ein Sicherheitsrisiko, habe ich dem Vize-Chef gesagt und ihm in die Augen gesehen. Er schluckte. Man konnte es hören. Dann bedankte er sich für meine Wachsamkeit und ging gegen das Regal statt durch die Tür."] 
            },
            { 
                t: "Ihn auslachen", 
                m: 2, l: 5, a: -10, b: 10, 
                r: "Du kannst es dir nicht verkneifen. 'Kritisches Backup? Sah eher aus wie Backside-Sluts 9.' Er wird bleich und rennt raus. Das gibt Krieg.",
                d: ["Kritisches Backup", "Den Vize-Chef ausgelacht, sein 'Backup' hinter dem Regal hatte einen Titel mit einer Neun am Ende. Den habe ich laut gesagt. Er wurde erst rot und dann weiß. Seit heute bin ich in zwei Verteilern weniger."] 
            }
        ]
    },
    {
        id: "srv_illegal_2c",
        title: "Bandbreiten-Krieg",
        reqStory: "path_illegal_share",
        text: "Du merkst, dass dein Bitcoin-Miner langsamer wird. Der Vize-Chef streamt wohl gerade wieder 4K-Inhalte auf dem versteckten Server. Die Lüfter heulen wie Düsentriebwerke.",
        opts: [
            { 
                t: "Alles übertakten", 
                m: 5, l: -5, a: 10, b: -10, 
                r: "Du drehst die Spannung hoch. Es riecht verschmort, aber beide Prozesse laufen flüssig. Hoffentlich brennt das Gebäude nicht ab.",
                d: ["Übertaktet", "Der Vize-Chef schaut in 4K, und mein Miner wird langsam, wir teilen uns den Raum hinter dem Regal. Ich habe alles hochgedreht. Jetzt laufen wir beide flüssig. Die Wand ist so warm, dass davor zwei Leute Pause machen."] 
            },
            { 
                t: "Seine Prozesse drosseln", 
                m: 10, l: -10, a: -15, b: 10,
                r: "Du priorisierst deinen Traffic im Router per QoS. Sein Stream buffert jetzt alle 3 Sekunden. Irgendwo im Büro hörst du einen frustrierten Schrei. Herrlich.",
                d: ["Alle drei Sekunden", "Im geheimen Raum die Leitung vom Vize-Chef gedrosselt, sein Film hält jetzt alle drei Sekunden an. Oben im zweiten Stock hat jemand geschrien. Eine Minute später noch einmal. Ich habe auf die Uhr gesehen, es passt."] 
            },
            { 
                t: "Waffenstillstand per Chat", 
                m: 5, l: 5, a: -5, b: -5, 
                r: "Du öffnest `notepad.exe` auf dem Server und schreibst: '50/50 Ressourcenteilung?'. Er antwortet: 'Deal. Aber lösch den Verlauf.' Ehre unter Dieben.",
                d: ["50/50", "Dem Vize-Chef auf seinem heimlichen Server einen Text hinterlassen, ob wir teilen wollen. 'Deal. Aber lösch den Verlauf.' Er hat ein Smiley dazugesetzt und wieder gelöscht, man konnte dabei zusehen."] 
            }
        ]
    },
    {
        id: "srv_raccoon_1",
        title: "Der maskierte Bandit",
        text: "Die Tür steht offen. Ein fetter Waschbär sitzt auf dem Haupt-Switch und nagt genüsslich an einem gelben Glasfaserkabel. Er sieht dich an, faucht und macht keine Anstalten zu gehen.",
        opts: [
            { 
                t: "Den Donut als Bestechung opfern", 
                rem: "donut",
                next: "path_raccoon_bribe", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "Du wirfst den Donut in den Flur. Der Waschbär riecht das Fett, lässt das Kabel los und watschelt dem Gebäck hinterher. Du schließt schnell die Tür.",
                d: ["Dem Gebäck hinterher", "Auf dem Switch saß ein Waschbär und kaute am Glasfaserkabel. Ich habe meinen Donut in den Flur geworfen. Er ging hinterher, ohne Eile. An der Ecke hat er sich umgedreht und mich angesehen, als wüsste er jetzt, wo ich wohne."] 
            },
            { 
                t: "Tür zu, Augen zu, hoffen", 
                next: "path_raccoon_ignore", 
                m: 2, l: 20, a: 0, b: 5, 
                r: "Du ziehst die Tür leise zu und schließt ab. 'Nicht mein Problem. Soll sich die Nachtschicht drum kümmern.' Du gehst pfeifend weg.",
                d: ["Soll die Nachtschicht", "Im Serverraum sitzt ein Waschbär, und ich habe die Tür von außen abgeschlossen. Wir haben keine Nachtschicht. Er hat innen einmal die Klinke gedrückt, das hätte ich nicht erwartet."] 
            },
            { 
                t: "Mit dem Hammer Dominanz zeigen", 
                req: "hammer",
                next: "path_raccoon_fight", 
                m: 10, l: -10, a: 20, b: 10, 
                r: "Du holst zum Schlag aus! 'Verschwinde, du Müllpanda!' Der Waschbär macht einen Matrix-Dodge. KLONG. Dein Hammer trifft mit voller Wucht das Rack. Der Waschbär flieht lachend.",
                d: ["Matrix", "Mit dem Hammer nach einem Waschbären geschlagen, der auf dem Switch saß. Er bog sich zur Seite. Ich habe Rack 2 getroffen. Es hat lange nachgeklungen, und er ging erst, als der Ton vorbei war."] 
            }
        ]
    },
    {
        id: "srv_raccoon_2a",
        title: "Inventur-Schaden",
        reqStory: "path_raccoon_fight",
        text: "Der IT-Leiter steht vor Rack 2. Da ist eine riesige Delle im Metall, genau auf Höhe eines Hammers. Er sieht dich fragend an. 'Sagen Sie mal... haben wir hier Poltergeister?'",
        opts: [
            { 
                t: "'Das war der Waschbär!'", 
                m: 5, l: 0, a: 5, b: 10, 
                r: "'Ein Waschbär mit übermenschlichen Kräften!' Der Leiter schüttelt den Kopf. 'Müller, nehmen Sie weniger von Ihren Medikamenten.' Er glaubt dir kein Wort.",
                d: ["Übermenschliche Kräfte", "In Rack 2 ist eine Delle in der Form meines Hammers. Das war der Waschbär, habe ich gesagt. Ich solle weniger von meinen Medikamenten nehmen. Er maß die Höhe nach und stellte sich dann neben mich."] 
            },
            { 
                t: "Schaden mit Sticker überkleben", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du klebst einen 'Intel Inside' Aufkleber über die Delle. 'Sieht aus wie neu, Chef.' Er kneift die Augen zusammen, lässt es aber durchgehen.",
                d: ["Intel Inside", "Über die Delle in Rack 2 einen Aufkleber geklebt, 'Intel Inside'. Sie ist noch da, sie glänzt jetzt nur. Der Leiter ging mit dem Finger darüber. 'Fühlt sich älter an', sagte er."] 
            },
            { 
                t: "Beichten und ausbeulen", 
                req: "hammer", 
                m: 30, l: -10, a: 0, b: -5, 
                r: "Du erklärst den Kampf. Dann verbringst du 30 Minuten damit, das Blech von innen wieder gerade zu hämmern. Es ist laut und peinlich.",
                d: ["Ausgebeult", "Den Kampf mit dem Waschbären gebeichtet und die Delle in Rack 2 von innen herausgehämmert. Dreißig Minuten. Das ganze Haus hat es gehört. In der Kantine klopfte einer den Rhythmus auf dem Tablett nach."] 
            }
        ]
    },
    {
        id: "srv_raccoon_2b",
        title: "Der Stammkunde",
        reqStory: "path_raccoon_bribe",
        text: "Du hörst ein Kratzen an der Serverraum-Tür. Der Waschbär ist zurück. Er hat den Donut verputzt und anscheinend Freunde mitgebracht. Drei Waschbären warten auf Nachschub.",
        opts: [
            { 
                t: "Hausmeister Egon rufen", 
                m: 10, l: 5, a: -5, b: 0, 
                r: "Egon kommt. 'Ach, die sind doch niedlich!' Er füttert sie mit seinen Pausenbrot-Resten. Jetzt hast du eine Waschbären-Kolonie vor der IT. Aber sie lassen die Kabel in Ruhe.",
                d: ["Drei Waschbären", "Der Waschbär, dem ich {since} den Donut hingeworfen hatte, war wieder da, mit zwei anderen. Egon hat ihnen sein Pausenbrot gegeben. Jetzt sitzen sie in einer Reihe vor der Tür. Der Dicke lässt die anderen zuerst nehmen."] 
            },
            { 
                t: "Mit dem Feuerlöscher verscheuchen", 
                req: "fire_ext", 
                m: 5, l: -5, a: 10, b: 5, 
                r: "PFFFFT! Eine CO2-Wolke beendet die Party. Die Biester rennen weg, aber der Flur sieht aus wie Winterberg. Du musst fegen.",
                d: ["Wie in Winterberg", "Drei Waschbären vor dem Serverraum, und ich habe den Feuerlöscher genommen. Dann war der Flur weiß. Ich habe gefegt und bin den Pfoten gefolgt. Sie führen zur Kantine und nicht wieder hinaus."] 
            }
        ]
    },
    {
        id: "srv_raccoon_2c",
        title: "Bio-Hazard",
        reqStory: "path_raccoon_ignore",
        text: "Das Monitoring meldet 'Temperature Critical'. Du öffnest die Serverraum-Tür. Es stinkt bestialisch. Der eingesperrte Waschbär hat vor Angst auf den Lüfter des Mainframes gekackt. Die Scheiße wurde im ganzen Raum verteilt.",
        opts: [
            { 
                t: "Azubi zum Putzen zwingen",
                rep: { "Kevin": -20 }, 
                m: 5, l: 10, a: -5, b: 10, 
                r: "Kevin muss im Schutzanzug rein. Er weint dabei. Du stehst draußen und gibst Anweisungen. Dein Karma sinkt ins Bodenlose, aber deine Hände bleiben sauber.",
                d: ["Kevin im Schutzanzug", "Der Waschbär, den ich {since} eingeschlossen habe, hatte Angst, und dann traf es den Lüfter. Ich habe Kevin hineingeschickt, im Anzug. Er hat geweint, die Scheibe vom Helm beschlug. Ich habe durch die Tür gesagt, wo noch etwas ist."] 
            },
            { 
                t: "Selbst putzen - Strafe muss sein",
                m: 120, l: -50, a: 20, b: -10, 
                r: "Zwei Stunden. Zahnbürste. Desinfektionsmittel. Du hinterfragst jede Lebensentscheidung, die dich hierher geführt hat.",
                d: ["Mit der Zahnbürste", "Zwei Stunden lang den Serverraum geputzt, der Waschbär war darin eingesperrt gewesen, von mir. Mit der Zahnbürste, bis hinter das letzte Rack. Es ist nicht meine Zahnbürste. Das fiel mir auf, als ich sie zurückstellen wollte."] 
            },
            { 
                t: "Raum versiegeln & Homeoffice beantragen",
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 20, a: 0, b: 20, 
                r: "'Gesundheitsrisiko! Niemand darf rein!' Du flüchtest. Das Problem wird morgen eskalieren, aber heute bist du frei.",
                d: ["Raum versiegelt", "An der Serverraumtür klebt jetzt ein Band, 'Gesundheitsrisiko', drinnen war zwei Stunden lang ein Waschbär. Ich arbeite von zu Hause. Kevin hat ein Foto geschickt. Ich habe es nicht vergrößert."] 
            }
        ]
    },
    {
        id: "srv_floppy_1",
        title: "Flaschenpost aus der Vergangenheit",
        text: "Du findest eine 3,5-Zoll Diskette mit der Aufschrift 'NOTFALLPLAN 1999'. Ein Zettel klebt daran: 'Wenn alles brennt, drück diesen Knopf.' Daneben ist ein roter, verstaubter Pilz-Taster an der Wand.",
        opts: [
            { 
                t: "Den Knopf einfach drücken", 
                next: "path_floppy_button", 
                m: 5, l: 10, a: -20, b: 100, 
                r: "KLICK. Ein Zischen. Die alte Halon-Löschanlage löst aus! Der Sauerstoff wird aus dem Raum gesaugt. Du hältst die Luft an und stolperst raus. Das wird teuer.",
                d: ["Wenn alles brennt", "Neben einer Diskette von 1999 war ein roter Knopf, und es brannte nichts, aber ich habe ihn gedrückt. Die alte Halonanlage ging an. Ich habe die Luft angehalten und die Tür gesucht. Man vergisst, wie viele Racks wir haben."] 
            },
            { 
                t: "Diskette lesen", 
                req: "manual",
                next: "path_floppy_read", 
                m: 30, l: -5, a: 0, b: -10, 
                r: "Dank des Handbuchs kannst du die uralten Treiber laden. Das Laufwerk rattert wie eine Kaffeemühle, aber du bekommst Zugriff auf die Daten.",
                d: ["NOTFALLPLAN 1999", "Eine Diskette aus dem Serverraum gelesen, mit den Treibern aus dem Windows-95-Handbuch. Das Laufwerk klang wie eine Kaffeemühle. Es kamen Dateien. Kevin fragte, warum ich das Speichersymbol in der Hand halte."] 
            },
            { 
                t: "Ignorieren", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du lässt den roten Knopf rot sein. Manche Dinge fasst man besser nicht an. Weiter im Rundgang.",
                d: ["Rot gelassen", "An der Wand im Serverraum ist ein roter Knopf, 'Wenn alles brennt', und ich habe ihn nicht gedrückt. Ich habe nur den Staub abgewischt, mit dem Ärmel, sehr vorsichtig, von der Seite."] 
            }
        ]
    },
    {
        id: "srv_floppy_2a",
        title: "Rechnung vom Amt",
        reqStory: "path_floppy_button",
        text: "Draußen heulen Sirenen. Der Löschzug ist da, weil die Sensoren 'Sauerstoffverlust' gemeldet haben. Der Einsatzleiter sieht dich streng an. 'Wer hat ausgelöst?'",
        opts: [
            { 
                t: "Auf technischen Defekt plädieren", 
                m: 15, l: 0, a: 5, b: 10, 
                r: "'Diese alten Anlagen... tickende Zeitbomben!' Der Feuerwehrmann nickt. 'Ja, Halon ist seit 20 Jahren verboten. Das muss eh raus.' Du kommst mit einer Verwarnung davon.",
                d: ["Tickende Zeitbomben", "Die Feuerwehr war da, wegen des roten Knopfs. Ein Defekt, habe ich gesagt. Halon sei seit zwanzig Jahren verboten. Der Einsatzleiter hat mir eine Verwarnung geschrieben und dann gefragt, ob er den Knopf mal sehen darf."] 
            },
            { 
                t: "Im Chaos verschwinden", 
                m: 5, l: 10, a: -5, b: 20, 
                r: "Du nutzt das Chaos und verschwindest. Die Rechnung über 3.000€ Einsatzkosten landet pauschal bei der IT-Abteilung. Dein Budget weint.",
                d: ["Dreitausend Euro", "Im Durcheinander mit der Feuerwehr bin ich gegangen, keiner hat gefragt, wer {since} den Knopf gedrückt hat. Die Rechnung kam an die IT. Dreitausend Euro. Ich habe sie mir selbst ins Fach gelegt und dann überrascht getan."] 
            },
            { 
                t: "Nebelmaschine als Ausrede nutzen", 
                m: 5, l: 5, a: 10, b: 0, 
                r: "'Wir testen nur Bühneneffekte für die Weihnachtsfeier!' Der Feuerwehrmann ist verwirrt, packt zusammen und geht. Dreistigkeit siegt.",
                d: ["Bühnennebel", "Wir testen Effekte für die Weihnachtsfeier, habe ich der Feuerwehr gesagt, es war Halon. Der Einsatzleiter hat eingepackt. An der Tür fragte er, was wir denn aufführen. 'Die Geburt', habe ich gesagt."] 
            }
        ]
    },
    {
        id: "srv_floppy_2b",
        title: "Der Y2K-Patch",
        reqStory: "path_floppy_read",
        text: "Du durchsuchst die Dateien auf der Diskette. Es sind keine Highscores. Es ist eine Datei namens 'Y2K_FIX_FINAL.BAT'. Ein Skript, das das Jahr 2000 verhindern sollte.",
        opts: [
            { 
                t: "Diskette formatieren", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du löschst alles und speicherst deine eigenen Urlaubsbilder drauf. 1,44 MB Speicherplatz gespart. Pragmatismus pur.",
                d: ["1,44 MB", "Den Rettungsplan für das Jahr 2000 von einer Diskette gelöscht und meine Urlaubsbilder daraufgespeichert. Es passt eins, wenn man es kleiner macht. Man sieht darauf einen Strand oder eine Wand."] 
            },
            { 
                t: "Aus Neugier ausführen", 
                m: 10, l: -10, a: 10, b: 50, 
                r: "Du klickst drauf. Das Systemdatum springt auf den 01.01.1900. Alle Zertifikate werden ungültig. Die Buchhaltung crasht. Aber hey, Retro-Feeling!",
                d: ["Der erste Januar 1900", "Auf der alten Diskette war eine Datei 'Y2K_FIX_FINAL.BAT', und ich habe sie gestartet. Jetzt haben wir 1900. Bei Frau Elster sind alle Rechnungen noch nicht fällig. Mein Urlaubskonto ist auf minus 43.000."] 
            },
            { 
                t: "Den antiken Code studieren", 
                m: 60, l: -20, a: 0, b: -5, 
                r: "Du studierst den antiken Code. Es ist Spaghetti-Code vom Feinsten, aber du lernst einen Trick, um die Server-Logs zu manipulieren. (Skill verbessert)",
                d: ["Spaghetti von 1999", "Den alten Code gelesen, der das Jahr 2000 verhindern sollte. Mittendrin steht ein Kommentar: 'Entschuldigung, es ist drei Uhr.' Eine Zeile zeigt, wie man in Logs etwas verschwinden lässt. Die habe ich abgeschrieben."] 
            }
        ]
    },
    {
        id: "srv_loot_box_1",
        title: "Die offene Werkzeugkiste",
        text: "Ein externer Techniker hat seine Kiste neben Rack 3 vergessen. Sie steht offen da wie eine Schatztruhe. Du siehst nützliche Dinge, die dein IT-Herz höher schlagen lassen.",
        opts: [
            { 
                t: "Schraubendreher nehmen", 
                loot: "screw", 
                next: "path_loot_screw", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Ein hochwertiger Marken-Kreuzschlitz mit magnetischer Spitze. Der liegt gut in der Hand. Jetzt liegt er in deiner Tasche.",
                d: ["Mit magnetischer Spitze", "Aus der offenen Kiste eines Technikers neben Rack 3 einen Kreuzschlitz genommen. Er hat eine magnetische Spitze. An der Spitze hängen jetzt zwei Büroklammern und mein Ausweis."] 
            },
            { 
                t: "Stehen lassen", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du widerstehst der Versuchung. Du hast schon genug Zeug auf dem Schreibtisch.",
                d: ["Stehen gelassen", "Neben Rack 3 stand eine offene Werkzeugkiste, sehr gut sortiert. Ich habe nichts genommen. Ich habe nur einmal alles angefasst."] 
            },
            { 
                t: "Kabelbinder einstecken", 
                loot: "zip_ties", 
                next: "path_loot_zip", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Eine 100er Packung schwarze Kabelbinder. Gold wert für das Kabelmanagement zuhause! Schnell in die Tasche damit.",
                d: ["Hundert Stück", "Einem Techniker eine Packung Kabelbinder aus der Kiste genommen, hundert Stück, schwarz. Zu Hause habe ich vier Kabel. Ich überlege seitdem, was man noch binden könnte."] 
            }
        ]
    },
    {
        id: "srv_loot_box_2a",
        title: "Die Rückkehr",
        reqStory: "path_loot_zip",
        text: "Der Techniker kommt angerannt. Er schwitzt und wirkt extrem gestresst. 'Verdammt, wo ist die Packung Kabelbinder hin? Beim nächsten Kunden bin ich schon zu spät!' Er sieht dich an.",
        opts: [
            { 
                t: "Kevin beschuldigen",
                rep: { "Kevin": -10 }, 
                m: 2, l: 5, a: -10, b: 0, 
                r: "'Ich glaube, der Azubi hat vorhin aufgeräumt...' Der Techniker schüttelt den Kopf. 'Keine Zeit für Diskussionen.' Er haut ab. Du hast die Beute noch.",
                d: ["Der Azubi hat aufgeräumt", "Der Techniker suchte seine Kabelbinder, und ich habe gesagt, Kevin habe aufgeräumt. Kevin räumt nie auf. Der Mann hatte keine Zeit. Aus meiner Tasche sah ein schwarzes Ende heraus, und ich habe die Hand daraufgelegt."] 
            },
            { 
                t: "'Ich habe nichts gesehen.'", 
                m: 2, l: 0, a: 5, b: -5, 
                r: "Du hebst entschuldigend die Hände. 'Vielleicht hat die Putzkolonne aufgeräumt?' Er flucht, packt seine Kiste und rennt los. Dein Gewissen zwickt kurz.",
                d: ["Die Putzkolonne?", "Ich habe nichts gesehen, habe ich dem Techniker gesagt, die Kabelbinder waren da schon in meiner Tasche. Er rannte zum nächsten Kunden. Seine Kiste ging im Laufen auf, man hörte es bis zum Tor."] 
            },
            { 
                t: "Die Kabelbinder 'gefunden haben' und zurückgeben", 
                rem: "zip_ties",
                m: 5, l: -5, a: -5, b: 0, 
                r: "'Oh, die lagen hier am Boden. Wollte sie gerade sicherstellen.' Er atmet auf. 'Danke Mann! Du rettest mir den Arsch.' Er ist weg.",
                d: ["Lagen am Boden", "Dem Techniker die Kabelbinder zurückgegeben, die ich {since} genommen hatte. Sie lagen am Boden, habe ich gesagt. 'Du rettest mir den Arsch.' Er hat mir zum Dank fünf Stück geschenkt."] 
            }
        ]
    },
    {
        id: "srv_loot_box_2b",
        title: "Das fehlende Werkzeug",
        reqStory: "path_loot_screw",
        text: "Der Techniker wühlt hektisch in seiner Kiste. 'Mein Wera-Kreuzschlitz! Der Gute! Haben Sie den gesehen? Ohne den bekomme ich das Rack beim Kunden nicht auf!' Er ist der Verzweiflung nahe.",
        opts: [
            { 
                t: "Unschuldig pfeifen", 
                m: 2, l: 0, a: 5, b: -5, 
                r: "'Nö. War der wichtig?' Er rauft sich die Haare. 'Verdammt!' Er rennt fluchend raus. Du hast jetzt ein tolles Werkzeug und ein schlechtes Karma.",
                d: ["War der wichtig?", "Einem Techniker fehlte sein Kreuzschlitz, und ich habe an die Decke gesehen und gepfiffen. Er raufte sich die Haare. Der Schraubendreher steckte in meinem Ärmel, er ist kalt und länger, als man denkt."] 
            },
            { 
                t: "Zurückgeben", 
                rem: "screw",
                m: 5, l: 0, a: -5, b: 10, 
                r: "Du ziehst ihn aus der Tasche. 'Habe ich mir nur geliehen.' Er reißt ihn dir fast aus der Hand. 'Lassen Sie das! Aber danke.'",
                d: ["Nur geliehen", "Den Kreuzschlitz zurückgegeben, den ich {since} aus der Kiste geliehen hatte. 'Lassen Sie das! Aber danke.' Er hat ihn abgewischt. Meine zwei Büroklammern waren noch dran, die hat er behalten."] 
            },
            { 
                t: "Beim Suchen 'helfen'", 
                m: 15, l: -5, a: 0, b: -10, 
                r: "Du hilfst ihm 15 Minuten lang suchen (während er in deiner Tasche ist). 'Zwecklos', sagt er resigniert und geht. Du bist ein Monster.",
                d: ["Suchen geholfen", "Eine Viertelstunde mit einem Techniker seinen Kreuzschlitz gesucht, er war in meiner Tasche. Wir haben unter jedes Rack gesehen. Er hat mir die Taschenlampe gegeben und gesagt, ich hätte die besseren Augen."] 
            }
        ]
    },
    {
        id: "srv_found_stuff",
        title: "Verdächtige Fundstücke",
        text: "Zwischen Rack 3 und 4 liegt Zeug herum. Es sieht so aus, als wäre jemand fluchtartig verschwunden.",
        opts: [
            { 
                t: "Den schweren Hammer nehmen", 
                loot: "hammer", 
                next: "found_hammer_2",
                m: 5, l: 5, a: 0, b: 0, 
                r: "Ein 500g Schlosserhammer. Auf dem Griff steht mit Edding 'HARD RESET'. Ein vertrauenerweckendes Werkzeug im Serverraum.",
                d: ["HARD RESET", "Zwischen Rack 3 und 4 lag ein Hammer, auf dem Griff steht 'HARD RESET'. Ich habe ihn mitgenommen. Als ich zurück durch den Gang ging, wurde ein Server leiser. Das kann Zufall sein."] 
            },
            { 
                t: "Die teuren Kopfhörer nehmen", 
                loot: "headphones", 
                next: "found_headphones_2",
                m: 5, l: 5, a: 0, b: 0, 
                r: "Sennheiser mit Noise-Cancelling. Sehr schick. Sie sind noch leicht warm und riechen etwas nach Haargel. Aber hey: Gratis ist gratis.",
                d: ["Noch leicht warm", "Im Serverraum teure Kopfhörer gefunden, sie waren noch warm. Sie riechen nach Haargel. Ich habe sie aufgesetzt, und es lief Walgesang. Ich habe ihn zu Ende gehört."] 
            }
        ]
    },
    {
        id: "srv_found_stuff_2a",
        title: "Die Audiophilen",
        reqStory: "found_headphones_2",
        text: "Du läufst mit deinen neuen Kopfhörern durch den Flur. Ein Kollege aus dem Marketing (Hipster-Bart, Mate-Tee) stoppt dich. 'Hey! Das sind doch meine Sennheiser! Ich hab die überall gesucht!'",
        opts: [
            { 
                t: "Ihm Hygiene-Angst machen", 
                m: 5, l: 5, a: 10, b: 0, 
                r: "'Echt? Ich habe gerade eine Pilzinfektion am Ohr, deshalb trage ich die.' Er wird bleich, weicht zurück und murmelt: 'Behalt sie. Bitte. Verbrenn sie.' Sieg!",
                d: ["Verbrenn sie", "Ein Bärtiger aus dem Marketing wollte seine Kopfhörer zurück, ich hatte sie auf. Pilzinfektion, habe ich gesagt, am Ohr. 'Behalt sie. Bitte.' Es juckt mich seither wirklich, links."] 
            },
            { 
                t: "Zurückgeben", 
                rem: "headphones",
                m: 5, l: 0, a: -5, b: 5, 
                r: "'Oh, lagen im Serverraum.' Er reißt sie dir aus der Hand, wischt sie demonstrativ an seinem Hemd ab und setzt sie auf. 'Unfassbar, diese Diebe hier.' Kein Danke.",
                d: ["Am Hemd abgewischt", "Die Kopfhörer zurückgegeben, die ich {since} im Serverraum gefunden habe. Er wischte sie am Hemd ab, beide Seiten, und schaute mich dabei an. Unfassbar, diese Diebe hier. Ich habe ihm zugestimmt."] 
            },
            { 
                t: "'Die gehören mir.'", 
                m: 2, l: 0, a: 5, b: 5, 
                r: "'Das ist das Modell XP-500. Meins.' Er starrt dich misstrauisch an. 'Meine hatten einen Kratzer am Bügel...' Du gehst schnell weiter, bevor er ihn sieht.",
                d: ["Das Modell XP-500", "Die gehören mir, habe ich zu einem aus dem Marketing gesagt, es waren seine Kopfhörer. Seine hatten einen Kratzer am Bügel. Ich gehe seitdem immer so, dass er mich von rechts sieht."] 
            }
        ]
    },
    {
        id: "srv_found_stuff_2b",
        title: "Perkussive Wartung",
        reqStory: "found_hammer_2",
        text: "Du hörst lautes Fluchen aus dem Serverraum. Ein ehemaliger Admin (in Rente) steht vor einem alten Server, der hängt. Er haut mit der flachen Hand dagegen. 'WO IST MEIN MEINUNGSVERSTÄRKER?!'",
        opts: [
            { 
                t: "Hilfe anbieten", 
                req: "hammer",
                m: 10, l: -5, a: -5, b: 5, 
                r: "'Lass mich mal.' Du gibst dem Server einen präzisen Schlag an die richtige Stelle (Netzteil). Er läuft. Der Admin nickt anerkennend. 'Gute Technik.'",
                d: ["Gute Technik", "Ein pensionierter Admin schlug im Serverraum auf einen alten Server ein, mit der flachen Hand. Ich habe ihm gezeigt, wohin. Netzteil, unten links. Er lief. Der Mann hat 'Gute Technik' gesagt und einen Zettel unterschrieben, ich weiß nicht, welchen."] 
            },
            { 
                t: "Schnell weggehen", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Bloß nicht einmischen. Hinter dir hörst du, wie er anfängt, gegen den Server zu treten. Du streichelst deinen neuen Hammer.",
                d: ["Der Meinungsverstärker", "Ein alter Admin suchte im Serverraum seinen 'Meinungsverstärker', und ich hatte ihn in der Jacke. 500 Gramm, 'HARD RESET'. Ich bin schnell gegangen. Er hat dann getreten, im Takt, etwa zwei Minuten."] 
            },
            { 
                t: "Hammer zurückgeben", 
                rem: "hammer",
                m: 5, l: 0, a: -5, b: 5, 
                r: "Du reichst ihm den Hammer. Er grinst böse. 'Danke.' KLONG! Er haut einmal kräftig gegen das Gehäuse. Die Festplatte surrt wieder an. 'Geht doch.'",
                d: ["Geht doch", "Dem alten Admin seinen Hammer wiedergegeben, ich hatte ihn {since} zwischen den Racks gefunden. Ein einziger Schlag. Die Platte lief an. 'Geht doch.' Er ist in Rente und kommt nur noch für die schwierigen Fälle, sagt er."] 
            }
        ]
    },
    {
        id: "srv_loose_rack_1",
        title: "Das Wackel-Rack",
        text: "Rack 5 vibriert bedenklich im Takt der Lüfter. Eine tragende Schraube fehlt. Wenn das kippt, domino-effektet es das ganze Rechenzentrum.",
        opts: [
            { 
                t: "Mit Kabelbindern sichern", 
                req: "zip_ties",
                next: "path_rack_zip", 
                m: 5, l: 15, a: -5, b: 5,
                r: "Zatsch. Du bindest Rack 5 einfach an Rack 4 fest. Das nennt man 'strukturelle Redundanz' (oder Pfusch). Es hält erstmal, sieht aber wild aus.",
                d: ["Strukturelle Redundanz", "Rack 5 wackelt, also habe ich es mit Kabelbindern an Rack 4 gebunden. Rack 4 steht fest. Oder es wusste bisher nur nichts davon. Es sieht aus, als hielten sie sich an den Händen."] 
            },
            { 
                t: "Wegsehen und pfeifen", 
                m: 2, l: 10, a: -5, b: 10,
                r: "Du drehst dich um. Wenn du es nicht siehst, ist es nicht illegal. Du hoffst einfach, dass die Physik heute Urlaub macht.",
                d: ["Die Physik macht Urlaub", "An Rack 5 fehlt eine Schraube, und es wackelt im Takt der Lüfter. Ich habe mich umgedreht und gepfiffen. Dann merkte ich, dass ich auch im Takt pfeife."] 
            },
            { 
                t: "Fachgerecht festschrauben", 
                req: "screw",
                next: "path_rack_screw", 
                m: 25, l: -15, a: 5, b: -10,
                r: "Du kriechst auf dem Boden herum, richtest das Rack aus und ziehst die Schraube mit Drehmoment nach. Deutsche Wertarbeit. Das Ding bewegt sich keinen Millimeter mehr.",
                d: ["Mit Drehmoment", "Rack 5 festgeschraubt, richtig, auf dem Bauch liegend. Es bewegt sich nicht mehr. Ich habe mich dagegengelehnt, um es zu prüfen, und bin zehn Minuten so geblieben. Da unten lag die alte Schraube, sie war aus Plastik."] 
            }
        ]
    },
    {
        id: "srv_loose_rack_2a",
        title: "Der Putz-Unfall",
        reqStory: "path_rack_screw",
        text: "Ein lauter KNALL! Die Putzkolonne ist mit dem schweren Bohnert-Wagen volle Kanne in Rack 5 gerammt. Dank deiner Schraube hat es standgehalten. Der Putzmann starrt schockiert auf die Beule.",
        opts: [
            { 
                t: "Ihn zur Sau machen", 
                m: 5, l: 0, a: -20, b: 5, 
                r: "Du schreist ihn 5 Minuten lang an. Das tut gut! Deine Aggression verpufft komplett. Er entschuldigt sich tausendmal.",
                d: ["Fünf Minuten geschrien", "Der Putzwagen ist in Rack 5 gefahren, und es hielt, weil ich es {since} festgeschraubt habe. Ich habe trotzdem geschrien. Fünf Minuten. Der Mann hat sich entschuldigt, bis ich nicht mehr wusste, wofür. Dann haben wir zusammen die Beule angesehen."] 
            },
            { 
                t: "Cool bleiben & Technik prüfen", 
				rep: { "Dr. Wichtig": 2 },
                m: 15, l: -5, a: 5, b: -15, 
                r: "'Alles gut, Meister. Das hält.' Du checkst die Logs. Keine Ausfälle. Der Chef sieht das und nickt anerkennend. 'Gute Arbeit, Müller. Robust gebaut.'",
                d: ["Robust gebaut", "Ein Knall, der Putzwagen steckte in Rack 5. Kein einziger Ausfall. Der Chef hat an dem Rack gerüttelt, und als es nicht wackelte, noch einmal. 'Robust gebaut, Müller.' Es war eine Schraube."] 
            },
            { 
                t: "Schadenersatz fordern", 
                m: 10, l: 5, a: 10, b: 0, 
                r: "Du verlangst 20 Euro für den Lackschaden. Er gibt sie dir zitternd. Du bist ein Arschloch, aber ein reiches Arschloch.",
                d: ["Zwanzig Euro", "Vom Putzmann zwanzig Euro für eine Beule im Rack verlangt. Er hat sie mir gegeben, seine Hand zitterte. Der Schein liegt noch in der Schublade. Ich habe ihn zweimal in die Hand genommen und nichts dafür gekauft."] 
            }
        ]
    },
    {
        id: "srv_loose_rack_2b",
        title: "Das große Summen",
        reqStory: "path_rack_zip",
        text: "Ein tiefes Brummen erfüllt den Raum. Deine Kabelbinder haben die Vibrationen von Rack 5 auf Rack 4 übertragen. Jetzt schwingen beide in Resonanz und erzeugen einen Höllenlärm.",
        opts: [
            { 
                t: "Alles wieder losknippsen", 
                m: 20, l: -10, a: 20, b: -5, 
                r: "Du musst deinen eigenen Pfusch beseitigen. Du fluchst, schneidest dich am Plastik und brauchst ewig. Bequemlichkeit wird am Ende immer bestraft.",
                d: ["Alles wieder losgeknipst", "Rack 4 und 5 brummen gemeinsam, seit ich sie {since} zusammengebunden habe. Ich habe alles wieder losgeschnitten und mir den Daumen dazu. Der Boden ist voll kleiner schwarzer Enden. Sie stechen durch die Socke."] 
            },
            { 
                t: "Ohrstöpsel rein & ignorieren", 
                req: "headphones",
				rep: { "Dr. Wichtig": -2 },
                m: 2, l: 20, a: -10, b: 20, 
                r: "Du setzt die Noise-Cancelling-Kopfhörer auf. Endlich Watte um die Welt. Der Chef steht irgendwann im Raum und brüllt etwas, aber du hörst ihn nicht. Er sieht wütend aus.",
                d: ["Watte um die Welt", "Im Serverraum brummt es, weil ich zwei Racks zusammengebunden habe, und ich habe die Kopfhörer aufgesetzt. Der Chef stand dann da und bewegte den Mund. Ich habe 'gern' gesagt. Das war wohl nicht die Frage."] 
            },
            { 
                t: "Mehr Kabelbinder!", 
                rem: "zip_ties",
                m: 5, l: 10, a: 0, b: 10, 
                r: "Viel hilft viel. Du zurrst alles so fest, bis das Plastik weiß wird. Der Lärm wird höher, fast ein Pfeifen. Aber es wackelt weniger.",
                d: ["Mehr Kabelbinder", "Das Brummen von Rack 4 und 5 mit noch mehr Kabelbindern bekämpft. Aus dem Brummen ist ein Pfeifen geworden, ein hohes B. Auf der Straße hat ein Hund angehalten."] 
            }
        ]
    },
    {
        id: "srv_cable_mess_1",
        title: "Der Kabel-Alptraum",
        text: "Hinter Rack 3 hängt ein Bündel Glasfaserkabel gefährlich nah am rotierenden Lüfter. Ein Windhauch, und es gibt Datensalat (im wörtlichen Sinne).",
        opts: [
            { 
                t: "Das Bündel einfach festkleben", 
                req: "tape",
                next: "path_cable_tape", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du klebst das Bündel einfach an die Seitenwand. 'Das hält schon', murmelst du. Es sieht hässlich aus, aber die Gefahr ist erst mal gebannt.",
                d: ["Das hält schon", "Hinter Rack 3 hing ein Kabelbündel vor dem Lüfter, und ich habe es an die Wand geklebt. Das hält schon, habe ich gesagt. Es war keiner da. Ich habe es noch einmal gesagt, etwas lauter."] 
            },
            { 
                t: "Lüftergitter rausbrechen", 
                next: "path_cable_break", 
                m: 2, l: 10, a: 10, b: 15, 
                r: "KNACK. Du reißt das Schutzgitter vor dem Lüfter raus. Jetzt ist mehr Platz für die Kabel, aber der Ventilator dreht sich jetzt offen wie ein Häcksler.",
                d: ["KNACK", "Das Gitter vor dem Lüfter in Rack 3 herausgebrochen, damit die Kabel Platz haben. Jetzt dreht er sich frei. Er hat mir die Krawatte angesaugt, nur kurz. Sie ist etwas kürzer."] 
            },
            { 
                t: "Sauber zur Seite binden", 
                req: "zip_ties",
                m: 15, l: -10, a: 0, b: -5, 
                r: "Du nimmst dir Zeit und verlegst die Kabel ordentlich im Führungsschacht. Klick, klick. Das hält für die Ewigkeit. Preußische Ordnung im Rack.",
                d: ["Klick, klick", "Die Glasfaser hinter Rack 3 in den Führungsschacht gelegt, ordentlich, eine nach der anderen. Jedes Mal klickt es. Bei der letzten war ich ein bisschen traurig und habe sie noch einmal herausgenommen."] 
            }
        ]
    },
    {
        id: "srv_cable_mess_2a",
        title: "Klebrige Hitze",
        reqStory: "path_cable_tape",
        text: "Der Server ist heiß gelaufen. Dein Tape-Kleber hat sich verflüssigt. Das Kabelbündel hat sich gelöst und klatscht jetzt rhythmisch gegen den Lüfter. KLACK-KLACK-KLACK.",
        opts: [
            { 
                t: "Tür zu machen", 
                m: 2, l: 10, a: -5, b: 10, 
                r: "Wenn die Tür zu ist, hört man das Klackern kaum. Problem gelöst (für dich).",
                d: ["Tür zu", "Hinter Rack 3 klatscht ein Kabelbündel gegen den Lüfter, der Kleber ist geschmolzen. Klack, klack, klack. Ich habe die Tür zugemacht. Beim Mittagessen merkte ich, dass ich im selben Takt kaue."] 
            },
            { 
                t: "Doch noch Kabelbinder holen", 
                req: "zip_ties", 
                m: 20, l: -10, a: 5, b: 0, 
                r: "Du musst erst die Klebereste abkratzen, bevor du es ordentlich machst. Doppelte Arbeit, weil es einmal bequem sein sollte.",
                d: ["Klebereste", "Den geschmolzenen Kleber hinter Rack 3 abgekratzt, den ich {since} dort angebracht hatte, und dann doch Kabelbinder geholt. Es dauerte dreimal so lange. An meinem Ellbogen klebt ein Etikett: 'Rack 3, hinten'."] 
            },
            { 
                t: "Einfach neues Tape drüber", 
                req: "tape", 
                m: 5, l: 5, a: 0, b: 5, 
                r: "Mehr Tape hilft mehr. Du wickelst den halben Server ein. Der Server wirkt danach einbalsamiert, aber das Geräusch ist weg.",
                d: ["Einbalsamiert", "Das alte Tape hinter Rack 3 hielt nicht, da habe ich neues darübergewickelt. Und noch etwas. Man sieht den Server kaum noch. Kevin hat gefragt, ob er in der Pyramide gefunden wurde."] 
            }
        ]
    },
    {
        id: "srv_cable_mess_2b",
		char: "Kevin",
        title: "Der Finger-Häcksler",
        reqStory: "path_cable_break",
        text: "Ein Schrei aus dem Serverraum! Kevin wollte nur mal fühlen, wie stark der Luftzug ist. Ohne das Schutzgitter hat der Lüfter seinen Zeigefinger erwischt.",
        opts: [
            { 
                t: "Ihm sagen, er soll sich nicht anstellen", 
                rep: { "Kevin": -5 },
                m: 5, l: 5, a: 5, b: 10, 
                r: "'Das ist nur eine Fleischwunde. Das baut Charakter auf.' Du gibst ihm ein Taschentuch. Er geht schmollend.",
                d: ["Nur eine Fleischwunde", "Kevin hat den Finger in den Lüfter gehalten, an dem ich {since} das Gitter herausgebrochen habe. Er wollte nur fühlen. Ich habe ihm ein Taschentuch gegeben. Er trug den Finger den ganzen Tag nach oben, als wollte er etwas fragen."] 
            },
            { 
                t: "Verbandskasten holen", 
                rep: { "Kevin": 5 },
                m: 10, l: 0, a: -5, b: 0, 
                r: "Es blutet wie Sau. Du verarztest ihn. 'Nicht dem Chef sagen!', wimmerst du. Kevin nickt unter Tränen.",
                d: ["Nicht dem Chef sagen", "Kevins Zeigefinger verbunden, er kam in den Lüfter ohne Gitter. Ohne Gitter ist er wegen mir. Wir haben beide 'nicht dem Chef sagen' gesagt, gleichzeitig. Der Verband ist sehr groß geworden, er passt durch keinen Ärmel."] 
            }
        ]
    },
    {
        id: "srv_door_stuck_1",
        title: "Die klemmende Tür",
        text: "Der Kartenleser piept grün, aber der Türgriff blockiert. Die Mechanik klemmt. Drinnen blinken die Server, und du musst rein.",
        opts: [
            { 
                t: "Gezielter Schlag mit Hammer", 
                req: "hammer",
                next: "path_door_hammer", 
                m: 5, l: -5, a: -10, b: 10, 
                r: "KLONG. Ein präziser Schlag auf den Schließzylinder. Etwas knackt, dann schwingt die Tür auf. Der Griff hängt schief, aber du bist drin.",
                d: ["Ein präziser Schlag", "Die Tür zum Serverraum klemmte, der Leser piepte grün. Ein Schlag mit dem Hammer auf den Zylinder. Sie ging auf. Der Griff zeigt jetzt nach unten, wie jemand, der aufgegeben hat."] 
            },
            { 
                t: "Schloss zerlegen & fetten", 
                req: "screw",
                next: "path_door_screw", 
                m: 30, l: -10, a: 5, b: 0, 
                r: "Du schraubst die Blende ab, richtest die Federn und fettest den Bolzen. Profi-Arbeit. Die Tür gleitet lautlos auf und zu.",
                d: ["Gefettet", "Das Schloss am Serverraum zerlegt und gefettet, es klemmte. Jetzt gleitet die Tür ohne ein Geräusch. Ich habe sie so oft auf- und zugemacht, dass das Licht drinnen nicht mehr mitkam."] 
            },
            { 
                t: "Mit der Schulter dagegen werfen", 
                next: "path_door_force", 
                m: 10, l: 0, a: 20, b: 5, 
                r: "BAM! Deine Schulter brennt wie Feuer. Die Tür bewegt sich keinen Millimeter. Du trittst wütend dagegen und löst dabei den Sabotage-Alarm aus.",
                d: ["Mit der Schulter", "Mich gegen die Serverraumtür geworfen, weil sie klemmte. Sie klemmt noch. Dann habe ich getreten, und der Alarm ging los. Eine Kollegin blieb stehen und sagte: 'Da steht ziehen.'"] 
            }
        ]
    },
    {
        id: "srv_door_stuck_2a",
        title: "Der Sicherheits-Techniker",
        reqStory: "path_door_hammer",
        text: "Ein Techniker der Sicherheitsfirma steht vor der Tür und begutachtet die Delle im Metall. Er macht Fotos für den Bericht. 'Sieht nach Vandalismus aus. Oder einem Bärenangriff.'",
        opts: [
            { 
                t: "Es auf 'Materialermüdung' schieben", 
                m: 5, l: 0, a: 0, b: 5, 
                r: "'Das Metall war wohl spröde.' Der Techniker lacht trocken. 'Klar. Und der Hammer-Abdruck ist Kunst?' Die Rechnung für den Zylinder wird teuer.",
                d: ["Materialermüdung", "Der Techniker fotografierte die Delle in der Tür, die ich {since} aufgehämmert habe. Das Metall war spröde, habe ich gesagt. 'Und der Hammer-Abdruck?' Man kann sogar die Marke lesen, spiegelverkehrt."] 
            },
            { 
                t: "Ihn mit Kaffee ablenken", 
                m: 10, l: 10, a: -10, b: 0, 
                r: "Du lenkst ihn mit Kaffee und Smalltalk ab. Er schreibt 'Mechanischer Defekt' statt 'Mutwillige Zerstörung' in den Bericht. Glück gehabt.",
                d: ["Mechanischer Defekt", "Einem Techniker Kaffee gebracht, damit er die Hammerspur an der Serverraumtür nicht so genau ansieht. Er hat Zwillinge. Im Bericht steht 'Mechanischer Defekt'. Unter dem Komma ist ein Kaffeefleck."] 
            },
            { 
                t: "Einfach gehen", 
                m: 2, l: -5, a: 0, b: 0, 
                r: "Du lässt ihn arbeiten. Später findest du eine Rechnung über 'Schließsystem-Austausch (Notdienst)' auf deinem Tisch.",
                d: ["Notdienst", "Den Techniker mit der eingedellten Tür allein gelassen. Später lag eine Rechnung auf meinem Tisch, 'Schließsystem-Austausch', Notdienst, mit Anfahrt. Er kam aus dem Gebäude gegenüber."] 
            }
        ]
    },
    {
        id: "srv_door_stuck_2b",
        title: "Garantie-Verlust",
        reqStory: "path_door_screw",
        text: "Der Sicherheits-Techniker ist da, weil der 'Gehäuse-offen'-Sensor ausgelöst hat. Er prüft das Schloss. 'Moment mal... das läuft ja besser als ab Werk. Haben Sie das gefettet?'",
        opts: [
            { 
                t: "Stolz nicken", 
                m: 5, l: -5, a: -5, b: 0, 
                r: "'Ich bin vom Fach.' Der Techniker nickt anerkennend. 'Nicht schlecht. Aber streng genommen ist die Garantie jetzt futsch. Ich drück mal ein Auge zu.'",
                d: ["Besser als ab Werk", "Der Techniker wollte wissen, wer das Schloss gefettet hat, es läuft besser als neu. Ich bin vom Fach, habe ich gesagt. Die Garantie ist weg. Er hat die Klinke noch dreimal gedrückt, nur so, und dabei gelächelt."] 
            },
            { 
                t: "Unschuldig gucken", 
                m: 2, l: 0, a: 5, b: -5, 
                r: "'Keine Ahnung, war schon so.' Er zuckt mit den Schultern. 'Na, wenn es funktioniert, schreibe ich keinen Bericht.' Fall erledigt.",
                d: ["War schon so", "An der Serverraumtür hatte ein Sensor gemeldet, dass jemand das Schloss geöffnet hat. War schon so, habe ich gesagt. Meine Hände waren schwarz von Fett. Er hat sie geschüttelt und keinen Bericht geschrieben."] 
            }
        ]
    },
    {
        id: "srv_door_stuck_2c",
        title: "Die Notöffnung",
        reqStory: "path_door_force",
        text: "Der Techniker kommt genervt an. Der Sabotage-Alarm heult immer noch. Du hältst dir die schmerzende Schulter. 'Haben Sie versucht, die Tür einzurennen? Das ist Stahlbeton, Sie Genie.'",
        opts: [
            { 
                t: "Ihn anschreien: 'Beeilung!'", 
                m: 5, l: 0, a: -15, b: 10, 
                r: "Deine Schulter tut weh und du bist wütend. Er arbeitet absichtlich langsamer. 'Gutes Werkzeug braucht Weile', grinst er. Du kochst.",
                d: ["Gutes Werkzeug braucht Weile", "Den Techniker angeschrien, er soll sich beeilen, der Alarm heulte seit einer halben Stunde, den habe ich {since} selbst ausgelöst. Er wurde langsamer. Er hat jede Schraube einzeln angehaucht."] 
            },
            { 
                t: "Den Frust mit dem Schokoriegel bekämpfen", 
                m: 5, l: 10, a: -5, b: 0, 
                r: "Du isst einen Snack, während er arbeitet. Zusehen entspannt ungemein, solange man die Rechnung noch nicht gesehen hat.",
                d: ["Schokoriegel", "Mit einem Schokoriegel zugesehen, wie jemand die Tür aufbohrt, die ich nicht eintreten konnte. Der Alarm lief dazu. Ich habe ihm die Hälfte angeboten, er hatte eine Hand frei und den Mund."] 
            },
            { 
                t: "Ihm beim Aufbohren zusehen", 
                m: 45, l: 15, a: 5, b: -10, 
                r: "Er braucht eine Ewigkeit, um den Riegel aufzubohren. Du stehst daneben und fühlst dich nutzlos. Die Zeit fehlt dir jetzt.",
                d: ["Danebengestanden", "Zugesehen, wie ein Techniker den Riegel am Serverraum aufbohrt. Meine Schulter tat weh, und er brauchte ewig. Einmal gab er mir den Bohrer zum Halten. Ich habe ihn sehr gut gehalten."] 
            }
        ]
    },
    {
        id: "srv_leak_1",
        title: "Das leckende Rohr",
        text: "Tropf... Tropf... Ein Kondenswasser-Rohr der Klimaanlage ist undicht. Es tropft in Zeitlupe direkt in die Lüftungsschlitze des 50.000€ teuren Core-Switch. Jeder Tropfen ein potenzieller Totalschaden.",
        opts: [
            { 
                t: "Mit Panzertape umwickeln", 
                req: "tape",
                next: "path_leak_tape", 
                m: 5, l: 0, a: -5, b: -10, 
                r: "Du wickelst so lange Tape um die Stelle, bis nichts mehr tropft. Dicht! Zumindest für heute. Und Provisorien überleben bekanntlich Zivilisationen.",
                d: ["Dicht", "Ein Rohr der Klimaanlage tropfte auf den teuren Switch. Ich habe so lange Panzertape darum gewickelt, bis nichts mehr kam. Vier Lagen. Es sieht aus, als hätte das Rohr einen Muskel."] 
            },
            { 
                t: "Mülleimer drunterstellen", 
                next: "path_leak_bucket", 
                m: 10, l: 5, a: 0, b: 0, 
                r: "Pling... Pling... Du hast den Eimer aus der Küche geholt. Du musst ihn alle 2 Stunden leeren, aber die Hardware bleibt trocken. Deine Nerven leiden unter dem Geräusch.",
                d: ["Pling", "Unter das tropfende Rohr im Serverraum habe ich den Mülleimer aus der Küche gestellt. Pling. Alle acht Sekunden. Beim Schreiben warte ich auf das nächste, und dann kommt es, wenn ich gerade"] 
            },
            { 
                t: "Rohr mit Hammer 'zurechtbiegen'", 
                req: "hammer",
                next: "path_leak_hammer", 
                m: 5, l: 0, a: 10, b: 20, 
                r: "Du setzt den Hammer als Hebel an und drückst. KNACK! Das morsche Rohr bricht komplett ab. Ein Schwall kaltes Wasser ergießt sich über das Rack. Katastrophe!",
                d: ["Zurechtgebogen", "Ein Rohr tropfte auf den Switch, und ich wollte es mit dem Hammer zurechtbiegen. Es brach ab. Das Wasser war sehr kalt und kam alles auf einmal. Ich hatte das Rohrende noch in der Hand, als ich es Kevin zu erklären versuchte."] 
            }
        ]
    },
    {
        id: "srv_leak_2a",
        title: "Die Wasserbomben-Gefahr",
        reqStory: "path_leak_tape",
        text: "Du schaust nach deiner Tape-Konstruktion. Das Wasser hat sich gestaut. Das Tape hat sich gedehnt und bildet jetzt eine pralle, literschwere Blase direkt über dem Server. Sieht aus wie ein Euter.",
        opts: [
            { 
                t: "Mehr Tape drumwickeln", 
                req: "tape", 
                m: 5, l: 10, a: 0, b: 5, 
                r: "Du stabilisierst die Blase mit noch mehr Klebeband, bis ein Kokon entstanden ist. Hoffentlich platzt der nie.",
                d: ["Ein Kokon", "Mein Tape am Rohr hat eine Blase gebildet, mit einem Liter Wasser darin, genau über dem Server. Ich habe noch mehr Tape darum gewickelt. Sie bewegt sich, wenn man vorbeigeht. Kevin fragt, wann es schlüpft."] 
            },
            { 
                t: "Schüssel drunter & wegrennen", 
                m: 2, l: 5, a: -5, b: 10, 
                r: "Wenn das platzt, willst du nicht im Raum sein. Du stellst eine Schüssel zur Gewissensberuhigung auf den Boden und fliehst.",
                d: ["Eine Schüssel", "Über dem Server hängt eine Wasserblase im Tape, das ich {since} um das Rohr gewickelt habe. Ich habe eine Müslischüssel daruntergestellt und bin gerannt. Die Schüssel ist aus der Teeküche, sie hat einen Bären innen."] 
            },
            { 
                t: "Vorsichtig anstechen & ablassen", 
                req: "screw",
                m: 15, l: -5, a: 5, b: 0, 
                r: "Ganz vorsichtig... PIEKS. Du fängst den Strahl mit einem Becher auf. Du brauchst 20 Becher, aber die Blase ist weg. Maßarbeit.",
                d: ["Zwanzig Becher", "Ganz vorsichtig eine Wasserblase im Serverraum angestochen und mit Bechern aufgefangen. Zwanzig Stück. Sie standen dann alle auf dem Rack. Holger kam herein und hat sich einen genommen, bevor ich etwas sagen konnte."] 
            }
        ]
    },
    {
        id: "srv_leak_2b",
        title: "Land unter",
        reqStory: "path_leak_bucket",
        text: "Du kommst zurück in den Serverraum. Es ist still. Kein 'Pling' mehr. Der Eimer ist nämlich voll und übergelaufen. Eine große Pfütze breitet sich Richtung Stromverteiler aus.",
        opts: [
            { 
                t: "Schild 'Vorsicht Rutschgefahr' aufstellen", 
                m: 2, l: 15, a: -5, b: 10, 
                r: "Rechtlich bist du jetzt abgesichert. Technisch gesehen steht der Stromverteiler immer noch im Wasser. Aber du hast Feierabend.",
                d: ["Vorsicht Rutschgefahr", "Der Eimer unter dem Rohr war voll und lief über, Richtung Stromverteiler. Ich habe das gelbe Schild aufgestellt. Es schwamm ein Stück. Dann bin ich gegangen, auf den Fersen."] 
            },
            { 
                t: "Alles aufwischen", 
                m: 30, l: -20, a: 10, b: -5, 
                r: "Du kriechst mit Papierhandtüchern auf dem Boden rum. Deine Hose wird nass, dein Rücken schmerzt. Der bequeme Weg schickt seine Rechnung sofort.",
                d: ["Mit Papierhandtüchern", "Im Serverraum war es still, kein Pling mehr, und da wusste ich es schon. Der Eimer, den ich {since} hingestellt hatte, war übergelaufen. Drei Packungen Papierhandtücher. Meine Knie haben jetzt das Muster vom Doppelboden."] 
            },
            { 
                t: "Putzkolonne rufen", 
                m: 5, l: 10, a: -5, b: 5, 
                r: "'Hier ist... äh... was ausgelaufen.' Die Putzkraft rollt mit den Augen, macht es aber weg. Du stehst daneben und gibst unnötige Tipps.",
                d: ["Da ist noch was", "Die Putzkraft hat die Pfütze vom Klimarohr weggewischt, und ich stand daneben. Da ist noch was, habe ich gesagt. Sie hat mir den Mopp hingehalten, eine ganze Weile, ohne ein Wort."] 
            }
        ]
    },
    {
        id: "srv_leak_2c",
        title: "Wasserschaden-Bingo",
        reqStory: "path_leak_hammer",
        text: "Das Wasser läuft. Der Switch blinkt wild. Es riecht nach Ozon. Du musst handeln, bevor der 50.000€ Schaden amtlich wird.",
        opts: [
            { 
                t: "Schuld auf Dachschaden schieben", 
                m: 5, l: 10, a: -10, b: 0, 
                r: "Du machst Fotos vom kaputten Rohr. 'Baumangel! Höhere Gewalt!' Die Versicherung zahlt. Niemand fragt nach dem Hammer.",
                d: ["Baumangel", "Fotos von dem Rohr gemacht, das ich {since} mit dem Hammer abgebrochen habe. Höhere Gewalt, habe ich geschrieben. Die Versicherung zahlt. Auf dem dritten Bild liegt der Hammer, ich habe es dann doch nicht mitgeschickt."] 
            },
            { 
                t: "In Reis einlegen", 
                m: 15, l: 5, a: -15, b: 10, 
                r: "Du kippst den Kantinen-Reis in den Server. Es bringt technisch nichts, sieht aber so aus, als hättest du einen Plan. Der Switch stirbt trotzdem.",
                d: ["Kantinenreis", "Der nasse Switch liegt in Reis, aus der Kantine, zwei Kilo. Er war schon gekocht. Der Koch hat gefragt, für wie viele Personen. Der Switch ist trotzdem gestorben, er riecht jetzt nach Curry."] 
            },
            { 
                t: "Mit Föhn trocknen", 
                m: 20, l: -10, a: 5, b: -5, 
                r: "Du föhnst die Platinen trocken. Es dauert ewig. Tatsächlich gehen die Lichter wieder an! Ein Wunder (oder Glück). Korrosion ist ein Problem für später.",
                d: ["Geföhnt", "Den nassen Core-Switch mit dem Föhn getrocknet, Platine für Platine. Die Lichter gingen wieder an, eins nach dem anderen. Ich habe den Föhn auf 'kalt' gestellt und noch eine Weile gehalten, zum Abschluss."] 
            }
        ]
    },
    {
        id: "srv_pw_list_1",
        title: "Versteckte Notiz",
        text: "Hinter Rack 5 klebt ein vergilbter Zettel mit Tesafilm. Darauf steht in krakeliger Schrift: 'TOP SECRET - NUR FÜR ADMINS'. Der Zettel sieht aus, als hinge er dort schon seit Windows 95.",
        opts: [
            { 
                t: "Ehrfürchtig hängen lassen", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du drückst den Tesafilm wieder fest. Das ist IT-Archäologie und Kulturgut. Wer das entfernt, löscht wahrscheinlich auch versehentlich das Backup.",
                d: ["TOP SECRET", "Hinter Rack 5 klebt ein alter Zettel, 'NUR FÜR ADMINS'. Ich habe den Tesafilm wieder festgedrückt und ihn nicht gelesen. Er ist seit Windows 95 da. Seitdem überlege ich, was wohl daraufsteht."] 
            },
            { 
                t: "Den Zettel neugierig entziffern", 
                next: "path_pw_decipher", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Es sind keine Passwörter. Es ist das Vermächtnis deines Vorgängers: 'Ich habe das Internet in einer schwarzen Kiste ganz unten im Rack versteckt. Wenn Google down ist, müsst ihr die Kiste schütteln. P.S.: Trau niemals dem Drucker.' Weise Worte.",
                d: ["Trau niemals dem Drucker", "Hinter Rack 5 hängt ein Zettel von meinem Vorgänger. Das Internet sei in einer schwarzen Kiste, ganz unten, und wenn Google weg ist, soll man sie schütteln. Und dem Drucker nicht trauen. Ich habe zum Drucker hinübergesehen. Er war an."] 
            }
        ]
    },
    {
        id: "srv_pw_list_2a",
		char: "Dr. Wichtig",
        title: "Der Google-Crash",
        reqStory: "path_pw_decipher",
        text: "Ein Schrei hallt durch die Firma: 'GOOGLE IST DOWN!' Panik bricht aus. Die Senior-Admins tippen wild auf Konsolen: 'DNS-Fehler! Backbone-Timeout!' Nichts hilft. Der Chef läuft rot an.",
        opts: [
            { 
                t: "Logisch vorgehen und den Router neu starten", 
				rep: { "Dr. Wichtig": -2 },
                m: 20, l: -10, a: 5, b: 0, 
                r: "Du ignorierst den okkulten Rat und startest den Cisco-Router neu. Es bringt... nichts. 20 Minuten später geht es von alleine wieder. Der Chef brummt unzufrieden: 'Das dauerte viel zu lange.'",
                d: ["Logisch vorgegangen", "Google war weg, das ganze Haus schrie, und ich habe den Router neu gestartet, statt die Kiste zu schütteln, von der auf dem Zettel stand. Es half nichts. Nach zwanzig Minuten ging es von allein. Im Rack unten blinkte etwas."] 
            },
            { 
                t: "Dem Drucker misstrauen", 
				rep: { "Dr. Wichtig": -10 },
                m: 5, l: 10, a: -20, b: 10, 
                r: "Der Zettel warnte auch vor dem Drucker. Du starrst das Gerät böse an, während die Firma Geld verliert. Der Chef schreit: 'Müller! Was machen Sie da?! Fixen Sie das WLAN!' Das gab Ärger.",
                d: ["Dem Drucker misstraut", "Als Google ausfiel, dachte ich an den Zettel hinter Rack 5 und habe den Drucker angesehen. Lange. Der Chef schrie, was ich da mache. Der Drucker hat dann von selbst eine leere Seite ausgegeben."] 
            },
            { 
                t: "Die 'Schwarze Kiste' schütteln", 
				rep: { "Dr. Wichtig": 10 },
                m: 5, l: -5, a: 15, b: -10, 
                r: "Du kriechst nach unten und schüttelst die verstaubte schwarze Box. KLACK. Die LEDs springen auf Grün. Das Internet ist zurück! Der Chef klopft dir begeistert auf die Schulter: 'Hexerei, Müller! Aber gute Arbeit!'",
                d: ["Die schwarze Kiste", "Google war down, und ich bin unter das Rack gekrochen und habe eine schwarze Kiste geschüttelt. So stand es auf dem Zettel, den ich {since} gefunden habe. Es klackte, und das Internet war wieder da. In der Kiste ist etwas Loses, etwa so groß wie eine Walnuss."] 
            }
        ]
    },
    {
        id: "srv_label_fail",
        title: "Der Elektriker-Fail",
        text: "Du starrst auf das Bedienfeld der Klimaanlage. Ein handgeschriebener Zettel klebt über den Reglern: 'ACHTUNG: Der Elektriker war farbenblind! BLAU heizt (Warm) und ROT kühlt (Kalt)! Nicht anfassen, wird erst beim nächsten Umbau repariert.'",
        opts: [
            { 
                t: "Zettel ignorieren", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "Du gehst weiter. Farben sind schließlich genormt, oder? Was könnte da schon schiefgehen.",
                d: ["Farben sind genormt", "An der Klimaanlage klebt ein Zettel, der Elektriker sei farbenblind gewesen, Blau heize und Rot kühle. Ich bin weitergegangen. Drei Schritte später wusste ich nicht mehr, welche es war."] 
            },
            { 
                t: "Anlage genauer untersuchen", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Tatsächlich. Die Kabel sind vertauscht. Rot geht zum Kompressor (Kalt), Blau zur Heizspirale (Warm). Völlig absurd. Gut, dass du nachgesehen hast.",
                d: ["BLAU heizt", "Hinter die Klimaanlage gesehen, wegen des Zettels. Er stimmt. Blau geht zur Heizung und Rot zum Kühlen, der Elektriker war farbenblind. In der Ecke steht sein Name, in Grün. Vielleicht dachte er, es sei Schwarz."] 
            }
        ]
    },
    {
        id: "srv_port_warning",
        title: "Das Warnschild am Switch",
        text: "Am Haupt-Switch klebt ein riesiges Schild über Port 42: 'NICHT BENUTZEN! Kurzschluss-Gefahr! Wer hier was einsteckt, grillt den ganzen Switch!'",
        opts: [
            { 
                t: "Schild gerade rücken", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Port 42 ist böse. Verstanden. Gut, dass das Schild da hängt.",
                d: ["Port 42", "Am großen Switch hängt ein Schild über Port 42, wer da etwas einsteckt, grillt alles. Das Schild hing schief. Ich habe es gerade gerückt und bin dabei mit dem Ellbogen sehr nah an Port 41 gewesen."] 
            },
            { 
                t: "Ignorieren", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du hast es eilig. Hoffentlich behältst du das trotzdem im Hinterkopf.",
                d: ["Keine Zeit für Schilder", "Am Switch klebt ein riesiges Schild, und ich hatte es eilig. Irgendein Port, den man nicht benutzen soll. Es war eine Zahl mit einer Vier. Oder die Zahl war vierundzwanzig, dann ist es ja mit einer Zwei."] 
            }
        ]
    },
    {
        id: "srv_crying_elster",
		char: "Frau Elster",
        title: "Tränen im Serverraum",
        text: "Du hörst ein leises Wimmern hinter Rack 4. Es ist Frau Elster aus der Buchhaltung. Sie sitzt auf dem Boden, das Gesicht in den Händen vergraben. 'Ich kann das alles nicht mehr...', flüstert sie.",
        opts: [
            { 
                t: "'Alles okay mit der Bilanz?'", 
                rep: { "Frau Elster": -5 },
                m: 10, l: 0, a: 10, b: 5, 
                r: "Sie schaut dich entsetzt an. 'Ist Ihnen Arbeit wichtiger als Menschen?!' Sie rennt weinend raus.",
                d: ["Und die Bilanz?", "Hinter Rack 4 saß Frau Elster und weinte. Ob mit der Bilanz alles in Ordnung ist, habe ich gefragt. Sie ist hinausgelaufen. Auf dem Boden lag noch ihr Taschentuch, gebügelt, mit einem E darauf."] 
            },
            { 
                t: "'Wie geht es Rüdiger?'",
                rep: { "Frau Elster": 10 },
                m: 15, l: 10, a: -20, b: -5, 
                r: "Sie blickt überrascht auf. Ein kleines Lächeln erscheint. 'Rüdiger... ja, der wartet zuhause. Er braucht sein Futter.' Sie wischt sich die Tränen weg. 'Danke, Herr Müller. Ich gehe jetzt heim zu ihm.' Du hast ihren Tag gerettet.",
                d: ["Er wartet zu Hause", "Frau Elster saß weinend im Serverraum, hinter Rack 4. Ich habe gefragt, wie es Rüdiger geht. Da hat sie hochgesehen. Er braucht sein Futter. Sie ist nach Hause gegangen, mitten am Tag, das hat sie noch nie gemacht."] 
            },
            { 
                t: "Leise wieder rausgehen", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du gehst rückwärts zur Tür und ziehst sie so leise zu, wie eine Serverraumtür eben zugeht. Das Summen der Racks deckt den Rest. Ihr redet später nicht darüber.",
                d: ["Rückwärts zur Tür", "Im Serverraum weinte jemand, es war Frau Elster. Ich bin rückwärts hinausgegangen, ganz leise. Später am Kopierer hat sie mich gesiezt wie immer. Sie hat mir aber den Vortritt gelassen."]
            }
        ]
    },
    {
        id: "srv_update_fail_1",
        title: "Der kritische Patch",
        text: "Auf dem Dashboard blinkt es rot: 'Kritische Sicherheitslücke in der Zeiterfassung! Patch verfügbar.' Der Vertrieb gibt eine Runde Döner aus, das halbe Haus steht dort Schlange. Niemand ist eingeloggt. Der perfekte Moment?",
        opts: [
            { 
                t: "Sofort das Update installieren", 
                next: "path_update_patch", 
                m: 20, l: -10, a: 20, b: -10, 
                r: "Update läuft durch! Aber: Der 'Stempeln'-Button ist jetzt grün statt blau. Eine Stunde später bricht totale Panik aus. 'ALLES SIEHT ANDERS AUS!' Das Telefon glüht. Du hast das Layout verändert, du Monster.",
                d: ["Der Button ist grün", "Die Zeiterfassung hatte eine Lücke, und ich habe das Update gemacht, während alle beim Döner standen. Der Knopf ist jetzt grün statt blau. 'ALLES SIEHT ANDERS AUS!' Einer hat gefragt, ob er noch bei uns arbeitet."] 
            },
            { 
                t: "Wegklicken - never change a running system", 
                next: "path_update_ignore", 
                m: 2, l: 10, a: -10, b: 0, 
                r: "Du klickst die Warnung weg. Wenn russische Hacker kommen, ist das ein Problem für das Zukunfts-Ich. Jetzt ist erstmal Pause und der Döner wird kalt.",
                d: ["Der Döner wird kalt", "Eine rote Warnung weggeklickt, kritische Sicherheitslücke in der Zeiterfassung. Es gab Döner. Beim Essen dachte ich kurz daran, dann kam die Knoblauchsoße. Sie ist auf dem Hemd, die Warnung ist weg."] 
            }
        ]
    },
    {
        id: "srv_update_fail_2a",
        title: "Heise Online News",
        reqStory: "path_update_patch",
        text: "Du liest genervt die IT-News, während User sich immer noch über den grünen Button beschweren. Schlagzeile: 'Massive Ransomware-Welle nutzt Lücke in Zeit-Software. Tausende Firmen verschlüsselt.' Nur deine nicht.",
        opts: [
            { 
                t: "Arrogante Rundmail schreiben", 
                m: 10, l: 0, a: -20, b: -5, 
                r: "'Betreff: Gern geschehen.' Du erklärst, dass der grüne Button sie vor dem Ruin gerettet hat. Plötzlich ist Ruhe.",
                d: ["Gern geschehen", "Tausende Firmen sind verschlüsselt, wegen der Lücke, die ich {since} geschlossen habe. Ich habe eine Rundmail geschrieben, Betreff: 'Gern geschehen'. Es kam eine einzige Antwort. Ob man den Knopf auch in Türkis haben könne."] 
            },
            { 
                t: "Den Button per CSS wieder blau färben", 
                m: 15, l: -5, a: -5, b: 0, 
                r: "Du hackst das CSS, damit der Button wieder blau ist. Die Sicherheit bleibt, die User sind glücklich. Du bist der stille Wächter.",
                d: ["Wieder blau", "Den grünen Knopf in der Zeiterfassung blau gefärbt, eine Zeile. Das Update ist noch darin, nur sieht man es nicht. Alle sind zufrieden. Jemand hat gesagt: 'Na also, warum nicht gleich so.'"] 
            },
            { 
                t: "Schadenfreude genießen", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "Du lehnst dich zurück und liest die Berichte über brennende Serverräume bei der Konkurrenz. Der Kaffee schmeckt heute besonders gut.",
                d: ["Bei der Konkurrenz brennt es", "Die Nachrichten gelesen, halb Deutschland ist verschlüsselt, wir nicht, wegen des Updates. Ich habe die Füße hochgelegt und jeden Firmennamen laut vorgelesen. Bei einem hatte ich mich mal beworben."] 
            }
        ]
    },
    {
        id: "srv_update_fail_2b",
        title: "Die neuen Kollegen",
        reqStory: "path_update_ignore",
        text: "Du prüfst die Stempelzeiten. Komisch. Neben 'Müller' und 'Schmidt' stehen da plötzlich 'Vladimir', 'Igor' und 'Botnet_Warrior_99'. Sie arbeiten alle 24 Stunden am Tag und haben Admin-Rechte.",
        opts: [
            { 
                t: "Bei HR nachfragen: 'Haben wir expandiert?'", 
				rep: { "Dr. Wichtig": -2 },
                m: 10, l: 0, a: -5, b: 20, 
                r: "Die HR fällt aus allen Wolken. Der Chef bekommt Wind davon. 'Wieso haben wir Mitarbeiter in St. Petersburg?!' Du musst zum Rapport.",
                d: ["Haben wir expandiert?", "In der Zeiterfassung stehen jetzt Vladimir, Igor und Botnet_Warrior_99, seit ich {since} das Update weggeklickt habe. Sie machen nie Pause. Ich habe bei der HR gefragt, ob wir expandiert haben. Der Chef wollte ihre Urlaubsanträge sehen."] 
            },
            { 
                t: "Die 'Mitarbeiter' einfach weiterschürfen lassen", 
                m: 5, l: 10, a: -10, b: 10, 
                r: "Sie scheinen nur Rechenleistung für Krypto zu klauen. Du lässt sie gewähren und zweigst 10% für dich ab. Ein riskantes Spiel mit der russischen Mafia.",
                d: ["Zehn Prozent", "Drei neue Kollegen aus Russland arbeiten rund um die Uhr auf unserem Server, eingestellt hat sie keiner. Ich lasse sie schürfen und nehme zehn Prozent. Botnet_Warrior_99 hat mir ein Herz geschickt."] 
            },
            { 
                t: "Panisch die Datenbank bereinigen und patchen", 
                m: 60, l: -20, a: 20, b: 0, 
                r: "Heimlich löschst du die Accounts und spielst das Update ein. Du schwitzt Blut und Wasser. Hoffentlich haben sie keine Backdoor hinterlassen.",
                d: ["Vladimir gelöscht", "Vladimir, Igor und Botnet_Warrior_99 heimlich aus der Zeiterfassung gelöscht und dann das Update gemacht, das ich {since} vertagt hatte. Mein Hemd war durch. Igor hatte 312 Überstunden, die hat er jetzt nicht mehr."] 
            }
        ]
    },
    {
        id: "srv_consultant_fail_1",
        title: "Der teure Berater",
        text: "Ein externer 'Senior Strategy Consultant' (Tagessatz: 2000€) hat gerade den Stecker des Haupt-Servers gezogen, um sein iPhone zu laden. Alles ist aus. Der Chef reißt die Tür auf: 'WIESO STEHT DER BETRIEB?!'",
        opts: [
            { 
                t: "Stecker wieder reinrammen", 
                next: "consultant_psu",
                m: 5, l: 0, a: 10, b: 20, 
                r: "Funkenflug. Der Server fährt hoch, aber das Netzteil ist durchgebrannt. Der Berater tippt auf seinem Handy: 'Hardware veraltet. Empfehle Neukauf.' Du grinst böse. 'Wird erledigt.'",
                d: ["Funkenflug", "Ein Berater für zweitausend Euro am Tag hat den Hauptserver ausgesteckt, um sein Telefon zu laden. Ich habe den Stecker wieder hineingerammt. Es hat gefunkt. Er empfiehlt einen Neukauf. Bei vier Prozent Akku hatte er angefangen, jetzt sind es sechs."] 
            },
            { 
                t: "Berater anschreien", 
                next: "consultant_war",
				rep: { "Dr. Wichtig": -5 },
                m: 2, l: 0, a: -20, b: 50, 
                r: "Du brüllst den Gast an. Der Chef wird blass. 'Müller! Benehmen Sie sich! Abmahnung wegen unprofessionellem Verhalten!' Der Berater grinst.",
                d: ["Vor den Augen des Chefs", "Den Berater angeschrien, der für sein iPhone den Server vom Strom genommen hat. Der Chef wurde blass, wegen mir. Es gibt eine Abmahnung. Der Berater hat gegrinst und sein Ladekabel ganz langsam aufgewickelt."] 
            },
            { 
                t: "Auf den Berater zeigen",
				rep: { "Dr. Wichtig": -2 },
                m: 10, l: -5, a: 30, b: 10, 
                r: "Der Berater lacht glatt: 'Ah, Herr Müller wollte mir gerade die USV demonstrieren und hat wohl das falsche Kabel erwischt. Schlechtes Briefing!' Der Chef nickt. Du kochst vor Wut.",
                d: ["Schlechtes Briefing", "Der Berater hat den Hauptserver ausgesteckt, und ich habe auf ihn gezeigt. Ich hätte ihm die USV vorgeführt, sagte er, und das falsche Kabel erwischt. Der Chef hat genickt. In der Steckdose steckte noch sein Ladegerät."] 
            }
        ]
    },
    {
        id: "srv_consultant_fail_2b",
        title: "Das Gold-Netzteil",
        reqStory: "consultant_psu",
        text: "Das Ersatzteil ist da. Weil der Berater meinte, wir bräuchten 'High-End', hast du das 'Titan-Master 9000' bestellt: Handgelötet, RGB-Beleuchtung, Military-Grade. Preis: 4.800€. Der Chef starrt fassungslos auf die Rechnung.",
        opts: [
            { 
                t: "Den Berater zitieren", 
				rep: { "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 0, b: -5,
                r: "'Der Berater sagte: Keine Kosten scheuen für Stabilität.' Der Chef verfärbt sich gefährlich. 'Dieser Idiot! Aber gut, wenn er es empfohlen hat...' Du bist fein raus.",
                d: ["Keine Kosten scheuen", "4.800 Euro für ein Netzteil, handgelötet, mit Beleuchtung. Der Berater sagte High-End, habe ich dem Chef erklärt. Er wechselte die Farbe. 'Dieser Idiot!' Er meinte den Berater, ich habe zweimal nachgefragt."] 
            },
            { 
                t: "Technik-Geschwafel nutzen", 
                m: 5, l: 5, a: -10, b: 0, 
				rep: { "Dr. Wichtig": 2 },
                r: "'Das ist das einzige Modell, das mit unserer Legacy-Software kompatibel ist, Chef.' Er seufzt. 'Na gut. Bauen Sie es ein.' Er hat keine Ahnung, dass ein 50€ Teil gereicht hätte.",
                d: ["Das einzige Modell", "Dem Chef erzählt, nur das Titan-Master 9000 laufe mit unserer alten Software. Er hat geseufzt und unterschrieben. Es gab auch eins für fünfzig Euro, das lag im Regal. Ich habe ein Buch davorgestellt."] 
            },
            { 
                t: "Genüsslich einbauen", 
				rep: { "Dr. Wichtig": -2 },
                m: 30, l: -5, a: -15, b: 5, 
                r: "Du schraubst das Monster in das Rack. Es leuchtet in Regenbogenfarben. Es ist völlig überdimensioniert, aber es ist DEINS. Rache ist süß (und teuer).",
                d: ["In Regenbogenfarben", "Das Titan-Master 9000 eingebaut, weil der Berater {since} das alte Netzteil auf dem Gewissen hatte. Es leuchtet in allen Farben. Rack 2 daneben wirkt jetzt grau. Kevin hat gefragt, ob es auch Musik macht."] 
            }
        ]
    },
    {
        id: "srv_consultant_fail_2c",
        title: "Die offizielle Beschwerde",
        reqStory: "consultant_war",
        text: "Der Berater wedelt mit einem laminierten Dokument. 'Bezüglich unseres Disputs. Ich habe hier eine formelle Beschwerde wegen 'Toxischer Arbeitsatmosphäre'. Unterschreiben Sie, oder ich empfehle dem Vorstand Outsourcing.'",
        opts: [
            { 
                t: "'Da fehlt Formular 7b.'", 
                m: 5, l: 10, a: 10, b: 10, 
                r: "Du schaust das Papier an. 'Das ist das alte Formular von 2018. Ohne Passierschein A38 kann ich das nicht annehmen.' Der Berater ist verwirrt und zieht ab.",
                d: ["Da fehlt Formular 7b", "Der Berater wollte meine Unterschrift unter eine Beschwerde über mich, laminiert. Das ist das alte Formular, habe ich gesagt, von 2018. Er ging nachsehen. Auf einem laminierten Blatt hätte der Kuli sowieso nicht geschrieben."] 
            },
            { 
                t: "'Raus aus meinem Serverraum!'", 
				rep: { "Dr. Wichtig": -2 },
                m: 2, l: 0, a: -20, b: 40, 
                r: "Du wirfst ihn raus. Er droht mit Anwälten. Der Chef ist sauer, aber die Kollegen feiern dich als Helden des Widerstands.",
                d: ["Raus aus meinem Serverraum", "Dem Berater, den ich {since} angeschrien habe, noch einmal die Tür gezeigt. Er drohte mit Anwälten. Im Flur haben drei Leute geklatscht, und einer hat ihm den Koffer nachgetragen, damit er nicht zurückkommt."] 
            },
            { 
                t: "Klein beigeben & unterschreiben", 
                m: 10, l: 5, a: -10, b: -20, 
                r: "Du unterschreibst zähneknirschend. Der Berater lächelt süffisant. 'Geht doch. Synergie durch Kooperation.' Der Chef ist fürs Erste besänftigt. Dein Stolz hat dieses Meeting nicht überlebt.",
                d: ["Synergie durch Kooperation", "Die Beschwerde über mich selbst unterschrieben, der Berater hielt mir den Stift hin. 'Geht doch.' Der Stift war aus Metall und sehr schwer. Ich habe ihn aus Versehen eingesteckt und nicht zurückgebracht."] 
            }
        ]
    },
    {
        id: "srv_dust_disaster_1",
        title: "Der verstaubte Server",
        text: "Der alte Backup-Server 'Methusalem' ist unter einer 5cm dicken Staubschicht begraben. Die Lüfter japsen und die Temperatur-LED blinkt rot. Das ist Brandgefahr!",
        opts: [
            { 
                t: "Gründlich mit Druckluft reinigen", 
                next: "srv_dust_2a",
                m: 20, l: -10, a: 5, b: 0, 
                r: "PFFFFT. Eine graue Wolke hüllt dich ein. Du holst kiloweise Staub aus den Kühlrippen. Plötzlich drehen die Lüfter hoch, die LED wird grün. Die Kiste rennt wie am ersten Tag. Mist.",
                d: ["Fünf Zentimeter", "Den alten Backup-Server ausgeblasen, da lagen fünf Zentimeter Staub drauf. Es wurde sehr dunkel im Raum. Danach lief er wie neu. In meinem linken Ohr ist noch etwas davon, ich höre es, wenn ich nicke."] 
            },
            { 
                t: "Staubmuster malen", 
                next: "srv_dust_2b",
                m: 5, l: 10, a: -5, b: 0, 
                r: "Du malst mit dem Finger einen Smiley in den dicken Staub auf dem Gehäuse. Er grinst dich schief an. Sieht gleich viel freundlicher aus.",
                d: ["Smiley auf Methusalem", "Methusalem heißt der alte Backup-Server, und der Staub darauf ist fünf Zentimeter dick. Ich habe ein Gesicht hineingemalt. Es ist etwas schief geworden. Ein Auge ist größer, als würde es etwas ahnen."] 
            }
        ]
    },
    {
        id: "srv_dust_disaster_2a",
		char: "Dr. Wichtig",
        title: "Das Budget-Problem",
        reqStory: "srv_dust_2a",
        text: "Der Chef bleibt im Serverraum stehen und lauscht dem kraftvollen Surren. 'Hören Sie das, Müller? Methusalem läuft ja wie ein Neuwagen! Da können wir den Antrag für den neuen Server (15.000€) ja stornieren.' Dein Herz bleibt stehen.",
        opts: [
            { 
                t: "Trotzdem auf Neukauf bestehen",
				rep: { "Dr. Wichtig": -2 },
                m: 15, l: 0, a: 10, b: 20,
                r: "'Das ist nur das letzte Aufbäumen vor dem Tod!' Der Chef winkt ab. 'Solange er blinkt, bleibt er.' Du hast jetzt einen schnellen, alten Server und einen genervten Chef.",
                d: ["Solange er blinkt", "Seit ich Methusalem {since} ausgeblasen habe, surrt er, und der Chef streicht den neuen Server. Fünfzehntausend Euro. Das ist das letzte Aufbäumen, habe ich gesagt. Der Chef hielt die Hand an das Blech, wie bei einem Pferd."] 
            },
            { 
                t: "Den Lüfter heimlich wieder drosseln", 
                m: 10, l: -5, a: -20, b: 10,
                r: "Du klemmst heimlich ein Stück Pappe in den Lüfter. Der Server überhitzt sofort. Der Chef seufzt: 'Na gut. Ich bestelle Ersatz.' Er kauft den billigsten 'Refurbished'-Server auf eBay. Jetzt hast du Elektroschrott am Hals.",
                d: ["Ein Stück Pappe", "Pappe in den Lüfter vom alten Server geklemmt, damit wir einen neuen kriegen. Es hat gewirkt. Der neue kommt von eBay und ist älter. Der Verkäufer hat dazugeschrieben: 'Lief bis zuletzt.'"] 
            },
            { 
                t: "Post-It 'Legends never die' kleben", 
				rep: { "Dr. Wichtig": 5 },
                m: 2, l: 5, a: 5, b: -10,
                r: "Du akzeptierst dein Schicksal. Du klebst ein Post-It an den Server: 'Nicht ausschalten, sonst stirbt er.' Der Chef nickt zufrieden über die Sparmaßnahme.",
                d: ["Legends never die", "Der Chef findet Methusalem wunderbar und kauft nichts. Ich habe einen Zettel an das Gehäuse geklebt: nicht ausschalten, sonst stirbt er. Der Chef hat ihn gelesen und mit dem Daumen fester gedrückt."] 
            }
        ]
    },
    {
        id: "srv_dust_disaster_2b",
        title: "Staub-Therapie",
        reqStory: "srv_dust_2b",
        text: "Du flüchtest vor einem User ('Mein Mauszeiger ist weg!') in den Serverraum. Hier ist es kühl und laut. Du siehst deinen Staub-Smiley auf dem Backup-Server.",
        opts: [
            { 
                t: "Das Muster zum Zen-Garten verfeinern", 
                m: 10, l: 5, a: -15, b: 0,
                r: "Du ziehst weitere Linien. Ein Fraktal aus Staub. Es hat etwas Meditatives, wie ein Zen-Garten. Dein Puls beruhigt sich. Die Welt ist okay.",
                d: ["Zen-Garten auf Blech", "Vor einem Mann ohne Mauszeiger in den Serverraum geflohen. Dort war noch das Gesicht, das ich {since} in den Staub gemalt hatte. Ich habe Linien darum gezogen, eine nach der anderen. Er hat ihn inzwischen gefunden, der Zeiger war auf dem zweiten Bildschirm."] 
            },
            { 
                t: "Mit dem Ärmel wegwischen", 
                m: 5, l: -5, a: -10, b: 0,
                r: "Ein Wisch mit dem Ärmel. Der Staub ist weg (auf deinem Pulli). Eine saubere Oberfläche.",
                d: ["Auf dem Pullover", "Das Gesicht im Staub von Methusalem weggewischt, das ich {since} gemalt hatte. Mit dem Ärmel. Draußen suchte noch jemand seinen Mauszeiger. Auf dem Pullover sieht man jetzt ein halbes Auge."] 
            }
        ]
    },
    {
        id: "srv_overheat_warning_1",
        title: "Hitzeflimmern",
        text: "Server 'Berta' (Gehaltsabrechnung) glüht. Der Lüfter steht still, es riecht beißend nach heißem Silizium. Wenn Berta stirbt, sind die Lohndaten weg.",
        opts: [
            { 
                t: "Aufschrauben & Luft zufächeln", 
                req: "screw", 
                m: 45, l: -15, a: 20, b: 0, 
                r: "Du schraubst das Gehäuse auf. Du stehst 45 Minuten daneben und wedelst mit einem Klemmbrett frische Luft hinein. Dein Arm fällt fast ab, aber Berta überlebt.",
                d: ["45 Minuten gewedelt", "Bertas Lüfter stand, und Berta macht die Gehälter. Ich habe sie aufgeschraubt und ihr mit einem Klemmbrett Luft zugefächelt. 45 Minuten. Meine rechte Hand winkt seither, wenn ich sie nicht festhalte. Zwei Leute haben zurückgewinkt."] 
            },
            { 
                t: "Dyson-Ventilator vom Chef klauen", 
                next: "path_overheat_dyson",
                m: 20, l: -5, a: 5, b: 15, 
                r: "Du holst den 800€-Ventilator aus dem Chef-Büro. Berta wird luxuriös gekühlt. Aber oben im Büro beginnt das große Schwitzen.",
                d: ["Ein Ventilator ohne Flügel", "Berta mit den Gehaltsdaten glühte, da habe ich den Ventilator aus dem Büro vom Chef geholt. Er kostet 800 Euro und hat in der Mitte ein Loch. Berta wurde kühl. Oben ging das erste Fenster auf."] 
            },
            { 
                t: "Tür zu & das Beste hoffen", 
                next: "path_overheat_ignore",
                m: 5, l: 10, a: 0, b: 50, 
                r: "Du gehst einfach. 10 Minuten später stirbt Berta den Hitzetod. Stille im Serverraum. Dafür Lärm im Flur.",
                d: ["Tür zu", "Berta roch nach heißem Silizium, und ich bin gegangen. Nach zehn Minuten war es sehr still im Serverraum. Im Flur nicht. Auf Berta waren die Gehälter."] 
            },
            { 
                t: "Brutale Lösung: CO2-Löscher", 
                req: "fire_ext", 
                next: "path_overheat_co2",
                m: 5, l: -10, a: 10, b: -10, 
                r: "PFFFFT! Ein eiskalter CO2-Stoß direkt in den Lufteinlass. Die Temperatur fällt schockartig auf -10 Grad. Berta schnurrt wieder, ist aber nun ein Eisblock.",
                d: ["Minus zehn Grad", "Berta hat gebrannt, beinahe, und ich habe ihr den CO2-Löscher in den Lufteinlass gehalten. Sie ist jetzt weiß. Man kann mit dem Fingernagel hineinschreiben. Ich habe 'Gehälter' geschrieben, damit es keiner verwechselt."] 
            }
        ]
    },
    {
        id: "srv_overheat_warning_2a",
        title: "Eiszeit",
        reqStory: "path_overheat_co2",
        text: "Berta läuft super, aber durch den CO2-Schock bildet sich Kondenswasser auf der Platine. Es fängt an zu tropfen. Wasser und Strom sind keine Freunde.",
        opts: [
            { 
                t: "Mit Föhn trocknen", 
                m: 15, l: -5, a: 10, b: 0, 
                r: "Du holst einen Föhn und trocknest die Pfützen vorsichtig weg. Es ist ein Tanz auf dem Vulkan, aber du verhinderst den Kurzschluss.",
                d: ["Berta geföhnt", "Berta taute, und das Wasser lief auf die Platine. Ich habe sie geföhnt, auf der kleinen Stufe, von den Spitzen zum Ansatz. Frau Elster stand in der Tür und hat gewartet, bis ich fertig war. Es ging um ihr Gehalt."] 
            },
            { 
                t: "Reis drüber kippen", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "Der gute alte Reis-Trick. Sieht unprofessionell aus, saugt aber die Feuchtigkeit auf. Hoffentlich kocht der Reis nicht auf der CPU.",
                d: ["Zwei Kilo Reis", "Reis über Berta geschüttet, sie tropfte noch, weil ich sie {since} eingefroren hatte. Nach einer halben Stunde duftete es. Ich habe ein Korn probiert. Es war noch bissfest."] 
            },
            { 
                t: "Ignorieren", 
                m: 2, l: 10, a: 0, b: 20, 
                r: "Du lässt es drauf ankommen. BIZZZT. Ein kleiner Funke. Berta startet neu, läuft aber weiter. Ein Sektor der Festplatte ist gegrillt (Mitarbeiter A-F kriegen kein Geld).",
                d: ["A bis F", "Kondenswasser in Berta, und ich habe es laufen lassen. Es hat einmal gebizzelt. Die Mitarbeiter von A bis F bekommen kein Geld. Müller fängt mit M an, ich habe es mehrmals nachgezählt."] 
            }
        ]
    },
    {
        id: "srv_overheat_warning_2b",
		char: "Dr. Wichtig",
        title: "Der schwitzende Chef",
        reqStory: "path_overheat_dyson",
        text: "Der Chef stürmt hochrot und schweißgebadet in den Serverraum. Er sieht seinen geliebten Dyson vor dem Server stehen. 'MÜLLER! Das ist mein Privateigentum! Mir läuft die Suppe in die Augen!'",
        opts: [
            { 
                t: "'Das war eine Notfall-Maßnahme.'", 
				rep: { "Dr. Wichtig": 5 },		
                m: 5, l: 0, a: -5, b: -10, 
                r: "'Chef, ohne den Dyson wären alle Gehaltsdaten weg!' Er hält inne, wischt sich den Schweiß ab. 'Wirklich? Na gut. Retten Sie die Daten.' Er zieht ab.",
                d: ["Es ging um Berta", "Der Chef stand im nassen Hemd im Serverraum und wollte seinen Ventilator zurück. Ohne den wären die Gehälter weg, habe ich gesagt. Auch seins? Auch seins. Er hat ihn dann selbst noch etwas näher an Berta gerückt."] 
            },
            { 
                t: "Ventilator sofort zurückgeben", 
                m: 5, l: 0, a: -10, b: 5, 
                r: "Du ziehst dem Ventilator den Stecker. 'Sorry, Chef.' Er nimmt das Ding und geht. Berta wird sofort wieder heiß. Du musst jetzt pusten.",
                d: ["Pusten", "Dem Chef den Ventilator wiedergegeben, den ich {since} aus seinem Büro geholt hatte. Er trug ihn wie ein Kind. Berta wurde sofort heiß. Ich habe gepustet, bis kleine Punkte kamen."] 
            },
            { 
                t: "'Sie schwitzen für die Firma.'", 
				rep: { "Dr. Wichtig": -15 },
                m: 2, l: 0, a: 10, b: 30, 
                r: "'Opfer müssen gebracht werden.' Der Chef explodiert fast. Er reißt den Ventilator an sich und knallt die Tür zu. Die Abmahnung schreibt er vermutlich noch im Gehen.",
                d: ["Sie schwitzen für die Firma", "Dem Chef lief der Schweiß in die Augen, und ich habe gesagt, er schwitze für die Firma. Er nahm seinen Ventilator und knallte die Tür. Der Griff ist noch warm. An der Klinke war es auch nass."] 
            }
        ]
    },
    {
        id: "srv_overheat_warning_2c",
		char: "Frau Elster",
        title: "Der Zahltag-Aufstand",
        reqStory: "path_overheat_ignore",
        text: "Frau Elster steht kreischend im Flur: 'BERTA IST TOT! KEIN GELD DIESEN MONAT!' Eine wütende Meute von Mitarbeitern mit Fackeln (und Tackern) versammelt sich vor der IT.",
        opts: [
            { 
                t: "Schuld auf 'Hacker' schieben",
                rep: { "Frau Elster": -2 }, 
                m: 10, l: 5, a: -10, b: 10, 
                r: "'Nordkoreanische Cyber-Attacke!' Alle nicken ängstlich. Der Chef glaubt es halb, ist aber sauer wegen der PR. Du bist raus aus der Schusslinie, aber das Klima ist vergiftet.",
                d: ["Nordkorea", "Berta ist tot, es gibt kein Geld in diesem Monat, und im Flur standen Leute mit Tackern. Nordkorea, habe ich gesagt. Es wurde ganz ruhig. Einer fragte, ob die dann jetzt sein Geld haben, und ich habe ernst genickt."] 
            },
            { 
                t: "Auf der Toilette verstecken",
                rep: { "Frau Elster": -10 }, 
                m: 60, l: 10, a: -20, b: 40, 
                r: "Du schließt dich im Klo ein und wartest, bis der Mob nach Hause geht. Als du rauskommst, klebt ein Zettel an deinem Monitor: 'Wir wissen, wo du wohnst.'",
                d: ["Dritte Kabine", "Zwei Stunden in der dritten Kabine gesessen, draußen suchten sie den, der Berta sterben ließ. An meinem Monitor klebte danach ein Zettel, sie wüssten, wo ich wohne. Die Hausnummer stimmt nicht."] 
            },
            { 
                t: "Alle Überweisungen manuell tippen",
                rep: { "Frau Elster": 10 }, 
                m: 120, l: -50, a: 20, b: -10, 
                r: "Du sitzt 2 Stunden mit Frau Elster da und tippst IBANs ab. Deine Finger bluten. Aber der Mob beruhigt sich.",
                d: ["IBAN für IBAN", "Mit Frau Elster alle Gehälter von Hand überwiesen, weil ich Berta {since} habe überhitzen lassen. Sie liest vor, ich tippe. Zweiundzwanzig Stellen. Bei der Kontonummer vom Chef hat sie kurz eine Pause gemacht und dann den Betrag geflüstert."] 
            }
        ]
    },
    {
        id: "srv_night_shift_1",
        title: "Überreste der Nachtschicht",
        text: "Du findest eine halbvolle, warme Dose Energy Drink und einen Zettel auf dem Server: 'RAID-Controller spinnt. Ich geh heim, mir egal.' Eine rote Lampe am Drive-Bay blinkt hektisch.",
        opts: [
            { 
                t: "Den Energy Drink einstecken", 
                loot: "energy", 
                next: "path_night_shift_loot",
                m: 5, l: -5, a: -5, b: 10, 
                r: "Du steckst die Dose ein. Gratis ist gratis. Während du dich bückst, hört das Blinken auf. Die LED ist jetzt aus. Tot. Das Laufwerk hat sich verabschiedet.",
                d: ["Halbvoll, warm", "Die Nachtschicht hat einen Zettel dagelassen, 'mir egal', und eine Dose Energy Drink. Ich habe die Dose genommen. Beim Bücken ging die rote Lampe am Laufwerk aus. Eine Weile habe ich gedacht, das sei gut."] 
            },
            { 
                t: "Seufzen und RAID-Rebuild starten", 
                next: "path_night_shift_fix",
                m: 60, l: -20, a: 10, b: -10, 
                r: "Du tauschst die Platte im Hot-Swap und startest den Rebuild. Es dauert eine Stunde, in der du auf einen Ladebalken starrst. Das System ist gerettet.",
                d: ["Ein Balken, eine Stunde", "Der Kollege von der Nacht ist heimgegangen, während der Controller blinkte. Ich habe die Platte getauscht und dem Balken zugesehen. Eine Stunde. Bei 43 Prozent hat er gezuckt, da bin ich aufgestanden."] 
            },
            { 
                t: "Den Kollegen aus dem Bett klingeln", 
                next: "path_night_shift_wake",
                m: 15, l: 0, a: -10, b: 5, 
                r: "Du weckst ihn auf und brüllst ihn an. Er kommt völlig übermüdet und mürrisch zur Arbeit zurück. 'Bin ja schon da.' Du übergibst ihm das Chaos und gehst.",
                d: ["Aus dem Bett geklingelt", "Die Nachtschicht hatte ein kaputtes Laufwerk hinterlassen und einen Zettel, 'mir egal'. Ich habe ihn angerufen und geschrien. Er kam wirklich. Unter der Jacke trug er einen Schlafanzug mit Raketen."] 
            }
        ]
    },
    {
        id: "srv_night_shift_2a",
		char: "Dr. Wichtig",
        title: "Das fehlende Laufwerk",
        reqStory: "path_night_shift_loot",
        text: "Der Chef taucht in der Tür auf. 'Müller? Warum kann das Marketing nicht auf Laufwerk X zugreifen? Da liegen die Kampagnen für morgen!' Er sieht die tote LED.",
        opts: [
            { 
                t: "Heldenhaft das Backup einspielen", 
				rep: { "Dr. Wichtig": 5 },
                m: 45, l: -15, a: 5, b: -20, 
                r: "Du wechselst das Tape und spielst das Backup ein. 'Keine Panik, Chef. Alles unter Kontrolle.' Du rettest den Tag. Der Chef nickt anerkennend.",
                d: ["Alles unter Kontrolle", "Das Marketing kam nicht an Laufwerk X, da lag die Kampagne für morgen. Ich habe das Backup eingespielt. Der Chef hat genickt. Die Dose von der Nachtschicht stand die ganze Zeit neben mir, und die Lampe daneben war aus."] 
            },
            { 
                t: "Energy Drink anbieten", 
				rem: "energy",
                rep: { "Dr. Wichtig": -2 },
				m: 2, l: 5, a: -5, b: 10, 
                r: "'Wollen Sie einen Schluck?' Der Blick des Chefs pendelt zwischen Sorge und Fassungslosigkeit. 'Reparieren Sie das! Sofort!' Das war wohl der falsche Moment.",
                d: ["Wollen Sie einen Schluck?", "Laufwerk X war weg, der Chef stand in der Tür, und ich habe ihm von dem Energy Drink angeboten, den ich {since} gefunden habe. Er hat auf die Dose gesehen. Dann auf mich. 'Reparieren Sie das!' Er hat aber gezögert."] 
            },
            { 
                t: "Die Nachtschicht beschuldigen", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du zeigst auf den Zettel des Kollegen. 'Er ist einfach gegangen.' Der Chef tobt. 'Dieser Nichtsnutz!' Dein Kopf ist aus der Schlinge, der Kollege ist fällig.",
                d: ["Er ist einfach gegangen", "Dem Chef den Zettel der Nachtschicht gezeigt, 'Ich geh heim, mir egal'. Er tobte. Dass ich die tote Platte {since} schon gesehen hatte, stand nicht auf dem Zettel. Ich habe ihm die Rückseite nicht gezeigt."] 
            }
        ]
    },
    {
        id: "srv_night_shift_2b",
        title: "Frisch und Munter",
        reqStory: "path_night_shift_fix",
        text: "Der Kollege der Nachtschicht schaut noch einmal rein, ausgeschlafen. Er sieht die grünen LEDs. 'Ah, hat sich von selbst gefixt? Sag ich doch, war nur ein Glitch.'",
        opts: [
            { 
                t: "Seinen Stuhl verstellen", 
                m: 2, l: 5, a: 5, b: 0, 
                r: "Heimliche Rache. Du schraubst seinen Stuhl 5cm tiefer und stellst die Mausgeschwindigkeit auf 'Schnecke'. Das wird ihn in den Wahnsinn treiben.",
                d: ["Fünf Zentimeter tiefer", "Der Kollege von der Nacht glaubt, die Platte habe sich selbst repariert. Ich habe seinen Stuhl fünf Zentimeter tiefer geschraubt. Die Maus steht auf langsam. Heute Nacht reicht er mit dem Kinn gerade so an die Leertaste."] 
            },
            { 
                t: "Beim Chef anschwärzen", 
				rep: { "Dr. Wichtig": 2 },
                m: 10, l: -5, a: 5, b: 5, 
                r: "Du petzt. Der Chef zuckt mit den Schultern. 'Solange es läuft...' Leistung wird hier wohl nicht belohnt.",
                d: ["Solange es läuft", "Dem Chef erzählt, dass die Nachtschicht einfach geht, wenn es blinkt, und dass ich die Platte getauscht habe. 'Solange es läuft.' Er hat mir auf den Arm geklopft und nach der Nachtschicht gefragt, die sei so ruhig."] 
            },
            { 
                t: "Ihm die Meinung geigen", 
                m: 5, l: 0, a: -10, b: 0, 
                r: "Du stellst ihn zur Rede. Er winkt ab. 'Chill mal. Teamwork, oder?'",
                d: ["Chill mal", "Den Kollegen der Nachtschicht zur Rede gestellt, wegen der Platte, die ich {since} getauscht habe. 'Chill mal. Teamwork, oder?' Er roch nach Duschgel. Er hatte zehn Stunden geschlafen, das hat er zweimal erwähnt."] 
            }
        ]
    },
    {
        id: "srv_night_shift_2c",
        title: "Zickenkrieg",
        reqStory: "path_night_shift_wake",
        text: "Eine E-Mail an alle (cc: Chef, HR): 'Betreff: Mobbing durch IT-Kollegen'. Der Kollege beschwert sich, dass du ihn in seiner Ruhezeit 'terrorisiert' hast, obwohl das Problem 'nicht kritisch' war.",
        opts: [
            { 
                t: "Ihm auflauern und klären", 
                m: 5, l: 0, a: 10, b: 10, 
                r: "Du fängst ihn im Flur ab. Es wird laut. HR muss dazwischengehen. Jetzt habt ihr beide einen Eintrag in der Personalakte.",
                d: ["Beide in der Personalakte", "Mich mit dem Kollegen von der Nachtschicht auf dem Flur gestritten, er hat {since} wegen meines Anrufs eine Mail an alle geschrieben. Die HR ging dazwischen. Sie hat uns beiden dasselbe Formular gegeben. Wir hatten nur einen Stift."] 
            },
            { 
                t: "Sachlich richtigstellen - an alle", 
                m: 15, l: -5, a: 5, b: 0, 
                r: "Du hängst das Fehlerprotokoll an. 'RAID 5 degraded ist kritisch.' Stille im Postfach. Fakten schlagen Gefühle. 1:0 für dich.",
                d: ["RAID 5 degraded", "Der Kollege von der Nacht schrieb an alle, ich hätte ihn terrorisiert. Ich habe das Fehlerprotokoll angehängt, ohne Gruß. Es kam keine Antwort mehr. Nur Holger wollte wissen, wer Raid ist."] 
            },
            { 
                t: "Ignorieren", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Soll er doch heulen. Du löschst die Mail. Der Chef fragt auch nicht nach.",
                d: ["Betreff: Mobbing", "An alle ging eine Mail, dass ich den Kollegen der Nachtschicht terrorisiere. Ich habe sie gelöscht. Der Chef hat nichts gesagt, er stand in Kopie. Er liest nur Mails, in denen sein Name im Betreff steht."] 
            }
        ]
    },
    {
        id: "srv_legacy_tape_1",
        title: "Das Backup-Band",
        text: "Das uralte Bandlaufwerk surrt, klickt und verstummt dann. Es spuckt das Tape nicht mehr aus. 'Error 08/15: Tape stuck'. Es ist das einzige Voll-Backup von gestern. Wenn du es kaputt machst, sind die Daten futsch.",
        opts: [
            { 
                t: "Rohe Gewalt anwenden: 'GIB ES HER!'", 
                next: "path_legacy_tape_fail",
                m: 5, l: 0, a: 20, b: 30, 
                r: "Du reißt es mit beiden Händen raus. RRRRATSCH. Bandsalat. Das schwarze Magnetband verteilt sich im ganzen Raum. Du wirfst das Knäuel schnell tief in den Müll.",
                d: ["RRRRATSCH", "Das Bandlaufwerk gab das Backup nicht mehr her, und ich habe mit beiden Händen gezogen. Jetzt liegt es überall. Es glänzt. Ich habe alles in den Müll gestopft und den Deckel zugedrückt, er ging langsam wieder hoch."] 
            },
            { 
                t: "Stecken lassen & beten", 
                m: 2, l: 10, a: 0, b: 20, 
                r: "Du ignorierst den Fehler einfach. Das Backup heute Nacht wird garantiert fehlschlagen. Aber das ist ein Problem für den 'Morgen-Müller'.",
                d: ["Tape stuck", "Im Laufwerk steckt das Band von gestern, es kommt nicht mehr heraus. Error 08/15. Ich habe es gelassen. Heute Nacht wird das Laufwerk etwas sichern wollen, und dann ist da schon jemand drin."] 
            },
            { 
                t: "Chirurgisch mit dem Schraubendreher hebeln", 
                req: "screw", 
                next: "path_legacy_tape_success",
                m: 20, l: -5, a: 0, b: -5, 
                r: "Mit chirurgischer Präzision hebelst du die Blende auf. Das Tape gleitet unbeschädigt heraus. Daten gerettet. In deinem Kopf applaudiert ein unsichtbares Publikum.",
                d: ["Mit Präzision", "Das festsitzende Backup-Band mit dem Schraubendreher herausgehebelt. Zwischendurch nicht geatmet. Es glitt heraus, ohne einen Kratzer. Ich habe mich dann vor dem Rack ein klein wenig verbeugt."] 
            },
            { 
                t: "Eine Kabelbinder-Schlaufe basteln", 
                req: "zip_ties", 
                next: "path_legacy_tape_success",
                m: 10, l: 0, a: 5, b: 5, 
                r: "Du bastelst eine Schlaufe, fädelst sie ein und ziehst vorsichtig. Es kommt raus! Das Gehäuse hat zwar Kratzer, aber hey – es läuft.",
                d: ["Eine Schlaufe", "Das Bandlaufwerk hielt das Backup fest. Mit einer Schlaufe aus Kabelbinder habe ich es herausgeangelt, dritter Versuch. Zwei Kratzer. Als es kam, bin ich nach hinten umgefallen, mit dem Band in der Luft."] 
            }
        ]
    },
    {
        id: "srv_legacy_tape_2ab",
		char: "Dr. Wichtig",
        title: "Der Restore-Test",
        reqStory: "path_legacy_tape_success",
        text: "Auftritt Chef. 'Müller! Gut, dass Sie das Tape haben. Ein Kunde hat versehentlich seine Datenbank gelöscht. Wir brauchen den Stand von gestern. Spielen Sie es ein.'",
        opts: [
            { 
                t: "Lässig das Tape einlegen", 
				rep: { "Dr. Wichtig": 10 },
                m: 45, l: -20, a: -10, b: -20,
                r: "Das Laufwerk surrt. 'Restore completed'. Der Chef strahlt. 'Sie sind ein Lebensretter, Müller!' Manchmal zahlt sich Sorgfalt aus.",
                d: ["Restore completed", "Ein Kunde hat seine Datenbank gelöscht, und ich hatte das Band von gestern, weil ich es {since} heil aus dem Laufwerk geholt habe. Eingelegt, gewartet, fertig. 'Sie sind ein Lebensretter, Müller!' Der Chef hat das Laufwerk gestreichelt, mich nicht."] 
            },
            { 
                t: "Nach Gehaltserhöhung fragen",
                rep: { "Dr. Wichtig": -2 },				
                m: 5, l: 0, a: 5, b: 10,
                r: "'Das kostet extra, Chef.' Er lacht trocken. 'Machen Sie einfach Ihre Arbeit.' Chance vertan, aber mutig.",
                d: ["Das kostet extra", "Der Chef brauchte dringend das Backup von gestern, und ich habe nach einer Gehaltserhöhung gefragt. Er hat gelacht, trocken, zwei Silben. Ich hatte das Band schon in der Hand. Es wäre besser gewesen, ich hätte es noch dringehabt."] 
            }
        ]
    },
    {
        id: "srv_legacy_tape_2c",
		char: "Dr. Wichtig",
        title: "Daten-Verlust",
        reqStory: "path_legacy_tape_fail",
        text: "Der Chef bricht förmlich durch die Tür. 'Katastrophe! Ein Kunde hat alles gelöscht! Wo ist das Backup von gestern?! Wir müssen SOFORT restoren!' Er sieht das leere Laufwerk.",
        opts: [
            { 
                t: "'Das Backup lief nie!'", 
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 5, a: -10, b: 10, 
                r: "'Software-Fehler, Chef. Das System hat versagt.' Er flucht auf die Technik. 'Scheiß EDV!' Du bist fein raus, aber das Vertrauen in die IT ist hinüber.",
                d: ["Scheiß EDV", "Ein Kunde hat alles gelöscht, und das Backup lag bei mir im Müll. Das lief nie, habe ich gesagt. Der Chef hat auf die Technik geflucht und gegen das Laufwerk geschlagen. Es ist dabei aufgegangen und war sehr leer."] 
            },
            { 
                t: "Panik vortäuschen & weinen", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du brichst theatralisch zusammen. 'Es ist alles so schrecklich!' Der Chef ist so verwirrt, dass er dich tröstet, statt dich zu feuern. Mitleid zieht immer.",
                d: ["Tröstliches Klopfen", "Weinend zusammengebrochen, als der Chef das Band wollte, das ich {since} zerrissen habe. Er hat mir den Rücken geklopft. 'Na, na.' Er hat ein Taschentuch mit Monogramm. Nach einer Weile war ein bisschen davon echt."] 
            },
            { 
                t: "'Das Tape ist... kaputt.'", 
				rep: { "Dr. Wichtig": -15 },
                m: 10, l: -5, a: 5, b: 30,
                r: "Du holst das Knäuel aus dem Müll. Der Chef wird kreidebleich. 'DAS WAR DAS EINZIGE BACKUP?!' Er schreit so laut, dass im Nachbargebäude die Fenster wackeln. Das gibt eine Abmahnung.",
                d: ["Das Knäuel", "Das Backup-Band aus dem Müll geholt und dem Chef gezeigt, es war das einzige. Er wurde weiß wie die Wand. Dann sehr laut. Ein Stück Band klebte noch an seinem Ärmel, als er hinausging, und wurde immer länger."] 
            }
        ]
    },
    {
        id: "srv_egon_stash_1",
		char: "Egon",
        title: "Egons Geheimversteck",
        text: "Du hebst ein loses Bodenblech an. Dahinter: Eine verstaubte Kiste von Hausmeister Egon. Inhalt: Eine angebrochene Flasche 'Billig-Korn', fragwürdige Magazine aus den 90ern und... eine handschriftliche Liste mit allen Türcodes der Firma.",
        opts: [
            { 
                t: "Einen tiefen Schluck Korn nehmen", 
                next: "path_egon_drink",
                m: 15, l: 10, a: -20, b: 10, 
                r: "Du nimmst einen Schluck. Es schmeckt wie Bremsenreiniger und brennt höllisch. Du bist leicht beschwipst. Die Arbeit ist jetzt erträglicher, aber deine Fahne ist ein Risiko.",
                d: ["Bremsenreiniger", "Unter einem Bodenblech im Serverraum liegt Egons Kiste, und ich habe von seinem Korn getrunken. Es brennt noch. Ich spreche heute mit der Hand vor dem Mund. Kevin denkt, ich hätte Zahnweh, und hat mir eine Nelke gebracht."] 
            },
            { 
                t: "Fund melden & Egon verpfeifen", 
                next: "path_egon_snitch",
                rep: { "Egon": -15, "Dr. Wichtig": 5 },
                m: 15, l: 0, a: 10, b: -5, 
                r: "Du legst die Beweise dem Chef vor. Egon bekommt riesigen Ärger. Er weiß genau, dass du es warst. Sein Blick im Flur war eisig.",
                d: ["Egons Kiste beim Chef", "Egons Versteck unter dem Boden gemeldet, mit Schnaps und einer Liste aller Türcodes. Es gab großen Ärger. Er hat mich danach im Flur angesehen. Er hat dabei nicht aufgehört zu wischen, immer dieselbe Stelle."] 
            },
            { 
                t: "Die Liste schnell abfotografieren", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Klick. Das Foto ist sicher. Unglaublich: Der Master-Code ist '9999'. Das wird dir noch so manche verschlossene Tür öffnen. Du legst das Blech wieder drauf.",
                d: ["9999", "In Egons Kiste unter dem Bodenblech liegt eine Liste mit allen Türcodes, und ich habe sie fotografiert. Der Master ist 9999. Ich habe das Blech wieder hingelegt. Dann bin ich eine Weile herumgegangen und habe mir Türen angesehen."] 
            }
        ]
    },
    {
        id: "srv_egon_stash_2b",
		char: "Egon",
        title: "Nachricht aus dem Untergrund",
        reqStory: "path_egon_drink",
        text: "Du schaust nochmal unter das Bodenblech. Die Flasche ist weg. Stattdessen liegt da ein Zettel in krakeliger Handschrift: 'Ich weiß, dass du es warst. Schuldest mir 5 Mark. Sonst sag ich Chef.'",
        opts: [
            { 
                t: "Zettel schreiben: 'War lecker, danke.'",
                rep: { "Egon": -10 }, 
                m: 5, l: 5, a: -15, b: 5, 
                r: "Pure Provokation. Du hörst später, wie Egon im Flur laut flucht und gegen seinen Putzwagen tritt. Das wird noch ein Nachspiel haben.",
                d: ["War lecker, danke", "Egon weiß, wer {since} an seinem Korn war, er hat einen Zettel hingelegt. Fünf Mark will er. 'War lecker, danke', habe ich daruntergeschrieben. Eine Stunde später hörte man den Putzwagen, wie er gegen etwas fuhr, mehrmals."] 
            },
            { 
                t: "Zettel schreiben: 'Beweis es doch!'", 
                rep: { "Egon": -2 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du legst den Zettel zurück. Das ist jetzt ein Nervenkrieg. Wer blinzelt zuerst?",
                d: ["Beweis es doch", "Unter dem Bodenblech lag ein Zettel von Egon, ich hätte seinen Schnaps getrunken. Ich habe 'Beweis es doch!' daruntergeschrieben. Erst danach fiel mir ein, dass er jetzt eine Schriftprobe hat."] 
            },
            { 
                t: "5 Euro als Friedensangebot reinlegen",
                rep: { "Egon": 5 }, 
                m: 2, l: 0, a: 5, b: -5, 
                r: "Du legst einen Schein rein. Am nächsten Tag liegt ein Bonbon dort. Waffenstillstand akzeptiert. Egon ist käuflich.",
                d: ["Ein Bonbon", "Fünf Euro unter das Bodenblech gelegt, für den Korn, den Egon {since} vermisst. Er wollte Mark. Ich habe 'stimmt so' dazugeschrieben. Er hat mir später auf dem Gang zugenickt und die Hand in der Tasche klimpern lassen."] 
            }
        ]
    },
    {
        id: "srv_egon_stash_2c",
		char: "Egon",
        title: "Die klemmende Bürotür",
        reqStory: "path_egon_snitch",
        text: "Morgens vor deinem Büro: Der Schlüssel passt, aber die Tür rührt sich keinen Millimeter. Im Schlüsselloch steckt... Kaugummi? Egon wischt 10 Meter weiter pfeifend den Boden.",
        opts: [
            { 
                t: "Tür eintreten", 
                rep: { "Egon": -10 },
                m: 5, l: 0, a: 20, b: 20,
                r: "BÄM. Das Schloss bricht. Die Tür ist offen, aber der Rahmen ist hin. Egon kichert leise: 'Oh, Vandalismus? Das melde ich.'",
                d: ["Vandalismus", "Im Schloss meiner Bürotür steckte Kaugummi. Ich habe sie eingetreten. Egon wischte zehn Meter weiter und hat gekichert. 'Oh, Vandalismus? Das melde ich.' Er hatte das Formular schon in der Schürze."] 
            },
            { 
                t: "Durch den Lüftungsschacht klettern", 
                req: "screw",
                m: 20, l: -10, a: 10, b: 10, 
                r: "Wie Bruce Willis. Du schraubst das Gitter ab und robbst rein. Du landest staubig auf deinem Schreibtisch. Egon hat gewonnen, aber du hast Stil.",
                d: ["Durch den Schacht", "Durch den Lüftungsschacht in mein eigenes Büro gekrochen, weil Egon das Schloss verklebt hat. Ich bin auf der Tastatur gelandet. Es ging eine Mail hinaus, an Holger, sie bestand aus vierzehn Umlauten."] 
            },
            { 
                t: "Egon zerknirscht um Hilfe bitten",
                rep: { "Egon": 5 }, 
                m: 30, l: 0, a: 20, b: 0, 
                r: "Du musst zu Kreuze kriechen. Egon lehnt sich zurück und genießt. 'Tja, altes Schloss. Das dauert.' Er lässt sich extrem viel Zeit, während du auf dem Flur arbeiten musst.",
                d: ["Das dauert", "Egon um Hilfe gebeten, er hatte mir Kaugummi ins Schloss gedrückt, weil ich ihn {since} gemeldet habe. 'Tja, altes Schloss. Das dauert.' Es dauerte. Ich habe auf dem Flur gearbeitet, mit dem Laptop auf dem Feuerlöscherkasten."] 
            }
        ]
    },
    {
        id: "srv_crypto_miner_1",
		char: "Kevin",
        title: "Der versteckte Miner",
        text: "Ein Server läuft auf 100% Last, die Lüfter heulen wie ein startender Jet. Du checkst den Taskmanager: 'KevinCoin_Miner.exe' verbraucht alle Ressourcen. Der Azubi schürft Krypto auf Firmenkosten! Die CPU hat bereits kritische 98 Grad.",
        opts: [
            { 
                t: "Prozess killen & Kevin zur Rede stellen", 
                next: "path_crypto_stop",
                rep: { "Kevin": -5 }, 
                m: 15, l: -5, a: 5, b: -5,                
                r: "Kevin jammert: 'Aber der Kurs geht gerade zum Mond! Ich wollte uns allen Lambos kaufen!' Du bleibst hart. Der Server kühlt ab, der Lambo muss warten.",
                d: ["Der Lambo muss warten", "Kevin schürft auf unserem Server Geld, das Programm heißt KevinCoin. 98 Grad. Ich habe es beendet und ihn hergeholt. Er wollte uns allen Lambos kaufen. Meiner wäre silbern gewesen, das stand in einer Tabelle."] 
            },
            { 
                t: "Die Wallet-Adresse heimlich auf deine ändern", 
                req: "admin_pw",
                next: "path_crypto_hijack",
                rep: { "Kevin": -10 },
                m: 10, l: 20, a: -10, b: 25,
                r: "Mit einem hämischen Grinsen leitest du die Coins auf dein privates Wallet um. Böse? Ja. Profitabel? Oh ja. Kevin schürft jetzt für deine Frührente. Hoffentlich merkt das die Revision nicht.",
                d: ["KevinCoin auf mein Konto", "Kevin schürft heimlich auf dem Firmenserver, und ich habe die Adresse gegen meine getauscht. Er hat mir erzählt, dass es heute besonders gut läuft. Ich habe ihm gratuliert. Es sind schon elf Cent."] 
            },
            { 
                t: "Einfach weiterlaufen lassen", 
                next: "path_crypto_crash",
                rep: { "Kevin": 2 },
                m: 2, l: 10, a: 0, b: 40, 
                r: "Du ignorierst es. 30 Minuten später schaltet die Kiste wegen Überhitzung per Not-Aus ab. Blöd nur, dass darauf auch SAP lief. Die Firma steht still. Alle schreien.",
                d: ["Alles schreit SAP", "Den Server heiß laufen lassen, auf dem Kevin sein Geld schürft. Nach dreißig Minuten ging er aus. Darauf lief auch SAP. Man hat es am Ton im Haus gemerkt, erst war es still, und dann überall gleichzeitig nicht mehr."] 
            }
        ]
    },
    {
        id: "srv_crypto_miner_2a",
		char: "Kevin",
        title: "Kevins Investition",
        reqStory: "path_crypto_stop",
        text: "Kevin steht mit tränenden Augen vor dir. Er hält drei Hot-Wheels Spielzeugautos hoch. 'Ich habe die Lambos schon bestellt! Auf Kredit! Wenn ich nicht weiterschürfen darf, bricht mein Finanzplan zusammen. Nur noch 2 Stunden?'",
        opts: [
            { 
                t: "Ausnahme genehmigen",
                rep: { "Kevin": 10, "Dr. Wichtig": -2 }, 
                m: 5, l: 10, a: -10, b: 20, 
                r: "'Okay, aber nur nachts.' Kevin jubelt. Du weißt genau, dass das illegal ist. Aber wer kann diesen Hundeaugen widerstehen?",
                d: ["Aber nur nachts", "Kevin hat drei Spielzeugautos auf Kredit gekauft und hielt sie mir hin. Ich habe ihm das Schürfen wieder erlaubt, nachts. Er hat gejubelt. Eins der Autos ist mir über den Fuß gefahren, es kann hupen."] 
            },
            { 
                t: "Hart ablehnen: 'Nein!'", 
                rep: { "Kevin": -5 }, 
                m: 5, l: 0, a: 5, b: -10,
                r: "'Das ist Firmeneigentum, Kevin.' Er schlurft deprimiert davon. Er muss die Spielzeugautos wohl zurückgeben. Du hast das Stromnetz gerettet.",
                d: ["Das ist Firmeneigentum", "Kevin wollte noch zwei Stunden schürfen, wegen seiner Lambos. Nein, habe ich gesagt. Er ging sehr langsam. Aus der Tasche fiel ein kleiner Reifen, den habe ich aufgehoben und weiß nicht, wie ich ihn zurückgeben soll."] 
            },
            { 
                t: "Ihm sein Spielzeug abkaufen",
                rep: { "Kevin": 6 }, 
                m: 5, l: 5, a: -15, b: 0, 
                r: "Du gibst ihm 5 Euro für den gelben Spielzeug-Lambo. Er strahlt. 'Du bist der Beste!' Jetzt hast du ein Auto auf dem Schreibtisch. Vroom vroom.",
                d: ["Der gelbe", "Kevin einen Spielzeug-Lambo abgekauft, für fünf Euro, seit ich ihm {since} das Schürfen verboten habe, fehlt ihm das Geld. Er steht neben der Maus. Er rollt sehr weit, wenn man ihn anstößt. Ich musste unter vier Schreibtische."] 
            }
        ]
    },
    {
        id: "srv_crypto_miner_2b",
        title: "Die Prüfung",
        reqStory: "path_crypto_hijack",
        text: "Eine E-Mail ploppt auf: 'Interne Revision: Auffälliger Stromverbrauch in Serverraum B. Wir kommen gleich mal messen.' Dein Herz rutscht in die Hose. Dein Wallet ist voll, aber die Prüfer sind im Anmarsch.",
        opts: [
            { 
                t: "'Das ist KI-Training.'", 
                rep: { "Dr. Wichtig": 5 },
                m: 5, l: 10, a: 0, b: 30, 
                r: "Du lässt es laufen. Als die Prüfer kommen, faselst du was von 'Neural Networks' und 'Blockchain-Innovation'. Sie nicken ahnungslos und gehen. Risiko hat sich gelohnt!",
                d: ["Neural Networks", "Die Revision kam zum Strommessen, und auf dem Server lief mein Schürfprogramm. KI-Training, habe ich gesagt. Sie haben genickt. Einer fragte, was es denn lernt. 'Geduld', habe ich gesagt."] 
            },
            { 
                t: "Alles löschen und die Spuren verwischen", 
                m: 10, l: -5, a: 10, b: -10, 
                r: "Du löschst den Miner, die Logs und formatierst sicherheitshalber den Temp-Ordner. Das Geld ist sicher, die Einnahmequelle versiegt. Puh. Gerade noch rechtzeitig.",
                d: ["Logs, Miner, Temp", "Vor der Revision alles gelöscht, was mit dem Schürfen zu tun hat, das ich Kevin {since} abgenommen hatte. Miner, Logs, sogar den Temp-Ordner. Da war auch meine Einkaufsliste drin. Mir fehlt seitdem etwas mit B."] 
            },
            { 
                t: "Vorsorglich alles auf Kevin schieben", 
                rep: { "Kevin": -15 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "Du benennst den Prozess wieder in 'Kevin_Test' um. Wenn sie es finden, war es der Azubi.",
                d: ["Kevin_Test", "Die Revision war angekündigt, also habe ich das Schürfprogramm umbenannt, in 'Kevin_Test'. Es hieß ja vorher schon nach ihm. Er hat mir im Flur einen Müsliriegel angeboten. Ich habe ihn genommen."] 
            }
        ]
    },
    {
        id: "srv_crypto_miner_2c",
        title: "SAP-Notdienst",
        reqStory: "path_crypto_crash",
        text: "Der externe SAP-Support ist per TeamViewer draufgeschaltet. Der Stundensatz beträgt 250€. Er bewegt die Maus quälend langsam. 'Oh, die Datenbank ist inkonsistent. Das... könnte dauern.'",
        opts: [
            { 
                t: "Versuchen ihm zu Helfen", 
                m: 20, l: -10, a: 10, b: -5, 
                r: "Du gibst ihm Zugriff auf die Backups. 'Ah, danke.' Das System läuft schneller wieder. Weniger Kosten, aber du musstest arbeiten.",
                d: ["250 Euro die Stunde", "Dem Mann vom SAP-Support Zugriff auf die Backups gegeben, da ging es schneller. Er bewegte die Maus vorher so langsam, dass ich dachte, das Bild steht. 'Ah, danke.' Danach blieb der Zeiger noch zehn Minuten auf 'Speichern'."] 
            },
            { 
                t: "Hardware als Ausrede erfinden", 
                m: 10, l: 5, a: 5, b: 15, 
                r: "'Das liegt am RAM!' Der Externe widerspricht nicht. Der Chef bestellt sofort neuen RAM. Du hast das Hitzeproblem erfolgreich vertuscht.",
                d: ["Das liegt am RAM", "SAP war abgestürzt, weil ich Kevins Schürferei {since} habe laufen lassen. Das liegt am RAM, habe ich gesagt. Der Fachmann hat nicht widersprochen. Der Chef hat welchen bestellt, für zwölf Rechner, wir haben neun."] 
            },
            { 
                t: "Zusehen und Kaffee trinken", 
				rep: { "Dr. Wichtig": -2 },
                m: 60, l: 20, a: -5, b: 20, 
                r: "Du wirst quasi fürs Nichtstun bezahlt, während der Externe schwitzt. Der Chef sieht nur, dass 'Profis arbeiten'. Entspannteste Stunde der Woche.",
                d: ["Dem Zeiger zugesehen", "Eine Stunde lang mit einem Kaffee dem SAP-Support zugesehen. Er sitzt irgendwo anders und bewegt hier die Maus. Einmal hat er sie auf meinen Papierkorb gestellt und gewartet. Ich habe den Papierkorb geleert."] 
            }
        ]
    },
    {
        id: "srv_intern_access",
        title: "Dringende Daten",
        text: "Der Praktikant ist krank. Der Chef steht vor dessen PC: 'Müller! Knacken Sie das Ding! Da ist die Präsentation drauf! Ich wette, der Idiot hat was Kompliziertes genommen!'",
        opts: [
            { 
                t: "'Puschel123' eintippen",
				rep: { "Dr. Wichtig": 10 },
                m: 5, l: 10, a: -10, b: -5, 
                r: "Du tippst es blind ein. 'ZUGRIFF ERLAUBT'. Der Chef blinzelt: 'Woher...? Egal. Gute Arbeit, Müller!'",
                d: ["Blind getippt", "Der Chef brauchte eine Präsentation vom Rechner des kranken Praktikanten. Puschel123, beim ersten Mal. 'Woher...? Egal.' Er hat sich danach umgedreht und seine eigene Tastatur weiter unter den Schrank geschoben."] 
            },
            { 
                t: "Admin-Reset erzwingen",
                req: "admin_pw",
				rep: { "Dr. Wichtig": 2 },
                m: 15, l: -5, a: 0, b: 0, 
                r: "Dauert 15 Minuten, funktioniert aber sicher. Der Chef trommelt ungeduldig mit den Fingern.",
                d: ["Fünfzehn Minuten Trommeln", "Den Rechner des Praktikanten mit dem Admin-Konto geöffnet, das dauert eine Viertelstunde. Der Chef hat auf dem Tisch getrommelt. Ich kenne das Stück jetzt. Es ist der Radetzkymarsch, aber er kann den Mittelteil nicht."] 
            },
            { 
                t: "'123456' eintippen",
				rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 15, 
                r: "Falsch. PC sperrt sich für 1 Stunde. Der Chef explodiert.",
                d: ["Eine Stunde gesperrt", "Am Rechner vom Praktikanten '123456' probiert, der Chef stand daneben. Falsch. Gesperrt für eine Stunde. Da sind die Folien drauf, die er in vierzig Minuten braucht. Er hat sie dann mit den Händen erzählt."] 
            },
            { 
                t: "'Passwort' eintippen",
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "Natürlich nicht. Der Chef schüttelt den Kopf: 'Halten Sie mich für blöd? Probieren Sie was Richtiges!'",
                d: ["Halten Sie mich für blöd?", "Der Chef wollte an den Rechner des Praktikanten, und ich habe 'Passwort' eingegeben. Er schüttelte den Kopf. Ich solle etwas Richtiges probieren. Danach haben wir lange überlegt, wie man den Jungen eigentlich nennt."] 
            }
        ]
    },
    {
        id: "srv_cable_spaghetti_1",
        title: "Kabel-Spaghetti",
        text: "Der Switch im Rack sieht aus wie ein Teller Spaghetti. Ein einziger Knoten aus gelben, blauen und grauen Kabeln. Du musst Port 42 finden, aber er ist tief im Chaos begraben.",
        opts: [
            { 
                t: "Mit Kabelbindern zurren", 
                req: "zip_ties", 
                next: "path_cable_tidy",
                m: 15, l: 5, a: -5, b: 0, 
                r: "Du nimmst eine Handvoll Kabelbinder und zurrst alles zu einer dicken Wurst zusammen. Nicht schön, aber Luft kommt durch und man sieht die Ports wieder.",
                d: ["Eine dicke Wurst", "Alle Kabel vom Switch zu einer Wurst zusammengezurrt, ich suchte Port 42. Man sieht die Ports jetzt. Sie ist so dick wie mein Bein. Kevin hat sie hochgehoben und gefragt, was sie wiegt."] 
            },
            { 
                t: "Einfach dran ziehen", 
                next: "path_cable_yank",
                m: 5, l: 5, a: 20, b: 10, 
                r: "Du ziehst kräftig an dem Kabel, das du brauchst. RRRTSCH. Drei andere Stecker fliegen mit raus. Ups. Die Lichter der Telefonanlage gehen aus.",
                d: ["Drei Stecker zu viel", "An einem Kabel im Switch gezogen, und drei andere kamen mit. Die Telefone gingen aus. Im Haus wurde es sehr angenehm. Dann hörte man auf dem Flur jemanden 'Hallo?' rufen, in einen Hörer."] 
            },
            { 
                t: "Geduldig entwirren", 
                next: "path_cable_tidy",
                m: 45, l: -10, a: -10, b: -10, 
                r: "Du schaltest Musik ein und sortierst Kabel für Kabel. Nach 45 Minuten hast du perfekte Ordnung geschaffen. Es sieht wunderschön aus. Fast zu schade zum Anfassen.",
                d: ["45 Minuten Kabel", "Musik angemacht und den Switch entwirrt, Kabel für Kabel. Gelb zu gelb, blau zu blau. Am Ende lag alles in Bögen. Ich habe mir einen Stuhl geholt und mich davorgesetzt. Port 42 war leer."] 
            }
        ]
    },
    {
        id: "srv_cable_spaghetti_2ab",
        title: "Das Museumsstück",
        reqStory: "path_cable_tidy",
        text: "Der IT-Leiter steht vor dem Rack. Er hat Tränen in den Augen. 'Es ist... wunderschön. Niemand darf das mehr anfassen! Ich erkläre dieses Rack zur Sperrzone!'",
        opts: [
            { 
                t: "'Wir müssen aber arbeiten.'", 
                m: 5, l: 0, a: 5, b: 5, 
                r: "'Chef, ich muss an Port 43.' Er funkelt dich böse an. 'Wagen Sie es nicht, die Symmetrie zu zerstören!' Toll, jetzt ist das Rack nutzlos.",
                d: ["Nicht die Symmetrie", "Der Leiter hatte vor meinem Rack Tränen in den Augen und hat es gesperrt. Ich muss aber an Port 43. 'Wagen Sie es nicht!' Er hat sich davorgestellt, mit ausgebreiteten Armen. Er ist jetzt noch da."] 
            },
            { 
                t: "Stolz salutieren", 
                m: 5, l: 0, a: -5, b: -5, 
                r: "'Zu Befehl!' Dein Werk wird jetzt wie ein heiliger Schrein behandelt. Niemand patcht hier mehr was um. Deine Arbeit ist für die Ewigkeit.",
                d: ["Zu Befehl", "Seit ich {since} die Kabel sortiert habe, darf das Rack keiner mehr anfassen, sagt der Leiter. Ich habe salutiert. Er kommt nun morgens und nachmittags vorbei und bringt manchmal jemanden mit. Sie flüstern dann."] 
            },
            { 
                t: "Schild 'Kunstwerk' anbringen", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Du klebst ein Schild dran: 'Modern Art - Do not touch'. Kollegen machen Fotos. Du bist der Michelangelo der IT.",
                d: ["Modern Art", "Ein Schild an das aufgeräumte Rack geklebt: 'Modern Art - Do not touch'. Die Kollegen fotografieren. Chantal hat gefragt, was der Künstler damit sagen will. Ich habe gesagt, dass Blau heute nach links geht."] 
            }
        ]
    },
    {
        id: "srv_cable_spaghetti_2c",
        title: "Falsch verbunden",
        reqStory: "path_cable_yank",
        text: "Du steckst die Kabel panisch wieder rein. Die Anlage startet neu. Puh! Aber: Du hast wohl die Steckplätze vertauscht. Das ganze Haus ist jetzt falsch verbunden. Wenn man die Kantine anruft, landet man beim Chef.",
        opts: [
            { 
                t: "Durchs Haus rennen und Stecker tauschen", 
                m: 60, l: -20, a: 20, b: 5, 
                r: "Du rennst von Büro zu Büro und steckst Telefone um. 'Wieso klingelt mein Ficus?', fragt eine Kollegin. Du bist schweißgebadet, bis alles wieder stimmt.",
                d: ["Warum klingelt mein Ficus", "Die Telefone waren vertauscht, weil ich {since} zu fest gezogen habe, und ich bin mit Steckern durch das ganze Haus gerannt. Eine Kollegin fragte, wieso ihr Ficus klingelt. Er hatte recht, es war für sie."] 
            },
            { 
                t: "Neue Liste schicken: 'Nummern geändert'", 
                m: 10, l: 10, a: -5, b: 10,
                r: "Du schickst eine Mail: 'Wegen... Sonnenflecken haben wir neue Durchwahlen.' Der Chef bekommt jetzt Pizza-Bestellungen. Das Chaos ist perfekt, aber du hast Pause.",
                d: ["Neue Durchwahlen", "Eine Mail an alle, wegen Sonnenflecken gebe es neue Nummern. In Wahrheit habe ich {since} die Stecker vertauscht. Beim Chef werden jetzt Pizzen bestellt. Er hat zwei angenommen und eine davon falsch notiert."] 
            },
            { 
                t: "'Das sortiert sich bis morgen.'", 
                m: 5, l: 10, a: 0, b: 20, 
                r: "Du lügst einfach. 'Die digitale Synchronisierung dauert 24 Stunden.' Hoffentlich merkt der Chef nicht, dass er jetzt unter 'Hausmeister' erreichbar ist.",
                d: ["24 Stunden", "Die Telefone landen überall, nur nicht richtig. Das synchronisiert sich, habe ich gesagt, über Nacht. Der Chef ist jetzt unter 'Hausmeister' zu erreichen. Er hat schon versprochen, sich eine Heizung anzusehen."] 
            }
        ]
    },
    {
        id: "srv_disco_led_1",
        title: "Disco im Serverraum",
        text: "Alle LEDs an den Server-Racks blinken synchron im 4/4-Takt. Es sieht aus wie eine Lichtorgel in einer Dorfdisco. Das System läuft extrem unrund und summt einen seltsamen Bass-Rhythmus.",
        opts: [
            { 
                t: "Techno-Playlist an & tanzen", 
                next: "path_disco_dance",
				rep: { "Dr. Wichtig": -2 },
                m: 15, l: 10, a: -20, b: 20, 
                r: "Du nutzt das Blinken als Lightshow und tanzt völlig enthemmt den Robot-Dance. Leider steht plötzlich der Chef in der Tür, starrt dich an und fragt trocken: 'Haben Sie einen Schlaganfall, Müller?'",
                d: ["Der Robot-Dance", "Alle Lampen im Serverraum blinkten im Takt, und ich habe getanzt. Mit den Armen, eckig. In der Tür stand der Chef. Ob ich einen Schlaganfall habe, wollte er wissen. Ich habe die Bewegung noch zu Ende gemacht."] 
            },
            { 
                t: "Brutal den Stecker ziehen", 
                next: "path_disco_plug",
                m: 5, l: 5, a: 10, b: 10, 
                r: "Klack. Ruhe. Klack. Lärm. Der Server fährt wieder hoch. Das Blinken ist weg. Die Datenbank meldet beim Start zwar 'Index Corruption', aber das ignorierst du gekonnt.",
                d: ["Klack", "Im Serverraum blinkte alles im Viervierteltakt, und ich habe den Stecker gezogen. Ruhe. Beim Hochfahren stand da etwas von 'Index Corruption'. Der Satz war schnell wieder weg, ich habe die Leertaste gedrückt."] 
            },
            { 
                t: "Im Handbuch nachschlagen", 
                req: "manual", 
                m: 20, l: -5, a: -5, b: -5, 
                r: "Du blätterst wild. Fehlercode '0xPARTY'. Ein Easter-Egg der Entwickler, das bei genau 100 Tagen Uptime anspringt. Du drückst die Tastenkombination 'STRG+ALT+NOFUN'. Das Blinken hört auf.",
                d: ["0xPARTY", "Im Handbuch steht, warum heute alle Lampen im Takt blinken: Wer hundert Tage läuft, darf feiern. Fehlercode 0xPARTY. Mit STRG, ALT und NOFUN geht es aus. Ich habe das Lied noch fertig laufen lassen."] 
            }
        ]
    },
    {
        id: "srv_disco_led_2b",
        title: "Der virale Hit",
        reqStory: "path_disco_dance",
        text: "Du dachtest, die Standpauke vom Chef war alles? Falsch. Ein Kollege hat deinen Tanz durch das Fenster der Serverraum-Tür gefilmt. Das Video 'Admin on Drugs' ist jetzt Nummer 1 im Firmen-Intranet.",
        opts: [
            { 
                t: "Dem Filmer das Internet drosseln", 
                m: 5, l: 5, a: -15, b: 5,
                r: "Du identifizierst die IP des Kollegen und drosselst seinen Port auf 56k-Modem-Geschwindigkeit. Er kann das Video nicht mehr hochladen. Er kann gar nichts mehr laden. Gerechtigkeit.",
                d: ["56k", "Jemand hat mich beim Tanzen gefilmt, das Video hieß 'Admin on Drugs'. Ich habe seinen Anschluss auf 56k gestellt. Er wartet seit einer Stunde auf eine Seite. Man sieht schon den oberen Rand."] 
            },
            { 
                t: "Dazu stehen: 'Das sind Moves!'", 
                m: 5, l: 0, a: -10, b: 5, 
				rep: { "Dr. Wichtig": -2 },
                r: "Du kommentierst das Video: 'Neid ist die höchste Form der Anerkennung.' Die Kollegen lachen, aber irgendwie finden sie dich jetzt cooler. Der Chef schüttelt nur den Kopf.",
                d: ["Das sind Moves", "Im Intranet läuft das Video, in dem ich {since} zwischen den Racks tanze. Neid ist die höchste Form der Anerkennung, habe ich daruntergeschrieben. In der Kantine hat mir einer den Roboter vorgemacht. Seine Ellbogen sind besser."] 
            },
            { 
                t: "IT-Intranet löschen", 
                m: 10, l: -5, a: 10, b: 20, 
                r: "Du nutzt deine Admin-Rechte und löschst das Video (und das Backup). Das nennt man 'Streisand-Effekt'. Jetzt denken alle, du hast wirklich was zu verbergen.",
                d: ["Weg, samt Backup", "Das Tanzvideo aus dem Intranet gelöscht, das Backup auch. Jetzt fragen mich alle, was darauf war. Es sei ein Tier dabei gewesen, habe ich gehört. Und Dr. Wichtig."] 
            }
        ]
    },
    {
        id: "srv_disco_led_2c",
        title: "Der Preis-Glitch",
        reqStory: "path_disco_plug",
        text: "Das Telefon klingelt sturm. 'Der Webshop spielt verrückt!' Durch deinen harten Neustart sind die Preise in der Datenbank verrutscht. Alle Produkte kosten jetzt 0,00 Euro. Die Bestellungen kommen im Sekundentakt rein.",
        opts: [
            { 
                t: "Preise manuell auf 9999€ setzen", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "Quick & Dirty SQL-Befehl: `UPDATE prices SET value = 9999`. Keiner kauft mehr was, aber der Fehler ist 'behoben'. Du bist ein Genie des Wahnsinns.",
                d: ["9999 Euro", "Im Webshop war alles umsonst, weil ich {since} den Stecker gezogen habe. Nun kostet alles 9999. Auch die Kugelschreiber. Es ging trotzdem eine Bestellung ein, über drei Stück, eine Behörde."] 
            },
            { 
                t: "Webshop sofort vom Netz nehmen", 
				rep: { "Dr. Wichtig": -2 },
                m: 10, l: -5, a: 5, b: 5, 
                r: "Du kappst die Leitung. Der Shop ist offline. Der Schaden ist begrenzt, aber der Chef schreit: 'Wir verlieren tausende Euro pro Minute!' Tja, besser als Ware zu verschenken.",
                d: ["Offline", "Der Webshop hat alles für null Euro verkauft, und ich habe die Leitung gezogen. 'Wir verlieren Tausende pro Minute!' Der Chef hat an den Fingern mitgezählt. Vorher waren es auch Tausende, nur mit Porto."] 
            },
            { 
                t: "Backup einspielen", 
				rep: { "Dr. Wichtig": -2 },
                m: 60, l: -20, a: 10, b: 5, 
                r: "Du musst das Backup von gestern holen. Der Ladebalken kriecht. Der Chef steht hinter dir und atmet schwer: 'Jede Sekunde kostet Geld, Müller!' Du schwitzt.",
                d: ["Jede Sekunde kostet", "Das Backup vom Webshop eingespielt, die Preise standen auf null. Der Chef stand hinter mir und hat geatmet. Bei 80 Prozent hat er sich selbst einen Drucker bestellt, ich habe es im Protokoll gesehen."] 
            }
        ]
    },
    {
        id: "srv_ac_failure_1",
        title: "Klima-Ausfall",
        text: "Die Klimaanlage ist ausgefallen. Es sind gefühlte 50 Grad im Serverraum. Die Lüfter der Racks laufen auf Maximum, es klingt wie auf einem Flugzeugträger. Die Server schwitzen.",
        opts: [
            { 
                t: "Eimerweise Eiswürfel holen", 
                next: "path_ac_ice",
                m: 10, l: -5, a: 5, b: 5, 
                r: "Du stellst Schüsseln mit Eis aus der Teeküche direkt in die Racks. Es kühlt tatsächlich, aber das Kondenswasser sammelt sich. Ein Tanz auf der Rasierklinge.",
                d: ["Eis in den Racks", "Die Klimaanlage ist ausgefallen, und ich habe Schüsseln mit Eis in die Racks gestellt. Alles aus der Teeküche. Es half. Eine Schüssel war Erdbeere, das habe ich zu spät gesehen."] 
            },
            { 
                t: "Sicherheitstür mit Stuhl aufkeilen", 
                next: "path_ac_door",
                m: 5, l: 5, a: -5, b: 10, 
                r: "Frische Flur-Luft strömt herein. Die Temperatur sinkt auf erträgliche 30 Grad. Aber: Eine dauerhaft offene Serverraum-Tür ist ein massives Sicherheitsrisiko.",
                d: ["Mit dem Stuhl", "50 Grad im Serverraum, da habe ich die Tür mit einem Stuhl aufgeklemmt. Es wurden 30. Jetzt kann jeder hinein. Bis Mittag kamen vier, sie suchten alle die Toilette."] 
            },
            { 
                t: "Einen USB-Lüfter improvisieren", 
                req: "usb_stick", 
                m: 15, l: -5, a: -5, b: 0, 
                r: "Du fummelst an den Anschlüssen herum und improvisierst eine aktive Kühlung. Es bringt fast nichts, sieht aber extrem technisch aus - und genau so fühlt es sich an: nach Ingenieurskunst ohne messbare Wirkung.",
                d: ["Ein USB-Lüfter", "Die Klimaanlage tot, die Racks laut wie ein Flugplatz. Ich habe einen Lüfter an USB gebaut. Er ist so groß wie ein Keks. Man sieht ihn arbeiten, wenn man eine Feder davorhält."] 
            }
        ]
    },
    {
        id: "srv_ac_failure_2a",
        title: "Der Paragraphen-Reiter",
        reqStory: "path_ac_door",
        text: "Der Datenschutzbeauftragte schiebt sich in den Türrahmen. Er sieht schwitzig und unglücklich aus. Er tippt auf sein Klemmbrett. 'Gemäß ISO 27001 und DSGVO Artikel 32 ist der physische Zugang zu beschränken. Ich muss das melden. Ich hasse meinen Job, aber Vorschrift ist Vorschrift.'",
        opts: [
            { 
                t: "'Wollen Sie ein Eis?'", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "Du bietest ihm ein Eis am Stiel an. Er seufzt, nimmt es und schließt die Augen. 'Ich habe nichts gesehen.' Korruption funktioniert immer.",
                d: ["Eis am Stiel", "Der Datenschützer musste melden, dass meine Serverraumtür offen steht. Ich habe ihm ein Eis gegeben. Er hat die Augen zugemacht. 'Ich habe nichts gesehen.' Danach hatte er blaue Lippen, und der Stiel steckt in seinem Klemmbrett."] 
            },
            { 
                t: "Auf 'Notfall-Paragraf 7b' verweisen", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du erfindest eine Regel: 'Bei thermischer Überlastung greift die Hardware-Schutz-Klausel.' Er blinzelt verwirrt, nickt dann müde. 'Na gut. Wenn Sie das sagen. Ich schreibe... Ausnahme.' Er schlurft weg.",
                d: ["Notfall-Paragraf 7b", "Seit ich die Tür {since} mit dem Stuhl aufgekeilt habe, ist sie ein Verstoß. Ich habe einen Paragrafen erfunden, 7b, thermische Überlastung. Er hat ihn aufgeschrieben. Dann fragte er leise, ob es auch einen 7a gibt."] 
            },
            { 
                t: "Ihm einen Vortrag über Hitze halten", 
                m: 15, l: -5, a: 10, b: 15, 
                r: "Du schreist ihn an: 'Wollen Sie, dass die Daten verbrennen?!' Er notiert 'Unkooperatives Verhalten' und geht. Das gibt Papierkram.",
                d: ["Unkooperatives Verhalten", "Den Datenschutzbeauftragten angeschrien, ob er will, dass die Daten verbrennen. Er hat 'unkooperativ' notiert. Er hasst seinen Beruf, das hat er vorher noch gesagt. Seine Brille war beschlagen, vielleicht vom Raum."] 
            }
        ]
    },
    {
        id: "srv_ac_failure_2c",
        title: "Feuchtbiotop",
        reqStory: "path_ac_ice",
        text: "Physik ist grausam. Das Eis schmilzt schneller als gedacht. Pfützen bilden sich am Boden und kriechen gefährlich nah an die Steckerleisten. Die Luftfeuchtigkeit liegt bei 99%.",
        opts: [
            { 
                t: "Ablaufrinne aus Tape bauen", 
                req: "tape", 
                m: 15, l: -5, a: 5, b: 5, 
                r: "Du baust eine komplexe Konstruktion aus Panzertape, die das Wasser in einen Blumentopf leitet. Es ist hässlich, es ist Pfusch, aber es funktioniert. Ingenieurskunst!",
                d: ["In den Blumentopf", "Das Eis, das ich {since} in die Racks gestellt habe, ist jetzt Wasser. Aus Panzertape habe ich eine Rinne gebaut, sie führt mit zwei Kurven in einen Blumentopf. Es ist der Ficus. Er steht zum ersten Mal gerade."] 
            },
            { 
                t: "Kevin zum Wischen rufen", 
                rep: { "Kevin": -5 },
                m: 5, l: 10, a: -5, b: 0, 
                r: "'Kevin! Praktische Ausbildung: Rechenzentrums-Reinigung!' Der Azubi kommt mit dem Wischmopp. Er mault zwar, aber deine Füße bleiben trocken.",
                d: ["Praktische Ausbildung", "Kevin wischt den Serverraum, das Eis aus den Racks ist geschmolzen. Rechenzentrums-Reinigung, habe ich gesagt, das kommt in der Prüfung dran. Er hat es sich notiert und gefragt, ob mit oder gegen die Kabelrichtung."] 
            },
            { 
                t: "Schild 'Rutschgefahr' aufstellen", 
                m: 2, l: 15, a: 0, b: 10,
                r: "Du stellst das gelbe Warnschild auf. Damit bist du haftungsrechtlich raus. Dass der Stromverteiler gleich baden geht, ist ein technisches Detail.",
                d: ["Schild steht", "Um die Steckerleisten steht Wasser, von dem Eis, das ich {since} in die Racks gestellt habe. Ich habe das gelbe Schild aufgestellt. Es spiegelt sich sehr schön. Von innen gesehen warnt es vor dem Flur."] 
            }
        ]
    },
    {
        id: "srv_legacy_1",
        title: "Der versiegelte Schacht",
        text: "Hinter einem brummenden Rack entdeckst du eine alte Lüftungsklappe. Darauf klebt ein vergilbter Zettel: 'Nur öffnen bei Weltuntergang oder Börsencrash. Gez. Baron von Gier (Gründer).'",
        opts: [
            { 
                t: "Daran rütteln",
                m: 5, l: -5, a: 5, b: 0,
                r: "Verschlossen. Du brauchst wohl einen Hebel oder Code. Aber du hast Staub eingeatmet. *Hust*",
                d: ["Nur bei Weltuntergang", "Hinter einem Rack ist eine Klappe, öffnen nur bei Weltuntergang oder Börsencrash, gezeichnet Baron von Gier. Ich habe daran gerüttelt. Zu. Aus dem Spalt kam Staub, und ich habe ihn eingeatmet, er ist über hundert Jahre alt."]
            },
            { 
                t: "Lüftungsklappe öffnen",
                next: "path_legacy_open",
                m: 5, l: 5, a: -10, b: 5,
                r: "Knirschend gibt die Klappe nach. Das war laut! Hoffentlich hat das keiner gehört. Dahinter ist ein kleiner, dunkler Hohlraum.",
                d: ["Sie hat geknirscht", "Eine Klappe hinter dem Rack geöffnet, der Gründer hat einen Zettel darangeklebt, nur bei Weltuntergang. Es knirschte durch das ganze Stockwerk. Dahinter ist ein dunkler Raum, etwa so groß wie ein Kühlschrank. Ich habe hineingegrüßt."]
            }
        ]
    },
    {
        id: "srv_legacy_2",
        title: "Der alte Safe",
        reqStory: "path_legacy_open",
        text: "Du kriechst wieder in den Schacht. Der Safe hat ein Zahlenrad. Daneben ist eine Gravur: 'Das Gründungsjahr der Firma ist der Schlüssel.' (Du weißt es nicht, aber Kevin hat neulich '1899' an die Klotür gekritzelt).",
        opts: [
            { 
                t: "Code '1899' eingeben",
                loot: "corp_chronicles",
                m: 15, l: -5, a: -10, b: 0,
                r: "*Klick*. Der Mechanismus springt auf! Ein Gefühl von Triumph durchströmt dich. Es riecht nach altem Papier und Gier.",
                d: ["1899", "Im Schacht hinter dem Rack steht ein Safe, und das Gründungsjahr ist der Schlüssel. 1899. Kevin hat es an die Klotür geschrieben. Es roch nach Papier. Ich habe die Hände abgewischt, bevor ich hineingegriffen habe."]
            },
            { 
                t: "Code '1234' probieren",
                m: 10, l: 0, a: 15, b: 0,
                r: "Nichts passiert. Du trittst wütend gegen den Safe. Dein Zeh schmerzt.",
                d: ["1234", "Am alten Safe hinter der Klappe '1234' probiert. Nichts. Dann habe ich ihn getreten. Er ist aus einer Zeit, in der man Safes noch gegen Tritte gebaut hat. Mein großer Zeh weiß es jetzt auch."]
            }
        ]
    },
    {
        id: "srv_ghost_1",
        title: "Das unbekannte Blinken",
        text: "Ganz hinten im dunklen Eck blinkt eine grüne LED an einem Gerät, das in keinem Inventarplan steht. Es ist staubbedeckt und summt leise.",
        opts: [
            { 
                t: "Staub abwischen & untersuchen",
                next: "path_ghost_found",
                m: 15, l: -10, a: 5, b: 0,
                r: "Du wischst den Staub weg. Aufkleber: 'Projekt PHOENIX - 1998 - Do Not Touch'. Es läuft seitdem. Ohne einen einzigen Neustart. Respekt.",
                d: ["Projekt PHOENIX", "Ganz hinten im Serverraum läuft ein Gerät, das in keiner Liste steht. Unter dem Staub: 'Projekt PHOENIX - 1998 - Do Not Touch'. Nie neu gestartet. Ich hatte es da schon angefasst und habe die Hand sehr langsam weggenommen."]
            },
            { 
                t: "Ignorieren",
                m: 2, l: 10, a: 0, b: 5,
                r: "Nicht mein Ticket, nicht mein Problem. Du gehst weg.",
                d: ["Etwas Grünes", "Hinten im Dunkeln blinkte etwas Grünes, das nicht im Plan steht. Nicht mein Ticket. Ich bin gegangen. An der Tür habe ich noch einmal hingesehen, und es hat genau dann nicht geblinkt."]
            }
        ]
    },
    {
        id: "srv_ghost_2",
        title: "PHOENIX lebt",
        reqStory: "path_ghost_found",
        text: "Du stehst wieder vor dem mysteriösen 1998er Server. Heute macht er ein seltsames Geräusch. *Klick-Klack*. Als würde eine Festplatte sterben.",
        opts: [
            { 
                t: "Percussive Maintenance anwenden",
                m: 5, l: 5, a: -15, b: 20,
                r: "BÄM. Das Klicken hört auf. Das Summen wird ruhiger. Nichts entspannt so sehr wie Gewalt gegen Hardware.",
                d: ["Ein Schlag für PHOENIX", "Das Gerät von 1998 klackte, das ich {since} hinten im Eck gefunden habe. Ich habe einmal draufgehauen. Es hat aufgehört. Seitdem summt es tiefer, und ich habe mich dabei ertappt, wie ich mitsumme."]
            },
            { 
                t: "Monitor anschließen & fixen",
                m: 45, l: -25, a: 10, b: -10,
                r: "Du verbringst 45 Minuten damit, Sektoren zu reparieren. Es... es hostet die private Fan-Fiction-Seite des Gründers?! Egal, es läuft wieder.",
                d: ["Fan-Fiction", "45 Minuten lang Sektoren auf dem Server von 1998 repariert. Er heißt PHOENIX, und darauf liegt eine Geschichte vom Gründer. Es geht um einen Baron mit starken Armen. Es gibt 212 Kapitel. Ich bin bei neun."]
            }
        ]
    },
    {
        id: "srv_alarm_stuck_1",
        title: "OHRENBLUTEN!",
        text: "Ein Fehlalarm im Serverraum! Die Sirene dröhnt mit 120 Dezibel. Du kannst nicht denken. Das Tastenfeld an der Wand blinkt: 'CODE EINGEBEN ZUM DEAKTIVIEREN'.",
        opts: [
            { 
                t: "Die 4711 eintippen",
                m: 5, l: 5, a: -20, b: -10, 
                r: "Stille. Himmlische Stille. Du hast den Tag gerettet, weil du dich an den Anschiss vom Hausmeister erinnert hast.",
                d: ["Himmlische Stille", "Fehlalarm im Serverraum, 120 Dezibel. Ich habe 4711 eingetippt. Ruhe. Der Hausmeister hat mich mal zusammengestaucht, weil ich den Code vergessen hatte, seither sitzt er. Meine Lippen haben noch eine Weile lautlos weitergeflucht."] 
            },
            { 
                t: "Mit dem Hammer draufhauen",
                req: "hammer",
                next: "path_alarm_smashed",
                m: 5, l: 0, a: 10, b: 40, 
                r: "Die Sirene ist kaputt, aber die Wand jetzt auch. Zwei Rechnungen, ein Schlag.",
                d: ["Zwei Rechnungen, ein Schlag", "Die Sirene im Serverraum hörte nicht auf, und ich hatte einen Hammer. Sie hat aufgehört. In der Wand ist jetzt ein Loch, darin sieht man Zeitungspapier von 1974. Schalke hat gewonnen."] 
            },
            { 
                t: "Rausrennen",
                m: 30, l: 0, a: 10, b: 10, 
                r: "Du wartest draußen 30 Minuten auf die Feuerwehr. Es war nur Staub im Sensor.",
                d: ["Staub im Sensor", "Vor der Sirene im Serverraum geflohen und draußen dreißig Minuten auf die Feuerwehr gewartet. Es war Staub. Einer der Männer hat ihn weggepustet. Er hat sich dafür extra den Helm abgenommen."] 
            },
            { 
                t: "Die 0000 probieren",
                m: 5, l: 0, a: 20, b: 0, 
                r: "FALSCH. Die Sirene wird noch lauter. Deine Ohren klingeln für Stunden.",
                d: ["0000", "Bei der Alarmanlage im Serverraum 0000 probiert. Falsch. Die Sirene kann noch lauter. Ich höre jetzt alles mit einem Ton darunter, ein Gis, glaube ich. Beim Bäcker habe ich zweimal 'bitte?' gefragt."] 
            }
        ]
    },
    {
        id: "srv_alarm_stuck_2",
		char: "Egon",
        title: "Egon und das Loch",
        reqStory: "path_alarm_smashed",
        text: "Hausmeister Egon steht vor den Trümmern der Alarmanlage. Er fährt mit dem Finger über die tiefe Delle in der Wand. 'Das war kein technischer Defekt. Das war stumpfe Gewalt.' Er dreht sich langsam zu dir um. 'Hast du was gesehen?'",
        opts: [
            { 
                t: "Ihm dein Panzertape als Bestechung anbieten", 
                rem: "tape",
                rep: { "Egon": 10 },
                m: 5, l: 5, a: -10, b: -5, 
                r: "Egons Augen leuchten auf. 'Original Gaffa? Das Gute?' Er nimmt die Rolle, klebt ein Stück über das Loch in der Wand und grinst. 'Welches Loch? Ich sehe kein Loch.'",
                d: ["Welches Loch?", "Egon stand vor der Delle, die ich {since} in die Wand gehauen habe. 'Das war stumpfe Gewalt.' Ich habe ihm mein Panzertape gegeben. Das gute. Er hat ein Stück über das Loch geklebt und es mit dem Daumen glattgestrichen, sehr zärtlich."] 
            },
            { 
                t: "'Da war eine riesige Ratte!'",
                rep: { "Egon": -10 }, 
                m: 5, l: 0, a: 10, b: 20, 
                r: "Egon zieht eine Augenbraue hoch. 'Eine Ratte mit Hammer?' Sein Blick sagt alles. Er schreibt einen Bericht über 'Vandalismus', und der landet garantiert nicht in der Ablage, sondern beim Chef.",
                d: ["Eine Ratte mit Hammer", "Das war eine riesige Ratte, habe ich Egon gesagt, er stand vor der zertrümmerten Alarmanlage. 'Eine Ratte mit Hammer?' Er hat es genau so in den Bericht geschrieben, mit Fragezeichen. Der Chef hat ihn schon."] 
            },
            { 
                t: "'Es war ein Notfall...'", 
                rep: { "Egon": 5 },
                m: 10, l: -5, a: -10, b: -10, 
                r: "Du erklärst das Ohrenbluten. Egon nickt brummend. 'Besser die Wand als das Trommelfell. Aber den Putz zahlst du.' Er deckt dich beim Chef, aber du schuldest ihm was.",
                d: ["Besser die Wand", "Egon hat mich gedeckt, weil ich die Sirene {since} mit dem Hammer ausgeschaltet habe. Den Putz soll ich zahlen. 'Besser die Wand als das Trommelfell.' Er musste es zweimal sagen, ich höre noch nicht alles."] 
            }
        ]
    },
    {
        id: "srv_hdd_destroy_1",
        title: "Die Festplatten-Verschrottung",
        text: "Ein Karton mit 50 alten Festplatten steht im Serverraum. Aufschrift: 'Streng vertraulich: Datenschutzkonform vernichten!'. Daneben liegt das offizielle 'Entmagnetisierungs-Handgerät', das pro Platte gefühlt 100 manuelle Kurbelumdrehungen braucht.",
        opts: [
            { 
                t: "Brav nach Vorschrift kurbeln", 
                next: "path_hdd_kurbel",
                m: 90, l: -20, a: 20, b: 0, 
                r: "Du kurbelst dir einen Tennisarm. Nach 90 quälenden Minuten bist du schweißgebadet und deine Aggression pocht. Aber die Platten sind tot. Du schleppst dich zurück an deinen Platz.",
                d: ["Hundert Mal pro Platte", "Fünfzig alte Festplatten entmagnetisiert, mit einer Kurbel. Neunzig Minuten. Bei Platte dreißig habe ich angefangen, ihnen Namen zu geben. Abends konnte ich den Schlüssel nicht mehr drehen, der Nachbar hat mich hineingelassen."] 
            },
            { 
                t: "Rohe Gewalt!", 
                req: "hammer",
                next: "path_hdd_hammer",
                m: 15, l: -5, a: -30, b: 0, 
                r: "Du legst die Platten auf den Boden und zertrümmerst sie mit dem Hammer. Es kracht, Splitter fliegen, dein Stresspegel sinkt. Du lässt das Trümmerfeld liegen und gehst zufrieden arbeiten.",
                d: ["Mit dem Hammer", "Fünfzig Festplatten sollten vernichtet werden, und ich habe die Kurbel weggelegt und den Hammer genommen. Innen sind sie wie Spiegel. In den Splittern habe ich mich hundertmal gesehen, einmal sogar lächelnd."] 
            },
            { 
                t: "Einfach in den Restmüll kippen", 
                next: "path_hdd_trash",
                m: 5, l: 15, a: 0, b: 0, 
                r: "Du kippst den gesamten Karton in die schwarze Tonne am Hinterausgang. Zeit gespart! Du wäschst dir die Hände in Unschuld und gehst unauffällig wieder in dein Büro.",
                d: ["In die schwarze Tonne", "Den Karton mit den vertraulichen Festplatten in den Restmüll gekippt, am Hinterausgang. Es schepperte lange. Danach habe ich mir die Hände gewaschen. Auf dem Deckel saß eine Krähe und hat zugesehen."] 
            }
        ]
    },
    {
        id: "srv_hdd_destroy_2a",
		char: "Dr. Wichtig",
        title: "Muskelkater & Lob",
        reqStory: "path_hdd_kurbel",
        text: "Etwas später taucht der Chef in deinem Büro auf. 'Müller, ich habe vorhin die sauber entmagnetisierten Platten im Lager gesehen. Das nenne ich Fleiß! Echte Handarbeit!' Er klopft dir hart auf die Schulter, ausgerechnet auf den Kurbel-Arm.",
        opts: [
            { 
                t: "Schmerz lächelnd ertragen", 
                rep: { "Dr. Wichtig": 15 },
                m: 5, l: 0, a: 10, b: -10, 
                r: "Du beißt die Zähne zusammen. Der Chef ist schwer beeindruckt von deinem Einsatz. Die elende Kurbel-Aktion hat dir beim Chef immerhin einen dicken Stein im Brett verschafft.",
                d: ["Ausgerechnet dieser Arm", "Der Chef hat mich für die Festplatten gelobt und mir auf die Schulter geklopft, auf die mit der Kurbel. Ich habe gelächelt. Er hat dann noch einmal geklopft, weil ich so nett geschaut habe."] 
            },
            { 
                t: "'Das ist ein Fall für die Berufsgenossenschaft!'", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 5, a: -10, b: 5, 
                r: "Der Chef verdreht die Augen. 'Immer diese Wehleidigkeit in der IT.' Das Lob ist verpufft und dein Arm tut immer noch weh.",
                d: ["Wehleidigkeit in der IT", "Den Arm gehalten und dem Chef etwas von der Berufsgenossenschaft gesagt, ich habe {since} fünfzig Platten gekurbelt. Er hat die Augen verdreht. Gerade eben hatte er noch 'Fleiß' gesagt. Er hat das Wort beim Gehen wieder mitgenommen."] 
            },
            { 
                t: "Die Gunst nutzen: Pause fordern", 
                m: 30, l: 15, a: -15, b: 0, 
                r: "Du forderst eine ergonomische Regenerationspause. Der Chef nickt gnädig. Du machst 30 Minuten nichts und massierst deinen Unterarm.",
                d: ["Ergonomische Regeneration", "Weil der Chef die sauberen Festplatten gesehen hat, gab es eine halbe Stunde Pause für den Kurbelarm. Ich habe ihn massiert, mit dem anderen. Jetzt tun beide weh, aber der linke hat angefangen."] 
            }
        ]
    },
    {
        id: "srv_hdd_destroy_2b",
		char: "Egon",
        title: "Das Trümmerfeld",
        reqStory: "path_hdd_hammer",
        text: "Einige Zeit nach deiner Hammer-Aktion steht Hausmeister Egon bei seiner Runde kopfschüttelnd im Serverraum vor dem Berg aus zersplittertem Plastik und verbogenem Metall. Er ruft dich an: 'Wer hat hier gewütet?! Das kriege ich mit dem normalen Besen nie weg!'",
        opts: [
            { 
                t: "Ihm einen Energy Drink versprechen", 
                rem: "energy",
                rep: { "Egon": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Ich stell dir nachher eine Dose hin, Egon.' Er brummt. 'Na gut. Aber mach das nie wieder.' Dein Hammer-Massaker bleibt unbestraft.",
                d: ["Eine Dose für Egon", "Egon stand vor dem Splitterberg, den ich {since} mit dem Hammer gemacht habe. Ich habe ihm einen Energy Drink versprochen. 'Na gut.' Er fegt mit Schwung. In seinem Eimer glitzert es wie auf einem Jahrmarkt."] 
            },
            { 
                t: "Ihn anmotzen: 'Dafür wirst du bezahlt!'",
                rep: { "Egon": -15 }, 
                m: 5, l: 0, a: 10, b: 10, 
                r: "Egon legt wortlos auf. Keine 10 Minuten später geht in deinem Büro grundlos das Licht und die Heizung aus. Lege dich niemals mit Egon an.",
                d: ["Licht und Heizung", "Dafür wirst du bezahlt, habe ich Egon am Telefon gesagt, es ging um den Scherbenhaufen im Serverraum. Er hat aufgelegt. Kurz danach ging bei mir das Licht aus. Die Heizung auch. Ich schreibe das hier mit Handschuhen."] 
            },
            { 
                t: "'Das war nur der Datenschutz-Troll.'",
                rep: { "Egon": -10 }, 
                m: 2, l: 5, a: 5, b: 5, 
                r: "'Der was?' Egon glaubt kein Wort und flucht trotzdem — nicht über dich, über 'die IT' im Allgemeinen, und die bist ab jetzt du. Den Berg fegt er weg. Langsam.",
                d: ["Der Datenschutz-Troll", "Egon hat gefragt, wer im Serverraum gewütet hat. Der Datenschutz-Troll, habe ich gesagt. Er glaubt mir nicht. Gefegt hat er trotzdem, sehr langsam, und bei jedem Strich hat er 'IT' gesagt."]
            }
        ]
    },
    {
        id: "srv_hdd_destroy_2c",
        title: "Datenleck",
        reqStory: "path_hdd_trash",
        text: "Es ist einiges an Zeit vergangen, seit du den Müll entsorgt hast. Dann eine panische Mail vom Compliance-Officer: 'Auf dem Hof fliegen alte Festplatten herum! Jemand hat die Tonne durchwühlt! Wer hat die nicht vernichtet?!'",
        opts: [
            { 
                t: "'Ich habe Zertifikate über die Vernichtung!'", 
                m: 5, l: 0, a: 10, b: 30, 
                r: "Das war dumm. Der Compliance-Officer verlangt sofort die Dokumente. Du hast dir dein eigenes Grab geschaufelt.",
                d: ["Zertifikate", "Auf dem Hof liegen die Festplatten herum, die ich {since} in den Müll gekippt habe. Ich habe Zertifikate, habe ich geschrieben. Der Mann von der Compliance möchte sie sehen. Ich habe mir angesehen, wie so ein Zertifikat aussieht. Es hat einen Adler."] 
            },
            { 
                t: "Azubi Kevin vorschieben", 
                rep: { "Kevin": -15 },
                m: 10, l: 5, a: 10, b: 20, 
                r: "Du schreibst zurück: 'Kevin sollte sie eigentlich schreddern!' Kevin bekommt einen gigantischen Einlauf.",
                d: ["Kevin sollte sie schreddern", "Der Wind treibt alte Festplatten über den Hof, und ich habe Kevin genannt. Er hat einen riesigen Anschiss bekommen. Danach fragte er mich, ob ich weiß, wo der Schredder steht. Er wolle es das nächste Mal richtig machen."] 
            },
            { 
                t: "Rausrennen und Platten aufsammeln", 
                m: 30, l: -15, a: 20, b: 10, 
                r: "Du hetzt auf den Hof, kriechst auf dem Asphalt herum und sammelst die Laufwerke wieder ein. Schlimmste Demütigung, aber du verhinderst den ultimativen Super-GAU.",
                d: ["Auf dem Asphalt", "Auf allen vieren über den Hof gekrochen und Festplatten eingesammelt, die ich {since} weggeworfen hatte. 49 Stück. Es waren fünfzig. Aus der Raucherecke rief einer: 'Kalt! Kälter!'"] 
            }
        ]
    },
    {
        id: "srv_paywall_1",
        title: "Die Ransomware vom Hersteller",
        text: "Eine uralte, proprietäre Server-Software verlangt ab heute eine Kreditkarten-Autorisierung für eine 'zwingende Lizenzverlängerung' (499€), sonst fährt sie in 5 Minuten runter. Der Chef sitzt im Flugzeug und ist nicht erreichbar. In der Buchhaltung geht niemand ans Telefon.",
        opts: [
            { 
                t: "Es runterfahren lassen", 
                next: "path_paywall_down", 
                m: 5, l: 10, a: 0, b: 30, 
                r: "Ohne Moos nix los. Du lässt den Timer ablaufen. Der Server fährt runter. Die Abteilung Logistik kann heute keine Pakete mehr verschicken. Das wird morgen ein riesiges Drama geben.",
                d: ["Timer abgelaufen", "Eine alte Server-Software wollte 499 Euro, sofort, der Chef saß im Flugzeug. Ich habe dem Zähler zugesehen, bis er bei null war. Jetzt gehen keine Pakete mehr hinaus. Bei drei habe ich die Luft angehalten."] 
            },
            { 
                t: "Die 'Schwarze Karte' einsetzen", 
                req: "black_card", 
                next: "path_paywall_card", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "Du tippst die Daten des nigerianischen Prinzen ein. *Zahlung akzeptiert*. Irgendwo in Zamunda wird ein Offshore-Konto belastet. Der Server schnurrt brav weiter. Kein Ausfall.",
                d: ["Zahlung akzeptiert", "Die Lizenz vom alten Server mit der Karte des Prinzen bezahlt, 499 Euro. Zahlung akzeptiert. Irgendwo in Zamunda macht es jetzt Pling. Ich habe die Karte mit beiden Händen wieder eingesteckt."] 
            },
            { 
                t: "Den Timer per Skript immer wieder zurücksetzen", 
                req: "admin_pw", 
                next: "path_paywall_hack", 
                m: 20, l: -5, a: 15, b: 5, 
                r: "Du schreibst ein fieses Skript, das die Systemzeit des Servers alle 4 Minuten wieder zurückdreht. Ein extrem wackeliger Hack, der dir morgen garantiert um die Ohren fliegen wird.",
                d: ["Alle vier Minuten", "Eine Server-Software wollte Geld oder in fünf Minuten ausgehen. Mein Skript dreht nun alle vier Minuten die Uhr zurück. Für den Server ist es immer kurz vor der Pause. Ich beneide ihn ein wenig."] 
            }
        ]
    },
    {
        id: "srv_paywall_2a",
        title: "Rückfragen vom Support",
        reqStory: "path_paywall_card",
        text: "Das Telefon klingelt. Der Support der Server-Software ist dran. 'Vielen Dank für die Lizenzverlängerung. Aber wir müssen kurz nachfragen... warum hat Ihr Zahlungsdienstleister eine Rechnungsadresse in Lagos, Nigeria hinterlegt?'",
        opts: [
            { 
                t: "'Das ist unsere neue Briefkastenfirma.'", 
                m: 10, l: 0, a: -5, b: 5, 
                r: "Der Supportmitarbeiter räuspert sich. 'Steueroptimierung? Verstehe. Wir fragen nicht weiter nach.' Puh. Das war knapp an der Geldwäsche-Ermittlung vorbei.",
                d: ["Eine Adresse in Lagos", "Der Hersteller rief an, warum unsere Rechnungsadresse in Lagos liegt. Unsere neue Briefkastenfirma, habe ich gesagt. Er hat sich geräuspert. Dann wollte er wissen, wie das Wetter dort ist, und ich habe 'steuerfrei' gesagt."] 
            },
            { 
                t: "Wortlos auflegen", 
                m: 2, l: -5, a: 5, b: 0, 
                r: "Die Lizenz ist bezahlt. Du musst mit niemandem darüber reden. Klick.",
                d: ["Klick", "Ein sehr freundlicher Mensch wollte wissen, warum ich die Lizenz {since} mit einer Karte aus Nigeria bezahlt habe. Ich habe aufgelegt. Er hat noch zweimal angerufen. Beim dritten Mal war es Gabi, der habe ich auch aufgelegt."] 
            }
        ]
    },
    {
        id: "srv_paywall_2b",
        title: "Das Zeit-Paradoxon",
        reqStory: "path_paywall_hack",
        text: "Dein Zeitschleifen-Hack läuft. Leider hat sich der Mail-Server die manipulierte Systemzeit gezogen. Die gesamte Abteilung wundert sich gerade, warum alle frisch versendeten E-Mails das Datum '01.01.1970' tragen.",
        opts: [
            { 
                t: "Skript beenden & zahlen", 
                m: 20, l: -5, a: 15, b: 10, 
                r: "Du hältst den Hack an und zwingst den Chef per SMS zur Zahlung. Die Mails haben wieder das richtige Datum, aber du hast massiv Ärger wegen des Hacks.",
                d: ["Per SMS", "Alle Mails trugen das Datum 1970, wegen meines Skripts. Ich habe es angehalten und den Chef per SMS zahlen lassen, er war gerade gelandet. Er hat mit einem einzigen Buchstaben geantwortet. Es war ein großes M."] 
            },
            { 
                t: "'Das ist ein Feature.'", 
                m: 5, l: 10, a: 5, b: 10, 
                r: "Du behauptest, das sei eine 'Retro-Verschlüsselungsmethode'. Einige wenige Kollegen glauben es. Der Rest hält die IT für einen kompletten Witz.",
                d: ["Das ist ein Feature", "Unsere Mails kommen aus dem Jahr 1970, seit ich {since} an der Uhr drehe. Retro-Verschlüsselung, habe ich gesagt. Zwei haben es geglaubt. Holger schreibt jetzt 'Peace' unter seine Nachrichten."] 
            }
        ]
    },
    {
        id: "srv_paywall_2c",
        title: "Logistik am Boden",
        reqStory: "path_paywall_down",
        text: "Der Logistik-Chef steht weinend bei dir im Büro. 'Die LKWs stauen sich bis auf die Landstraße! Der Barcode-Scanner-Server ist offline! Wir müssen die Pakete mit dem Edding beschriften!'" ,
        opts: [
            { 
                t: "Mitleid heucheln: 'Chef hat nicht bezahlt.'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -15, b: 15, 
                r: "Du wirfst den CEO unter den Bus. Der Logistik-Chef ruft wütend in der Geschäftsführung an. Du lehnst dich zurück. Nicht dein Budget, nicht dein Problem.",
                d: ["Chef hat nicht bezahlt", "Der Logistik-Chef hat bei mir geweint, die Lastwagen stehen bis zur Landstraße. Der Chef hat nicht bezahlt, habe ich gesagt. Er hat sofort oben angerufen. Durch die Decke hörte man beide Hälften des Gesprächs."] 
            },
            { 
                t: "Ihm einen Tacker geben", 
                m: 2, l: 5, a: 5, b: 0, 
                r: "'Hier, tackern Sie Lieferscheine dran.' Er starrt dich fassungslos an. 'Sie sind ein Monster, Müller.'",
                d: ["Ein Tacker", "Dem Logistik-Chef einen Tacker gegeben, sein Scanner ist aus, weil ich den Server {since} habe ablaufen lassen. Lieferscheine kann man auch tackern. 'Sie sind ein Monster, Müller.' Er hat ihn mitgenommen und nach Klammern gefragt."] 
            }
        ]
    },
    {
        id: "srv_acid_1",
        title: "Ätzende Gefahr",
        text: "Die alte Notstrombatterie (USV) hat ein Leck! Gelbliche Batteriesäure tropft auf den Doppelboden und zischt. Sie frisst sich qualmend durch das Metallgitter direkt in Richtung der ungeschützten Hauptstromkabel. Das ist kurz vor der Kernschmelze.",
        opts: [
            { 
                t: "Den Feuerlöscher einsetzen", 
                req: "fire_ext", 
                next: "path_acid_freeze", 
                m: 5, l: 0, a: -10, b: 0, 
                r: "PFFFFT! Du sprühst CO2 direkt auf die Pfütze. Die Säure wird schockgefroren und erstarrt zu einem harmlosen, weißen Klumpen. Sauber, sicher, eiskalt gelöst.",
                d: ["Schockgefroren", "Aus der alten USV lief Säure, direkt auf die Hauptkabel zu. Ich habe sie mit CO2 eingefroren. Jetzt liegt da ein weißer Klumpen, er knistert. Bis zum Kabel waren es noch vier Finger, ich habe es nachgemessen, mit einem Lineal."] 
            },
            { 
                t: "Mit Pappe und alten Kartons aufsaugen", 
                next: "path_acid_cardboard", 
                m: 25, l: -10, a: 25, b: 0, 
                r: "Du wirfst Müll auf die Säure. Deine Finger brennen leicht, deine Schuhe haben jetzt weiße Flecken, aber die Hauptstromkabel sind erst einmal sicher.",
                d: ["Pappe drauf", "Auf die Batteriesäure im Serverraum alte Kartons geworfen. Es hat gezischt und dann nicht mehr. Meine Schuhe haben weiße Punkte. Sie sind sehr gleichmäßig, Holger hat gefragt, wo es die gibt."] 
            },
            { 
                t: "Hausmeister Egon rufen", 
                next: "path_acid_egon", 
                rep: { "Egon": -5 },
                m: 15, l: 5, a: 5, b: 5, 
                r: "Du holst Egon. Er sieht die Säure, flucht 10 Minuten am Stück über 'diesen teuren Elektro-Schrott' und streut Katzenstreu darauf. Er hasst dich dafür.",
                d: ["Katzenstreu", "Eine Batterie im Serverraum ist ausgelaufen, und ich habe Egon geholt. Er hat zehn Minuten geflucht, ohne ein Wort zweimal zu benutzen. Dann hat er Katzenstreu daraufgeschüttet. Er hat keine Katze. Ich habe nicht gefragt."] 
            }
        ]
    },
    {
        id: "srv_acid_2a",
		char: "Egon",
        title: "Putzdienst",
        reqStory: "path_acid_freeze",
        text: "Egon kommt in den Serverraum, um nach dem Rechten zu sehen. Er betrachtet den gefrorenen Säure-Block auf dem Boden. Er schnappt sich Handfeger und Schaufel und fegt den harmlosen Eisklumpen einfach auf.",
        opts: [
            { 
                t: "Sich feiern lassen", 
                rep: { "Egon": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Egon nickt dir anerkennend zu. 'Clever gelöst, IT-Boy. Schön sauber. Keine Dämpfe.' Du genießt den Moment des handwerklichen Respekts.",
                d: ["Clever gelöst, IT-Boy", "Egon hat den gefrorenen Säureklumpen einfach aufgefegt, den ich {since} gemacht habe. 'Schön sauber. Keine Dämpfe.' Er hat mir zugenickt. Ich habe den Feuerlöscher noch ein bisschen in der Hand behalten, am Griff, wie nach einem Duell."] 
            }
        ]
    },
    {
        id: "srv_acid_2b",
        title: "Durchgefressen",
        reqStory: "path_acid_cardboard",
        text: "Die Kartons haben nicht gereicht. Die ätzende Flüssigkeit hat die Pappe zerfressen. Es tropft jetzt wieder. Schlimmer noch: Es tropft auf eine Netzwerk-Schiene. Zwei Rechner in der Buchhaltung verlieren die Verbindung.",
        opts: [
            { 
                t: "Mit Tape abdichten", 
                req: "tape",
                m: 15, l: -5, a: 10, b: 5, 
                r: "Du wickelst säureresistentes (?) Klebeband um die Leckage. Die Dämpfe beißen in der Nase. Du hast das Problem nur aufgeschoben, aber das Netzwerk läuft wieder.",
                d: ["Es beißt in der Nase", "Die Pappe über der Säure ist weg, gefressen. Ich habe Klebeband um das Leck gewickelt. Ob es Säure verträgt, steht nicht auf der Rolle. Zwei Rechner in der Buchhaltung gehen wieder, mein Geruchssinn nicht."] 
            },
            { 
                t: "Die Buchhaltung ignorieren", 
                m: 2, l: 5, a: 5, b: 10, 
                r: "Zwei Ausfälle sind ein akzeptabler Kollateralschaden. Frau Elster wird ein Ticket schreiben. Das hat Zeit bis morgen.",
                d: ["Bis morgen", "Die Pappe, die ich {since} auf die Säure geworfen habe, ist durch. In der Buchhaltung sind zwei Rechner aus. Ich habe es gelassen. Frau Elster schreibt darüber ein Ticket, von Hand, man hört sie bis hierher das Lineal anlegen."] 
            }
        ]
    },
    {
        id: "srv_acid_2c",
		char: "Egon",
        title: "Egons Rache",
        reqStory: "path_acid_egon",
        text: "Egon hat den Säureschaden beseitigt, aber er hat dir eine Lektion hinterlassen. Er hat deinen Mülleimer im Büro mit einem Schloss verriegelt. Daran hängt ein Zettel: 'Gefahrgut-Entsorgung nur auf Antrag.'",
        opts: [
            { 
                t: "Müll in Flur werfen", 
                rep: { "Egon": -10 },
                m: 5, l: 5, a: 15, b: 5, 
                r: "Du kippst deinen Papiermüll trotzig vor die Tür. Der kalte Krieg zwischen dir und dem Facility Management ist eröffnet.",
                d: ["Papiermüll im Flur", "Egon hat meinen Papierkorb mit einem Vorhängeschloss versehen, weil er {since} die Säure wegmachen musste. Ich habe den Müll vor die Tür gekippt. Eine Stunde später lag er sortiert vor der Tür, nach Farben."] 
            },
            { 
                t: "Müllschlucker-Schraubendreher ansetzen", 
                req: "screw", 
                m: 10, l: -5, a: 5, b: 0, 
                r: "Du knackst das billige Schloss in zwei Minuten. Egon ist unterschwellig beeindruckt, lässt den Eimer aber künftig einfach ungeleert stehen.",
                d: ["Zwei Minuten", "Das Schloss geknackt, das Egon an meinen Papierkorb gehängt hat. Gefahrgut nur auf Antrag, stand daran. Er hat sich den Schaden angesehen und 'sauber' gesagt. Geleert wird der Eimer nicht mehr, ich trage alles in der Jackentasche hinaus."] 
            }
        ]
    },
    {
        id: "srv_rack_slip_1",
        title: "Extremes Gefälle",
        text: "Jemand hat beim Staubsaugen die Stellfüße von Rack 2 touchiert. Das 500kg schwere Konstrukt hat Schlagseite und kippt quälend langsam nach vorne. Wenn es fällt, reißt es die dicke Glasfaser-Hauptleitung aus der Decke!",
        opts: [
            { 
                t: "Windows-95-Handbuch drunterklemmen",
                rem: "manual", 
                next: "path_rack_manual", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du rammst den dicken Wälzer mit dem Fuß exakt unter die absinkende Ecke. Es stoppt den Fall auf den Millimeter genau. Historisches Wissen stützt moderne Technik.",
                d: ["Windows 95 hält", "Rack 2 kippte, 500 Kilo, ganz langsam. Ich habe das Windows-95-Handbuch darunter getreten. Es steht. Auf dem Buchrücken liest man noch 'Erste Schritte'."] 
            },
            { 
                t: "Mit bloßen Händen abstützen", 
                next: "path_rack_hold", 
                m: 45, l: -10, a: 30, b: 5, 
                r: "Du drückst dich mit aller Kraft gegen das Rack, bis Egon endlich mit einem Wagenheber kommt. Du stehst 45 Minuten zitternd da. Dein Rücken ist danach absoluter Brei.",
                d: ["45 Minuten Atlas", "Rack 2 ist umgekippt, fast, und ich habe es gehalten, bis Egon mit dem Wagenheber kam. 45 Minuten. In der Zeit hat dreimal mein Telefon geklingelt. Es lag auf dem Rack."] 
            },
            { 
                t: "Als Lasso nutzen: LAN-Kabel", 
                rem: "cable", 
                next: "path_rack_cable", 
                m: 10, l: -5, a: 5, b: -10, 
                r: "Du wirfst das LAN-Kabel wie ein Cowboy um die Oberkante des Racks und zurrst das andere Ende an einem dicken Heizungsrohr fest. Das Gehäuse knirscht, aber es hält!",
                d: ["Cowboy", "Ein LAN-Kabel um Rack 2 geworfen, es fiel gerade um, und am Heizungsrohr festgebunden. Es hält. Beim ersten Wurf hatte ich nur die Lampe. Kevin sagt, das Rohr klingt jetzt wie eine Gitarre, er hat es gezupft."] 
            }
        ]
    },
    {
        id: "srv_rack_slip_2a",
        title: "ISO-Schmerz",
        reqStory: "path_rack_cable",
        text: "Ein externer ISO-Sicherheitsprüfer starrt am Nachmittag kopfschüttelnd auf das schwere Rack, das nur durch ein lächerliches graues LAN-Kabel am Heizungsrohr vor dem Umkippen bewahrt wird. Er weint leise.",
        opts: [
            { 
                t: "'Besser als Domino.'", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Er muss zähneknirschend zustimmen. Optisch ein Albtraum, praktisch eine Meisterleistung.",
                d: ["Besser als Domino", "Ein Prüfer hat geweint, weil Rack 2 nur an einem LAN-Kabel hängt, das ich {since} geworfen habe. Besser als Domino, habe ich gesagt. Er hat hingesehen und die Racks gezählt, die dahinter stehen. Es sind sieben."] 
            },
            { 
                t: "'Das ist Cat7. Das hält.'", 
                m: 5, l: -5, a: 0, b: 5, 
                r: "Der Prüfer macht sich zitternd Notizen. 'Traglast von Datenkabeln... nicht genormt.' Er fällt dich beim Audit durch, aber du hast einen Server-Crash verhindert.",
                d: ["Cat 7, das hält", "Dem Prüfer erklärt, dass ein Netzwerkkabel ein halbes Rack trägt, es ist ja Cat 7. Die Traglast sei nicht genormt. Durchgefallen. Er hat das Kabel zum Abschied ganz leicht angefasst, mit einem Finger, und sofort losgelassen."] 
            }
        ]
    },
    {
        id: "srv_rack_slip_2b",
		char: "Kevin",
        title: "Das gepresste Buch",
        reqStory: "path_rack_manual",
        text: "Kevin entdeckt dein Stütz-Manöver. Er sieht, wie 500 Kilo Server das antike Windows-95-Handbuch zu einem massiven Papierziegelstein komprimiert haben. 'Krass. Das ist ja wie in so einer Hydraulik-Presse auf YouTube!'",
        opts: [
            { 
                t: "Das Buch riskant bergen wollen", 
                m: 10, l: -10, a: 5, b: 0, 
                r: "Du trittst gegen das Buch, um es zu befreien. Das Rack wackelt bedrohlich auf. Du lässt es lieber. Das Handbuch ist jetzt ein ewiges Fundament der IT.",
                d: ["Ein ewiges Fundament", "Ich wollte das Windows-95-Handbuch zurück, das {since} unter das Rack musste, und habe dagegengetreten. Das Rack hat sich bewegt. Ich habe mich auch bewegt. Das Buch bleibt jetzt dort, ein Eselsohr sieht noch heraus."] 
            },
            { 
                t: "Es Kevin überlassen", 
                rep: { "Kevin": 5 },
                m: 2, l: 10, a: -5, b: 0, 
                r: "Kevin ist begeistert von der Zerstörung. Er macht Fotos für Reddit. Du lässt ihm die Freude.",
                d: ["Fotos für Reddit", "Kevin hat das Handbuch entdeckt, auf dem 500 Kilo Server stehen. Es ist so flach wie eine Fliese. Er hat es von allen Seiten fotografiert, auf dem Bauch. Ein Kommentar fragt schon, ob es das noch zu kaufen gibt."] 
            }
        ]
    },
    {
        id: "srv_rack_slip_2c",
        title: "Arbeitsunfall",
        reqStory: "path_rack_hold",
        text: "Dein heroischer Muskel-Einsatz fordert Tribut. Du liegst im Pausenraum flach auf dem Rücken auf dem Fußboden. Eine Mail von Sabine (HR) kommt auf dem Handy an: 'Herr Müller, füllen Sie für den Rückenschmerz Formular AU-22 aus. Im Stehen!'",
        opts: [
            { 
                t: "Mit Panzertape den Rücken tapen", 
                req: "tape",
                m: 10, l: -5, a: -10, b: 0, 
                r: "Du wickelst dir heimlich Panzertape um die Lendenwirbelsäule wie eine stützende Korsage. Es hilft überraschend gut! Du kannst wieder humpeln.",
                d: ["Im Stehen!", "Mein Rücken ist hin, seit ich {since} das Rack gehalten habe. Ich habe Panzertape darum gewickelt, unter dem Hemd. Man steht dann sehr gerade. Zwei Leute haben gefragt, ob ich befördert wurde. Ich fürchte mich vor heute Abend."] 
            },
            { 
                t: "Ignorieren und weiterliegen", 
                m: 20, l: 15, a: 10, b: 5, 
                r: "Du bleibst einfach auf dem Boden liegen. Eine halbe Stunde bezahlte Pause. Jemand steigt ungeschickt über dich drüber.",
                d: ["Auf dem Boden", "Im Pausenraum auf dem Rücken gelegen, eine halbe Stunde, wegen des Racks. Sabine will, dass ich ein Formular im Stehen ausfülle. Jemand ist über mich gestiegen und hat 'Mahlzeit' gesagt. Unter dem Kühlschrank liegt eine Gabel."] 
            }
        ]
    },
    {
        id: "srv_coffee_cup_1",
        title: "Lebensgefahr im Rack",
        text: "Du betrittst den Serverraum und dein Herz bleibt stehen. Jemand hat einen vollen, dampfenden Kaffeebecher direkt auf das Lüftungsgitter des Core-Routers gestellt.",
        opts: [
            { 
                t: "Vor Wut gegen die Wand schlagen", 
                next: "path_cup_rage", 
                m: 5, l: 0, a: -10, b: 5, 
                r: "Das ist Sabotage! Du tobst minutenlang, bevor du den Becher sichernd wegnimmst.",
                d: ["Gegen die Wand", "Auf dem Core-Router stand ein voller Kaffeebecher, dampfend. Ich habe gegen die Wand geschlagen. Dann noch einmal. Dabei hat der Becher gezittert, und da habe ich ihn lieber doch weggenommen."] 
            },
            { 
                t: "Den Becher einfach austrinken", 
                next: "path_cup_drink", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Kaffee ist Kaffee. Du ext ihn. Er schmeckt nach Haselnuss, IT-Gefahr und Feigheit.",
                d: ["Haselnuss", "Ein Kaffeebecher auf dem Router, randvoll, wer macht so was. Ich habe ihn ausgetrunken. Haselnuss. Am Rand war Lippenstift, das habe ich erst hinterher gesehen."] 
            },
            { 
                t: "Den Becher in Zeitlupe entfernen", 
                next: "path_cup_slow", 
                m: 10, l: -10, a: 10, b: -5, 
                r: "Deine Hände zittern, aber du hebst das Ding vorsichtig hoch. Der Core-Router ist vor dem Flüssigkeitstod gerettet.",
                d: ["In Zeitlupe", "Einen vollen Becher Kaffee vom Core-Router gehoben. Sehr langsam. Ich habe mit den Knien mitgemacht. Der Weg zum Tisch sind vier Schritte, ich habe elf gebraucht."] 
            }
        ]
    },
    {
        id: "srv_coffee_cup_2a",
		char: "Chantal",
        title: "Die Täterin",
        reqStory: "path_cup_slow",
        text: "Du willst den Becher gerade ins Waschbecken bringen, da kommt Chantal herein. 'Oh danke, Müller! Den hab ich da extra abgestellt, damit der Router ihn warmhält!'",
        opts: [
            { 
                t: "Einen Vortrag über Hardware-Preise halten", 
                rep: { "Chantal": -3 },
                m: 15, l: 5, a: -10, b: 0, 
                r: "Du rechnest ihr 15 Minuten lang vor, was ein Core-Router kostet. Sie scrollt dabei genervt auf Insta.",
                d: ["Was ein Router kostet", "Chantal stellt ihren Kaffee auf den Router, damit er warm bleibt. Ich habe ihr eine Viertelstunde lang vorgerechnet, was der kostet. Sie hat dabei gescrollt. Am Ende fragte sie, ob es ihn auch mit Untersetzer gibt."] 
            },
            { 
                t: "Ihr den Becher wortlos in die Hand drücken", 
                rep: { "Chantal": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Dein Blick ist tödlich. Sie nimmt den Kaffee und flüchtet.",
                d: ["Wortlos", "Der Becher auf dem Core-Router gehörte Chantal, der Router hielt ihn warm. Ich habe ihn ihr in die Hand gedrückt und nichts gesagt. Sie ist rückwärts gegangen. Vom Flur her hörte ich: 'Der ist ja kalt.'"] 
            }
        ]
    },
    {
        id: "srv_coffee_cup_2b",
        title: "Auf der Kamera",
        reqStory: "path_cup_rage",
        text: "Dein Wutanfall wurde von der Überwachungskamera im Serverraum aufgezeichnet. HR schickt dir eine Mail wegen 'aggressiven Verhaltens am Arbeitsplatz' und fordert eine Stellungnahme.",
        opts: [
            { 
                t: "Sich zähneknirschend entschuldigen", 
                m: 5, l: 0, a: 15, b: -5, 
                r: "Du schluckst deinen Stolz runter. HR ist zufrieden, aber du hast miese Laune.",
                d: ["Stellungnahme", "Die Kamera im Serverraum hat gefilmt, wie ich {since} wegen eines Kaffeebechers die Wand schlage. Die HR wollte eine Entschuldigung. Ich habe sie geschrieben. Sie haben nicht gesagt, ob sie an die Wand gehen soll."] 
            },
            { 
                t: "Auf 'Gefahr im Verzug' plädieren", 
                m: 10, l: 0, a: 5, b: 5, 
                r: "Du schreibst einen dramatischen Report über Hardware-Sicherheit. HR versteht kein Wort und lässt die Sache fallen.",
                d: ["Gefahr im Verzug", "Der HR einen dreiseitigen Bericht geschickt, warum man bei einem Becher auf dem Router gegen die Wand schlagen muss. Das Wort 'Kapillarwirkung' kommt viermal vor. Sie haben die Sache fallen lassen. Das Video würden sie gern behalten."] 
            }
        ]
    },
    {
        id: "srv_coffee_cup_2c",
        title: "Zuckerschock",
        reqStory: "path_cup_drink",
        text: "Das war wohl doch kein normaler Kaffee. In dem Becher war ein doppelter Espresso mit vier Löffeln Zucker. Dein Puls schießt auf 180 und du fängst an zu schwitzen.",
        opts: [
            { 
                t: "Einen Stressball kneten", 
                req: "stressball", 
                m: 5, l: 0, a: -15, b: 0, 
                r: "Du misshandelst den Ball, bis deine Hände schmerzen. Es hilft tatsächlich, die Energie abzubauen.",
                d: ["Den Ball geknetet", "In dem Becher, den ich {since} vom Router getrunken habe, war ein doppelter Espresso mit vier Löffeln Zucker. Ich habe einen Stressball geknetet, bis er eine andere Form hatte. Er hat sie behalten. Es ist jetzt eine Birne."] 
            },
            { 
                t: "Den Hyper-Fokus für Tickets nutzen", 
                m: 5, l: -10, a: 15, b: 0, 
                r: "Du schließt im Wahn fünf alte Tickets ab, bevor das Zittern einsetzt. Du bist fertig mit den Nerven, aber der Stapel ist spürbar geschrumpft.",
                d: ["Fünf Tickets", "Mein Puls war auf 180, von einem fremden Kaffee. Ich habe fünf alte Tickets geschlossen, eins davon war von 2019. Der Mann arbeitet nicht mehr hier. Ich habe ihm trotzdem geantwortet, sehr ausführlich."] 
            }
        ]
    },
    {
        id: "srv_rat_cable_1",
        title: "Nager im System",
        text: "Unter dem Doppelboden hörst du ein verdächtiges Rascheln und Kratzen. Du hebst eine Gitterplatte an und siehst eine fette Ratte, die sich gerade durch die Isolierung eines Glasfaserkabels arbeitet!",
        opts: [
            { 
                t: "Einen alten Donut als Köder werfen", 
                rem: "donut", 
                next: "path_rat_donut", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Die Ratte lässt das Kabel los, schnappt sich blitzschnell den Donut und verschwindet im Dunkeln. Gefahr abgewendet! (Donut verbraucht)",
                d: ["Gegen einen Donut", "Unter dem Doppelboden saß eine Ratte am Glasfaserkabel, und ich habe ihr einen alten Donut hingeworfen. Sie hat das Kabel losgelassen. Man hörte sie ziehen. Der Donut passte nicht durch das Loch, sie hat ihn gedreht."] 
            },
            { 
                t: "Mit dem Feuerlöscher vertreiben", 
                req: "fire_ext", 
                next: "path_rat_ext", 
                m: 5, l: 0, a: 5, b: 5, 
                r: "Du sprühst zischend CO2 in den Boden. Ein gigantischer Nebel entsteht, aber die Ratte flieht in Panik.",
                d: ["Nebel unter dem Boden", "Eine Ratte kaute am Glasfaserkabel, und ich habe CO2 unter den Boden gesprüht. Es kam aus allen Löchern wieder heraus, im ganzen Raum gleichzeitig. Irgendwo im Weißen hat es geniest."] 
            },
            { 
                t: "Platte schnell wieder zumachen", 
                next: "path_rat_ignore", 
                m: 2, l: 5, a: 10, b: 10, 
                r: "Aus den Augen, aus dem Sinn. Hoffentlich nagt sie das Kabel nicht komplett durch.",
                d: ["Platte zu", "Ich habe eine Bodenplatte angehoben, darunter saß eine Ratte mit einem Kabel im Maul. Wir haben uns angesehen. Dann habe ich die Platte wieder hingelegt. Sie hat gewartet, bis sie zu war, und weitergemacht."] 
            }
        ]
    },
    {
        id: "srv_rat_cable_2a",
        title: "Das Haustier",
        reqStory: "path_rat_donut",
        text: "Die Ratte scheint deinen Donut geliebt zu haben. Als du am Nachmittag wieder in den Serverraum gehst, sitzt sie genau an derselben Stelle und starrt dich erwartungsvoll an.",
        opts: [
            { 
                t: "Ihr einen Namen geben und sie ignorieren", 
                m: 5, l: 10, a: -5, b: 5, 
                r: "Du nennst sie 'Cisco' und lässt sie in Frieden. Solange sie keine Kabel frisst, seid ihr Kumpels.",
                d: ["Cisco", "Die Ratte, der ich {since} den Donut gegeben habe, saß wieder an derselben Stelle. Sie heißt jetzt Cisco. Ich habe sie nicht gefüttert. Sie hat meine Taschen angesehen, erst die linke."] 
            },
            { 
                t: "Egon mit einer Mausefalle holen", 
                rep: { "Egon": 5 },
                m: 15, l: 0, a: 5, b: 0, 
                r: "Egon stellt gnadenlos Fallen auf. Du fühlst dich ein bisschen wie ein Verräter.",
                d: ["Egons Fallen", "Egon hat für die Ratte unter dem Boden Fallen aufgestellt, ich hatte ihn geholt. Dabei hatte sie nur gewartet. Als Köder nimmt er Käse. Ich habe ihm nicht gesagt, dass sie lieber Süßes mag."] 
            }
        ]
    },
    {
        id: "srv_rat_cable_2b",
        title: "Fehlalarm",
        reqStory: "path_rat_ext",
        text: "Der CO2-Nebel aus deinem Feuerlöscher-Angriff hat die optischen Rauchmelder im Serverraum ausgelöst. Die ohrenbetäubenden Sirenen heulen durch das ganze Gebäude.",
        opts: [
            { 
                t: "Panisch den Alarm quittieren", 
                m: 10, l: 0, a: 20, b: 0, 
                r: "Du rennst zur Brandmeldeanlage und tippst den Code ein. Du hast einen Tinnitus, aber die Feuerwehr bleibt zu Hause.",
                d: ["Code eingetippt", "Mein Nebel gegen die Ratte hat den Rauchmelder ausgelöst. Ich bin gerannt und habe den Code eingetippt. Die Feuerwehr blieb zu Hause. Der Ton ist geblieben, in beiden Ohren, links etwas höher."] 
            },
            { 
                t: "So tun, als wärst du gar nicht da gewesen", 
                m: 5, l: 5, a: 10, b: 15, 
                r: "Du schleichst dich raus. Kurz darauf evakuiert HR das halbe Gebäude.",
                d: ["Nie hier gewesen", "Im ganzen Haus heulten die Sirenen, weil ich {since} mit dem Feuerlöscher auf eine Ratte losging. Ich habe mich hinausgeschlichen. Auf dem Parkplatz stand ich dann zwischen allen und habe gefragt, was los ist."] 
            }
        ]
    },
    {
        id: "srv_rat_cable_2c",
        title: "Durchgebissen",
        reqStory: "path_rat_ignore",
        text: "Deine Ignoranz wird hart bestraft. Die Ratte hat das Glasfaserkabel tatsächlich durchgebissen. Der komplette 2. Stock ist offline und das Telefon klingelt im Sekundentakt.",
        opts: [
            { 
                t: "Behaupten, der Provider hat eine Störung", 
                m: 5, l: 5, a: 5, b: 15, 
                r: "Du lügst den kompletten 2. Stock an. Die Leute beruhigen sich vorerst, aber das Problem bleibt bestehen.",
                d: ["Störung beim Provider", "Der zweite Stock hat kein Netz, die Ratte ist durch. Der Provider, habe ich gesagt, siebenmal, zu sieben Leuten. Beim achten war es wirklich der Provider. Er wollte wissen, ob bei uns alles in Ordnung ist."] 
            },
            { 
                t: "Das Kabel mühsam spleißen", 
                m: 45, l: -10, a: 25, b: 0, 
                r: "Du liegst bäuchlings im Doppelboden und flickst die filigrane Faser. Dein Rücken schmerzt, aber das Netz läuft wieder.",
                d: ["Faser für Faser", "Auf dem Bauch im Doppelboden gelegen und das Glasfaserkabel geflickt, die Ratte hat es durchgebissen, ich hatte sie {since} gewähren lassen. Die Faser ist dünner als ein Haar. In einer Ecke lag ein Krümel, sie hat dabei gegessen."] 
            }
        ]
    },
    {
        id: "srv_spilled_screws_1",
        title: "Das Schrauben-Massaker",
        text: "Du stolperst über ein Stromkabel und eine offene Kiste mit winzigen Gehäuseschrauben ergießt sich über den Gitterboden. Die meisten fallen klappernd nach unten in die Dunkelheit.",
        opts: [
            { 
                t: "Fluchen und alles liegen lassen", 
                next: "path_screws_ignore", 
                m: 2, l: 5, a: 15, b: 5, 
                r: "Dann fehlen eben ein paar Schrauben am nächsten Server. Das Rack wird schon nicht zusammenbrechen.",
                d: ["Klick, klack, weg", "Über ein Kabel gestolpert und eine Kiste mit tausend kleinen Schrauben ausgekippt. Fast alle fielen durch das Gitter. Man hörte sie noch lange. Die letzte ist gerollt, ich habe ihr bis zum Schluss zugehört."] 
            },
            { 
                t: "Mit Panzertape eine Angel basteln", 
                req: "tape", 
                next: "path_screws_tape", 
                m: 15, l: -5, a: 5, b: 0, 
                r: "Du wickelst Tape wechselseitig an einen Stift und fischst blind herum. Du rettest 80% der Schrauben.",
                d: ["Angeln im Doppelboden", "Mit Panzertape und einem Stift Schrauben aus dem Unterboden gefischt, ich hatte die Kiste umgeworfen. Acht von zehn sind wieder da. Auch ein Zahnrad kam herauf. Wir haben hier nichts mit Zahnrädern."] 
            },
            { 
                t: "Ein neues Schrauben-Set nehmen", 
                loot: "screw", 
                next: "path_screws_loot", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Egal. Du greifst ins Regal und nimmst dir einfach ein neues Set, der Schraubendreher liegt gleich mit drin. Das Leben ist zu kurz zum Suchen.",
                d: ["Ein neues Set", "Die Schraubenkiste ist mir umgefallen, alles in den Unterboden, da habe ich ein neues Set genommen. Der Schraubendreher lag gleich dabei. Im Regal ist an der Stelle nun ein sauberes Rechteck im Staub."] 
            }
        ]
    },
    {
        id: "srv_spilled_screws_2a",
        title: "Staub und Dreck",
        reqStory: "path_screws_tape",
        text: "Deine Klebe-Angel hat neben den Schrauben auch ein paar tote Insekten und riesige, schwarze Staubmäuse aus dem Unterboden geholt. Deine Hände sind extrem dreckig.",
        opts: [
            { 
                t: "Einfach an der Hose abwischen", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du siehst jetzt aus wie ein KFZ-Mechaniker. Der Admin-Look schlechthin.",
                d: ["An der Hose", "An meiner Klebeangel hingen {since} auch zwei Käfer und eine Staubmaus, so groß wie ein Hamster. Die Hände habe ich an der Hose abgewischt. Auf der Hose sieht man jetzt zehn Finger, und sie zeigen alle nach unten."] 
            },
            { 
                t: "Gründlich im Bad Hände waschen", 
                m: 10, l: 5, a: 0, b: 0, 
                r: "Das Wasser läuft erst schwarz, dann grau, dann lange nicht klar. Der Kollege am Nachbarbecken nimmt zwei Schritte Abstand und stellt keine Fragen. Zehn Minuten später riechst du nach Flüssigseife statt nach Unterboden.",
                d: ["Schwarz, grau, lange nicht klar", "Zehn Minuten die Hände gewaschen, im Unterboden war es sehr schmutzig. Der Kollege am Becken daneben ist zwei Schritte zur Seite gegangen. Er hat dann mit nassen Händen auf den Föhn gezeigt und mir den Vortritt gelassen."]
            }
        ]
    },
    {
        id: "srv_spilled_screws_2b",
        title: "Engpass beim Umbau",
        reqStory: "path_screws_loot",
        text: "Du hast die neue Schraubenpackung genommen. Leider war das das allerletzte Set! Später beim Rack-Umbau fehlt dir nun exakt eine Schraube, um die Schiene zu fixieren.",
        opts: [
            { 
                t: "Das Gehäuse wackeln lassen", 
                m: 2, l: 5, a: 10, b: 5, 
                r: "Das Blech vibriert nun bei jeder Festplatten-Aktivität. Klingt furchtbar.",
                d: ["Es vibriert", "Am Rack fehlt eine Schraube, ich hatte {since} das letzte Set genommen. Das Blech wackelt nun, wenn jemand etwas speichert. Seit ein paar Stunden weiß ich im ganzen Raum, wann Frau Elster Kaffeepause macht."] 
            },
            { 
                t: "Einen Kabelbinder als Ersatz nehmen", 
                req: "zip_ties", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du zurrst das schwere Blech mit Plastik fest. Pfusch am Bau, aber es wackelt nicht.",
                d: ["Plastik statt Metall", "Genau eine Schraube hat gefehlt, beim Umbau vom Rack. Ich habe einen Kabelbinder genommen und so fest gezogen, dass er gesungen hat. Er ist rot. Man findet die Stelle jetzt wenigstens wieder."] 
            }
        ]
    },
    {
        id: "srv_spilled_screws_2c",
		char: "Egon",
        title: "Tretmine",
        reqStory: "path_screws_ignore",
        text: "Egon betritt den Serverraum und tritt genau auf eine der verbliebenen, scharfen Schrauben. Sie bohrt sich tief in seine dicke Arbeitsschuhsohle. Er brüllt den ganzen Flur zusammen.",
        opts: [
            { 
                t: "Ihm einen Tee als Entschuldigung bringen", 
                rep: { "Egon": 5 },
                m: 10, l: 0, a: 5, b: 0, 
                r: "Du kaufst dir seine Vergebung. Egon liebt Tee mehr als heile Schuhe.",
                d: ["Ein Tee für die Sohle", "Egon ist in eine meiner Schrauben getreten, die ich {since} liegen ließ. Ich habe ihm Tee gebracht. Er hat ihn mit dem Schuh in der Hand getrunken und ab und zu die Schraube angesehen. 'M3', sagte er."] 
            },
            { 
                t: "Sich leise im Büro verstecken", 
                rep: { "Egon": -5 },
                m: 5, l: 5, a: 5, b: 0, 
                r: "Du gehst in Deckung, bis das Fluchen auf dem Flur leiser wird.",
                d: ["In Deckung", "Egon stand auf einem Bein im Serverraum und hat den Flur zusammengebrüllt, in seinem Schuh steckte eine von meinen Schrauben. Ich saß unter dem Schreibtisch. Dort liegt auch eine. Ich habe sie mit dem Knie gefunden."] 
            }
        ]
    },
    {
        id: "srv_workout_2c",
		char: "Dr. Wichtig",
        title: "Der Beobachter",
        reqStory: "path_workout_watch",
        text: "Du stehst im Serverraum. Auf dem Monitor ploppt eine böse Mail vom Chef auf. 'Müller! Warum haben Sie vorhin 30 Minuten lang kauend im Flur gestanden und das Marketing angestarrt, während das Firmennetzwerk lahmt?!'",
        opts: [
            { 
                t: "Mail demonstrativ löschen", 
				rep: { "Dr. Wichtig": -10 },
                m: 2, l: 5, a: 5, b: 15, 
                r: "Deckel drauf, Problem vertagt. Das gibt später garantiert noch einen verbalen Anschiss, aber jetzt hast du deine Ruhe.",
                d: ["Mail gelöscht", "Der Chef will wissen, warum ich {since} eine halbe Stunde kauend im Flur stand und das Marketing angesehen habe. Ich habe die Mail gelöscht. Dann den Papierkorb. Dann habe ich mir den Mund abgewischt."] 
            },
            { 
                t: "'Ich habe das WLAN kalibriert!'", 
				rep: { "Dr. Wichtig": 5 },
                m: 10, l: 5, a: 0, b: -5, 
                r: "Du antwortest blitzschnell mit technischen Fake-Fakten. Der Chef kauft es dir ab. 'WLAN kalibriert man also im Stehen. Verstanden.'",
                d: ["WLAN kalibriert", "Dem Chef geantwortet, ich hätte im Flur das WLAN kalibriert, eine halbe Stunde, neben dem Marketing. Er hat es geglaubt. 'Im Stehen also.' Kurz darauf stand er selbst im Flur und hat das Handy hochgehalten."] 
            }
        ]
    },
    {
        id: "srv_awkward_1",
		char: "Kevin",
        title: "Eine ungünstige Position",
        text: "Kevin ist im Serverraum unter das Rack 4 gekrochen und steckt fest. 'Chef, mein Pulli hat sich im Lüftergitter verfangen! Ich kriege den Arm nicht mehr vor!' Du musst ihm helfen. Du beugst dich tief über ihn und rüttelst an seinem Arm.",
        opts: [
            { 
                t: "Kräftig ziehen und schnaufen", 
                next: "path_awkward_elster", 
                m: 10, l: 0, a: 5, b: 15, 
                r: "Ihr keucht beide vor Anstrengung. Kevin stöhnt auf. In dem Moment öffnet sich die Tür. Frau Elster starrt euch an. Du hängst über Kevin. Sie wird kreidebleich, sagt 'Verzeihen Sie die Störung' und knallt die Tür wieder zu.",
                d: ["Verzeihen Sie die Störung", "Kevin steckte mit dem Pullover unter Rack 4 fest, und ich habe gezogen. Wir haben beide sehr geschnauft. Dann ging die Tür auf, Frau Elster. Sie hat angeklopft, nachdem sie wieder draußen war."] 
            },
            { 
                t: "Ein Skript vom Boot-Stick nutzen", 
                rep: { "Kevin": 5 },
                req: "usb_stick",
                m: 5, l: -5, a: -5, b: 0, 
                r: "Du bootest den Server neu. Der Lüfter stoppt für 5 Sekunden. Kevin zieht den Arm raus. Kein peinliches Gerangel, keine Zuschauer. Perfekt gelöst.",
                d: ["Fünf Sekunden", "Kevins Ärmel hing im Lüfter von Rack 4. Ich habe den Server vom Stick neu gestartet, fünf Sekunden stand das Gitter still. Er kam frei. Er riecht jetzt nach warmem Pullover, und der Lüfter auch."] 
            },
            { 
                t: "Ihn auslachen und Fotos machen", 
                rep: { "Kevin": -10 },
                next: "path_awkward_photo", 
                m: 2, l: 10, a: -10, b: 5, 
                r: "Du zückst das Handy. Kevin wimmert. 'Bitte nicht ins Intranet!' Das gibt ein tolles Meme für die Weihnachtsfeier.",
                d: ["Bitte nicht ins Intranet", "Kevin lag unter dem Rack und kam nicht mehr heraus, da habe ich ihn fotografiert. Er hat gewimmert. Auf dem dritten Bild winkt er. Das ist das beste."] 
            }
        ]
    },

    {
    id: "srv_tool_desk",
    title: "Werkzeugausgabe",
    text: "Im Serverraum hängt seit Neuestem ein Schild: 'WERKZEUGENTNAHME NUR ÜBER FORMULAR WZ-4'.\n\nDaneben ein Kasten mit Schloss. Daneben ein Stapel Formulare. Daneben ein Kugelschreiber an einer Kette.",
    opts: [
        {
            t: "Formular WZ-4 korrekt ausfüllen.",
            m: 25, l: -5, a: 20, b: -5,
            r: "Du füllst es aus. Feld 7 verlangt die Unterschrift des Werkzeugbeauftragten. Werkzeugbeauftragter ist laut Aushang Herr Brunner. Herr Brunner ist bis Ende des Monats im Sabbatical. Das Formular liegt jetzt in einem Fach, das niemand leert.",
            d: ["Feld 7", "Wer einen Schraubendreher will, braucht jetzt Formular WZ-4 mit der Unterschrift von Herrn Brunner. Herr Brunner ist im Sabbatical. Ich habe es trotzdem ausgefüllt. Bei 'Dringlichkeit' gab es nur ein Kästchen, und das war schon angekreuzt."]
        },
        {
            t: "Den Kasten einfach aufmachen.",
            loot: "hammer",
            m: 5, l: 10, a: -5, b: 10,
            r: "Das Schloss ist nicht abgeschlossen. Es war nie abgeschlossen. Du nimmst einen Hammer und legst das Formular ordentlich zurück auf den Stapel — man muss ja nicht respektlos sein.",
            d: ["Nie abgeschlossen", "Für Werkzeug gibt es jetzt einen Kasten mit Schloss und ein Formular dazu. Das Schloss war offen. Ich habe mir einen Hammer genommen und den Kugelschreiber an der Kette wieder gerade hingelegt."]
        },
        {
            t: "Schauen, was sonst noch drin ist.",
            loot: "screw",
            m: 10, l: 5, a: 0, b: 10,
            r: "Ein Satz Schraubendreher, eine Rolle Isolierband und, aus Gründen, ein einzelner Herrenschuh. Du nimmst den Schraubendreher. Den Schuh lässt du liegen, aber er beschäftigt dich noch eine Weile.",
            d: ["Ein einzelner Herrenschuh", "In dem neuen Werkzeugkasten im Serverraum liegen Schraubendreher, Isolierband und ein Schuh. Ein linker. Ich habe den Schraubendreher genommen. Auf dem Heimweg habe ich den Leuten auf die Füße gesehen."]
        }
    ]
},

/* ============================================================
   SERVER ROOM WAVE 1 (v4.0.0)
   Five base events with the characters the server room was
   missing so far (Chantal, Markus, Dr. Wichtig, Gabi) plus one
   find without a character as a second source of admin_pw.
   Every option sets a flag, every flag has a follow-up.
   ============================================================ */

{
    id: "srv_reel",
    char: "Chantal",
    title: "Content is King",
    text: "Chantal steht mit Ringlicht und Handy-Stativ zwischen den Racks. 'Müller! Perfekt, dass du da bist! Der Raum hat SO eine Vibe. Ich mache ein Recruiting-Reel: Hashtag TechLife, Hashtag Serverliebe. Du kannst Lampen-Assistent sein!'",
    opts: [
        {
            t: "Lampen-Assistent sein",
            rep: { "Chantal": 6 },
            next: "path_reel_star",
            m: 15, l: 5, a: 0, b: 5,
            r: "Du hältst fünfzehn Minuten ein Ringlicht, während Chantal vor Rack 3 'ganz spontan' lacht. Sie filmt dabei auch die Beschriftungen. Alle Beschriftungen. Das könnte draußen noch jemandem auffallen.",
            d: ["Lampen-Assistent", "Eine Viertelstunde lang ein Ringlicht gehalten, während Chantal vor Rack 3 spontan lachte. Neunzehnmal. Man sieht alle Beschriftungen im Bild. Mir hat sie gesagt, ich soll weniger atmen, das macht Schatten."]
        },
        {
            t: "Auf den Datenschutz verweisen",
            rep: { "Chantal": -4 },
            next: "path_reel_dsgvo",
            m: 5, l: 0, a: 5, b: 0,
            r: "'Daten-was?' Chantal verdreht die Augen und packt zusammen. 'Deshalb findet uns auf Social Media auch keiner.' Sie zieht mit dem Ringlicht Richtung Großraumbüro ab. Da gibt es schließlich auch viel zu filmen.",
            d: ["Daten-was?", "Chantal wollte zwischen den Racks ein Reel drehen, und ich habe Datenschutz gesagt. Sie hat die Augen verdreht und das Stativ zusammengeklappt. Es hat noch einmal nachgeblitzt. Dann zog sie weiter, dorthin, wo mehr Bildschirme sind."]
        },
        {
            t: "Kleine Tech-Tour geben, ohne Kamera",
            rep: { "Chantal": 3 },
            next: "path_reel_tour",
            m: 10, l: 0, a: -5, b: 0,
            r: "Du erklärst ihr, warum die Lämpchen blinken. Chantal hört tatsächlich zu. 'Das ist ja wie ein Organismus!', sagt sie andächtig. Sie wird diesen Satz irgendwo wiederverwenden, so viel ist sicher.",
            d: ["Wie ein Organismus", "Ich habe Chantal erklärt, warum die Lampen blinken, ganz ohne Kamera. Sie hat zugehört. 'Das ist ja wie ein Organismus!' Sie hat Rack 3 dann die Hand aufgelegt und gefragt, ob es ihm hier unten nicht zu dunkel ist."]
        }
    ]
},
{
    id: "srv_reel_2a",
    title: "Viral",
    reqStory: "path_reel_star",
    text: "Chantals Reel hat schon 40.000 Aufrufe. Der Ton ist ein Trend-Sound, die Kommentare sind begeistert. Bis auf einen: 'Nettes Patchpanel, sehr gut lesbar. Grüße, euer freundlicher Pentester.'",
    opts: [
        {
            t: "Chantal um Löschung bitten",
            rep: { "Chantal": -3 },
            m: 10, l: 0, a: 5, b: 0,
            r: "Sie löscht es. Unter Protest. '40.000 Aufrufe, Müller. VIERZIGTAUSEND. Weißt du, was Reichweite kostet?' Du weißt, was ein Sicherheitsvorfall kostet, aber das Argument sparst du dir.",
            d: ["Vierzigtausend", "Chantal hat ihr Reel gelöscht, weil ich darum bat, es hatte 40.000 Aufrufe. Sie hat mir die Zahl dreimal gesagt, jedes Mal langsamer. Beim Löschen wollte sie, dass ich mit auf den Knopf drücke."]
        },
        {
            t: "Alles Gefilmte absichern",
            m: 25, l: -5, a: 10, b: -5,
            r: "Du änderst jedes Passwort und jede Beschriftung, die im Video zu sehen war. Eine halbe Stunde Arbeit für fünfzehn Sekunden Ruhm. Aber jetzt kann der Kommentar dir nichts mehr.",
            d: ["Alles neu beschriftet", "Im Reel, für das ich {since} die Lampe hielt, liest man jede Beschriftung. Ein freundlicher Pentester hat gegrüßt. Eine halbe Stunde lang habe ich alles geändert. Rack 3 heißt jetzt Rack 8, und Rack 8 heißt 'Besen'."]
        },
        {
            t: "Kommentar melden und beten",
            m: 5, l: 10, a: 0, b: 5,
            r: "Du meldest den Kommentar als 'Spam' und hoffst, dass es ein Scherz war. Falls nicht, wirst du es früh genug merken. Wahrscheinlich zum ungünstigsten Zeitpunkt.",
            d: ["Als Spam gemeldet", "Unter Chantals Reel lobt einer unser Patchpanel, es sei sehr gut lesbar. Ich habe ihn als Spam gemeldet. Eine Minute später hat er mein Profil angesehen. Ich habe das Profilbild gegen eine Blume getauscht."]
        }
    ]
},
{
    id: "srv_reel_2b",
    title: "Der Ausweich-Content",
    reqStory: "path_reel_dsgvo",
    text: "Chantal hat ihr Reel stattdessen im Großraumbüro gedreht. Sieht gut aus. Im Hintergrund allerdings: Bildschirme. Und auf einem davon, gestochen scharf, die offene Gehaltsliste von Frau Elster.",
    opts: [
        {
            t: "Frau Elster diskret warnen",
            rep: { "Frau Elster": 5 },
            m: 10, l: 0, a: 5, b: 0,
            r: "Frau Elster wird blass, dann sehr ruhig. 'Danke, Herr Müller.' Sie greift zum Hörer. Was auch immer sie jetzt mit Chantal bespricht: Du bist froh, nicht Chantal zu sein.",
            d: ["Danke, Herr Müller", "Hinter Chantals Tanz im Großraumbüro sieht man die Gehaltsliste, offen auf einem Bildschirm. Ich habe es Frau Elster gesagt. Sie wurde blass und dann sehr ruhig. Sie hat den Hörer abgenommen und vorher ihr Lineal weggelegt."]
        },
        {
            t: "Anbieten, das Video zu schneiden",
            rep: { "Chantal": 5 },
            next: "path_reel_cutter",
            m: 20, l: 10, a: 0, b: 5,
            r: "Du schneidest die Gehaltsliste raus, legst Musik drunter und exportierst in drei Formaten. Chantal ist begeistert: 'Du bist jetzt mein Schnitt-Bro!' Dieser Titel wird Folgen haben.",
            d: ["Der Schnitt-Bro", "Die Gehaltsliste aus Chantals Video geschnitten, Musik darunter, drei Formate. Ich bin jetzt ihr 'Schnitt-Bro'. Sie hat mich so in ihrem Telefon gespeichert, mit einem Bild. Auf dem Bild bin ich von hinten zu sehen."]
        },
        {
            t: "Nichts sagen, nichts wissen",
            m: 2, l: 5, a: 0, b: 5,
            r: "Vielleicht merkt es niemand. Das Video hat ja erst ein paar hundert Aufrufe. Und Gehälter interessieren ja niemanden. In keiner Firma. Nie.",
            d: ["Ein paar hundert Aufrufe", "In Chantals Reel, das {since} zu Datenschutz im Serverraum nicht passte, steht hinten die Gehaltsliste. Ich habe nichts gesagt. Ich habe es mir viermal angesehen und angehalten. Holger verdient mehr, als er tut."]
        }
    ]
},
{
    id: "srv_reel_2c",
    title: "Organische Reichweite",
    reqStory: "path_reel_tour",
    text: "Im Marketing-Meeting hat Chantal dich zitiert: 'Unser Server ist ein lebender Organismus.' Sie hat dich dabei als 'unseren Server-Flüsterer' angekündigt. Dr. Wichtig fand das 'visionär' und wünscht einen Vortrag. Für alle.",
    opts: [
        {
            t: "Den Titel 'Server-Flüsterer' ablehnen",
            rep: { "Chantal": -2 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'Aber Personal Branding, Müller!' Chantal ist enttäuscht, akzeptiert es aber. Auf der Meeting-Folie steht jetzt nur noch 'IT'. Immerhin ehrlich.",
            d: ["Kein Server-Flüsterer", "Im Marketing bin ich der 'Server-Flüsterer', seit ich Chantal {since} die Lampen erklärt habe. Ich habe abgelehnt. Auf der Folie steht nun 'IT'. Daneben ist noch das Bild, ein Mann mit einem Pferd."]
        },
        {
            t: "Den Vortrag halten",
            rep: { "Chantal": 3 },
            m: 25, l: 0, a: 10, b: -5,
            r: "Du erklärst dreißig Leuten, was ein Server macht. Zwei hören zu, einer davon bist du. Aber Dr. Wichtig nickt die ganze Zeit wohlwollend, und das ist in dieser Firma die härteste Währung.",
            d: ["Vortrag vor dreißig", "Dreißig Leuten erklärt, was ein Server macht. Dr. Wichtig nickte die ganze Zeit. Am Ende gab es eine Frage, von ganz hinten: ob man das Licht wieder anmachen könne. Es war die ganze Zeit an."]
        },
        {
            t: "Kevin als Referenten vorschicken",
            rep: { "Kevin": -3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Kevin referiert voller Stolz über den 'Turbo-Modus' und die 'Wetter-Cloud'. Das Publikum applaudiert. Fachlich war das ein Totalschaden, und irgendwann fällt der auf dich zurück.",
            d: ["Die Wetter-Cloud", "Statt mir hat Kevin den Vortrag über unsere Server gehalten. Es gab einen Turbo-Modus und eine Wetter-Cloud. Alle haben geklatscht. Dr. Wichtig hat sich 'Regen = Daten' notiert, ich saß dahinter."]
        }
    ]
},
{
    id: "srv_reel_3a",
    title: "Der Schnitt-Bro",
    reqStory: "path_reel_cutter",
    text: "Chantal steht wieder in der Tür, diesmal mit vier Speicherkarten. 'Schnitt-Bro! Ich hab da noch Material vom Sommerfest, vom Onboarding und vom Team-Event. Du machst das doch SO gut.'",
    opts: [
        {
            t: "Ein Video machen, gegen Gefallen",
            rep: { "Chantal": 4 },
            m: 20, l: 10, a: -10, b: 0,
            r: "Du schneidest das Sommerfest-Video, dafür schuldet dir das Marketing jetzt offiziell einen Gefallen. Chantal besiegelt den Deal per Handschlag. In dieser Firma ist das bindender als jeder Vertrag.",
            d: ["Per Handschlag", "Für Chantal das Video vom Sommerfest geschnitten, das Marketing schuldet mir jetzt etwas. Wir haben uns die Hand gegeben. Auf dem Material sieht man Holger, wie er eine Hüpfburg betritt. Man sieht nicht, wie er herauskommt."]
        },
        {
            t: "Klare Grenze ziehen",
            rep: { "Chantal": -3 },
            m: 5, l: -5, a: 5, b: -5,
            r: "'Einmalige Sache, Chantal.' Sie seufzt theatralisch, nimmt ihre Speicherkarten und geht. An der Tür dreht sie sich um: 'Falls du es dir anders überlegst: Ich hab auch Material von der Weihnachtsfeier.' Das war eine Drohung.",
            d: ["Einmalige Sache", "Chantal kam mit vier Speicherkarten, weil ich ihr {since} das eine Video geschnitten habe. Einmalige Sache, habe ich gesagt. An der Tür erwähnte sie, sie habe auch Material von der Weihnachtsfeier. Sie hat dabei gelächelt."]
        }
    ]
},

{
    id: "srv_cloud",
    char: "Markus",
    title: "Die Private Cloud",
    text: "Markus klopft prüfend auf Rack 2 wie auf eine Motorhaube. 'Müller, kurze Frage unter Männern: Ich hab TechniPlast eine Private Cloud verkauft. Premium-Paket. Welcher von den Kästen hier ist jetzt die Cloud?'",
    opts: [
        {
            t: "Den Backup-Server als Cloud präsentieren",
            rep: { "Markus": 5 },
            next: "path_cloud_demo",
            m: 10, l: 5, a: 0, b: 5,
            r: "'DAS ist sie?' Markus fotografiert den Backup-Server von allen Seiten wie einen Neuwagen. 'Sieht teuer aus. Perfekt.' Er schickt die Fotos direkt an den Kunden. Direkt. An den Kunden.",
            d: ["DAS ist sie?", "Markus hat eine Private Cloud verkauft und wollte wissen, welcher Kasten das ist. Ich habe auf den Backup-Server gezeigt. Er hat ihn fotografiert, auch von unten. Die Bilder gingen gleich an den Kunden."]
        },
        {
            t: "Die Wahrheit sagen: Wir haben keine",
            rep: { "Markus": -5 },
            next: "path_cloud_truth",
            m: 10, l: 0, a: 5, b: 0,
            r: "'Details, Müller. DETAILS.' Markus winkt ab. 'Der Vertrag ist unterschrieben. Zeit ist Geld.' Er verlässt telefonierend den Raum. Du ahnst bereits, auf wessen Schreibtisch dieses Problem landen wird.",
            d: ["Details, Müller", "Wir haben keine Cloud, habe ich Markus gesagt, er hat gerade eine verkauft. 'Details.' Der Vertrag ist unterschrieben. Beim Hinausgehen hat er Rack 2 auf die Seite geklopft, als hätte es einen guten Preis gemacht."]
        },
        {
            t: "Einen USB-Stick als Cloud-Zugang überreichen",
            rem: "usb_stick",
            rep: { "Markus": 7 },
            next: "path_cloud_stick",
            m: 5, l: 5, a: -5, b: 0,
            r: "Du beschriftest einen USB-Stick mit 'CLOUD – PREMIUM' und überreichst ihn feierlich. Markus nimmt ihn entgegen wie einen Firmenwagen-Schlüssel. 'DESHALB bist du der Techniker.' Der Stick ist jetzt in Vertriebshand. Was soll schon passieren.",
            d: ["CLOUD – PREMIUM", "Einen USB-Stick mit 'CLOUD – PREMIUM' beschriftet und Markus überreicht, er hat dem Kunden eine Cloud verkauft. Er nahm ihn mit beiden Händen. 'DESHALB bist du der Techniker.' Es sind vier Gigabyte, eins davon ist ein Treiber für einen Scanner."]
        }
    ]
},
{
    id: "srv_cloud_2a",
    title: "Der Besichtigungstermin",
    reqStory: "path_cloud_demo",
    text: "Markus platzt herein: 'Kleines Update: TechniPlast will die Cloud BESICHTIGEN. Morgen. Mit ihrer Fachabteilung.' Er sagt 'Fachabteilung' wie andere Leute 'Steuerprüfung' sagen.",
    opts: [
        {
            t: "Rack 2 zur Vorzeige-Cloud ausbauen",
            rep: { "Markus": 4 },
            m: 20, l: 5, a: -5, b: 5,
            r: "Du montierst ein gebürstetes Schild ('PRIVATE CLOUD – ZUTRITT NUR FÜR PREMIUM'), räumst die Kabel auf und stellst blaues LED-Licht dazu. Es ist Theater. Aber es ist verdammt gutes Theater.",
            d: ["Zutritt nur für Premium", "TechniPlast will morgen die Cloud ansehen, die es nicht gibt. Ich habe ein gebürstetes Schild an Rack 2 geschraubt und blaues Licht dahintergestellt. Es sieht sehr teuer aus. Ich habe mich selbst dabei erwischt, wie ich leiser rede."]
        },
        {
            t: "Markus beichten, dass das auffliegt",
            rep: { "Markus": -4 },
            m: 10, l: 0, a: 5, b: 0,
            r: "'Auffliegen? Müller, ich verkaufe seit zwanzig Jahren Dinge, die es nicht gibt. Die Fachabteilung will nur blinkende Lichter sehen.' Das Beunruhigende ist: Er hat vermutlich recht.",
            d: ["Blinkende Lichter", "Markus gesagt, dass es auffliegt, wenn der Kunde die Cloud besichtigt. Er verkaufe seit zwanzig Jahren Dinge, die es nicht gibt. Er war ganz ruhig. Er hat mich gefragt, ob die Lampen auch schneller können."]
        },
        {
            t: "Kurzfristig ein Wartungsfenster ansetzen",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Bedauerlicherweise ist die Cloud morgen in Wartung. Sicherheitsupdates, Sie verstehen.' Der Termin wird verschoben. Das Problem nicht. Es reift nur.",
            d: ["In Wartung", "Der Kunde wollte die Cloud sehen, die Markus {since} fotografiert hat, und ich habe sie in Wartung geschickt. Sicherheitsupdates. Der neue Termin ist in zwei Wochen. Im Kalender steht dort jetzt 'Cloud', und darunter von mir: 'Welche?'"]
        }
    ]
},
{
    id: "srv_cloud_2b",
    title: "Eskalationsstufe Kunde",
    reqStory: "path_cloud_truth",
    text: "Ein Ticket von TechniPlast: 'Zugang zur gebuchten Private Cloud fehlt seit drei Tagen. Bitte um dringende Klärung.' Im CC: Dr. Wichtig. Natürlich im CC.",
    opts: [
        {
            t: "Heimlich eine echte Cloud aufsetzen",
            m: 30, l: -10, a: 5, b: -5,
            r: "Drei Stunden später läuft auf dem Backup-Server eine saubere Cloud-Lösung mit Kundenzugang. Es IST jetzt technisch eine Private Cloud. Markus hatte am Ende einfach recht, und das ist das Schlimmste daran.",
            d: ["Jetzt gibt es sie", "TechniPlast wartet seit drei Tagen auf seine Cloud, und Dr. Wichtig stand in Kopie. Ich habe eine gebaut. Drei Stunden, auf dem Backup-Server. Markus hat angerufen: 'Sag ich doch.'"]
        },
        {
            t: "Das Ticket an Markus weiterleiten",
            rep: { "Markus": -3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "'Zuständigkeit: Vertrieb.' Klick. Markus wird das Ticket mit einem Rabattgutschein und purem Charme beantworten. Gelöst ist damit nichts, aber es ist jetzt offiziell nicht mehr dein Nichts.",
            d: ["Zuständigkeit: Vertrieb", "Das Ticket mit der fehlenden Cloud an Markus weitergeleitet, er hat sie {since} ja auch verkauft. Klick. Er hat dem Kunden mit einem Gutschein geantwortet, zehn Prozent. Auf die nächste Cloud."]
        },
        {
            t: "Dem Kunden ehrlich antworten",
            rep: { "Dr. Wichtig": -4 },
            m: 10, l: 0, a: 5, b: 10,
            r: "Du schreibst eine höfliche, wahrheitsgemäße Antwort. Zwei Minuten später kommt eine Ein-Wort-Mail von Dr. Wichtig: 'Büro. Gleich.' Der CC war wirklich keine gute Idee.",
            d: ["Büro. Gleich", "Einem Kunden ehrlich geschrieben, dass wir gar keine Cloud haben. Sehr höflich, mit Grußformel. Zwei Minuten später kam eine Mail von Dr. Wichtig, zwei Wörter. Er stand in Kopie."]
        }
    ]
},
{
    id: "srv_cloud_2c",
    title: "Premium-Support",
    reqStory: "path_cloud_stick",
    text: "Das Telefon: TechniPlast. Eine sehr geduldige Stimme: 'Ihr Kollege hat uns den Cloud-Zugang übergeben. Er passt aber nicht in den SD-Karten-Schacht. Haben wir das falsche Abo?'",
    opts: [
        {
            t: "Geduldig durch die Anmeldung führen",
            m: 20, l: 0, a: 10, b: -5,
            r: "Fünfundvierzig Minuten Telefon-Support. Bei Minute dreißig sagt der Kunde: 'Ach, USB! Sagen Sie das doch gleich.' Du hast es gleich gesagt. Dreimal. Aber der Kunde ist jetzt glücklich, und nur das zählt. Angeblich.",
            d: ["Ach, USB!", "45 Minuten mit TechniPlast telefoniert, der Stick passte nicht in den Schacht für die Speicherkarten. USB, habe ich gesagt, dreimal. Nach einer halben Stunde sagte er es selbst. Er hat sich gefreut, als hätte er es erfunden."]
        },
        {
            t: "Den Fall an Markus zurückgeben",
            rep: { "Markus": -4 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Markus übernimmt das Gespräch und verkauft dem Kunden im selben Telefonat ein 'Cloud-Adapter-Kit' für 89 Euro. Du willst nicht wissen, was da im Karton landet. Du wirst es erfahren, wenn das nächste Ticket kommt.",
            d: ["Das Adapter-Kit", "Der Kunde kam mit dem Cloud-Stick nicht zurecht, den ich {since} beschriftet habe, und ich habe Markus verbunden. Er hat ihm ein 'Adapter-Kit' verkauft. 89 Euro. Später stand er bei mir und fragte, was wir in den Karton tun."]
        },
        {
            t: "Eine bebilderte Anleitung bauen",
            m: 15, l: -5, a: -5, b: -5,
            r: "Du erstellst eine Schritt-für-Schritt-Anleitung mit Screenshots und großen roten Pfeilen. Der Kunde bedankt sich überschwänglich. Die Anleitung wird dich überleben. Sie wird alle überleben.",
            d: ["Mit roten Pfeilen", "Für TechniPlast eine Anleitung gebaut, wie man einen USB-Stick einsteckt. Sechs Seiten, rote Pfeile. Auf Seite drei muss man ihn umdrehen. Auf Seite vier noch einmal."]
        }
    ]
},

{
    id: "srv_ceo_visit",
    char: "Dr. Wichtig",
    title: "Rot ist Misserfolg",
    text: "Dr. Wichtig steht unangekündigt im Serverraum und mustert die Racks wie eine schlechte Quartalsbilanz. 'Müller. Warum blinkt hier alles ROT? Rot ist die Farbe des Misserfolgs. Ich will, dass hier alles GRÜN blinkt. Bis zum Board-Meeting.'",
    opts: [
        {
            t: "Kevin holen: 'Der Kollege erklärt das'",
            rep: { "Kevin": -4 },
            next: "path_led_kevin",
            m: 5, l: 5, a: 0, b: 5,
            r: "Kevin erklärt strahlend, Rot sei der 'Turbo-Modus'. Dr. Wichtig ist begeistert. Kevin ist stolz. Du hast ein schlechtes Gewissen und demnächst ein deutlich größeres Problem.",
            d: ["Turbo-Modus", "Dr. Wichtig wollte wissen, warum im Serverraum alles rot blinkt, das sei die Farbe des Misserfolgs. Kevin hat es ihm erklärt. Rot ist der Turbo-Modus. Dr. Wichtig war begeistert, und Kevin hat mich angesehen, ob das so stimmt."]
        },
        {
            t: "Die LEDs feierlich 'kalibrieren'",
            rep: { "Dr. Wichtig": 4 },
            next: "path_led_placebo",
            m: 10, l: 5, a: 0, b: -5,
            r: "Du drückst dreimal ernst auf einen Knopf, der nichts steuert, und nickst fachmännisch. 'Kalibriert.' Dr. Wichtig nickt zurück. 'Sehen Sie. Führung wirkt.' Er wird diese Geschichte weitererzählen. Oft.",
            d: ["Kalibriert", "Dr. Wichtig will, dass die Lampen im Serverraum grün blinken. Ich habe dreimal auf einen Knopf gedrückt und genickt. 'Kalibriert.' Er hat auch genickt. Der Knopf gehört zu einem Ventilator, den es nicht mehr gibt."]
        },
        {
            t: "Erklären, was die LEDs wirklich bedeuten",
            rep: { "Dr. Wichtig": -3 },
            next: "path_led_lecture",
            m: 15, l: 0, a: 5, b: 5,
            r: "Nach neunzig Sekunden Fachvortrag hebt er die Hand. 'Ich habe verstanden. Die roten sind die wichtigen.' Das hast du nicht gesagt. Aber das hat er verstanden. Da kommt etwas auf dich zu.",
            d: ["Neunzig Sekunden", "Dem Chef erklärt, was die Lampen am Rack bedeuten, er mochte das Rot nicht. Nach neunzig Sekunden hob er die Hand. 'Die roten sind die wichtigen.' Ich hatte gerade bei Grün angefangen."]
        }
    ]
},
{
    id: "srv_ceo_visit_2a",
    title: "Die Erfolgsgeschichte",
    reqStory: "path_led_placebo",
    text: "Dr. Wichtig hat im Board-Meeting die 'LED-Kalibrierung nach der Müller-Methode' präsentiert. Die Investoren waren begeistert. Jetzt wünschen sie ein Whitepaper. Über die Methode. Die es nicht gibt.",
    opts: [
        {
            t: "Chantal schreiben lassen",
            rep: { "Chantal": 4 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Chantal liefert acht Seiten mit Infografiken, einem Zitat von Steve Jobs und dem Wort 'Journey' in jeder zweiten Zeile. Es ist objektiv furchtbar und exakt das, was alle wollten. Sie ist glücklich, du bist raus.",
            d: ["Eine Journey", "Das Board möchte ein Whitepaper über die 'Müller-Methode', das ist der Knopf, den ich {since} gedrückt habe. Chantal hat acht Seiten geschrieben, mit Steve Jobs. Alle sind glücklich. Auf Seite fünf ist ein Foto von einem Knopf, es ist ein anderer."]
        },
        {
            t: "Vier Seiten Nichts schreiben",
            rep: { "Dr. Wichtig": 5 },
            m: 30, l: 10, a: 5, b: -5,
            r: "Du schreibst über 'proaktive visuelle Infrastruktur-Governance' und 'signalbasierte Führungskultur'. Kein Satz bedeutet etwas. Es wird das meistzitierte Dokument deiner Karriere werden.",
            d: ["Vier Seiten Nichts", "Vier Seiten über 'signalbasierte Führungskultur' geschrieben, weil Dr. Wichtig das Lampen-Kalibrieren verkauft hat. Kein Satz bedeutet etwas, ich habe es geprüft. Bei einem war ich unsicher und habe ihn gestrichen."]
        },
        {
            t: "Ablehnen und eine Grenze ziehen",
            rep: { "Dr. Wichtig": -5 },
            m: 10, l: 0, a: 5, b: 5,
            r: "'Ein Whitepaper über einen Aus-Knopf kann ich nicht verantworten.' Dr. Wichtig schaut dich lange an. 'Verantwortung. Interessantes Wort für jemanden in Ihrer Gehaltsklasse.' Das Gespräch ist beendet.",
            d: ["Interessantes Wort", "Dr. Wichtig wollte ein Papier über den Knopf, den ich {since} gedrückt habe. Das kann ich nicht verantworten, habe ich gesagt. 'Verantwortung. Interessantes Wort.' Er hat mich lange angesehen und dann den Knopf an seiner Tischlampe."]
        }
    ]
},
{
    id: "srv_ceo_visit_2b",
    title: "Die wichtigen Roten",
    reqStory: "path_led_lecture",
    text: "Eine Mail von Dr. Wichtig: 'Wie besprochen benötige ich ein Dashboard mit allen roten Lämpchen. Aber in Grün. Mit Firmenlogo. Für mein Tablet.' Es gibt keinen Kontext, in dem dieser Satz Sinn ergibt.",
    opts: [
        {
            t: "'Steht auf der Cloud-Roadmap' antworten",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Roadmap' ist das Zauberwort, mit dem in dieser Firma Wünsche eingeschläfert werden. Dr. Wichtig antwortet mit einem Daumen-hoch. Das Thema wird wiederkommen. Themen kommen immer wieder.",
            d: ["Auf der Roadmap", "Dr. Wichtig wünscht sich alle roten Lampen auf dem Tablet, aber in Grün. Steht auf der Cloud-Roadmap, habe ich geschrieben. Er schickte einen Daumen. Eine Roadmap haben wir, sie hängt bei Egon, da ist der Harz drauf."]
        },
        {
            t: "Ein Dashboard bauen, das immer Grün zeigt",
            m: 25, l: 5, a: 0, b: -10,
            r: "Das Dashboard zeigt permanent grüne Kreise, das Logo und den Schriftzug 'ALLES IM GRIFF'. Es ist mit nichts verbunden. Dr. Wichtig prüft es jeden Morgen. Es ist das beruhigendste Werkzeug der Firmengeschichte.",
            d: ["ALLES IM GRIFF", "Ein Dashboard für Dr. Wichtig gebaut, das immer grün ist. Es ist mit nichts verbunden. Er will jetzt jeden Morgen darauf sehen. Ich habe es mir auch auf das Handy gelegt, für abends."]
        },
        {
            t: "Ein echtes Monitoring aufsetzen",
            m: 35, l: -10, a: 5, b: -5,
            r: "Du nimmst dir den halben Nachmittag und baust ein sauberes Monitoring mit Ampel-Ansicht. Dr. Wichtig sieht nur die Ampeln, du siehst endlich alles. Diese Investition wird sich noch auszahlen.",
            d: ["Endlich alles gesehen", "Den halben Nachmittag ein richtiges Monitoring gebaut, weil Dr. Wichtig {since} nur die roten Lampen behalten hat. Er sieht Ampeln. Ich sehe alles. Ich habe drei Dinge gesehen und das Fenster dann etwas kleiner gemacht."]
        }
    ]
},
{
    id: "srv_ceo_visit_2c",
    title: "Turbo-Modus für alle",
    reqStory: "path_led_kevin",
    text: "Dr. Wichtig hat eine Rundmail verschickt: Ab sofort sollen alle Systeme 'im Turbo-Modus laufen wie im Serverraum'. Der Vertrieb fragt bereits, wo man den einschaltet. Gabi hat drei Anrufe dazu durchgestellt.",
    opts: [
        {
            t: "Kevin zum Turbo-Beauftragten machen",
            rep: { "Kevin": 4 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Kevin beantwortet ab sofort alle Turbo-Anfragen. Mit Begeisterung, eigener Mail-Signatur ('Turbo-Beauftragter') und komplett erfundenen Fakten. Er ist beschäftigt, glücklich und erstaunlich überzeugend.",
            d: ["Turbo-Beauftragter", "Per Rundmail sollen alle im Turbo-Modus arbeiten, das kommt von dem, was Kevin {since} erzählt hat. Er beantwortet jetzt die Fragen dazu. Er hat eine Signatur mit einem Blitz. Dem Einkauf hat er gesagt, Turbo gehe nur mit offenem Fenster."]
        },
        {
            t: "Eine 'Turbo-Taste' für alle bauen",
            m: 15, l: 5, a: -5, b: 5,
            r: "Du verteilst eine Desktop-Verknüpfung namens 'TURBO-MODUS'. Sie ändert das Hintergrundbild auf einen roten Farbverlauf. Die gefühlte Systemgeschwindigkeit steigt firmenweit um dreißig Prozent. Placebo ist auch Performance.",
            d: ["Ein roter Verlauf", "Allen eine Taste 'TURBO-MODUS' auf den Bildschirm gelegt, Dr. Wichtig hatte es angeordnet. Sie macht den Hintergrund rot. Frau Elster sagt, die Tabellen rechnen jetzt schneller. Ich habe selbst geklickt und mich gerader hingesetzt."]
        },
        {
            t: "Die Rundmail sachlich richtigstellen",
            rep: { "Dr. Wichtig": -4 },
            m: 10, l: 0, a: 5, b: 5,
            r: "Deine Antwort an alle beginnt mit 'Kleine technische Einordnung' und endet mit betretenem Schweigen im Verteiler. Dr. Wichtig hat sie gelesen. Korrigiert werden gehört nicht zu seinen Hobbys.",
            d: ["Kleine technische Einordnung", "An alle geschrieben, dass es keinen Turbo-Modus gibt, den hatte Kevin {since} erfunden. Keiner hat geantwortet. In der Lesebestätigung steht Dr. Wichtig ganz oben, und eine Stunde später noch einmal."]
        }
    ]
},

{
    id: "srv_gabi_tipp",
    char: "Gabi",
    title: "Der kleine Dienstweg",
    text: "Gabi vom Empfang steckt den Kopf in den Serverraum und senkt die Stimme. 'Ich sag's nur dir, weil du's bist: Der Wartungsvertrag für die Klimaanlage läuft HEUTE aus. Hab ich zufällig mitgehört. Die Verlängerung liegt seit Wochen unbearbeitet in einem Postfach.'",
    opts: [
        {
            t: "Sofort die Wartungsfirma anrufen",
            rep: { "Gabi": 5 },
            next: "path_klima_call",
            m: 20, l: 0, a: 5, b: -5,
            r: "Die Firma verlängert telefonisch, 'die Unterschrift reichen Sie einfach nach'. Gabi zwinkert und verschwindet. Du schuldest ihr etwas. Und der Buchhaltung eine Erklärung, warum du am offiziellen Weg vorbei bestellt hast.",
            d: ["Unterschrift reichen Sie nach", "Gabi hat mir geflüstert, dass der Wartungsvertrag der Klimaanlage heute ausläuft. Ich habe sofort die Firma angerufen. Verlängert, am Telefon. Die Buchhaltung weiß noch nichts davon. Gabi hat mir von der Tür aus zugezwinkert, mit beiden Augen."]
        },
        {
            t: "'Danke, kümmere ich mich später drum'",
            rep: { "Gabi": -3 },
            next: "path_klima_later",
            m: 2, l: 10, a: 0, b: 0,
            r: "Gabi zieht eine Augenbraue hoch. 'Später. Klar.' Sie kennt dieses 'Später'. Die Klimaanlage summt derweil ahnungslos vor sich hin. Noch.",
            d: ["Später. Klar", "Heute läuft der Vertrag für die Klimaanlage aus, sagt Gabi. Ich kümmere mich später darum. 'Später. Klar.' Sie hat eine Augenbraue gehoben, und sie blieb oben, bis sie um die Ecke war."]
        },
        {
            t: "Mit Egon einen Plan B vorbereiten",
            rep: { "Egon": 4 },
            next: "path_klima_egon",
            m: 10, l: 5, a: 0, b: 0,
            r: "Egon hört sich das Problem an und nickt langsam. 'Klimaanlage. Neumodischer Kram.' Er verschwindet Richtung Keller. Was auch immer er dort holt: Es ist von 1987, und es wird funktionieren.",
            d: ["Neumodischer Kram", "Der Wartungsvertrag der Klimaanlage endet, und Egon weiß Rat. 'Neumodischer Kram.' Er ging in den Keller und kam lange nicht wieder. Man hörte etwas über den Boden schleifen, das sehr groß war."]
        }
    ]
},
{
    id: "srv_gabi_tipp_2a",
    title: "Der Beleg",
    reqStory: "path_klima_call",
    text: "Frau Elster steht mit der nachgereichten Rechnung im Serverraum. Sie hält sie mit zwei Fingern, wie ein Beweisstück. 'Herr Müller. Bestellungen laufen über MICH. Ich finde hier keine Bestellnummer. Möchten Sie mir etwas erzählen?'",
    opts: [
        {
            t: "'Es war ein NOTFALL'",
            rep: { "Frau Elster": -5 },
            m: 5, l: 5, a: 0, b: 5,
            r: "'Ein Notfall.' Sie notiert etwas in einem kleinen Buch. Du hast dieses Buch noch nie gesehen, aber du weißt sofort: In diesem Buch will man nicht stehen.",
            d: ["Ein kleines Buch", "Frau Elster hielt mir die Rechnung hin, die ich {since} am Telefon ausgelöst habe, mit zwei Fingern. Es war ein Notfall, habe ich gesagt. Sie hat etwas in ein Buch geschrieben, das ich noch nie gesehen habe. Es ist schon zur Hälfte voll."]
        },
        {
            t: "Gabi als Quelle benennen",
            rep: { "Gabi": -4, "Frau Elster": -2 },
            m: 5, l: 5, a: 0, b: 0,
            r: "'Vom Empfang wussten Sie das also.' Frau Elster zieht ab, um einer anderen Spur zu folgen. Du hast gerade deine beste Informationsquelle verraten. Gabi grüßt dich ab jetzt nur noch dienstlich.",
            d: ["Vom Empfang also", "Frau Elster gesagt, dass der Tipp mit dem Wartungsvertrag von Gabi kam. 'Vom Empfang also.' Sie ging sofort hinunter. Gabi hat mir danach die Post gegeben und 'Herr Müller' gesagt."]
        },
        {
            t: "Zerknirscht alle Formulare nachreichen",
            rep: { "Frau Elster": 4 },
            m: 15, l: 0, a: 5, b: -5,
            r: "Du füllst das Beschaffungsformular aus, rückwirkend und in dreifacher Ausfertigung. Frau Elster prüft jede Zeile und nickt schließlich. 'Ordnung ist keine Schikane, Herr Müller. Ordnung ist Fürsorge.' Fast hätte sie gelächelt.",
            d: ["In dreifacher Ausfertigung", "Den Antrag für die Klimaanlage nachgereicht, die ich {since} ohne Bestellnummer verlängert habe. Dreifach und rückwirkend. Frau Elster hat jede Zeile geprüft. Beim Durchschlag hat sie das Kohlepapier gegen das Licht gehalten und gesummt."]
        }
    ]
},
{
    id: "srv_gabi_tipp_2b",
    title: "32 Grad",
    reqStory: "path_klima_later",
    text: "Es ist warm geworden. Sehr warm. Rack 3 klingt wie ein startender Airbus, das Thermometer zeigt 32 Grad, und irgendwo piept etwas, das vorher nie gepiept hat.",
    opts: [
        {
            t: "Not-Verlängerung zum Wucherpreis",
            m: 10, l: 0, a: 5, b: 10,
            r: "Die Wartungsfirma kennt ihre Verhandlungsposition genau: Expresszuschlag, Wochenendpauschale, 'Reaktivierungsgebühr'. Du unterschreibst alles. Diese Rechnung wird in der Buchhaltung Fragen aufwerfen. Laute Fragen.",
            d: ["Reaktivierungsgebühr", "32 Grad im Serverraum, weil ich {since} 'später' gesagt habe. Die Firma kam sofort, mit Expresszuschlag, Wochenendpauschale und einer Gebühr für die Gebühr. Es ist gar kein Wochenende, habe ich gesagt. 'Irgendwo ist immer eins.'"]
        },
        {
            t: "Server 3 kontrolliert herunterfahren",
            m: 10, l: 0, a: -5, b: 10,
            r: "Weniger Last, weniger Hitze, sauber gelöst. Allerdings hat der halbe Vertrieb jetzt 'kein System'. Du zählst innerlich rückwärts, bis Markus persönlich anruft. Drei. Zwei. Eins.",
            d: ["Drei, zwei, eins", "Server 3 heruntergefahren, es waren 32 Grad im Raum. Der halbe Vertrieb hat kein System. Ich habe rückwärts gezählt. Bei eins rief Markus an, er war außer Atem, er war wohl selbst gelaufen."]
        },
        {
            t: "Türen auf, Ventilatoren-Notaufbau",
            m: 20, l: -5, a: 10, b: 5,
            r: "Du organisierst jeden Ventilator des Gebäudes und baust eine Windschneise. Das Ganze wirkt wie eine Kunstinstallation, aber die Temperatur fällt. Der halbe Flur fragt, was hier los ist. Gute Frage.",
            d: ["Neun Ventilatoren", "Alle Ventilatoren im Haus geholt, die Klimaanlage hat keinen Vertrag mehr, und das ist wegen mir. Es sind neun. Der Wind geht einmal durch den Raum und dann in den Flur. Dort hält jetzt jemand seine Zettel fest."]
        }
    ]
},
{
    id: "srv_gabi_tipp_2c",
    title: "Baujahr '87",
    reqStory: "path_klima_egon",
    text: "Egon hat einen Industrie-Lüfter von der Größe eines Kleinwagens installiert. Er läuft. Der ganze Flur weiß, DASS er läuft. Man muss im Serverraum jetzt etwas lauter denken.",
    opts: [
        {
            t: "Kopfhörer auf: Problem gelöst",
            req: "headphones",
            m: 2, l: 5, a: -5, b: 0,
            r: "Für dich ist es jetzt still. Die Beschwerden der Kollegen hörst du praktischerweise auch nicht mehr. Egons Lüfter und du: eine Zweckgemeinschaft mit exzellenter Geräuschkulisse.",
            d: ["Eine Zweckgemeinschaft", "Egon hat einen Lüfter eingebaut, so groß wie ein Kleinwagen, Baujahr 87. Ich habe die Kopfhörer aufgesetzt. Vor mir standen dann Leute und haben den Mund bewegt. Einem flog dabei die Krawatte über die Schulter."]
        },
        {
            t: "Egon zur Drosselung überreden",
            rep: { "Egon": -3 },
            m: 10, l: 0, a: 5, b: 0,
            r: "'Drosseln? Der läuft auf EINS von DREI.' Egon dreht widerwillig an einem Bakelit-Knopf. Es wird leiser. Egon murmelt etwas über Leute, die früher auch schon alles besser wussten.",
            d: ["Eins von drei", "Man versteht sein eigenes Wort nicht, seit Egon {since} den Lüfter aus dem Keller geholt hat. Er soll ihn drosseln. 'Der läuft auf EINS.' Er hat an einem Knopf aus Bakelit gedreht. Jetzt höre ich, dass auch das Radio läuft."]
        },
        {
            t: "Den Lärm als Feature verkaufen",
            rep: { "Chantal": 3 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Chantal kommt vorbei, hört den Lüfter und ist elektrisiert: 'Das ist ja total industrial! Wie ein Techno-Club!' Sie überlegt laut, ob man hier 'Deep-Work-Sessions' anbieten könnte. Der Lärm bleibt. Er hat jetzt Branding.",
            d: ["Total industrial", "Chantal findet Egons Lüfter wunderbar. Wie ein Techno-Club. Sie möchte hier 'Deep-Work-Sessions' anbieten, zwölf Plätze. Ich habe gebrüllt, dass das nicht geht. Sie hat das Handy hochgehalten und genau das aufgenommen."]
        }
    ]
},

{
    id: "srv_folder_2009",
    title: "Notfallplan 2009",
    text: "Hinter dem Rack klemmt ein verstaubter Aktenordner: 'NOTFALLPLAN 2009 – STRENG VERTRAULICH'. Dein Vorgänger hat ihn dort offenbar deponiert. Oder versteckt. Der Unterschied ist in dieser Firma fließend.",
    opts: [
        {
            t: "Zurückklemmen - ein Fall für Später-Müller",
            next: "path_folder_later",
            m: 2, l: 10, a: 0, b: 0,
            r: "Der Ordner verschwindet wieder hinter dem Rack. Später-Müller wird sich darum kümmern. Später-Müller hasst dich jetzt schon. Und du bist nicht der Einzige, der hier unten gelegentlich herumstöbert.",
            d: ["Für Später-Müller", "Hinter einem Rack klemmt ein Ordner, 'NOTFALLPLAN 2009'. Ich habe ihn wieder zurückgeklemmt. Später-Müller kümmert sich. Eine Ecke sieht heraus, die war vorher nicht zu sehen."]
        },
        {
            t: "Den Ordner durchblättern",
            loot: "admin_pw",
            next: "path_folder_read",
            m: 15, l: -5, a: 5, b: 0,
            r: "Zwischen Faxanleitungen und einem Evakuierungsplan mit eingezeichneter Raucherecke klebt ein Post-it: 'root-PW – NICHT VERLIEREN!!'. Es hat alle Umzüge überlebt. Es funktioniert noch. Natürlich funktioniert es noch.",
            d: ["NICHT VERLIEREN", "Einen Notfallplan von 2009 gelesen. Zwischen den Faxanleitungen klebt das Root-Passwort, mit zwei Ausrufezeichen. Es geht noch. In den Fluchtplan hat jemand eine Raucherecke eingezeichnet, mit Aschenbecher und Stuhl."]
        },
        {
            t: "Aus Datenschutzgründen ungelesen schreddern",
            next: "path_folder_shred",
            m: 10, l: 0, a: -5, b: -5,
            r: "Du führst den Ordner fachgerecht der Datenvernichtung zu. Sehr professionell, sehr endgültig. Allerdings führt irgendjemand in dieser Firma Buch über registrierte Akten. Du weißt auch schon, wer.",
            d: ["Ungelesen geschreddert", "Der Ordner hieß 'NOTFALLPLAN 2009 - STRENG VERTRAULICH', und ich habe ihn geschreddert, ohne hineinzusehen. Der Schredder hat bei der Klammer kurz überlegt. Auf dem Rücken war ein Aufkleber mit einer Nummer, das fiel mir hinterher ein."]
        }
    ]
},
{
    id: "srv_folder_2009_2a",
    title: "Seite 34",
    reqStory: "path_folder_read",
    text: "Im Anhang des Notfallplans: ein vergilbter Lageplan mit der Markierung 'Zweitschlüssel Serverraum – Deckenplatte 4'. Du schaust nach oben. Deckenplatte 4 sitzt schief. Sie sitzt schon immer schief.",
    opts: [
        {
            t: "Egon beiläufig auf 2009 ansprechen",
            rep: { "Egon": 5 },
            m: 20, l: 10, a: -5, b: 0,
            r: "Egon lehnt sich an den Türrahmen und erzählt zwanzig Minuten von 2009. Vom alten Chef, vom Hochwasser im Keller, vom Kollegen, 'der mit dem Fax konnte'. Du erfährst nebenbei mehr über diese Firma als aus jedem Organigramm.",
            d: ["Der mit dem Fax konnte", "Egon hat mir von 2009 erzählt, zwanzig Minuten, im Türrahmen. Vom Hochwasser im Keller, vom alten Chef. Und von einem Kollegen, der mit dem Fax konnte. Ich habe gefragt, was der konnte. 'Na, mit dem Fax.'"]
        },
        {
            t: "Auf einen Stuhl steigen und nachsehen",
            m: 10, l: 0, a: 5, b: 0,
            r: "Kein Schlüssel. Nur eine Zettelnotiz in säuberlicher Handschrift: 'Verliehen an E.' Das E ist mit Bleistift dreimal nachgezogen. E wie Egon. Der wahre Herrscher des Gebäudes, seit Jahrzehnten amtierend.",
            d: ["Verliehen an E", "Laut dem Plan, den ich {since} gelesen habe, liegt über Deckenplatte 4 ein Schlüssel. Ich bin auf den Stuhl gestiegen. Da lag ein Zettel: 'Verliehen an E.' Das E ist dreimal nachgezogen. In meinen Haaren ist noch Mineralwolle."]
        },
        {
            t: "Die Decke Decke sein lassen",
            m: 2, l: 5, a: 0, b: 0,
            r: "Manche Dinge sollen schief bleiben. Du hast genug Baustellen auf Bodenhöhe. Aber jedes Mal, wenn du den Raum betrittst, wird Platte 4 dich ansehen. Schief.",
            d: ["Platte 4", "In dem alten Notfallplan steht, was über der schiefen Deckenplatte liegt. Ich habe nicht nachgesehen. Ich sitze jetzt mit dem Rücken dazu. Beim Aufstehen habe ich dann doch hochgesehen, sie war schiefer."]
        }
    ]
},
{
    id: "srv_folder_2009_2b",
    title: "Das Vernichtungsprotokoll",
    reqStory: "path_folder_shred",
    text: "Frau Elster erscheint, die Inventarliste im Anschlag. 'Herr Müller. Sie haben einen registrierten Ordner vernichtet. Inventarnummer 2009-17. Ich benötige das Vernichtungsprotokoll. Sie HABEN doch ein Vernichtungsprotokoll?'",
    opts: [
        {
            t: "Das Protokoll ordnungsgemäß nachreichen",
            rep: { "Frau Elster": 4 },
            m: 15, l: 0, a: 5, b: -5,
            r: "Formular DV-7, dreifach, mit Datum, Uhrzeit und Zeugenfeld. Du lässt das Zeugenfeld frei und Frau Elster trägt sich selbst ein. 'Ich habe es ja quasi miterlebt.' Bürokratie kann auch Komplizenschaft sein.",
            d: ["Zeugin eingetragen", "Frau Elster wollte ein Protokoll für den Ordner, den ich {since} geschreddert habe. Formular DV-7, dreifach. Für das Feld 'Zeuge' hatte ich keinen. Da hat sie sich selbst eingetragen, in Schönschrift, und den Stift abgeleckt."]
        },
        {
            t: "'Welcher Ordner?'",
            rep: { "Frau Elster": -5 },
            m: 2, l: 5, a: 0, b: 5,
            r: "Frau Elster sieht dich an. Dann zückt sie ein kleines Buch und notiert etwas, ohne den Blick zu senken. Das war ein Fehler. Man lügt Frau Elster nicht ins Gesicht. Man lügt Frau Elster überhaupt nicht an.",
            d: ["Welcher Ordner?", "Frau Elster hat nach der Inventarnummer 2009-17 gefragt, und ich habe 'Welcher Ordner?' gesagt. Sie schrieb etwas in ein kleines Buch, ohne hinzusehen. Sie hat mich die ganze Zeit angesehen. An meinem Ärmel hing ein Papierstreifen."]
        },
        {
            t: "Sie auf einen Kaffee einladen und alles erklären",
            rep: { "Frau Elster": 6 },
            m: 20, l: 10, a: -10, b: 0,
            r: "Bei einem Kaffee erklärst du die Sache mit dem Datenschutz. Frau Elster taut auf, erzählt von früheren Aktenbergen und irgendwann, ganz beiläufig, von Rüdiger. Am Ende sagt sie: 'Das Protokoll reichen Sie trotzdem nach.' Aber sie lächelt dabei.",
            d: ["Von Rüdiger", "Frau Elster auf einen Kaffee eingeladen, wegen des vernichteten Ordners. Sie erzählte von Aktenbergen, und irgendwann von Rüdiger. Er frisst nur, wenn sie ihm vorliest. Das Protokoll soll ich trotzdem nachreichen."]
        }
    ]
},
{
    id: "srv_folder_2009_2c",
    title: "Der Ordner wandert",
    reqStory: "path_folder_later",
    text: "Der Ordner ist weg. An seiner Stelle klemmt jetzt eine Haftnotiz: 'Spannende Lektüre! Hab ihn mir mal ausgeliehen. LG Kevin :)' Der Smiley ist mit besonders viel Schwung gemalt.",
    opts: [
        {
            t: "Abwarten, was passiert",
            m: 2, l: 10, a: 0, b: 5,
            r: "Kevin. Ein Ordner voller Altlasten. Keine Aufsicht. Du entscheidest dich aktiv dafür, das nicht zu deinem Problem zu machen. Es wird trotzdem dein Problem werden, nur eben später und größer.",
            d: ["LG Kevin", "Kevin hat sich den Notfallordner geliehen, den ich {since} zurückgeklemmt habe, da ist das alte Root-Passwort drin. Ein Zettel hing dort, mit Smiley. Ich warte ab. Vorhin hat er mich gefragt, was 'Hochwasser' auf Englisch heißt."]
        },
        {
            t: "Ihm den Ordner offiziell übergeben",
            rep: { "Kevin": 4 },
            m: 10, l: 5, a: 0, b: 0,
            r: "'Kevin, das ist jetzt dein Projekt: Digitalisierung des Notfallplans.' Kevin strahlt und scannt ab sofort jede Seite einzeln. Als eigene PDF. Einzeln. Er ist beschäftigt, stolz und für Wochen komplett harmlos.",
            d: ["Jede Seite einzeln", "Kevin digitalisiert jetzt offiziell den Notfallplan von 2009. Er scannt jede Seite einzeln und schickt sie mir einzeln. 41 Mails. Bei Seite 34 schrieb er 'wow' dazu, sonst nichts."]
        },
        {
            t: "Kevin SOFORT suchen",
            rep: { "Kevin": -3 },
            m: 15, l: -5, a: 5, b: 0,
            r: "Du findest ihn in der Teeküche, den Ordner auf Seite 34 aufgeschlagen. 'Wusstest du, dass es einen Zweitschlüssel gibt?', ruft er quer durch den Raum. Jetzt weiß es die ganze Teeküche. Die Teeküche weiß ab jetzt alles.",
            d: ["Zweitschlüssel, quer durch den Raum", "Kevin saß mit dem Ordner in der Teeküche, den ich {since} wieder hinter das Rack geklemmt hatte. 'Wusstest du, dass es einen Zweitschlüssel gibt?' Es waren acht Leute da. Alle haben gleichzeitig aufgehört zu rühren."]
        }
    ]
},


/* ============================================================
   SERVER ROOM WAVE 2 (v4.0.0)
   The UPS, Egon's shadow economy, the patch panel, the stranger's
   stick and the documentation to-do. New loot sources for
   fire_ext (2x), cable and usb_stick; gates on cable and
   headphones. Gabi and Kevin get more reputation moments, mostly
   positive ones.
   ============================================================ */

{
    id: "srv_usv_beep",
    title: "Das Piepen",
    text: "Die USV piept. Alle dreißig Sekunden, exakt. Kein Fehlercode, keine rote Lampe, nur dieses eine, präzise Piep. Es ist Tag drei. Niemand sonst scheint es zu hören. Du hörst es inzwischen sogar zuhause.",
    opts: [
        {
            t: "Kopfhörer auf und weiterleben",
            req: "headphones",
            next: "path_usv_ignore",
            m: 2, l: 5, a: -5, b: 0,
            r: "Mit Noise-Cancelling existiert das Piepen einfach nicht mehr. Eine elegante Lösung für dich persönlich. Die USV und ihr Problem bleiben allerdings Teil der objektiven Realität.",
            d: ["Piep", "Die Notstromversorgung piept, alle dreißig Sekunden, seit drei Tagen. Ich habe die Kopfhörer aufgesetzt. Weg. Zu Hause habe ich sie auch auf, es hört dort nicht auf."]
        },
        {
            t: "Systematische Fehlersuche",
            next: "path_usv_debug",
            m: 30, l: -10, a: 10, b: -5,
            r: "Du gehst Kabel für Kabel, Log für Log durch. Nach einer halben Stunde die Erkenntnis: Batterie-Selbsttest fehlgeschlagen. Die Batterie ist so alt wie deine Anstellung. Es braucht Ersatz, und zwar bald.",
            d: ["So alt wie meine Anstellung", "Eine halbe Stunde lang gesucht, warum die USV piept. Es ist die Batterie. Auf dem Aufkleber steht das Datum, sie hat in derselben Woche hier angefangen wie ich. Sie hält auch nur noch elf Sekunden."]
        },
        {
            t: "Den Piepser mit Watte stopfen",
            next: "path_usv_mute",
            m: 5, l: 10, a: 0, b: 5,
            r: "Du stopfst Watte in den Lautsprecher. Stille. Herrliche, verantwortungslose Stille. Die USV meldet weiterhin pflichtbewusst ihren Notfall. Nur eben an niemanden mehr.",
            d: ["Watte", "Der Lautsprecher der USV ist voll Watte. Ich habe ihn gestopft, er piepte seit drei Tagen. Jetzt ist es still, aber wenn ich das Ohr anlege, höre ich sie noch. Sie klingt beleidigt."]
        }
    ]
},
{
    id: "srv_usv_beep_2a",
    title: "Die Ersatzbatterie",
    reqStory: "path_usv_debug",
    text: "Die Recherche ergibt zwei Optionen: Originalbatterie für 340 Euro mit sechs Wochen Lieferzeit, oder ein Nachbau vom Online-Händler mit Bewertungen wie 'kam warm an, funktioniert aber'. Die USV piept dazu im Takt.",
    opts: [
        {
            t: "Original bestellen, Formular-Marathon",
            rep: { "Frau Elster": 3 },
            m: 20, l: 0, a: 10, b: -5,
            r: "Formular, Freigabe, Bestellnummer - alles korrekt. Frau Elster nickt anerkennend, als der Antrag über ihren Tisch geht. Sechs Wochen Piepen noch, aber mit reinem Gewissen.",
            d: ["Sechs Wochen Piepen", "Die Originalbatterie für die USV bestellt, 340 Euro, mit allen Formularen. Frau Elster hat genickt. Sechs Wochen Lieferzeit. Das sind 120.960 Piep, ich habe es ausgerechnet, während es piepte."]
        },
        {
            t: "Den warmen Nachbau riskieren",
            m: 10, l: 5, a: 0, b: 5,
            r: "Zwei Tage Lieferzeit, halber Preis, keine Bestellnummer. Du kaufst auf Firmenkosten am Prozess vorbei. Das Piepen endet bald - die Frage, was bei der nächsten Inventur auffällt, beginnt dafür.",
            d: ["Kam warm an", "Für die USV habe ich einen Nachbau bestellt, ohne Bestellnummer, seit ich {since} die alte Batterie gefunden habe, piept es mir im Kopf. Ein Kunde schreibt: 'kam warm an, funktioniert aber'. Er hat fünf Sterne gegeben und danach nichts mehr geschrieben."]
        },
        {
            t: "Kevin eine Batterie 'organisieren' lassen",
            rep: { "Kevin": -5 },
            m: 5, l: 10, a: 5, b: 0,
            r: "Kevin kennt 'einen, der einen kennt'. Am nächsten Tag steht eine gebrauchte Autobatterie mit Starthilfekabeln neben der USV. Du wirst das auf keinen Fall anschließen. Hoffst du.",
            d: ["Einer, der einen kennt", "Kevin sollte eine Batterie besorgen, für die USV. Es ist eine aus einem Auto. Die Starthilfekabel hängen noch daran, und auf dem Griff klebt 'Uwe'. Ich schließe das nicht an. Kevin hat schon einmal die Zangen aufgemacht."]
        }
    ]
},
{
    id: "srv_usv_beep_2b",
    title: "Der stille Alarm",
    reqStory: "path_usv_mute",
    text: "Kurzer Stromwackler im Gebäude. Die USV übernimmt heldenhaft - für elf Sekunden. Dann ist ihre müde Batterie leer, und Rack 5 geht einfach aus. Die Watte im Lautsprecher hat derweil zuverlässig jede Warnung geschluckt.",
    opts: [
        {
            t: "Alles hochfahren, Ursache verschweigen",
            m: 20, l: 5, a: -10, b: 5,
            r: "Vierzig Minuten Boot-Reihenfolge, Dienste prüfen, Daumen drücken. Läuft wieder. Offizielle Ursache: 'Netzschwankung'. Die Watte nimmst du unauffällig wieder raus. Sie hat genug angerichtet.",
            d: ["Netzschwankung", "Der Strom hat gezuckt, und die USV hielt elf Sekunden. Rack 5 war aus. Ich habe {since} Watte in ihren Lautsprecher gestopft. Im Bericht steht 'Netzschwankung'. Die Watte habe ich in die Hosentasche getan, sie fühlt sich an wie ein Tier."]
        },
        {
            t: "Den Vorfall ehrlich dokumentieren",
            m: 15, l: -10, a: 5, b: -5,
            r: "Du schreibst einen sauberen Vorfallsbericht, inklusive der Watte. Ehrlichkeit ist dokumentierte Schuld, und Dr. Wichtig liest Vorfallsberichte neuerdings persönlich. Aber beim nächsten Audit rettet dich genau dieses Blatt.",
            d: ["Einschließlich Watte", "Einen Bericht geschrieben, warum Rack 5 ausging, mit der Watte. Punkt 3: 'Der Warnton war aus akustischen Gründen nicht hörbar.' Dr. Wichtig liest solche Berichte jetzt selbst. Er hat 'Watte' unterstrichen und daneben ein Fragezeichen gemalt."]
        },
        {
            t: "Egon nach einer Ersatzbatterie fragen",
            rep: { "Egon": 5 },
            m: 10, l: 5, a: -5, b: 0,
            r: "Egon verschwindet wortlos im Keller und kommt mit einer Batterie zurück, auf der noch 'VEB' zu lesen ist. 'Hält länger als die Firma.' Du glaubst ihm aufs Wort.",
            d: ["VEB", "Seit der Strom weg war, ist die USV leer, und Egon hat mir eine Batterie aus dem Keller gebracht. Darauf steht 'VEB'. 'Hält länger als die Firma.' Sie wiegt so viel wie ein Kind, und sie war voll geladen."]
        }
    ]
},
{
    id: "srv_usv_beep_2c",
    title: "Objektive Realität",
    reqStory: "path_usv_ignore",
    text: "Gabi steckt den Kopf zur Tür rein: 'Sag mal, piept das bei dir? Ich hör das bis zum Empfang, durch den Lüftungsschacht. Frau Elster hat schon eine Beschwerde-Mail vorformuliert. Ich wollte dich nur vorwarnen.'",
    opts: [
        {
            t: "Gabi die Kopfhörer schenken",
            rem: "headphones",
            rep: { "Gabi": 3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "'Für den Empfang. Gegen den Lärm.' Gabi ist ehrlich gerührt und setzt sie sofort auf. Das Piepen existiert weiter, die Beschwerde-Mail auch - aber die wichtigste Nachrichtenzentrale der Firma hört ab jetzt nichts mehr davon.",
            d: ["Für den Empfang", "Gabi hört die USV bis vorn, durch den Lüftungsschacht, und Frau Elster hat schon eine Mail geschrieben. Ich habe Gabi die Kopfhörer geschenkt. Sie hat sie gleich aufgesetzt. Am Empfang stehen jetzt drei Leute und winken."]
        },
        {
            t: "Gabi danken und sofort handeln",
            rep: { "Gabi": 5 },
            m: 15, l: 0, a: 10, b: -5,
            r: "Du ziehst die Kopfhörer ab und kümmerst dich. Das Piepen ist tatsächlich unerträglich, sobald man es wieder zulässt. Gabi hält Frau Elsters Mail auf. Du schuldest ihr schon wieder etwas.",
            d: ["Es piept wirklich", "Gabi hat mich gewarnt, dass man die USV im ganzen Haus hört. Ich habe die Kopfhörer abgenommen, die ich {since} aufgesetzt hatte. Piep. Es war sehr nah. Ich habe mich darum gekümmert, mit einem Finger im Ohr."]
        },
        {
            t: "'Welches Piepen?'",
            rep: { "Gabi": -5 },
            m: 2, l: 10, a: 0, b: 5,
            r: "Gabi schaut auf deine Kopfhörer. Dann auf dich. 'Verstehe.' Sie geht. Die vorformulierte Mail von Frau Elster wird um deinen Namen ergänzt werden, da bist du dir sicher.",
            d: ["Welches Piepen?", "Ob es bei mir piept, fragte Gabi. 'Welches Piepen?', habe ich gesagt, ziemlich laut, ich hatte noch die Kopfhörer auf. Sie hat genickt, ganz langsam. In der Mail von Frau Elster wird jetzt ein Name ergänzt."]
        }
    ]
},

{
    id: "srv_egon_deal",
    char: "Egon",
    title: "Kantinenware",
    text: "Egon steht mit einem fabrikneuen Feuerlöscher im Serverraum. 'Deiner is abgelaufen. Nimm den hier. Aber pssst - der is eigentlich für die Kantine. Die kriegen nächste Woche eh neue, das weiß nur noch keiner.'",
    opts: [
        {
            t: "Ablehnen - Vorschrift ist Vorschrift",
            rep: { "Egon": -5 },
            next: "path_exting_rules",
            m: 10, l: 0, a: 5, b: -5,
            r: "Egon schaut dich an, als hättest du ihm ein Formular geschenkt. 'Vorschrift.' Er trägt den Löscher kopfschüttelnd davon. Dein abgelaufener bleibt hängen - den Ersatz musst du jetzt offiziell beantragen.",
            d: ["Vorschrift", "Egon wollte mir einen neuen Feuerlöscher geben, er gehört der Kantine. Ich habe abgelehnt. 'Vorschrift.' Er hat das Wort hinausgetragen wie den Löscher, mit gestrecktem Arm. Meiner ist seit März abgelaufen."]
        },
        {
            t: "Fragen, was er sonst noch 'organisiert'",
            rep: { "Egon": 5 },
            next: "path_exting_lager",
            m: 15, l: 10, a: -5, b: 0,
            r: "Egon mustert dich lange. Dann, ganz leise: 'Komm nachher mal mit runter. Raum K3.' Du hast gerade eine Tür geöffnet, von der du nicht wusstest, dass es sie gibt.",
            d: ["Komm nachher mal runter", "Egon organisiert Feuerlöscher aus der Kantine, und ich habe gefragt, was er sonst noch hat. Er hat mich lange angesehen. 'Raum K3.' Er ist dann durch eine Tür gegangen, von der ich dachte, sie sei aufgemalt."]
        },
        {
            t: "Annehmen und keine Fragen stellen",
            loot: "fire_ext",
            rep: { "Egon": 5 },
            next: "path_exting_gift",
            m: 5, l: 5, a: 0, b: 0,
            r: "Du nimmst den Löscher entgegen. Egon nickt zufrieden - ein Geschäft unter Männern, die wissen, wie Gebäude wirklich funktionieren. Die Kantine wird ihren Bestand allerdings irgendwann zählen.",
            d: ["Keine Fragen", "Von Egon einen fabrikneuen Feuerlöscher angenommen, der eigentlich für die Kantine ist. Wir haben genickt, beide. Er ist sehr rot. Auf der Rückseite klebt noch ein Schild: 'Bei Fettbrand'."]
        }
    ]
},
{
    id: "srv_egon_deal_2a",
    title: "Inventurdifferenz",
    reqStory: "path_exting_gift",
    text: "Rundmail von Frau Elster: 'Bei der Zwischeninventur der Kantine fehlt ein Feuerlöscher (Inventarnummer K-FL-02). Sachdienliche Hinweise bitte an die Buchhaltung.' Der Löscher steht neben deinem Rack. Mit Inventarnummer.",
    opts: [
        {
            t: "Egon vorwarnen",
            rep: { "Egon": 5 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Egon hört zu, nickt: 'Kümmer ich mich.' Am nächsten Morgen hat die Kantine wieder einen Löscher, niemand weiß woher, und die Inventur stimmt auf wundersame Weise. Du fragst besser nicht nach.",
            d: ["Woher auch immer", "Frau Elster sucht den Feuerlöscher K-FL-02, und er steht bei mir. Ich habe Egon Bescheid gesagt. 'Kümmer ich mich.' In der Kantine steht jetzt einer. Er hat eine andere Farbe Rot, wenn man es weiß."]
        },
        {
            t: "Das Etikett unauffällig 'aktualisieren'",
            m: 10, l: 10, a: 0, b: 5,
            r: "Ein frisches Etikett, eine erfundene Nummer, ein Hauch Kriminalität. Der Löscher heißt jetzt SRV-FL-01. Solange niemand die Etiketten gegen das Anlagenverzeichnis prüft, ist alles gut. Frau Elster prüft gerne Etiketten.",
            d: ["SRV-FL-01", "Der Löscher, den Egon mir {since} gegeben hat, fehlt in der Kantine. Ich habe ein neues Etikett gedruckt und darübergeklebt. SRV-FL-01. Unter dem Etikett fühlt man das alte, wenn man mit dem Daumen darübergeht."]
        },
        {
            t: "Die Umlagerung melden, ohne Namen",
            rep: { "Frau Elster": 3 },
            m: 15, l: 0, a: 5, b: 5,
            r: "Du gestehst eine 'pragmatische Sofortmaßnahme' - Egons Name fällt nicht. Frau Elster korrigiert die Listen mit spitzen Fingern. 'Beim nächsten Mal: VORHER melden.' Der Vorgang hat jetzt einen Aktenvermerk.",
            d: ["Pragmatische Sofortmaßnahme", "Frau Elster gestanden, dass der Löscher aus der Kantine neben meinem Rack steht. Egons Namen habe ich nicht gesagt. 'Und getragen haben Sie ihn allein?' Ja. Sie hat meine Arme angesehen und einen Vermerk gemacht."]
        }
    ]
},
{
    id: "srv_egon_deal_2b",
    title: "Der Beschaffungsantrag",
    reqStory: "path_exting_rules",
    text: "Formular B-27: 'Beschaffung sicherheitsrelevanter Ausstattung'. Drei Unterschriften nötig, eine davon von Dr. Wichtig. Der abgelaufene Löscher hängt derweil neben dem Rack und wird jeden Tag ein bisschen dekorativer.",
    opts: [
        {
            t: "Doch nochmal bei Egon anklopfen",
            loot: "fire_ext",
            m: 10, l: 5, a: 5, b: 0,
            r: "Egon grinst breit. 'Ach. DOCH kein Formular?' Er lässt dich exakt eine Minute zappeln, dann holt er den Kantinen-Löscher wieder hervor. Du bezahlst mit einem Stück Würde. Es war es wert.",
            d: ["DOCH kein Formular?", "Für einen neuen Löscher braucht man drei Unterschriften, da bin ich doch wieder zu Egon. Er hat mich eine Minute stehen lassen und auf seine Uhr gesehen. Dann hat er den Löscher unter der Decke hervorgezogen, er hatte ihn die ganze Zeit neben sich."]
        },
        {
            t: "Den Antrag komplett durchziehen",
            m: 35, l: -10, a: 10, b: -5,
            r: "Drei Büros, drei Unterschriften, ein halber Nachmittag. Aber am Ende hältst du eine genehmigte Beschaffung in der Hand: vorschriftsgemäß, feuerfest, unangreifbar. Fast ein Kunstwerk der Verwaltung.",
            d: ["Drei Büros", "Einen Feuerlöscher ordentlich beantragt, B-27, mit drei Unterschriften, seit ich Egons {since} abgelehnt habe. Ein halber Nachmittag. Dr. Wichtig hat unterschrieben, ohne zu lesen. Ich hätte auch ein Pferd beantragen können."]
        },
        {
            t: "Antrag 'vorbereiten' und liegen lassen",
            m: 5, l: 10, a: 0, b: 5,
            r: "Das Formular liegt jetzt ausgefüllt in deiner Schublade, nur die Unterschriften fehlen. Damit ist es offiziell 'in Bearbeitung' - ein Zustand, der in dieser Firma Jahre halten kann. Der abgelaufene Löscher hängt derweil weiter.",
            d: ["In Bearbeitung", "Der Antrag für den Feuerlöscher liegt ausgefüllt in meiner Schublade. Nur die Unterschriften fehlen. Er ist jetzt offiziell in Bearbeitung. Darunter liegt noch einer, von meinem Vorgänger, für denselben Löscher."]
        }
    ]
},
{
    id: "srv_egon_deal_2c",
    title: "Raum K3",
    reqStory: "path_exting_lager",
    text: "Du findest einen Vorwand für den Keller. Raum K3: Regale bis zur Decke. Toner von 2011, Röhrenmonitore, ein Overheadprojektor, drei Kaffeemaschinen und Dinge aus der Gründerzeit der Firma. Egon lehnt am Türrahmen: 'Mein Archiv.'",
    opts: [
        {
            t: "Nach Ersatzteilen für den Serverraum fragen",
            loot: "cable",
            rep: { "Egon": 3 },
            m: 15, l: 0, a: -5, b: 0,
            r: "Egon wühlt kurz und drückt dir ein originalverpacktes Netzwerkkabel in die Hand. 'Cat 5. Reicht für alles.' Es reicht nicht für alles, aber geschenktes Kabel zählt doppelt. Der Rest des Regals bleibt Verhandlungsmasse.",
            d: ["Reicht für alles", "In Raum K3 stehen Overheadprojektoren, drei Kaffeemaschinen und Toner bis zur Decke. Egon hat mir ein Netzwerkkabel geschenkt, noch verpackt. Cat 5. Auf dem Preisschild stehen D-Mark. Ich habe mich verbeugt, ein wenig."]
        },
        {
            t: "Vorsichtig nach der Inventarliste fragen",
            rep: { "Egon": -5 },
            m: 5, l: 0, a: 5, b: 0,
            r: "Egons Blick wird arktisch. 'Inventar.' Er schiebt dich sanft, aber endgültig aus dem Raum. Die Tür von K3 wird für dich ab jetzt immer zufällig abgeschlossen sein.",
            d: ["Inventar", "Egon hat mir {since} sein Lager versprochen, und dann habe ich nach der Liste gefragt. Er hat das Wort wiederholt. Es wurde kälter. Er hat mich an den Schultern hinausgeschoben, sehr sanft, und von innen abgeschlossen."]
        },
        {
            t: "Respektvoll staunen",
            rep: { "Egon": 5 },
            m: 10, l: 5, a: -5, b: 0,
            r: "'Alles hier hat die Firma mal weggeworfen. Und alles hier hat sie irgendwann wieder gebraucht.' Egon klopft auf ein Regal. Du verstehst gerade, warum in diesem Gebäude nie etwas endgültig kaputt ist.",
            d: ["Mein Archiv", "Egons Lager im Keller angesehen, Regale bis zur Decke. Alles hier hat die Firma einmal weggeworfen und irgendwann wieder gebraucht. Ich habe lange gestaunt. In einem Fach liegt mein alter Schreibtischstuhl, mit einem Schild: 'bald'."]
        }
    ]
},

{
    id: "srv_patch23",
    title: "Port 23",
    text: "Ticket: 'Kein Netz an Arbeitsplatz 14.' Die Spur führt zum Patchpanel: Port 23 ist tot, und das Kabel dahinter hat die Konsistenz von altem Lakritz. Es ist an zwei Stellen geknickt und an einer dritten... angeknabbert?",
    opts: [
        {
            t: "Das Kabel aus Port 24 umstecken",
            next: "path_patch_swap",
            m: 5, l: 10, a: 0, b: 5,
            r: "Port 24 sah unbenutzt aus. Arbeitsplatz 14 ist online, das Ticket geschlossen. Was auch immer an Port 24 hing: Du wirst es erfahren, sobald es jemandem fehlt.",
            d: ["Port 24 sah unbenutzt aus", "Arbeitsplatz 14 hatte kein Netz, Port 23 ist tot. Ich habe das Kabel aus Port 24 genommen, da schien nichts zu sein. Ticket zu. Irgendwo im Haus hat gleichzeitig etwas aufgehört zu brummen."]
        },
        {
            t: "Den Lakritz-Rest mit Gefühl nachdrücken",
            next: "path_patch_wackel",
            m: 15, l: 5, a: 10, b: 0,
            r: "Nach einer Viertelstunde Millimeterarbeit rastet der Stecker mit einem müden Klick ein. Die Verbindung steht. Sie steht so, wie ein Kartenhaus steht: technisch ja, moralisch nein.",
            d: ["Altes Lakritz", "Das Kabel von Arbeitsplatz 14 ist weich wie Lakritz, und ich habe es wieder hineingedrückt. Eine Viertelstunde, millimeterweise. Klick. Ich habe die Hand noch eine Weile davorgehalten und bin dann auf Zehenspitzen gegangen."]
        },
        {
            t: "Ordentlich neu patchen",
            rem: "cable",
            next: "path_patch_neu",
            m: 10, l: 0, a: -5, b: -5,
            r: "Neues Kabel, sauber verlegt, beschriftet mit Datum. Arbeitsplatz 14 hat wieder Netz, und zum ersten Mal seit Jahren stimmt an diesem Panel eine Beschriftung. Die Frage nach den Bissspuren bleibt allerdings offen.",
            d: ["Mit Datum", "Ein neues Kabel für Arbeitsplatz 14 gezogen und beschriftet, mit Datum. Es ist die einzige Beschriftung am ganzen Panel, die stimmt. Das alte war angebissen. Die anderen Schilder habe ich gelesen, auf einem steht 'Onkel'."]
        }
    ]
},
{
    id: "srv_patch23_2a",
    title: "Die Bissspuren",
    reqStory: "path_patch_neu",
    text: "Das alte Kabel liegt auf deinem Tisch. Die Bissspuren sind eindeutig: klein, gleichmäßig, gründlich. Irgendetwas lebt hinter dem Patchpanel. Und es hat Geschmack an Netzwerkinfrastruktur gefunden.",
    opts: [
        {
            t: "Eine Lebendfalle aufstellen",
            m: 15, l: -5, a: 5, b: 0,
            r: "Du baust eine Falle mit Erdnussbutter auf. Am nächsten Morgen: Erdnussbutter weg, Falle leer, ein weiteres Kabel angeknabbert. Du spielst hier gegen einen Gegner mit Heimvorteil.",
            d: ["Erdnussbutter", "Etwas hat in das Kabel gebissen, das ich {since} getauscht habe, also habe ich eine Falle aufgestellt, mit Erdnussbutter. Eine Stunde später war die Erdnussbutter weg und die Falle zu. Von außen. Sie war sehr ordentlich zugemacht."]
        },
        {
            t: "Alle Kabel in Schutzrohre legen",
            m: 30, l: -10, a: 10, b: -5,
            r: "Eine halbe Stunde Kabelkanal-Tetris. Danach ist das Panel nagesicher, ordentlich und beinahe schön. Was auch immer dort lebt, braucht jetzt ein neues Hobby. Du hoffst, es wird nicht die Stromverteilung.",
            d: ["Schutzrohre", "Alle Kabel hinter dem Patchpanel in Rohre gelegt, wegen der Bissspuren. Eine halbe Stunde. Nichts sieht mehr heraus. Beim Aufräumen hörte ich ein Klopfen an einem der Rohre, zweimal, dann war Ruhe."]
        },
        {
            t: "Egon Bescheid geben - sein Revier",
            rep: { "Egon": 3 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Egon betrachtet die Bissspuren wie ein Förster. 'Kenn ich. Der wohnt hier länger als du.' Er sagt DER - mit einer Vertrautheit, die keine Rückfragen zulässt. Das Problem ist jetzt Chefsache. Egon-Chefsache.",
            d: ["Der wohnt hier", "Egon hat sich die Bissspuren angesehen, am Kabel, das ich {since} ausgebaut habe. Er hat daran gerochen. 'Kenn ich. Der wohnt hier länger als du.' Er sagt 'der'. Er hat ihm etwas in die Ecke gelegt, ich durfte nicht sehen, was."]
        }
    ]
},
{
    id: "srv_patch23_2b",
    title: "Port 24",
    reqStory: "path_patch_swap",
    text: "Frau Elster steht in der Tür, ungewohnt aufgelöst: 'Das Fax geht nicht. Das FAX, Herr Müller. Der Jahresabschluss-Beleg muss heute ans Finanzamt, und das Amt akzeptiert: Fax.' An Port 24 hing das Fax. Natürlich hing dort das Fax.",
    opts: [
        {
            t: "Sofort zurückpatchen und beichten",
            rep: { "Frau Elster": 3 },
            m: 10, l: 0, a: 5, b: 5,
            r: "Du gestehst die Umsteckerei und stellst alles wieder her. Das Fax röchelt, wählt und überträgt. Frau Elster notiert nichts in ihrem kleinen Buch. Das ist ihr höchstes Lob.",
            d: ["Das FAX, Herr Müller", "An Port 24 hing das Fax. Frau Elster stand in der Tür und musste zum Finanzamt, per Fax. Ich habe alles gestanden und zurückgesteckt. Es hat geröchelt und gewählt. Sie hat ihr kleines Buch in der Tasche gelassen."]
        },
        {
            t: "'Störung beim Anbieter' behaupten",
            rep: { "Frau Elster": -5 },
            m: 5, l: 10, a: 0, b: 5,
            r: "Frau Elster hört sich die Ausrede an, ohne zu blinzeln. 'Beim Anbieter. Soso.' Das Fax funktioniert eine Stunde später 'von selbst' wieder - exakt nachdem du heimlich zurückgepatcht hast. Sie weiß es. Natürlich weiß sie es.",
            d: ["Beim Anbieter. Soso", "Frau Elster gesagt, das Fax habe eine Störung, beim Anbieter. In Wahrheit habe ich {since} seinen Port genommen. Sie hat nicht geblinzelt. Nach einer Stunde ging es von selbst wieder. Sie hat mir eine Kopie vom Sendebericht hingelegt."]
        },
        {
            t: "Arbeitsplatz 14 wieder opfern",
            m: 5, l: 5, a: 5, b: 5,
            r: "Du steckst zurück: Das Fax läuft, Arbeitsplatz 14 ist wieder offline, und das alte Ticket öffnet sich wie ein müder Vorhang. Du hast ein Problem im Kreis verschoben und dabei zwei Abteilungen näher kennengelernt.",
            d: ["Im Kreis", "Das Fax läuft wieder, dafür hat Arbeitsplatz 14 kein Netz. So hat es angefangen. Ich hatte {since} genau das andersherum gemacht. Der Mann von Arbeitsplatz 14 hat sein altes Ticket geöffnet und 'dito' daruntergeschrieben."]
        }
    ]
},
{
    id: "srv_patch23_2c",
    title: "Kartenhaus",
    reqStory: "path_patch_wackel",
    text: "Anruf von Arbeitsplatz 14: 'Das Netz ist wieder weg. Es ging kurz, dann kam ein Knacken.' Das Lakritz-Kabel hat aufgegeben, diesmal endgültig - beim Rausziehen bleibt der Steckerkopf im Port stecken.",
    opts: [
        {
            t: "Port 23 für tot erklären",
            m: 5, l: 10, a: 0, b: 5,
            r: "Du klebst ein Kreuz aus Isolierband über den Port und nimmst Port 25. Das Panel hat jetzt ein Mahnmal. Irgendwann wird jemand fragen, warum Port 23 ein Grab hat. Aber nicht heute.",
            d: ["Ein Kreuz aus Isolierband", "Der Stecker ist in Port 23 abgebrochen, das weiche Kabel hat nicht gehalten. Ich habe ein Kreuz darübergeklebt und Port 25 genommen. Kevin hat eine Minute lang davorgestanden. Er hatte die Mütze in der Hand."]
        },
        {
            t: "Arbeitsplatz 14 auf WLAN umstellen",
            m: 10, l: 5, a: 0, b: 10,
            r: "'Vorübergehend', sagst du. WLAN im Büro bedeutet: Der Kollege friert ab jetzt in jeder Videokonferenz ein und macht dich dafür verantwortlich. Aber das Ticket ist zu, und heute zählt nur heute.",
            d: ["Vorübergehend", "Arbeitsplatz 14 hängt jetzt am WLAN, weil das Kabel, das ich {since} nachgedrückt habe, endgültig hin ist. Vorübergehend, habe ich gesagt. In der Videokonferenz stand er dann still, mit halb offenem Mund. Die Konferenz ging gut."]
        },
        {
            t: "Den Steckerrest herausoperieren",
            m: 20, l: -5, a: 15, b: 0,
            r: "Mit Pinzette, Taschenlampe und angehaltenem Atem operierst du den abgebrochenen Kopf aus Port 23. Es ist Feinmechanik am offenen Herzen, und du fluchst leise in drei Sprachen. Aber der Port lebt.",
            d: ["Mit angehaltenem Atem", "Mit einer Pinzette den Steckerrest aus Port 23 geholt, Taschenlampe zwischen den Zähnen. Ich habe in drei Sprachen geflucht. Mit der Lampe klingen sie alle gleich. Das kleine Plastikstück liegt noch auf meinem Schreibtisch, in einer Schale."]
        }
    ]
},

{
    id: "srv_fremder_stick",
    title: "Der fremde Stick",
    text: "In Server 3 steckt ein USB-Stick, der da gestern noch nicht war. Handbeschriftet: 'PRIVAT!! NICHT ÖFFNEN!!' Zwei Ausrufezeichen. Wer auch immer ihn dort vergessen hat, meinte es wirklich ernst.",
    opts: [
        {
            t: "Stecken lassen. Nicht dein Zirkus.",
            next: "path_usbfund_leave",
            m: 2, l: 10, a: 0, b: 5,
            r: "Du beschließt, dass fremde Sticks fremde Probleme sind. Der Stick bleibt, wo er ist - eingesteckt in deinen Server, in deinem Raum, in deiner Verantwortung. Aber sonst: absolut nicht dein Zirkus.",
            d: ["Nicht mein Zirkus", "In Server 3 steckt ein fremder USB-Stick, 'PRIVAT!! NICHT ÖFFNEN!!' Ich habe ihn stecken lassen. Seine kleine Lampe blinkt. Sie blinkt, wenn ich hinsehe, und wenn ich wegsehe, sehe ich es nicht."]
        },
        {
            t: "Abziehen und in Quarantäne scannen",
            loot: "usb_stick",
            next: "path_usbfund_scan",
            m: 15, l: -5, a: 5, b: 0,
            r: "Der Scan läuft sauber durch: keine Schadsoftware, nur vierhundert Selfies von Markus vor verschiedenen Firmenwagen. Du löschst pflichtbewusst alles und behältst den frisch formatierten Stick. Sein Besitzer wird ihn suchen.",
            d: ["Vierhundert Selfies", "Einen fremden Stick aus Server 3 gezogen und geprüft. Keine Viren. Vierhundertmal Markus vor Autos. Ich habe ihn formatiert, wie es die Vorschrift will. Bei dem Bild mit der Sonnenbrille habe ich kurz gezögert."]
        },
        {
            t: "Öffnen. Direkt am Server. Neugier siegt.",
            next: "path_usbfund_open",
            m: 10, l: 5, a: 0, b: 10,
            r: "Du öffnest einen unbekannten Datenträger an einem Produktivsystem - jede Sicherheitsschulung der Welt schreit leise auf. Der Inhalt: keine Malware, sondern Ordner mit Namen wie 'Schluessel_Verleih_2009.xlsx'. Das wird interessant.",
            d: ["Direkt am Server", "Auf dem Stick stand 'NICHT ÖFFNEN', und ich habe ihn geöffnet, gleich am Server. Lauter Listen. Eine heißt 'Schluessel_Verleih_2009'. Ich habe mich umgedreht, bevor ich darauf geklickt habe. Hinter mir war nur Rack 4."]
        }
    ]
},
{
    id: "srv_fremder_stick_2a",
    title: "Vermisstenanzeige",
    reqStory: "path_usbfund_scan",
    text: "Markus durchkämmt den Serverraum wie einen Tatort. 'Müller! Hast du hier einen Stick gesehen? Schwarz, beschriftet, PRIVAT. Da sind... Vertriebsunterlagen drauf. Sehr wichtige Vertriebsunterlagen.' Er meint die Selfies.",
    opts: [
        {
            t: "Zurückgeben und die Löschung gestehen",
            rem: "usb_stick",
            rep: { "Markus": -5 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'Der war... da waren doch...' Markus starrt auf den frisch formatierten Stick. Du hebst kurz die Schultern: 'Quarantäne-Standardprozess.' Er trauert um vierhundert Selfies. Der Vertrieb wird heute ungewohnt still sein.",
            d: ["Standardprozess", "Markus suchte seinen Stick, mit 'Vertriebsunterlagen'. Ich habe ihn ihm gegeben, leer. Quarantäne, habe ich gesagt. Er hat ihn umgedreht, als könnten die Selfies auf der anderen Seite sein."]
        },
        {
            t: "'Nie gesehen'",
            m: 2, l: 5, a: 0, b: 5,
            r: "Markus zieht weiter durchs Gebäude und verdächtigt inzwischen die Putzkolonne. Der formatierte Stick liegt derweil in deiner Schublade und gehört jetzt einfach... dem Serverraum. So funktioniert Inventar hier ja offenbar.",
            d: ["Nie gesehen", "Den Stick habe ich nie gesehen, habe ich Markus gesagt. Er lag in der Schublade, an die ich gerade lehnte. Jetzt verdächtigt er die Putzkolonne. Er sagt immer wieder 'Unterlagen' und hält dabei die Hand in die Hüfte."]
        },
        {
            t: "Ein Ersatz-Fotoshooting organisieren",
            rep: { "Markus": 10, "Chantal": 3 },
            m: 20, l: 10, a: 5, b: 0,
            r: "Du organisierst mit Chantals Ringlicht ein Shooting auf dem Parkplatz. Markus posiert vor jedem Firmenwagen, inklusive dem des Chefs. Die neuen Bilder sind objektiv besser. Du hast einen Freund fürs Leben und keinerlei erledigte Arbeit.",
            d: ["Vor jedem Firmenwagen", "Markus vor allen Firmenwagen fotografiert, mit Chantals Ringlicht, weil ich {since} seine vierhundert Selfies gelöscht habe. Auch vor dem vom Chef. Beim letzten ging die Alarmanlage los. Er hat die Pose gehalten."]
        }
    ]
},
{
    id: "srv_fremder_stick_2b",
    title: "Schluessel_Verleih_2009",
    reqStory: "path_usbfund_open",
    text: "Die Tabelle ist penibel geführt: wer wann welchen Schlüssel bekommen hat, von 2009 bis 2014. Spalte D: 'Zweitschlüssel Serverraum - E.' Danach bricht die Liste ab. Der Stick gehörte offenbar deinem Vorgänger. Und der wusste Dinge.",
    opts: [
        {
            t: "Egon mit Spalte D konfrontieren",
            rep: { "Egon": -5 },
            m: 10, l: 0, a: 10, b: 0,
            r: "'Wo hast du DAS her.' Es ist keine Frage. Egon nimmt dir den Stick nicht weg - er schaut ihn nur an, und der Stick fühlt sich sichtbar unwohl. 'Manche Listen', sagt er im Gehen, 'sind aus gutem Grund abgebrochen.'",
            d: ["Wo hast du DAS her", "Egon die Liste gezeigt, wer 2009 welchen Schlüssel bekam. Bei Spalte D steht ein E. 'Wo hast du DAS her.' Er hat den Stick angesehen, bis ich ihn hinter den Rücken nahm. Manche Listen seien aus gutem Grund abgebrochen."]
        },
        {
            t: "Formatieren und nie davon gewusst haben",
            m: 5, l: 5, a: -5, b: 0,
            r: "Manche Türen lässt man zu. Du formatierst den Stick und beschließt, nie von einer Liste gewusst zu haben. Das Gefühl, beim Vorbeigehen am Keller beobachtet zu werden, hält sich trotzdem noch ein paar Tage.",
            d: ["Nie gewusst", "Den Stick formatiert, den ich {since} am Server geöffnet habe. Es war eine Schlüsselliste von meinem Vorgänger. Ich weiß nichts davon. Am Keller bin ich trotzdem schneller vorbeigegangen und habe gegrüßt, obwohl keiner da war."]
        },
        {
            t: "Ausdrucken und sicher verwahren",
            m: 10, l: -5, a: 0, b: 5,
            r: "Wissen ist Macht, Papier ist geduldig. Der Ausdruck wandert in deine private Ablage, von deren Existenz niemand weiß. Du fühlst dich ein Prozent mehr wie dein Vorgänger. Unklar, ob das ein gutes Zeichen ist.",
            d: ["In der Ablage", "Die Schlüsselliste von 2009 ausgedruckt und abgelegt, wo sie keiner findet. Mein Vorgänger hat sie geführt, bis 2014. Dann bricht sie ab, mitten im Namen. Ich habe mir auch so ein Lineal gekauft wie auf dem Foto von ihm."]
        }
    ]
},
{
    id: "srv_fremder_stick_2c",
    title: "Autoplay",
    reqStory: "path_usbfund_leave",
    text: "Server 3 verhält sich seit heute... musikalisch. Bei jedem Dienst-Neustart dudelt kurz ein Schlager aus dem internen Lautsprecher. Der fremde Stick hat eine Autostart-Datei, und die hat Heimweh nach 1978.",
    opts: [
        {
            t: "Den Lautsprecher abklemmen",
            m: 5, l: 10, a: 0, b: 5,
            r: "Du kappst den kleinen Piezo-Lautsprecher. Problem gelöst, auf die schlechteste denkbare Art: Der Server kann jetzt auch keine Warntöne mehr von sich geben. Aber immerhin auch keinen Schlager.",
            d: ["Kein Piezo, kein Schlager", "Server 3 spielte bei jedem Neustart einen Schlager, wegen des Sticks, den ich {since} stecken ließ. Ich habe den Lautsprecher abgeklemmt. Jetzt kann er auch nicht mehr warnen. Mir geht der Refrain im Kopf herum, dafür braucht es keinen Lautsprecher."]
        },
        {
            t: "Herausfinden, wessen Musikgeschmack das ist",
            rep: { "Gabi": 5 },
            m: 15, l: 0, a: -5, b: 0,
            r: "Du fragst die einzige Person, die alles weiß: Gabi. Sie hört zwei Takte und sagt sofort: 'Egons Lieblingslied. Lief auf jeder Weihnachtsfeier bis 2019.' Der Fall ist gelöst - warum Egons Musik auf einem fremden Stick in deinem Server steckt, allerdings noch lange nicht.",
            d: ["Zwei Takte", "Aus Server 3 kam ein Schlager, und ich habe Gabi gefragt. Zwei Takte, dann wusste sie es. Egons Lieblingslied. Sie hat am Empfang noch die zweite Strophe gesungen, und ein Lieferant hat mitgemacht."]
        },
        {
            t: "Den Stick jetzt doch ordentlich entfernen",
            loot: "usb_stick",
            m: 10, l: 0, a: 5, b: 0,
            r: "Du ziehst den Stick, scannst ihn sauber und beendest das Konzert. Darauf: eine einzige MP3 und viel freier Speicher. Den kann man ja jetzt sinnvoll nutzen. Server 3 klingt wieder wie ein Server.",
            d: ["Ende des Konzerts", "Den fremden Stick doch abgezogen, er hat bei jedem Neustart Musik gemacht. Eine einzige Datei war darauf, aus dem Jahr 1978. Server 3 brummt wieder normal. Kevin hat gefragt, ob er sich das wünschen kann."]
        }
    ]
},

{
    id: "srv_doku_todo",
    title: "Das To-do von Januar",
    text: "Beim Aufräumen fällt dir ein Zettel in deiner eigenen Handschrift entgegen: 'Serverraum dokumentieren!!! WICHTIG!!! Anfang Januar!!!' Es ist längst nicht mehr Januar. Der Zettel hat mehr Ausrufezeichen, als die Doku Seiten hat.",
    opts: [
        {
            t: "Jetzt. Sofort. Komplett.",
            next: "path_doku_jetzt",
            m: 35, l: -10, a: 10, b: -10,
            r: "Du dokumentierst jedes Rack, jeden Port, jedes Passwort-Versteck. Nach einer guten halben Stunde existiert zum ersten Mal eine Wahrheit über diesen Raum, die nicht nur in deinem Kopf wohnt. Es fühlt sich gefährlich erwachsen an.",
            d: ["Jedes Rack, jeder Port", "Einen Zettel von mir selbst gefunden, 'Serverraum dokumentieren!!!', von Januar. Ich habe es gemacht. Eine halbe Stunde, alles. Ich habe mir danach die Hand gegeben, es hat keiner gesehen."]
        },
        {
            t: "Neuen Zettel schreiben: 'September!!!'",
            next: "path_doku_september",
            m: 2, l: 10, a: 0, b: 5,
            r: "Du überträgst die Aufgabe feierlich auf einen frischen Zettel mit neuem Datum. Das ist keine Prokrastination, das ist Terminmanagement. Der alte Zettel kommt in den Müll, wo er nicht mehr anklagend gucken kann.",
            d: ["September!!!", "Auf einem Zettel stand, ich soll bis Januar den Serverraum dokumentieren. Neuer Zettel, neuer Monat. Der alte ist im Müll. Ich habe die Ausrufezeichen übernommen und noch eins dazugemacht, damit er merkt, dass es ernst ist."]
        },
        {
            t: "Kevin zum 'Doku-Projekt' befördern",
            rep: { "Kevin": 3 },
            next: "path_doku_kevin",
            m: 10, l: 5, a: 0, b: 5,
            r: "Kevin nimmt den Auftrag entgegen wie einen Ritterschlag. 'Ich mach das RICHTIG gut!' Du glaubst ihm sogar. Die Frage ist nur, was 'richtig gut' in Kevins Koordinatensystem bedeutet.",
            d: ["Ich mach das RICHTIG gut", "Kevin dokumentiert jetzt den Serverraum, das steht seit Januar auf einem Zettel von mir. Er hat sich bedankt. Er ist dann noch einmal zurückgekommen und hat gefragt, was 'dokumentieren' genau ist, also bei uns."]
        }
    ]
},
{
    id: "srv_doku_todo_2a",
    title: "Die Wahrheit über Rack 5",
    reqStory: "path_doku_jetzt",
    text: "Beim Dokumentieren ist es dir aufgefallen, und jetzt lässt es dich nicht mehr los: In Rack 5 läuft ein Server, den niemand kennt. Kein Eintrag, kein Ticket, keine Beschriftung. Laufzeit: 743 Tage. Irgendjemand bezahlt seinen Strom.",
    opts: [
        {
            t: "Sofort vom Netz nehmen",
            m: 5, l: 0, a: 5, b: -5,
            r: "Du ziehst den Stecker. Irgendwo in dieser Firma ist gerade eine Welt untergegangen, und du wirst nie erfahren, wessen. Rack 5 ist wieder still. Zu still, findest du plötzlich.",
            d: ["Zu still", "In Rack 5 lief ein Server, den keiner kennt, 743 Tage lang. Ich habe den Stecker gezogen. Irgendwo ist jetzt etwas aus. Ich habe eine Stunde auf einen Anruf gewartet, und es kam keiner, das war schlimmer."]
        },
        {
            t: "Als 'Legacy-System' in die Doku eintragen",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Legacy-System, Funktion: historisch gewachsen.' Dieser Satz deckt in dieser Firma alles. Der geheime Server läuft weiter, jetzt eben mit Papieren. Du hast ihn nicht legalisiert, nur laminiert.",
            d: ["Historisch gewachsen", "Beim Dokumentieren habe ich {since} einen Server gefunden, der niemandem gehört. 'Legacy-System, Funktion: historisch gewachsen.' Eingetragen. Er bekommt jetzt auch ein Etikett. Mir fiel kein Name ein, er heißt 'Herr Fünf'."]
        },
        {
            t: "Vorsichtig analysieren, was er tut",
            m: 25, l: -5, a: 5, b: -5,
            r: "Netzwerkverkehr, Prozesse, offene Ports - du näherst dich dem Ding wie einem schlafenden Tier. Ergebnis: Er hostet eine Minecraft-Welt. Eine sehr große, sehr gepflegte Minecraft-Welt. Mit Spielern. Jeden Abend ab 18 Uhr.",
            d: ["Jeden Abend ab sechs", "Nachgesehen, was der unbekannte Server in Rack 5 macht. Er hat eine Minecraft-Welt, eine sehr gepflegte. Es gibt ein Rathaus. Vor dem Rathaus steht unser Bürogebäude, im richtigen Maßstab, und in meinem Fenster brennt Licht."]
        }
    ]
},
{
    id: "srv_doku_todo_2b",
    title: "Der Zettel-Effekt",
    reqStory: "path_doku_september",
    text: "Dr. Wichtig, im Vorbeigehen, beiläufig wie ein Fallbeil: 'Müller, die Versicherung fragt nach unserer IT-Dokumentation. Schicken Sie mir die bis Freitag.' Der September-Zettel in deiner Tasche wird schlagartig sehr schwer.",
    opts: [
        {
            t: "Die Doku in einem Rutsch runterhämmern",
            m: 30, l: -5, a: 15, b: -5,
            r: "Du hämmerst eine Dokumentation zusammen, die zu achtzig Prozent stimmt. Die restlichen zwanzig Prozent formulierst du so vage, dass sie nicht falsch sein können. Die Versicherung bekommt Papier. Papier beruhigt.",
            d: ["Zu achtzig Prozent", "Die Versicherung will unsere Doku bis Freitag, und ich hatte {since} nur einen neuen Zettel geschrieben. Ich habe eine zusammengetippt. Der Rest klingt so: 'Hier befindet sich gegebenenfalls Technik.'"]
        },
        {
            t: "Kevin und Gabi als Notfall-Team rekrutieren",
            rep: { "Kevin": 3, "Gabi": 3 },
            m: 20, l: 0, a: 5, b: 0,
            r: "Kevin fotografiert jedes Rack, Gabi - die ohnehin alles weiß - diktiert, wer woran hängt. Nach kurzer Zeit existiert ein Dokument, das erschreckend gut ist. Der Empfang kennt diese Firma besser als jedes Organigramm.",
            d: ["Gabi diktiert", "Kevin hat jedes Rack fotografiert, und Gabi hat diktiert, was daranhängt. Sie sitzt am Empfang und war noch nie im Serverraum. Es stimmt alles. Sie wusste sogar, welche Lampe seit Mai kaputt ist."]
        },
        {
            t: "'Die Doku liegt in der Cloud' sagen",
            m: 5, l: 10, a: 0, b: 10,
            r: "Es gibt keine Cloud. Es gibt keine Doku. Es gibt jetzt aber eine Aussage gegenüber dem Chef, die beides behauptet - und eine Versicherung, die nachfragen wird. Du hast Zeit gekauft. Der Zinssatz ist unbekannt.",
            d: ["Liegt in der Cloud", "Dr. Wichtig fragte nach der IT-Dokumentation, für die Versicherung. Die liegt in der Cloud, habe ich gesagt. Er hat es sich notiert, mit einem Haken. In der Tasche habe ich dabei den Zettel zerknüllt, 'September!!!'."]
        }
    ]
},
{
    id: "srv_doku_todo_2c",
    title: "Ein Foto",
    reqStory: "path_doku_kevin",
    text: "Kevin präsentiert stolz das Ergebnis seines Doku-Projekts: ein Foto. Ein einziges Foto. Verwackelt, vom halben Serverraum, mit seinem Daumen im Bild. Dateiname: 'doku_final_FERTIG(1).jpg'. 'Und?', strahlt er.",
    opts: [
        {
            t: "Ehrliches Feedback geben",
            rep: { "Kevin": 3 },
            m: 15, l: 0, a: 5, b: 0,
            r: "Du erklärst ihm, was eine Doku braucht: Struktur, Beschriftung, mehr als einen Daumen. Kevin nickt ernst und macht sich Notizen. In sein Handy. In die Notiz-App. Als Sprachnachricht an sich selbst. Es ist ein Anfang.",
            d: ["Mehr als ein Daumen", "Kevins Dokumentation ist ein Foto, verwackelt, mit seinem Daumen. Ich habe ihm erklärt, was noch fehlt. Er hat sich Notizen gemacht, als Sprachnachricht an sich selbst. Darin hört man mich, und er sagt dauernd 'krass'."]
        },
        {
            t: "Das Foto als offizielle Doku einreichen",
            m: 2, l: 10, a: 0, b: 10,
            r: "Du legst 'doku_final_FERTIG(1).jpg' in den Doku-Ordner und schließt das Kapitel. Sollte jemals jemand die Dokumentation brauchen, findet er einen Daumen vor. Das Problem ist vertagt, und Vertagen hat hier Tradition.",
            d: ["doku_final_FERTIG(1)", "Seit ich Kevin {since} die Doku gegeben habe, gibt es eine: ein Bild vom halben Serverraum. Ich habe es in den Ordner gelegt. Wer uns einmal ablöst, wird sich fragen, wem der Daumen gehört."]
        },
        {
            t: "Loben und heimlich selbst dokumentieren",
            rep: { "Kevin": 5 },
            m: 25, l: -5, a: 10, b: 0,
            r: "'Starker Anfang, Kevin.' Er zieht glücklich ab, du dokumentierst still hinterher. Die Wahrheit existiert jetzt in zwei Versionen: einer richtigen und einer mit Daumen. Kevin wird seine für immer für die echte halten.",
            d: ["Zwei Versionen", "Kevin für sein Doku-Foto gelobt und dann alles selbst aufgeschrieben, heimlich. Es gibt jetzt eine richtige Doku und eine mit Daumen. Er hat seine ausgedruckt und gerahmt. Sie hängt schief, das passt zum Bild."]
        }
    ]
},


/* ============================================================
   TRAPS (v4.0.0): the answer that sounds sensible is the
   expensive one. No free way out.
   ============================================================ */

{
    id: "srv_falle_update",
    title: "Das kleine Update",
    text: "Auf der Verwaltungskonsole erscheint ein Hinweis: 'Kritisches Sicherheitsupdate verfügbar. Installationsdauer: ca. 2 Minuten. Jetzt installieren?' Zwei Minuten. Sicherheit geht vor. Was soll bei zwei Minuten schon passieren.",
    opts: [
        {
            t: "Sofort installieren - Sicherheit geht vor",
            m: 25, l: 0, a: 35, b: 15,
            r: "Die zwei Minuten sind eine Schätzung des Herstellers, gemessen auf Hardware, die es hier nicht gibt. Das Update hängt bei 67 Prozent, startet dreimal neu und nimmt dabei den Dateiserver mit. Fünf Anrufe später läuft alles wieder. Die Lektion: 'ca. 2 Minuten' ist keine Zeitangabe, sondern ein Horoskop.",
            d: ["Bei 67 Prozent", "Ein Update sollte zwei Minuten dauern. Bei 67 Prozent hing es, dann kam ein Neustart, und dann noch zwei. Der Dateiserver ging mit. Fünf Leute haben angerufen. Der fünfte wollte nur wissen, ob die anderen schon angerufen haben."]
        },
        {
            t: "Auf später verschieben",
            m: 2, l: 5, a: 0, b: 10,
            r: "Du klickst auf 'Später erinnern' - der ehrlichste Button der IT-Geschichte, denn erinnert wird sich nie. Das System vermerkt die Verschiebung allerdings im Compliance-Bericht, den die Konzernzentrale liest. 'Kritische Updates: 1 ausstehend' leuchtet dort jetzt in einem unangenehmen Orange.",
            d: ["Später erinnern", "Ein kritisches Update auf später verschoben. Der Knopf heißt 'Später erinnern'. Die Zentrale sieht das jetzt, in Orange. Es ist genau das Orange von Egons Warnweste."]
        },
        {
            t: "Ordentliches Wartungsfenster für heute Nacht planen",
            m: 10, l: 0, a: 5, b: 5,
            r: "Der Lehrbuch-Weg: Ankündigung, Zeitfenster, Rollback-Plan. Kostet dich jetzt Planungszeit, eine Rundmail und die Rückfrage von drei Personen, ob 'heute Nacht' auch wirklich nachts ist. Und um 23 Uhr sitzt du dann zuhause am Laptop. Aber es ist der richtige Weg. Leider ist der richtige Weg nie der angenehme.",
            d: ["Ob nachts auch nachts ist", "Ein Update für heute Nacht geplant, mit Rundmail und Rückfallplan. Drei Leute wollten wissen, ob 'nachts' wirklich nachts ist. Ich sitze heute um elf also am Küchentisch. Der Wecker ist gestellt, er heißt 'Nachts'."]
        }
    ]
},
{
    id: "srv_falle_tape",
    title: "Der Tropfen",
    text: "Über Rack 3 hat sich an der Kühlleitung ein Kondenswassertropfen gebildet. Alle vierzig Sekunden fällt einer, noch trifft er den Kabelkanal. Du kennst dieses Gebäude: Aus einem Tropfen wird ein Rinnsal, aus einem Rinnsal ein Ticket mit dem Wort 'unerklärlich' darin.",
    opts: [
        {
            t: "Eimer drunter, Zettel dran",
            m: 5, l: 10, a: 10, b: 0,
            r: "Das ehrliche Provisorium. Der Eimer füllt sich langsamer als dein schlechtes Gewissen, der Zettel ('NICHT ENTFERNEN') vergilbt vor deinen Augen, und jeder, der den Serverraum betritt, fragt dich ab jetzt nach 'dem Eimer-Ding'. Provisorien haben hier bekanntlich die längste Lebenserwartung im Haus.",
            d: ["Das Eimer-Ding", "Von der Kühlleitung tropft es, alle vierzig Sekunden. Ich habe einen Eimer hingestellt und einen Zettel dazu, 'NICHT ENTFERNEN'. Alle fragen danach. Einer hat eine Münze hineingeworfen und die Augen zugemacht."]
        },
        {
            t: "Facility Management offiziell beauftragen",
            m: 15, l: 0, a: 5, b: 10,
            r: "Der Dienstweg: Formular FM-12, Priorität, Kostenstelle. Die Rückmeldung kommt prompt: 'Kältetechnik ist Fremdgewerk, Termin in 3-5 Werktagen.' Bis dahin bist du gebeten, 'geeignete Sofortmaßnahmen' zu treffen - was exakt die beiden anderen Antworten sind. Der Kreis schließt sich. Der Tropfen fällt.",
            d: ["FM-12", "Für einen Tropfen über Rack 3 Formular FM-12 ausgefüllt. In drei bis fünf Tagen kommt jemand. Bis dahin soll ich 'geeignete Sofortmaßnahmen' treffen. Ich stand mit dem Brief unter der Leitung, und er wurde nass."]
        },
        {
            t: "Das bewährte Panzertape um die Leitung wickeln",
            rem: "tape",
            m: 5, l: 5, a: 30, b: 10,
            r: "Der Reflex jedes Admins - nur hält auf einer kondensfeuchten Kühlleitung kein Klebeband der Welt. Das Tape löst sich binnen einer Stunde, sammelt dabei das Wasser wie eine Rinne und leitet es zielsicher in den Lüfter von Rack 3. Das Panzertape ist weg, das Problem ist größer, und der Lüfter klingt jetzt nach Espressomaschine.",
            d: ["In den Lüfter", "Die tropfende Kühlleitung mit Panzertape umwickelt. Auf nassem Metall hält es eine Stunde. Danach ist es eine Rinne, und die Rinne zeigte auf den Lüfter von Rack 3. Er macht Schaum. Kevin hat eine Tasse gebracht."]
        }
    ]
},
{
    id: "srv_falle_gruen",
    title: "Alles grün",
    text: "Ein seltener Anblick: Jede einzelne LED im Raum leuchtet grün. Kein Blinken, kein Orange, kein einziges rotes Auge. Das Monitoring-Dashboard zeigt null offene Meldungen. Es ist der friedlichste Serverraum, den du je gesehen hast. Verdächtig friedlich.",
    opts: [
        {
            t: "Misstrauisch das Monitoring selbst prüfen",
            m: 15, l: 0, a: 10, b: 0,
            r: "Paranoia zahlt sich aus: Der Monitoring-Dienst hängt seit 6:42 Uhr - das Grün war das Grün eines abgeschalteten Rauchmelders. Du startest ihn neu und siehst zu, wie das Dashboard binnen Sekunden auf sieben echte Meldungen springt. Der friedlichste Raum des Jahres war eine Viertelstunde Arbeit im Tarnanzug.",
            d: ["Seit 6:42 Uhr", "Im Serverraum war alles grün, das kam mir komisch vor. Das Monitoring stand seit 6:42 Uhr. Nach dem Neustart waren es sieben Meldungen. Eine davon war das Monitoring, es hatte sich selbst gemeldet und keinen erreicht."]
        },
        {
            t: "Einen Testalarm auslösen, um sicherzugehen",
            m: 10, l: 0, a: 5, b: 10,
            r: "Gründlich: Du wirfst einen Testalarm. Er funktioniert - und landet, wie sich herausstellt, ungefiltert im Eskalations-Verteiler der Konzernzentrale, wo um diese Uhrzeit jemand sehr Echtes sehr echt reagiert. Die Entwarnung dauert länger als jede Störung. Aber immerhin: Das Monitoring lebt. Jetzt wissen es alle.",
            d: ["Testalarm", "Alles grün, also habe ich einen Testalarm ausgelöst, um sicherzugehen. Er kam in der Zentrale an. Dort hat jemand sehr echt reagiert. Eine Stunde habe ich erklärt, dass nichts ist. Sie wollten wissen, warum ich dann so außer Atem bin."]
        },
        {
            t: "Den Moment genießen und nichts anfassen",
            m: 5, l: 10, a: 15, b: 35,
            r: "Weisheit, denkst du. Bis am Nachmittag herauskommt, warum nichts meldete: Der Monitoring-Dienst selbst war seit dem Morgen tot - null Meldungen, weil null Überwachung. Zwei Ausfälle blieben stundenlang unbemerkt, und die Frage 'Warum hat da niemand draufgeschaut?' hat eine sehr kurze Antwort mit deinem Namen.",
            d: ["Null Meldungen", "Keine einzige rote Lampe, und ich habe es genossen. Nachmittags kam heraus, dass die Überwachung tot war. Zwei Sachen waren seit Stunden aus. Ich hatte vor lauter Frieden ein Foto gemacht, darauf sieht man es sogar."]
        }
    ]
},

{
    id: "srv_praktikant_zettel",
    title: "Der Zettel unter der Tastatur",
    text: "Am Ersatzarbeitsplatz im Serverraum klemmt ein Zettel unter der Tastatur. Darauf in ordentlicher Handschrift: die Zugangsdaten des Administrator-Kontos, dazu das Datum der letzten Änderung. Es ist vier Jahre her. Daneben steht: 'BITTE NICHT ÄNDERN - sonst geht die Buchhaltung nicht mehr.'",
    opts: [
        {
            t: "Kennwort ändern, wie es sich gehört",
            m: 20, l: -10, a: 15, b: -10,
            r: "Fachlich korrekt, praktisch eine Lawine: Vier Fachanwendungen, zwei Schnittstellen und ein Drucker im dritten Stock kannten dieses Kennwort. Die Buchhaltung meldet sich nach elf Minuten. Der Zettel hatte recht.",
            d: ["Elf Minuten", "Unter einer Tastatur lag das Admin-Kennwort, mit dem Hinweis, es nicht zu ändern. Ich habe es geändert. Elf Minuten, dann rief die Buchhaltung an. Dann ein Drucker aus dem dritten Stock, der kann das neuerdings."]
        },
        {
            t: "Foto machen und liegen lassen",
            next: "path_zettel_foto",
            m: 5, l: 10, a: -10, b: 0,
            r: "Du fotografierst den Zettel für den Notfall und lässt ihn, wo er ist. Jetzt existiert das Kennwort an zwei Orten statt an einem. Sicherheitstechnisch ist das die schlechteste aller Welten, aber du hast es griffbereit.",
            d: ["An zwei Orten", "Im Serverraum klemmt ein Zettel mit dem Admin-Kennwort unter der Tastatur, seit vier Jahren. Ich habe ihn fotografiert und liegen lassen. Auf dem Foto ist auch mein Schatten. Das Handy hat kurz gebrummt, als ich es weggesteckt habe."]
        },
        {
            t: "Zettel einstecken - das gehört hier nicht hin",
            loot: "admin_pw",
            next: "path_zettel_mit",
            m: 5, l: 5, a: 5, b: 0,
            r: "Du nimmst den Zettel an dich. Das Kennwort ist damit nicht sicherer, aber es hängt wenigstens nicht mehr öffentlich aus. Die Buchhaltung wird weiterlaufen, denn geändert hast du nichts - du bist ja nicht wahnsinnig.",
            d: ["Eingesteckt", "Den Zettel mit dem Admin-Kennwort unter der Tastatur weggenommen. 'BITTE NICHT ÄNDERN', steht darauf, also habe ich nichts geändert. In meiner Hosentasche sind jetzt das Kennwort und ein Kassenbon, sie sind sich sehr ähnlich."]
        }
    ]
},
{
    id: "srv_praktikant_zettel_2a",
    title: "Die Suche nach dem Zettel",
    reqStory: "path_zettel_mit",
    text: "Ein junger Mann steht ratlos vor dem Ersatzarbeitsplatz und hebt die Tastatur an. Wieder. Und wieder. Es ist der Werkstudent aus der Buchhaltung, den niemand vorgestellt hat. 'Hier war ein Zettel', sagt er, mehr zu sich selbst. 'Da war immer ein Zettel.'",
    opts: [
        {
            t: "Aufklären und ihm einen eigenen Zugang einrichten",
            rem: "admin_pw",
            m: 25, l: -10, a: 10, b: -10,
            r: "Du erklärst ihm, warum der Zettel weg ist, und richtest ihm einen eigenen Zugang mit den Rechten ein, die er tatsächlich braucht. Es kostet dich eine halbe Stunde und behebt ein Problem, das seit vier Jahren als Möbelstück galt. Niemand wird es je bemerken.",
            d: ["Ein eigener Zugang", "Der Werkstudent aus der Buchhaltung suchte den Zettel, den ich {since} eingesteckt habe. Ich habe ihm einen eigenen Zugang gemacht. Er hat sich dreimal vorgestellt. Beim dritten Mal habe ich mir den Namen gemerkt."]
        },
        {
            t: "Ihm das Kennwort einfach sagen",
            rep: { "Frau Elster": -5 },
            m: 5, l: 5, a: 0, b: 15,
            r: "Du nennst ihm das Kennwort im Vorbeigehen, mündlich, im Serverraum, wo es außer euch niemand hört. Außer Frau Elster, die exakt in diesem Moment in der Tür steht, weil sie einen Beleg sucht. Sie sagt nichts. Sie schreibt sich etwas auf.",
            d: ["Im Vorbeigehen", "Dem Werkstudenten das Admin-Kennwort einfach gesagt, mündlich, im Serverraum. In der Tür stand Frau Elster. Sie hat nichts gesagt, sie hat geschrieben. Es sind vierzehn Zeichen, sie hat vierzehnmal den Stift bewegt."]
        },
        {
            t: "Nichts sagen und ihn suchen lassen",
            m: 5, l: 10, a: 5, b: 10,
            r: "Du schaust auf deinen Bildschirm, während er zum dritten Mal die Tastatur anhebt. Nach zehn Minuten geht er und meldet der Buchhaltungsleitung, dass 'die Zugangsdaten verschwunden' seien. Diese Meldung nimmt ihren Weg. Sie nimmt ihn nach oben.",
            d: ["Da war immer ein Zettel", "Ein junger Mann hat dreimal die Tastatur hochgehoben und den Zettel gesucht, den ich {since} genommen habe. Ich habe auf den Bildschirm gesehen. Der war aus. Er geht jetzt nach oben und meldet es."]
        }
    ]
},


{
    id: "srv_schacht_3",
    title: "Rack 7",
    reqStory: "path_schacht_2",
    text: "Kevin steht vor dem Serverschrank und schaut auf sein Klemmbrett. 'Ey, kurze Frage - der Server in Rack sieben, der läuft neuerdings anders. Also nicht kaputt. Nur... anders. Und die Logs hören nachts um kurz nach drei einfach auf und fangen dann wieder an.' Er schaut dich an und wartet auf eine Antwort. Du hast seither nichts anderes mehr gehört. Vier Folgen hast du im Kopf, und jede Antwort, die dir einfällt, stammt aus der Serie.",
    opts: [
        {
            t: "Dem Chef davon erzählen - der muss das wissen",
            rep: { "Dr. Wichtig": -5 },
            m: 15, l: 0, a: 5, b: 25,
            r: "Du erklärst Dr. Wichtig, in Rack sieben passiere etwas, das sich der Erklärung entziehe, und die Logs hörten nachts um drei auf zu existieren. Du benutzt dabei das Wort 'Schacht'. Zweimal. Er hört sich alles an, bedankt sich freundlich und schließt hinter dir die Tür. Am Nachmittag erkundigt er sich bei der Personalabteilung, ob es Angebote zur Stressprävention gibt. Für Mitarbeiter. Namentlich.",
            d: ["Zweimal 'Schacht'", "Dem Chef erklärt, dass in Rack 7 nachts um drei die Logs aufhören. Ich habe SCHACHT 7 gesehen, vier Folgen. Er hat freundlich zugehört. Am Nachmittag lag ein Heft auf meinem Tisch, 'Zur Ruhe kommen', mit einem See."]
        },
        {
            t: "Kurz die Augen zumachen und normal antworten",
            m: 10, l: -5, a: 10, b: -5,
            r: "Du atmest einmal durch, schiebst die vier Folgen beiseite und antwortest wie ein Fachmann: Zeitsynchronisierung prüfen, Logrotation ansehen, gut ist. Kevin zieht ab. Es kostet dich mehr Kraft als der gesamte restliche Nachmittag, und du weißt jetzt, dass du heute Abend Folge fünf schauen wirst. Sofort nach Feierabend.",
            d: ["Zeitsynchronisierung prüfen", "Kevin erzählte, der Server in Rack 7 laufe anders, und nachts hören die Logs auf. Genau wie in der Serie. Ich habe die Augen zugemacht und 'Logrotation' gesagt. Es war sehr schwer. Heute Abend kommt Folge fünf."]
        },
        {
            t: "'Der Schacht vergisst nicht, Kevin.'",
            m: 5, l: 5, a: 0, b: 0,
            r: "Es rutscht dir raus, im vollen Ernst, mit der Stimme des Erzählers. Kevin sieht dich zwei Sekunden lang an - und dann leuchtet sein Gesicht auf: 'DU SCHAUST DAS AUCH?!' Ihr steht die nächsten zehn Minuten zwischen den Racks und redet über Folge vier. Das Rack-Problem war ein Neustart der Zeitsynchronisierung. Um kurz nach drei. Wie jede Nacht.",
            d: ["DU SCHAUST DAS AUCH?!", "Kevin fragte wegen Rack 7, und ich habe gesagt, der Schacht vergisst nicht. Es ist mir herausgerutscht. Er schaut es auch! Zehn Minuten Folge vier, zwischen den Racks. Er macht den Erzähler besser, er hat tiefere Pausen."]
        },
        {
            t: "'Die Frage ist nicht, warum. Die Frage ist, wann.'",
            rep: { "Kevin": 5 },
            m: 10, l: 0, a: -5, b: 0,
            r: "Kevin nickt langsam und macht sich eine Notiz. 'Boah. Krass gedacht.' Er wird die Frage tatsächlich beantworten: kurz nach drei, jede Nacht, die Zeitsynchronisierung. Du hast ihn mit einem Serienzitat zur richtigen Diagnose geführt und wirst das niemals jemandem erzählen können.",
            d: ["Krass gedacht", "Die Logs in Rack 7 setzen nachts aus, und ich habe Kevin mit einem Satz aus SCHACHT 7 geantwortet. Nicht warum, sondern wann. Er hat es sich notiert und den Fehler gefunden. Er hält mich jetzt für einen Lehrer."]
        }
    ]
},


{
    id: "srv_praktikant_zettel_2b",
    title: "Das Foto in der Cloud",
    reqStory: "path_zettel_foto",
    text: "Eine Benachrichtigung auf deinem Diensthandy: 'Ihre Fotos wurden erfolgreich gesichert. 1 neues Bild.' Die automatische Sicherung läuft. Sie läuft seit Jahren. Und sie hat soeben das Administrator-Kennwort dieses Hauses in ein Rechenzentrum in Irland hochgeladen.",
    opts: [
        {
            t: "Das Kennwort endlich ändern - jetzt gibt es einen Grund",
            m: 25, l: -10, a: 20, b: 0,
            r: "Wenn es schon draußen ist, taugt es nichts mehr. Du änderst es, benachrichtigst vorher alle Fachbereiche und arbeitest den Nachmittag lang die vier Anwendungen ab, die daran hingen. Es ist die richtige Entscheidung. Sie fühlt sich trotzdem an wie eine Strafe.",
            d: ["Vier Anwendungen", "Mein Telefon hat das Foto vom Admin-Kennwort nach Irland geschickt, von selbst. Ich habe das Kennwort geändert und vorher alle gewarnt. Den ganzen Nachmittag. Zuletzt ging auch der Drucker wieder, er hat eine Seite mit nur einem Punkt gemacht."]
        },
        {
            t: "Foto löschen und Sicherung für die Kamera abschalten",
            m: 20, l: -10, a: 10, b: -5,
            r: "Löschen, aus dem Papierkorb löschen, aus der Cloud löschen, Sicherung abschalten, Papierkorb der Cloud leeren. Zwanzig Minuten für einen Fehler, der zwei Sekunden gedauert hat. So sieht Sicherheitsarbeit tatsächlich aus: unsichtbar, mühsam und ohne Applaus.",
            d: ["Aus allen Papierkörben", "Zwanzig Minuten lang ein Foto gelöscht, das ich {since} in zwei Sekunden gemacht habe. Es war das Admin-Kennwort. Es gab drei Papierkörbe. Im letzten lag auch ein Bild von meinem Knie, das habe ich zurückgeholt."]
        },
        {
            t: "Ist doch verschlüsselt, wird schon",
            m: 2, l: 10, a: 0, b: 15,
            r: "Ende-zu-Ende, Serverstandort EU, alles korrekt - und trotzdem liegt das Administrator-Kennwort jetzt in einem fremden Rechenzentrum, weil du zu bequem warst. Sollte je ein Audit die Gerätesicherungen prüfen, beginnt ein sehr unangenehmes Gespräch mit genau diesem Bild.",
            d: ["Ist doch verschlüsselt", "Das Admin-Kennwort liegt jetzt in einem Rechenzentrum in Irland, mein Handy sichert alle Fotos. Ist verschlüsselt, wird schon. Das Telefon hat mir daraus einen Rückblick gebaut, mit Musik. 'Schöne Momente.'"]
        }
    ]
},


    {
        id: "srv_kevin_eigenbau",
        reqStory: "path_kevin_rack",
        char: "Kevin",
        title: "Ein Rechner zu viel",
        text: "Im Rack unter dem Switch steht ein Gehäuse, das dort nicht hingehört. Ein Aufkleber mit einem Drachen klebt drauf. Es läuft, es ist verkabelt, und es hat eine Adresse im Serversegment.\n\nEs ist Kevins Rechner. Er wollte 'kurze Wege zum Netzwerk'.",
        opts: [
            {
                t: "Stehen lassen, läuft ja",
                m: 5, l: 15, a: -5, b: 20,
                r: "Das Gehäuse mit dem Drachen bleibt im Rack. Es fällt niemandem auf, weil im Serverraum nie jemand nachschaut außer dir. Genau das ist das Beruhigende daran und gleichzeitig das Problem.",
                d: ["Mit dem Drachen", "Im Rack steht Kevins eigener Rechner, einer mit einem Drachen darauf. 'Kurze Wege zum Netzwerk.' Ich habe ihn stehen lassen. Nachts leuchtet der Drache, das sieht man unter der Tür durch."]
            },
            {
                t: "Netzwerkkabel ziehen und den Rechner mitnehmen",
                m: 15, l: -5, a: 5, b: -10,
                rep: { "Kevin": -5 },
                r: "Du ziehst das Kabel und trägst das Gehäuse hoch an seinen Platz. Kevin protestiert kurz, versteht dann aber, dass ein Arbeitsplatzrechner im Serversegment ungefähr so sinnvoll ist wie ein Fahrrad auf der Autobahn.",
                d: ["Fahrrad auf der Autobahn", "Kevins Rechner aus dem Rack geholt und an seinen Platz getragen. Er hatte ihn {since} heimlich dorthin gestellt. Er lief neben mir her und hielt das Kabel hoch, damit es nicht über den Boden schleift."]
            },
            {
                t: "Ins Arbeitsplatznetz umhängen",
                m: 25, l: -10, a: 0, b: -15,
                rep: { "Kevin": 5 },
                r: "Du hängst ihn in das richtige Segment, vergibst eine ordentliche Adresse und trägst ihn in die Liste ein. Fünfundzwanzig Minuten, und danach steht dort ein Gerät, von dem das Netzwerk weiß.",
                d: ["Eine ordentliche Adresse", "Kevins Kasten mit dem Drachen ins richtige Netz gehängt und in die Liste eingetragen. 25 Minuten. Unter 'Typ' habe ich 'Drache' geschrieben, weil das Feld leer nicht gespeichert wurde."]
            },
            {
                t: "Prüfen, was auf dem Ding überhaupt läuft",
                m: 30, l: -15, a: 10, b: -10,
                r: "Ein Betriebssystem unklarer Herkunft, kein Virenschutz, dafür ein Programm, das im Hintergrund Rechenleistung an eine Adresse in Übersee verkauft. Kevin hat es für ein Wartungswerkzeug gehalten.",
                d: ["Ein Wartungswerkzeug", "Nachgesehen, was auf Kevins Rechner läuft, er steht seit neuestem im Rack. Etwas verkauft Rechenleistung nach Übersee. Er dachte, das sei für die Wartung. Er hatte sich gefreut, dass es so fleißig ist."]
            }
        ]
    },
    {
        id: "srv_egon_foehn",
        reqStory: "path_switch_bleibt",
        char: "Egon",
        title: "Der geföhnte Switch",
        text: "Der Switch, den Egon trockengeföhnt hat, läuft. Er läuft sogar auffällig gut.\n\nAn der Seite klebt ein Zettel in Egons Handschrift: 'GEWARTET' und ein Datum. Die Gehäuseschrauben liegen daneben, in einem Marmeladenglas.",
        opts: [
            {
                t: "Ersatzgerät einbauen, altes archivieren",
                m: 30, l: -15, a: 5, b: -15,
                rep: { "Egon": 5 },
                r: "Du tauschst das Gerät im laufenden Betrieb, was bei diesem Modell möglich ist, wenn man weiß wie. Der geföhnte Switch kommt ins Regal, mit Egons Zettel dran. Er hat ihn sich verdient.",
                d: ["GEWARTET", "Den Switch getauscht, den Egon {since} trockengeföhnt hatte, im laufenden Betrieb. Der alte liegt im Regal, mit Egons Zettel: 'GEWARTET'. Er ist vorbeigekommen und hat ihn dort noch einmal gerade gerückt."]
            },
            {
                t: "Die Schrauben wieder eindrehen",
                m: 10, l: 0, a: 0, b: -5,
                rep: { "Egon": 5 },
                r: "Du schließt das Gehäuse und stellst das Marmeladenglas zurück in die Werkstatt. Der Switch läuft weiter, jetzt wenigstens staubdicht. Es ist die kleinste mögliche Verbesserung, aber es ist eine.",
                d: ["Im Marmeladenglas", "Egon hat einen nassen Switch geföhnt, und die Schrauben lagen daneben im Marmeladenglas. Ich habe sie wieder eingedreht. Es waren elf. Der Switch hat zehn Löcher. Alle Schrauben schmecken nach Erdbeere, ich hatte zwei im Mund."]
            },
            {
                t: "Die Feuchtigkeitsspuren fotografieren",
                m: 15, l: -5, a: 5, b: -10,
                rep: { "Egon": -5 },
                r: "Du dokumentierst die Wasserränder auf der Platine für den Fall, dass jemand später fragt, warum das Gerät ausgefallen ist. Es ist die unglamouröseste Form von Vorsorge und die einzige, die vor Gericht zählt.",
                d: ["Wasserränder", "Die Wasserflecken auf dem Switch fotografiert, den Egon trocken bekommen hat. Für die Akten. Auf einem Bild sieht man auch den Föhn, er ist rosa und hat einen Aufkleber: 'Eigentum Empfang'."]
            }
        ]
    },
    {
        id: "srv_dat_archiv",
        reqStory: "path_cnc_emulator",
        title: "Das Bandarchiv",
        text: "Auf der Suche nach Platz für die Disketten-Abbilder stehst du vor dem alten Bandarchiv. Vierzig Kassetten, beschriftet mit Kürzeln, die niemand mehr auflösen kann.\n\nGanz unten liegt eine, auf der 'FRÄSE / NICHT WEGWERFEN' steht. In derselben Handschrift wie Egons Zettel.",
        opts: [
            {
                t: "Das Archiv ist Elektroschrott",
                m: 15, l: 10, a: -5, b: 15,
                rep: { "Egon": -10 },
                r: "Du meldest die vierzig Kassetten zur Entsorgung. Es sind vierzig Kilo weniger im Raum und die einzige Sicherung von Maschinen, die noch produzieren. Auffallen wird das erst beim nächsten Ausfall.",
                d: ["Vierzig Kilo weniger", "Das alte Bandarchiv als Elektroschrott gemeldet, vierzig Kassetten. Auf einer stand 'FRÄSE / NICHT WEGWERFEN'. Ein Mann hat sie mit der Sackkarre geholt. Er hat gefragt, ob er die mit der Schrift behalten darf."]
            },
            {
                t: "Das Band einlesen",
                m: 40, l: -20, a: 10, b: -20,
                rep: { "Egon": 5 },
                r: "Das Laufwerk braucht drei Anläufe, dann liest es. Auf dem Band liegen die Originaldisketten aller vier Maschinen, gesichert 2003 von jemandem, der wusste, was er tat. Deine Arbeit von heute wäre nicht nötig gewesen.",
                d: ["Gesichert 2003", "Im Bandarchiv lag eine Kassette für die Fräse. Beim dritten Mal hat das Laufwerk sie gelesen: alle vier Maschinen, seit 2003. Ich habe {since} dieselben Disketten selbst kopiert, von Hand. Die Schrift auf dem Band ist die von Egon."]
            },
            {
                t: "Das Archiv beschriften und in die Doku aufnehmen",
                m: 30, l: -10, a: 0, b: -15,
                r: "Du gehst die vierzig Kassetten durch, notierst, was sich auflösen lässt, und hängst die Liste an die Regalwand. Der Nächste, der hier steht, verliert dadurch keine zwei Stunden mehr.",
                d: ["Eine Liste am Regal", "Alle vierzig Bänder im Archiv durchgesehen und eine Liste ans Regal gehängt. Neun konnte ich nicht auflösen. Auf einem steht nur 'HDL'. Ich habe 'Holger?' danebengeschrieben und ihn später gefragt. Er wurde rot."]
            },
            {
                t: "Nur die eine Kassette mitnehmen",
                m: 10, l: 0, a: 0, b: -5,
                r: "Du nimmst das Band mit der Fräse mit und lässt den Rest stehen. Die Produktion ist damit abgesichert, das Archiv bleibt ein Rätsel, und beides ist heute die richtige Entscheidung.",
                d: ["Nur die Fräse", "Aus dem Bandarchiv die eine Kassette mitgenommen, auf der 'FRÄSE' steht. Die anderen 39 sind noch da. Ich habe die Lücke mit einem Lineal gefüllt, damit sie nicht umfallen, wie bei Büchern."]
            }
        ]
    },

    /* ---------------------------------------------------------------------
       Dreiteiler wave 1 (v5.0): chains with time predicates. reqStoryAge
       counts nights since the trigger, reqWeekDayMin gates by weekday -
       both only ever open in week mode. Openers must stand alone as
       scenes: chains may starve (random draws, Friday), and that must
       never read as a bug. One follow-up lives in data_calls.js
       (call_wlp_geruch) - the building remembers across pools.

       Narrative duplicate check (editorial pass 3): the first drafts here
       had an AC-drip/bucket chain (twin of srv_leak) and a beeping-UPS
       chain (twin of srv_usv_beep) - both replaced. Before writing new
       server chains, check against: srv_leak, srv_overheat_warning,
       srv_usv_beep, the RAID note (line ~2279) and the tape archive.

       Stat doctrine (editorial pass 2): diligence LOWERS f, laziness and
       delegation raise it; deeds the firm or the boss profits from lower
       c; venting and relief lower a, the stupidity of things raises it.
       Delayed payoffs are real recovery (down to -15), delayed bills are
       real bills (up to +15) - the drama may be narrative, but the
       numbers must not whisper. -------------------------------------- */
    {
        id: "srv_wlp_1",
        title: "Rack 3 wird warm",
        text: "CPU 2 in Rack 3 meldet 84 Grad. Der Kühler sitzt locker, das ließe sich richten — aber die Wärmeleitpaste ist alle. Die Tube liegt ausgequetscht im Werkzeugkasten, daneben ein Post-it: 'NACHBESTELLEN!!'. Datiert vor drei Wochen.",
        opts: [
            {
                t: "Ketchup aus der Kantine holen",
                m: 15, l: 5, a: -5, b: 5,
                next: "srv_wlp_ketchup",
                r: "Leitet Wärme, sagt das Internet. Du verstreichst eine dünne Schicht, der Lüfter beruhigt sich, die Kurve fällt auf 71 Grad. Deine Hände riechen bis Feierabend nach Pommes.",
                d: ["Ketchup leitet", "CPU 2 hatte 84 Grad, und die Wärmeleitpaste war alle. Ich habe Ketchup aus der Kantine genommen. 71 Grad. Der Koch hat gefragt, ob ich keine Pommes dazu will. Meine Finger riechen, als hätte ich ja gesagt."]
            },
            {
                t: "Paste bestellen und den Takt drosseln",
                m: 25, l: -5, a: 5, b: 5,
                next: "srv_wlp_wait",
                r: "Express-Bestellung raus. Bis dahin rechnet Rack 3 im Schongang, und irgendwo im Haus wird gerade ein Report langsamer. Du hoffst, es ist keiner von denen mit Deckblatt.",
                d: ["Schongang", "Wärmeleitpaste bestellt, mit Express, Rack 3 war zu heiß. Bis sie kommt, rechnet es langsam. Irgendwo im Haus sagte jemand: 'Jetzt lädt es wieder so.' Neben der leeren Tube klebt ein Zettel von mir, von vor drei Wochen."]
            },
            {
                t: "Kühler festschrauben und beobachten",
                m: 20, l: -5, a: 5, b: 0,
                r: "79 Grad. Ohne Paste bleibt es Flickwerk, aber es ist beobachtetes Flickwerk. Du legst ein Ohr ans Blech und gehst rückwärts raus.",
                d: ["Beobachtetes Flickwerk", "Den Kühler in Rack 3 festgeschraubt, ohne Paste, die ist leer. 79 Grad. Ich habe das Ohr an das Blech gelegt. Es war heiß. Mein Ohr ist auf einer Seite glatter als auf der anderen."]
            }
        ]
    },
    {
        id: "srv_wlp_2",
        reqStory: "srv_wlp_ketchup",
        reqStoryAge: 1,
        title: "Rack 3 riecht nach Imbiss",
        text: "Schon an der Tür riecht der Serverraum nach Grillabend. Rack 3 hält die Temperatur — noch. Auf dem Kühlkörper hat sich eine braune Kruste gebildet, und der Lüfter klingt, als hätte er etwas zu verarbeiten.",
        opts: [
            {
                t: "Abschrauben und sauber machen",
                m: 35, l: -10, a: 5, b: 0,
                r: "Die Kruste kommt in Schichten ab, die letzte nur mit dem Fingernagel. Du verstreichst neuen Ketchup, dünner diesmal, gleichmäßiger, die Ränder mit dem Spatel gezogen. Es ist jetzt offiziell ein Rezept.",
                d: ["Jetzt ein Rezept", "Der Serverraum riecht nach Imbiss, seit ich {since} Ketchup auf die CPU gestrichen habe. Ich habe die Kruste abgekratzt und neuen aufgetragen, dünner. Mit dem Spatel, bis in die Ecken. Jemand hat im Flur gefragt, was es heute gibt."]
            },
            {
                t: "Tür zu. Riecht ja keiner außer dir.",
                m: 5, l: 5, a: 0, b: 5,
                r: "Du klemmst ein Duftbäumchen ans Rack. Jetzt riecht es nach Grillabend im Neuwagen.",
                d: ["Grillabend im Neuwagen", "Rack 3 riecht nach Grillabend, das ist der Ketchup auf dem Prozessor. Ich habe ein Duftbäumchen drangehängt. 'Neuwagen'. Markus kam herein, blieb stehen und hat sehr tief eingeatmet."]
            },
            {
                t: "Lüfter auf Maximum und Tür zu",
                m: 5, l: 5, a: 5, b: 5,
                r: "Volle Drehzahl gegen die Kruste. Rack 3 klingt jetzt wie ein startendes Kleinflugzeug, und im Flur bleibt jemand stehen und horcht. Temperatur: stabil. Lage: instabil.",
                d: ["Volle Drehzahl", "Gegen den verkrusteten Ketchup auf der CPU den Lüfter ganz aufgedreht. Rack 3 klingt wie ein Flugzeug, das gleich fahren darf. Im Flur blieb jemand stehen und hat nach oben gesehen."]
            }
        ]
    },
    {
        id: "srv_wlp_3",
        reqStory: "srv_wlp_ketchup",
        reqStoryAge: 2,
        title: "Rack 3 macht Feierabend",
        text: "Der Thermo-Alarm geht durch, dann Stille: CPU 2 hat sich abgeschaltet. Auf dem Kühlkörper ist der Ketchup zu Lack geworden. Es tropft nichts, aber das Rack sieht aus, als hätte es geblutet.",
        opts: [
            {
                t: "Notpaste beim Elektroladen holen",
                m: 45, l: -10, a: 10, b: 5,
                r: "Zwanzig Minuten Fußweg, vierzehn Euro, eine Tube. Der Verkäufer fragt, ob es dringend ist, und du lachst etwas zu lange. Beim Einbau fällt dir auf, wie leise ein Serverraum ist, wenn ein Rack fehlt.",
                d: ["Vierzehn Euro", "Der Ketchup, den ich {since} auf die CPU gestrichen habe, ist jetzt Lack, und Rack 3 ist aus. Zwanzig Minuten zum Elektroladen, vierzehn Euro. Ob es dringend sei, fragte der Verkäufer. Er hat an mir gerochen und mir eine Serviette gegeben."]
            },
            {
                t: "Kevin schrubben lassen",
                m: 20, l: 5, a: 0, b: 5,
                rep: { "Kevin": -5 },
                r: "Kevin fragt nicht mal, warum da Ketchup ist. Er holt Küchenrolle und fängt an. Das beunruhigt dich mehr als der Ausfall.",
                d: ["Mit Küchenrolle", "CPU 2 ist aus, der Ketchup auf dem Kühler ist hart wie Glas. Kevin hat Küchenrolle geholt und geschrubbt. Er hat nicht gefragt, warum da Ketchup ist. Nach einer Weile sagte er nur: 'Curry wäre besser gewesen.'"]
            },
            {
                t: "Den Ausfall offiziell melden, mit allem",
                m: 15, l: 0, a: 5, b: 10,
                r: "Du schreibst die Störmeldung, Ursache: 'thermisches Ereignis'. Das Wort Ketchup kommt nicht vor, aber die Meldung landet im Verteiler, und der Verteiler stellt Fragen. Wenigstens ist es jetzt ein Vorgang mit Nummer.",
                d: ["Thermisches Ereignis", "Den Ausfall von Rack 3 gemeldet, als 'thermisches Ereignis'. Dass ich {since} Ketchup genommen habe, steht nicht drin. Es hat jetzt eine Nummer. Jemand aus dem Verteiler fragt, warum die Fotos so rot sind."]
            }
        ]
    },
    {
        id: "srv_wlp_4",
        reqStory: "srv_wlp_wait",
        reqStoryAge: 1,
        reqWeekDayMin: 3,
        title: "Ein Paket für die IT",
        text: "Der Empfang ruft durch: ein Päckchen für 'IT / Serverkeller', aufgeweicht vom Regen. Drin liegen drei Tuben Wärmeleitpaste und eine Rechnung mit Express-Zuschlag. Rack 3 rechnet seit der Bestellung im Schongang.",
        opts: [
            {
                t: "Sofort einbauen",
                m: 30, l: -10, a: -15, b: -5,
                loot: "bubble_wrap",
                r: "Kühler ab, alte Reste weg, Paste drauf, Takt hoch. Rack 3 zieht durch wie am ersten Tag, die Lüfter fahren runter statt hoch. Die Tuben steckten in einer Armlänge Luftpolsterfolie — die hebst du auf, für medizinische Zwecke. Du bleibst noch einen Moment stehen und hörst zu. Es klingt nach nichts. Genau richtig.",
                d: ["Es klingt nach nichts", "Die Paste kam, vom Regen aufgeweicht, und ich habe sie gleich eingebaut. Rack 3 ist wieder schnell und leise. Ich stand daneben und habe zugehört. In der anderen Hand hatte ich die Luftpolsterfolie, es hat dann doch einmal geknallt."]
            },
            {
                t: "Erst die Rechnung prüfen, dann einbauen",
                m: 35, l: -10, a: -10, b: -10,
                r: "Der Express-Zuschlag ist teurer als die Paste. Du zeichnest die Rechnung sauber gegen, heftest sie dahin ab, wo die Buchhaltung sie erwartet, und schraubst dann in Ruhe. Zwei Baustellen weniger.",
                d: ["Teurer als die Paste", "Drei Tuben Paste sind da, und der Express-Zuschlag kostet mehr als sie. Ich habe die Rechnung abgezeichnet und an den richtigen Haken gehängt. Danach geschraubt. Frau Elster ist am Haken vorbeigegangen und dann noch einmal zurück."]
            },
            {
                t: "Einbauen und den Rest einlagern",
                m: 35, l: -10, a: -10, b: 0,
                r: "Kühler ab, Paste drauf, Takt hoch — und die zwei übrigen Tuben ins Werkzeugfach, beschriftet und sichtbar. Das alte Post-it wandert in den Papierkorb, ein neues an die Wand: 'IST DA.' Der nächste Notfall findet eine andere Firma vor.",
                d: ["IST DA", "Seit ich {since} Paste bestellt habe, sind wir reich: Zwei Tuben liegen jetzt im Fach, beschriftet. Der alte Zettel 'NACHBESTELLEN!!' ist weg. Am Fach klebt ein neuer: 'IST DA.' Ich habe die Schublade ein paarmal auf- und zugemacht."]
            }
        ]
    },
    {
        id: "srv_ntp_1",
        title: "Die Serveruhr geht vor",
        text: "Beim Blick ins Log stimmt etwas nicht: Die Einträge kommen aus der Zukunft. Vier Minuten. Der Zeitserver, den die Kiste fragt, antwortet seit Wochen nicht mehr, und ohne Taktgeber driftet die Uhr — jeden Tag ein Stück weiter.",
        opts: [
            {
                t: "Neue Zeitquelle eintragen und sauber synchen",
                m: 30, l: -10, a: -5, b: -5,
                r: "Zwei Zeilen Konfiguration, ein Neustart des Dienstes, die Uhr rutscht zurück in die Gegenwart. Im Log klafft jetzt ein vier Minuten langes Loch. Du schreibst einen Kommentar hinein: 'Hier fehlt nichts.'",
                d: ["Hier fehlt nichts", "Der Server schrieb Einträge aus der Zukunft, vier Minuten voraus. Ich habe die Uhr gestellt. Jetzt hat das Protokoll ein Loch. 'Hier fehlt nichts', habe ich hineingeschrieben, das sieht aber erst recht verdächtig aus."]
            },
            {
                t: "Die Uhr einfach von Hand zurückstellen",
                m: 10, l: 5, a: 5, b: 0,
                next: "srv_ntp_drift",
                r: "Vier Minuten zurückgedreht, Problem gelöst. Dass die Uhr ohne Taktgeber weiterdriftet, steht auf einem anderen Blatt. Auf einem aus der Zukunft.",
                d: ["Von Hand zurück", "Die Serveruhr ging vier Minuten vor, und ich habe sie zurückgedreht. Warum sie das tut, weiß ich auch, das steht woanders. Vier Minuten lang war es dann noch einmal genau so spät. Ich habe sie mit einem Keks verbracht."]
            },
            {
                t: "Vier Minuten. Wen juckt's.",
                m: 5, l: 10, a: 0, b: 0,
                next: "srv_ntp_drift",
                r: "Du lebst jetzt vier Minuten in der Zukunft. Ein Vorsprung ist es nicht.",
                d: ["Vier Minuten voraus", "Unser Server lebt vier Minuten in der Zukunft. Ich habe es gelassen. Ich habe nachgesehen, ob dort schon Feierabend ist, es war aber dasselbe, nur etwas früher."]
            }
        ]
    },
    {
        id: "srv_ntp_2",
        reqStory: "srv_ntp_drift",
        reqStoryAge: 2,
        title: "Zwölf Minuten Zukunft",
        text: "Die Uhr geht inzwischen zwölf Minuten vor, und jetzt ist es aufgefallen: Die Zeiterfassung hängt am selben Server. Das halbe Haus hat laut System vor Arbeitsbeginn gestempelt, und Frau Elster hat eine Liste. Chronologisch sortiert. Nach der falschen Uhr.",
        opts: [
            {
                t: "Zeitquelle fixen, Korrektur-Mail ans Haus",
                m: 40, l: -15, a: 5, b: -10,
                rep: { "Frau Elster": 5 },
                r: "Konfiguration, Sync, Rundmail mit Entschuldigung und berichtigter Tabelle. Frau Elster antwortet mit einem einzigen Wort: 'Danke.' Du druckst es nicht aus. Aber fast.",
                d: ["Danke", "Die Uhr ging schon zwölf Minuten vor, und Frau Elster hatte eine Liste, das halbe Haus war angeblich zu früh da. Ich habe alles berichtigt und mich entschuldigt. Sie hat geantwortet: 'Danke.' Ich habe die Mail auf 'ungelesen' gestellt, damit ich sie noch einmal öffnen kann."]
            },
            {
                t: "Die zwölf Minuten stillschweigend zurückdrehen",
                m: 10, l: 5, a: 5, b: 15,
                r: "Die Uhr stimmt wieder, die Stempel-Einträge von heute früh stimmen jetzt doppelt nicht. Irgendwo im Haus vergleicht gerade jemand zwei Listen.",
                d: ["Zwei Listen", "Zwölf Minuten zurückgedreht, still und heimlich, die Uhr lief seit meiner Nachlässigkeit {since} immer weiter weg. Jetzt haben manche heute zweimal angefangen. Holger war nach der einen Liste schon da, bevor er losgefahren ist."]
            },
            {
                t: "Frau Elster die Rohdaten geben",
                m: 15, l: 5, a: -5, b: 0,
                rep: { "Frau Elster": 5 },
                r: "Du schickst ihr die Drift-Tabelle mit einer Zeile Erklärung. Zurück kommt ein Dokument mit Korrekturspalten, Fußnoten und Versionsnummer. Die Zeitquelle trägst du nebenbei nach — die Tabelle war der eigentliche Berg.",
                d: ["Version 1.3", "Frau Elster die Tabelle geschickt, um wie viel die Serveruhr jeden Tag falsch ging. Sie hat sie mir zurückgegeben, mit Fußnoten und Versionsnummer. In Fußnote vier steht mein Name, er ist nicht unterstrichen. Darüber war ich froh."]
            }
        ]
    },
    {
        id: "srv_egon_kabel_1",
        char: "Egon",
        title: "Port 12 ist tot",
        text: "Der Uplink an Port 12 ist weg, und das Patchkabel dazu zerbröselt dir in der Hand. Während du im leeren Kabelkarton wühlst, steht Egon in der Tür. 'Ich hab da noch was. Cat 7, doppelt geschirmt. Vom Vorgänger geerbt.' Er hält es wie eine Reliquie.",
        opts: [
            {
                t: "Das Kabel dankend annehmen",
                loot: "cable",
                m: 10, l: 5, a: 0, b: 0,
                next: "srv_egon_kabel",
                r: "Es riecht nach Kellerjahrzehnten und funktioniert auf Anhieb. 'Ich will es zurück', sagt Egon. Es klingt nicht wie eine Bitte.",
                d: ["Ich will es zurück", "Port 12 war tot, und Egon brachte mir ein Kabel, vom Vorgänger geerbt. Es riecht nach Keller. Es ging sofort. 'Ich will es zurück.' Er hat es noch einmal angefasst, bevor er ging, am Stecker."]
            },
            {
                t: "Ablehnen und selbst crimpen",
                m: 30, l: -10, a: 5, b: -5,
                r: "Aus zwei halbtoten Kabeln wird ein dreivierteltotes. Der dritte Stecker sitzt erst beim fünften Versuch, und die Crimpzange hinterlässt einen Abdruck in deiner Handfläche. Port 12 lebt. Egon geht kopfschüttelnd, die Reliquie unterm Arm.",
                d: ["Beim fünften Versuch", "Aus zwei kaputten Kabeln eins gemacht, für Port 12. Egon hatte mir seins angeboten, doppelt geschirmt. Ich wollte selbst crimpen. In meiner Handfläche steht jetzt spiegelverkehrt der Name der Zange."]
            },
            {
                t: "Erst die Bedingungen klären",
                m: 10, l: -5, a: 5, b: 0,
                loot: "cable",
                next: "srv_egon_kabel",
                r: "'Rückgabe bei Bedarf. Zustand: geerbt.' Egon übergibt das Kabel wie eine Amtskette. Die Bedingungen bleiben unklar, gebunden bist du trotzdem. Mündlich. Vor Zeugen, sagt Egon. Welche Zeugen, sagt er nicht.",
                d: ["Zustand: geerbt", "Egon leiht mir ein Kabel, zu Bedingungen. 'Rückgabe bei Bedarf. Vor Zeugen.' Es war sonst keiner im Serverraum. Er hat trotzdem kurz zur Seite genickt, und ich habe dann auch genickt."]
            }
        ]
    },
    {
        id: "srv_egon_kabel_2",
        char: "Egon",
        reqStory: "srv_egon_kabel",
        reqStoryAge: 1,
        title: "Egon will sein Kabel",
        text: "Egon steht am Rack und sieht auf Port 12, wo sein Kabel hängt. 'Na?', sagt er. Mehr nicht. Er hat Zeit mitgebracht.",
        opts: [
            {
                t: "Das Kabel zurückgeben",
                rem: "cable",
                m: 15, l: 0, a: 5, b: 0,
                rep: { "Egon": 5 },
                r: "Du patchst auf Restbestand um, er wickelt sein Kabel auf wie andere Leute Gartenschlauch. 'Wusste, auf dich ist Verlass.'",
                d: ["Wie ein Gartenschlauch", "Egon wollte sein Kabel wiederhaben, das ich {since} an Port 12 gesteckt habe. Er stand nur da und sagte: 'Na?' Ich habe es ihm gegeben. Er hat es über den Ellbogen gewickelt und dabei bis zwölf gezählt."]
            },
            {
                t: "'Das ist jetzt Infrastruktur.'",
                m: 5, l: 0, a: -5, b: 5,
                rep: { "Egon": -5 },
                r: "Egon nickt langsam. Er sagt nichts weiter. Er wird es auch nicht vergessen.",
                d: ["Das ist jetzt Infrastruktur", "Egons geerbtes Kabel ist jetzt Infrastruktur, habe ich ihm gesagt, als er davorstand. Er hat genickt. Langsam. Seitdem ist an meiner Bürotür die Klinke etwas niedriger, ich kann mich auch täuschen."]
            },
            {
                t: "'Kabel? Welches Kabel?'",
                m: 5, l: 5, a: 0, b: 0,
                rep: { "Egon": -5 },
                r: "Ihr seht beide auf Port 12. Das Kabel trägt ein handbeschriftetes Etikett: EGON.",
                d: ["EGON", "Welches Kabel?, habe ich Egon gefragt. Wir haben beide auf Port 12 gesehen. Er hat es mir {since} geliehen, und daran hängt ein Etikett mit seinem Namen, in Großbuchstaben. Es hat sich gedreht, bis man es gut lesen konnte."]
            }
        ]
    },
    {
        id: "srv_marder_1",
        title: "Es kratzt in der Lüftung",
        text: "Über dem Rack, hinter der Lüftungsverkleidung, kratzt etwas. Nicht elektrisch — Krallen. Es wandert von links nach rechts, macht Pause, kratzt weiter. Die Server surren dazu, als wäre nichts.",
        opts: [
            {
                t: "Gitter abschrauben und nachsehen",
                m: 25, l: -10, a: 5, b: 0,
                r: "Vier Schrauben, eine Staubwolke, kein Tier. Nur ein Gang, der tiefer ins Gebäude führt, und ein paar Spuren im Staub. Du schraubst wieder zu, etwas langsamer als nötig.",
                d: ["Spuren im Staub", "In der Lüftung über dem Rack hat es gekratzt, und ich habe das Gitter abgeschraubt. Kein Tier. Ein Gang, der in das Gebäude führt, mit kleinen Spuren. Eine war größer. Ich habe alle vier Schrauben wieder eingesetzt und dann eine fünfte."]
            },
            {
                t: "Dem Gebäudemanagement melden",
                m: 10, l: 0, a: 0, b: 0,
                next: "srv_marder_meldung",
                r: "Blaschke hört sich das Kratzen durchs Telefon an. 'Marder. Oder Taube. Ich komm die Woche vorbei und bring die Falle mit.' Er klingt fast vorfreudig.",
                d: ["Marder oder Taube", "Es kratzt in der Lüftung, und ich habe Herrn Blaschke angerufen. Er wollte es hören. Ich habe das Telefon hochgehalten. 'Marder. Oder Taube.' Dann waren wir alle drei kurz still."]
            },
            {
                t: "Musik lauter und weiterarbeiten",
                m: 5, l: 10, a: -5, b: 0,
                next: "srv_marder_ignoriert",
                r: "Gegen Krallen helfen Kopfhörer. Das Tier arbeitet weiter, du auch, ihr stört euch nicht.",
                d: ["Mit Kopfhörern", "Über den Servern läuft etwas mit Krallen, von links nach rechts. Ich habe die Musik lauter gemacht. Nach einer halben Stunde habe ich gemerkt, dass wir im selben Takt sind."]
            },
            {
                t: "Einmal mit dem Hammer gegen die Verkleidung",
                req: "hammer",
                m: 5, l: 5, a: -5, b: 0,
                next: "srv_marder_ignoriert",
                r: "Ein satter Blechschlag, dann Stille. Du stellst den Hammer griffbereit ab. Ihr habt jetzt eine Sprache.",
                d: ["Eine Sprache", "Etwas kratzte in der Lüftung, und ich habe mit dem Hammer gegen das Blech geschlagen. Still. Dann kam ein einzelnes Klopfen zurück. Ich habe den Hammer in Reichweite gelegt, und er vermutlich auch."]
            }
        ]
    },
    {
        id: "srv_marder_2",
        reqStory: "srv_marder_ignoriert",
        reqStoryAge: 1,
        title: "Aus dem Gitter rieselt es",
        text: "Aus dem Lüftungsgitter über dem Rack rieselt Feines: Staub, Dämmwolle, etwas Stroh. Auf dem Gehäuse liegt ein kleiner Haufen, ordentlich, fast dekorativ. Da oben richtet sich jemand ein.",
        opts: [
            {
                t: "Rack abdecken und das Gitter abdichten",
                m: 25, l: -5, a: 5, b: 0,
                r: "Folie übers Rack, das Gitter mit Pappe verkeilt. Von oben kommt empörtes Kratzen, dann Stille. Die Stille ist schlimmer.",
                d: ["Empörtes Kratzen", "Aus der Lüftung rieselt Stroh auf das Rack, da baut sich jemand etwas. Ich habe das Gitter mit Pappe zugemacht. Oben wurde geschimpft. Dann kam gar nichts mehr, und ich habe die Pappe die ganze Zeit angesehen."]
            },
            {
                t: "Wegpusten und weitermachen",
                m: 5, l: 10, a: 0, b: 5,
                r: "Beim nächsten Vorbeigehen liegt der Haufen wieder da. Etwas größer. Mit einer Büroklammer drin, die du kennst.",
                d: ["Die Büroklammer", "Ein Häufchen Stroh lag auf dem Rack, und ich habe es weggepustet. Eine halbe Stunde später lag wieder eins da. Darin steckte eine Büroklammer. Es ist meine, ich verbiege sie immer so."]
            },
            {
                t: "Einen Keks aufs Rack legen. Diplomatie.",
                m: 5, l: 5, a: -5, b: 0,
                r: "Wenn da oben jemand wohnt, soll er wenigstens wissen, dass man zivilisiert ist. Der Keks ist beim nächsten Vorbeigehen weg. Der Haufen ist größer. Ihr habt jetzt Handelsbeziehungen.",
                d: ["Handelsbeziehungen", "Der Unbekannte in der Lüftung hat Stroh auf das Rack geworfen, und ich habe ihm einen Keks hingelegt. Der Keks ist weg. Es lag dann eine Schraube da. Ich habe sie genommen, sie passt genau."]
            }
        ]
    },
    {
        id: "srv_marder_3",
        reqStory: "srv_marder_ignoriert",
        reqStoryAge: 2,
        title: "Die Abluft steht",
        text: "Der Abluft-Ventilator in der Lüftung dreht nicht mehr. Durchs Gitter siehst du, warum: Um die Achse ist Nistmaterial gewickelt, fest und fachmännisch. Im Serverraum riecht es nach warmem Staub und ein bisschen nach Zoo.",
        opts: [
            {
                t: "Gitter ab, Nest raus, Ventilator freilegen",
                m: 45, l: -15, a: 15, b: 5,
                r: "Handschuhe, Leiter, eine halbe Mülltüte Nistmaterial. Das Tier ist nicht da, nur sein Werk. Beim letzten Griff findest du einen Kugelschreiber. Deinen.",
                d: ["Mein Kugelschreiber", "Um den Lüfter war ein Nest gewickelt, von dem, was dort {since} gekratzt hat. Eine halbe Mülltüte. Ganz zuletzt habe ich einen Kugelschreiber herausgezogen, es war meiner. Er war angespitzt."]
            },
            {
                t: "Blaschke anrufen, jetzt offiziell",
                m: 15, l: 5, a: 5, b: 5,
                next: "srv_marder_meldung",
                r: "'JETZT ist es ein Marder', sagt Blaschke. 'Vorher war es günstiger.' Er kommt trotzdem.",
                d: ["JETZT ist es ein Marder", "Der Abluftventilator steht still, da ist ein Nest drin. Ich habe Blaschke angerufen. 'JETZT ist es ein Marder. Vorher war es günstiger.' Er kommt und bringt etwas mit, er hat nicht gesagt, was."]
            },
            {
                t: "Fenster auf, Tür zu, auf Auszug hoffen",
                m: 5, l: 10, a: 0, b: 5,
                r: "Frische Luft für alle Beteiligten. Das Tier bleibt, der Geruch verteilt sich großzügiger im Stockwerk, und irgendwo niest jemand demonstrativ. Der Plan hat Schwächen, dafür kostet er nichts. Noch nicht.",
                d: ["Jemand niest", "Das Tier aus der Lüftung hat den Ventilator zugebaut, und ich habe das Fenster aufgemacht, damit es auszieht. Es bleibt. Im ganzen Stockwerk riecht es nach Zoo. Einer hat laut geniest und dabei zu mir gesehen, durch zwei Glastüren."]
            }
        ]
    },
    {
        id: "srv_marder_4",
        reqStory: "srv_marder_meldung",
        reqStoryAge: 1,
        reqWeekDayMin: 4,
        title: "Blaschke bringt die Falle",
        text: "Herr Blaschke vom Gebäudemanagement steht mit einer Lebendfalle und einem halben Zwieback im Serverraum und sieht zum Lüftungsgitter hoch wie ein Angler aufs Wasser. 'Marder', sagt er. 'Hört man am Rhythmus.'",
        opts: [
            {
                t: "Zusehen, wie ein Profi arbeitet",
                m: 15, l: 0, a: -10, b: 0,
                r: "Falle in die Lüftung, Zwieback rein, Gitter zu. 'Der geht heute Abend rein, die sind neugierig.' Beim Rausgehen klopft Blaschke zweimal an die Verkleidung. Es klopft nicht zurück.",
                d: ["Man hört es am Rhythmus", "Herr Blaschke hat eine Falle in die Lüftung gestellt, mit einem halben Zwieback. Er sah hinauf wie ein Angler. Dann hat er zweimal geklopft und gewartet. Er hat mir den Finger auf den Mund gelegt, seinen, auf meinen."]
            },
            {
                t: "Fragen, ob das öfter vorkommt",
                m: 10, l: 0, a: -10, b: 0,
                r: "'Dritter dieses Jahr. Die kommen über die Tiefgarage.' Er sagt es wie eine Wetterlage. Du nimmst dir vor, das Auto woanders zu parken.",
                d: ["Über die Tiefgarage", "Das ist der dritte Marder in diesem Jahr, sagt Blaschke, sie kommen über die Tiefgarage. Er hat die Falle für unseren aufgestellt. Ich habe danach mein Auto umgeparkt. Auf der Motorhaube waren schon Pfoten."]
            },
            {
                t: "Sich das Fallenstellen erklären lassen",
                m: 15, l: -5, a: -10, b: 0,
                r: "Blaschke erklärt in vier Sätzen Köderwahl, Windrichtung und warum der Zwieback halbiert ist. Nebenbei erfährst du mehr über dieses Gebäude als aus vier Jahren Intranet. Du merkst dir alles. Man weiß ja nie, wer als Nächstes einzieht.",
                d: ["Warum der Zwieback halbiert ist", "Blaschke hat mir erklärt, wie man einen Marder fängt, weil ich ihn {since} gerufen habe. Köder, Windrichtung, und der Zwieback muss halb sein. Ein ganzer wirkt verzweifelt. Die andere Hälfte hat er selbst gegessen."]
            }
        ]
    },
    {
        id: "srv_nachtjob_1",
        title: "Der Nachtjob hängt",
        text: "Das Backup von letzter Nacht steht bei 61 Prozent und bewegt sich nicht. Das Zielverzeichnis meldet sich nicht ab, der Job sich nicht an. Ein Neustart läuft vier Stunden mit — ein Abbruch heißt: Für diesen Stand gibt es keine Sicherung.",
        opts: [
            {
                t: "Neu starten und mitlaufen lassen",
                m: 40, l: -10, a: 5, b: -5,
                r: "Der Job frisst sich langsam durch die Freigaben. Du arbeitest nebenher und siehst alle paar Minuten nach, wie man nach einem Kuchen sieht.",
                d: ["Wie nach einem Kuchen", "Das Backup hing bei 61 Prozent, und ich habe es neu gestartet. Vier Stunden. Alle paar Minuten habe ich nachgesehen, ob es aufgeht. Bei neunzig habe ich gerochen, dass jemand in der Teeküche wirklich einen backt."]
            },
            {
                t: "Energydrink köpfen und dranbleiben",
                rem: "energy",
                m: 20, l: -15, a: 5, b: -5,
                r: "Der Job läuft, du läufst mit. Ab der Hälfte zittert dein linkes Augenlid im Takt der Fortschrittsanzeige. Der Balken wird voll. Du hast jede Sekunde gesehen.",
                d: ["Jede Sekunde gesehen", "Einen Energydrink geöffnet und dem Backup beim Laufen zugesehen, es war nachts hängen geblieben. Mein linkes Augenlid zuckte im Takt vom Balken. Dann war er voll. Das Lid hat noch zwei Prozent weitergemacht."]
            },
            {
                t: "Abbrechen. Heute Nacht läuft ja wieder einer.",
                m: 5, l: 10, a: 0, b: 0,
                next: "srv_nachtjob_skip",
                r: "Job gekillt, Konsole zu. Ein Tag ohne Sicherung ist wie ein Tag ohne Netz. Du merkst selbst, dass der Satz hinkt.",
                d: ["Ein Tag ohne Netz", "Das Backup von letzter Nacht abgebrochen, bei 61 Prozent. Heute Nacht läuft ja wieder eins. Ein Tag ohne Sicherung ist wie ein Tag ohne Netz, habe ich zu Kevin gesagt. Er sagte: 'Also schlimm?'"]
            }
        ]
    },
    {
        id: "srv_nachtjob_2",
        char: "Gabi",
        reqStory: "srv_nachtjob_skip",
        reqStoryAge: 1,
        title: "Gabi braucht eine Datei",
        text: "Gabi steht in der Tür, ausnahmsweise ohne zu klopfen. 'Ich hab gestern Nachmittag die Kalkulation überschrieben. Die alte Version — die ist doch in der Sicherung?' Sie sieht dich an, wie man jemanden ansieht, der Sicherungen macht.",
        opts: [
            {
                t: "Die Wahrheit sagen",
                m: 10, l: 0, a: 5, b: 10,
                rep: { "Gabi": -5 },
                r: "Gabi sagt eine Weile nichts. 'Und wofür haben wir dann...' Sie spricht den Satz nicht zu Ende, und du bist dankbar dafür. Auf dem Rückweg zu ihrem Büro macht sie einen Umweg über die Teeküche. Die mit den Ohren.",
                d: ["Und wofür haben wir dann", "Gabi hat ihre Kalkulation überschrieben und brauchte die alte, aus der Sicherung, die ich {since} abgebrochen habe. Ich habe es ihr gesagt. Sie hat einen Satz angefangen und nicht beendet. Sie ging dann in die Teeküche, da waren sechs Leute."]
            },
            {
                t: "In den Schattenkopien wühlen",
                m: 35, l: -10, a: 5, b: -5,
                rep: { "Gabi": 5 },
                loot: "chocolate",
                r: "Vorgängerversion, 14:52 Uhr. Du stellst sie her, ohne zu erklären, wie knapp es war. Gabi legt dir wortlos Schokolade auf den Tisch.",
                d: ["Eine Vorgängerversion", "In den Schattenkopien gewühlt, weil es für Gabis Datei kein Backup gibt. Ganz unten war noch eine, vom Nachmittag. Sie hat mir Schokolade auf den Tisch gelegt. Ich habe nichts gesagt und die Schokolade erst einmal nur angesehen."]
            },
            {
                t: "'Zufällig hab ich da was auf einem Stick.'",
                rem: "usb_stick",
                m: 10, l: 0, a: -5, b: 0,
                rep: { "Gabi": 5 },
                r: "Ein älterer Stand, aber besser als keiner. Gabi nimmt den Stick wie einen Lottogewinn. Du siehst ihn nie wieder.",
                d: ["Ein älterer Stand", "Gabi suchte ihre alte Kalkulation, und ich hatte zufällig etwas auf einem Stick. Sie hat ihn mit beiden Händen genommen. Darauf sind auch meine Steuer und ein Lied, das ich selbst eingesungen habe. Den Stick sehe ich nie wieder."]
            }
        ]
    },

    /* Item discovery (v5.0), see the note in data_sidequests.js: the loot is
       in the opener so day mode can reach it, the aged part only adds
       consequence. Frau Sonntag returns from the coffee pool - the building
       remembers, but the scene stands on its own for anyone who missed her. */
    {
        id: "srv_puppe_1",
        title: "Speicheraufrüstung Buchhaltung",
        text: "Der Rechner der Buchhaltung bekommt zwei Riegel Arbeitsspeicher. Routine: Seitenteil ab, erden, einbauen. Nur hängt im Gehäuse, mit drei Kabelbindern am Laufwerkskäfig befestigt, eine kleine Stoffpuppe. Nadelstreifen mit Kugelschreiber aufgemalt, ein Krawattenknoten aus Zwirn, das Gesicht sorgfältig gestickt. Die Ähnlichkeit ist nicht zu leugnen.",
        opts: [
            {
                t: "Kabelbinder durchtrennen und die Puppe einstecken",
                m: 20, l: -5, a: -5, b: 0,
                loot: "voodoo_doll",
                next: "srv_puppe_genommen",
                r: "Der Speicher ist in vier Minuten drin, die Puppe braucht zwei. Sie ist erstaunlich gut gearbeitet, das Mauspad-Material an den Kanten sauber versäubert. Jemand in diesem Haus hat Zeit, Talent und ein sehr klares Feindbild.",
                d: ["Nadelstreifen aus Kugelschreiber", "In einem Rechner der Buchhaltung hing eine kleine Puppe, mit Kabelbindern festgemacht, im Nadelstreifenanzug. Ich weiß, wer das ist. Ich habe sie mitgenommen. In der Jacke drückt sie mir gegen die Rippen, sie hat sehr spitze Schuhe."]
            },
            {
                t: "Speicher einbauen, Puppe hängen lassen",
                m: 15, l: -10, a: 0, b: 0,
                r: "Du arbeitest um sie herum wie ein Elektriker um eine Hausspinne. Beim Zuschrauben nickst du ihr zu. Man weiß ja nie, welche Systeme hier wirklich laufen.",
                d: ["Wie um eine Hausspinne", "Dem Rechner der Buchhaltung zwei Riegel Speicher eingebaut, um eine Stoffpuppe herum. Sie sieht jemandem ähnlich. Ich habe sie hängen lassen und ihr zugenickt. Als das Blech zu war, kam es mir unhöflich vor."]
            },
            {
                t: "Ein Foto machen. Nur für dich.",
                m: 10, l: 0, a: -10, b: 5,
                r: "Du machst drei Aufnahmen, eine davon im Detail. Später am Schreibtisch siehst du sie dir noch einmal an und findest den Nadelstreifen wirklich gut getroffen. Das Bild wirst du niemandem zeigen, aber du wirst wissen, dass du es hast.",
                d: ["Drei Aufnahmen", "Im Gehäuse vom Buchhaltungsrechner hängt eine Stoffpuppe mit Krawatte, sehr gut getroffen. Ich habe sie fotografiert, dreimal. Als Dr. Wichtig später im Flur stand, stand er genau so da."]
            },
            {
                t: "Den Fund melden, wie es die Vorschrift verlangt",
                m: 25, l: -5, a: 5, b: 10,
                r: "Du meldest 'einen unbekannten Gegenstand im Gehäuse eines Firmenrechners'. Die Rückfrage kommt binnen einer Stunde und will wissen, ob der Gegenstand jemanden darstelle. Du schreibst 'nicht eindeutig' und weißt beim Absenden, dass das gelogen ist.",
                d: ["Nicht eindeutig", "Einen unbekannten Gegenstand in einem Firmenrechner gemeldet, eine kleine Puppe im Anzug. Ob sie jemanden darstellt, wollte man wissen. 'Nicht eindeutig.' Sie wollen jetzt ein Bild. Ich überlege, von welcher Seite sie am wenigsten aussieht wie er."]
            }
        ]
    },
    {
        id: "srv_puppe_2",
        char: "Dr. Wichtig",
        reqStory: "srv_puppe_genommen",
        reqStoryAge: 1,
        title: "Rückenbeschwerden",
        text: "Dr. Wichtig steht im Türrahmen und hält sich die Seite. 'Sagen Sie', beginnt er, und es klingt ungewohnt beiläufig, 'diese Rechner in der Buchhaltung — die stehen doch alle auf demselben Stromkreis?' Er verzieht kurz das Gesicht. 'Seit gestern zieht es bei mir im Rücken. Ich frage nur.'",
        opts: [
            {
                t: "'Stromkreise verursachen keine Rückenschmerzen.'",
                m: 10, l: 0, a: -5, b: 0,
                r: "'Das sagen Sie so.' Er richtet sich auf, hält kurz inne und geht dann sehr aufrecht den Flur hinunter. In deiner Tasche liegt etwas, das ungefähr die Größe seiner Hand hat.",
                d: ["Das sagen Sie so", "Dr. Wichtig hat Rücken und fragte nach den Stromkreisen in der Buchhaltung. In meiner Tasche steckte die Puppe, die ich {since} gefunden habe. Stromkreise machen keine Rückenschmerzen, habe ich gesagt. Dabei habe ich die Hand aus der Tasche genommen, ganz vorsichtig."]
            },
            {
                t: "Anbieten, die Elektrik durchzumessen",
                m: 30, l: -10, a: 0, b: -10,
                r: "Du misst zwei Stunden lang Steckdosen, an denen nichts ist, und legst ihm ein Protokoll auf den Tisch. Er studiert es lange und wirkt danach spürbar erleichtert. Der Rücken, sagt er, sei auch schon besser.",
                d: ["Zwei Stunden Steckdosen", "Für den Rücken von Dr. Wichtig alle Steckdosen in der Buchhaltung gemessen. Nichts. Er hat das Protokoll zweimal gelesen und sich aufgerichtet. Die Puppe habe ich inzwischen auf ein Kissen gelegt."]
            },
            {
                t: "'Vielleicht der Bürostuhl. Die sind alle von 2011.'",
                m: 10, l: 0, a: -5, b: -5,
                rep: { "Dr. Wichtig": 5 },
                r: "Er nimmt den Gedanken sofort an, als hätte er auf eine Erklärung gewartet, die keine Nadel enthält. Am Nachmittag geht eine Anfrage an den Einkauf: ergonomische Bestuhlung, Priorität hoch. Die halbe Etage wird dir danken, ohne je zu erfahren, wofür.",
                d: ["Von 2011", "Dr. Wichtig zieht es im Rücken, und ich habe es auf die Stühle geschoben. In der Jacke hatte ich die kleine Puppe, sie lag etwas verdreht. Er bestellt nun neue Stühle für alle. Ich habe sie gerade gebogen, da hat er 'ah' gesagt."]
            }
        ]
    },

/* -------------------------------------------------------------------------
   Bossfight aftermaths (v5.1). Until now not one of the thirty fights had a
   consequence: yesterday's server fire had never happened by this morning.
   data_bossfights sets the flags, the next morning lives here. reqStoryAge: 1
   makes them arrive a day later, so they never fire in day mode - which is
   correct, because there is no yesterday there.
   ------------------------------------------------------------------------- */
{
    id: "srv_nach_brand",
    reqStory: "path_boss_fire_geloescht",
    reqStoryAge: 1,
    title: "Der Geruch bleibt",
    text: "Der Serverraum riecht immer noch nach dem Kondensator, und er wird es eine Woche lang tun. Auf dem leeren Platz im Rack klebt der Ruß in einem sauberen Rechteck. Egon steht daneben mit einem Formular: Brandmelder-Prüfprotokoll, ausgelöst am Vortag, Ursache anzugeben.",
    opts: [
        { t: "Ursache eintragen: Bauteilversagen", m: 10, l: -5, a: 0, b: -5,
          r: "Du trägst es korrekt ein. Egon liest mit, nickt und trägt darunter ein zweites Feld nach, dessen Existenz dir neu ist. Das Protokoll geht an die Versicherung, und du bist darin nur ein Name in einer Zeile.",
          d: ["Ein sauberes Rechteck", "Im Serverraum riecht es noch nach dem Brand, und Egon kam mit dem Prüfprotokoll. 'Bauteilversagen', habe ich eingetragen. Er hat unten noch ein Feld aufgeklappt. Dort steht: 'Haben Sie es kommen sehen? ja / nein / vielleicht'."] },
        { t: "Ihn das Formular ausfüllen lassen", m: 5, l: 10, a: 0, b: 0,
          r: "Egon füllt es aus, in Druckbuchstaben, und trägt als Ursache 'Materialermüdung' ein. Beim Unterschreiben sagt er, das habe er schon dreimal geschrieben, immer für dasselbe Rack.",
          d: ["Zum vierten Mal", "Egon hat das Protokoll zu dem Kondensator ausgefüllt, der {since} gebrannt hat. In Druckbuchstaben: 'Materialermüdung'. Das hat er schon dreimal geschrieben, immer für dieses Rack. Er musste das Datum gar nicht nachsehen, nur ändern."] },
        { t: "Nachsehen, warum der Kondensator geplatzt ist", m: 25, l: -10, a: 5, b: 5,
          r: "Das Netzteil ist von 2009 und hat drei baugleiche Geschwister im selben Rack. Du schreibst die Seriennummern auf. Es ist die Art Zettel, die man in einem halben Jahr wiederfindet und dann froh ist.",
          d: ["Drei Geschwister", "Nachgesehen, warum es gebrannt hat. Das Netzteil ist von 2009, und drei gleiche stecken noch im selben Rack. Ich habe die Nummern auf einen Zettel geschrieben. Den Zettel habe ich an das vierte geklebt, es war warm."] }
    ]
},
{
    id: "srv_nach_kois",
    reqStory: "path_boss_kois",
    reqStoryAge: 1,
    title: "Die Kois im Besprechungsraum",
    text: "Die Kois schwimmen seit gestern in einer Regentonne im Besprechungsraum Kreativ 2. Der Chef hat zweimal nach ihnen gesehen und einmal nach dir gefragt. Das Aquarium im Büro ist leer, der Riss quer über die Frontscheibe geklebt, und niemand weiß, wer die Tiere zurückbringt.",
    opts: [
        { t: "Beim Fachbetrieb anrufen und einen Termin holen", m: 20, l: -5, a: 0, b: -5,
          r: "Der Fachbetrieb kommt in zwei Wochen und will vorher Fotos. Der Chef findet zwei Wochen lang. Die Kois finden es offenbar in Ordnung; sie fressen mehr als vorher.",
          d: ["Vorher Fotos", "Die Kois vom Chef schwimmen in einer Regentonne im Besprechungsraum. Der Fachbetrieb kommt in zwei Wochen und will Fotos. Ich habe eine halbe Stunde lang versucht, dass sie herschauen. Einer hat ein gutes Profil."] },
        { t: "Nichts tun. Es sind Fische, keine Server.", m: 5, l: 10, a: 5, b: 5,
          r: "Du tust nichts, und es passiert auch nichts. Nach vier Tagen steht die Regentonne immer noch dort, und jemand hat einen Zettel danebengeklebt: 'Bitte nicht füttern, ist geregelt.' Es ist nicht geregelt.",
          d: ["Bitte nicht füttern", "Im Kreativ 2 steht die Regentonne mit den Kois, die {since} umziehen mussten. Ich habe nichts getan. Später hing ein Zettel daran: 'ist geregelt'. Die Schrift kenne ich nicht. Eine Decke liegt auch schon darüber."] },
        { t: "Gabi fragen, wer im Haus Fische hat", m: 15, l: -5, a: -5, b: 0,
          rep: { "Gabi": 5 },
          r: "Gabi kennt jemanden aus der Buchhaltung mit einem Teich. Nachmittags stehen zwei Leute mit Eimern im Besprechungsraum, und abends ist die Regentonne leer. Der Chef erfährt es aus einer Rundmail, die Gabi geschrieben hat.",
          d: ["Zwei Leute mit Eimern", "Gabi kennt jemanden mit einem Teich, und jetzt sind die Kois dort. Zwei Leute, vier Eimer. Der Chef hat es aus ihrer Rundmail erfahren. Er hat allen geantwortet, nur ein Wort, es war der Name von einem der Fische."] }
    ]
},
{
    id: "srv_nach_lte",
    reqStory: "path_boss_lte",
    reqStoryAge: 1,
    title: "Die Rechnung für den Notfall",
    text: "Der LTE-Router hat das Haus einen Tag lang am Netz gehalten. Jetzt liegt die Verbrauchsübersicht vor: das Datenvolumen eines Quartals an einem Nachmittag. Frau Elster hat sie ausgedruckt und mit einem gelben Klebezettel versehen, auf dem nur ein Fragezeichen steht.",
    opts: [
        { t: "Den Ausfall danebenlegen und beides zusammen einreichen", m: 20, l: -5, a: 0, b: -5,
          rep: { "Frau Elster": 5 },
          r: "Du legst die Ausfallzeit daneben, in Stunden und in Gehältern. Frau Elster rechnet nach, streicht das Fragezeichen durch und schreibt 'nachvollziehbar' darüber. Der Zettel bleibt an der Rechnung kleben, und das ist gut so.",
          d: ["Nachvollziehbar", "Frau Elster hat mir die Rechnung vom LTE-Router hingelegt, mit einem Fragezeichen. Ein Quartal Daten an einem Nachmittag. Ich habe die Ausfallzeit danebengelegt, in Gehältern. Sie hat das Fragezeichen durchgestrichen, mit Lineal."] },
        { t: "Die Rechnung erst mal liegen lassen", m: 5, l: 10, a: 5, b: 5,
          r: "Du legst sie in den Stapel. Am Freitag liegt sie obenauf, mit einem zweiten Zettel darüber, auf dem zwei Fragezeichen stehen.",
          d: ["Zwei Fragezeichen", "Die Verbrauchsübersicht von dem Nachmittag mit dem LTE-Router lag auf meinem Tisch, mit einem Fragezeichen. Ich habe sie in den Stapel getan, nach unten. Als ich vom Kaffee kam, lag sie oben. Es sind jetzt zwei."] },
        { t: "Egon fragen, wie lange die Glasfaser braucht", m: 15, l: -5, a: -5, b: 0,
          r: "Egon sagt: 'Drei Wochen, wenn sie wollen.' Auf die Rückfrage, ob sie wollen, sagt er nichts und geht zum Bagger zurück. Der steht immer noch im Hof, mit Absperrband.",
          d: ["Wenn sie wollen", "Egon gefragt, wann wir wieder Glasfaser haben, der LTE-Router ist teuer. 'Drei Wochen, wenn sie wollen.' Ob sie wollen? Er ging zurück zum Bagger, der steht noch im Hof. Er hat sich hineingesetzt und das Fenster hochgekurbelt."] }
    ]
},
{
    id: "srv_nach_rollback",
    reqStory: "path_boss_rollback",
    reqStoryAge: 1,
    title: "Kevin hat nicht geschlafen",
    text: "Kevin steht schon vor dir am Rechner, was noch nie vorgekommen ist. Er hat die Nacht damit verbracht, jeden Schritt aufzuschreiben, der zu dem Löschskript geführt hat. Es sind vier Seiten. Auf der letzten steht, was er beim nächsten Mal anders machen will.",
    opts: [
        { t: "Die vier Seiten durchgehen", m: 25, l: -10, a: -5, b: 0,
          rep: { "Kevin": 10 },
          r: "Ihr geht es zusammen durch. An zwei Stellen liegt er falsch, an einer hat er etwas gefunden, das du selbst nicht gesehen hattest. Am Ende druckt er es aus und hängt es über seinen Schreibtisch, wo es hängen bleibt.",
          d: ["Vier Seiten von Kevin", "Kevin hat die ganze Nacht aufgeschrieben, wie es zu dem Löschskript kam. Wir sind es durchgegangen. Zweimal irrt er sich, und einmal hat er etwas gesehen, das ich nicht gesehen hatte. Die Seiten hängen jetzt über seinem Tisch, mit vier Reißzwecken pro Blatt."] },
        { t: "Ihm sagen, dass die Sache erledigt ist", m: 5, l: 5, a: 0, b: 0,
          r: "'Ist erledigt.' Er nickt und faltet die vier Seiten zusammen. Später siehst du sie im Papierkorb liegen, und es fühlt sich schlechter an, als es sollte.",
          d: ["Zusammengefaltet", "Kevin war vor mir da, mit vier Seiten über den Fehler, den er {since} gemacht hat. Ist erledigt, habe ich gesagt. Er hat genickt und die Seiten gefaltet. Später lagen sie im Papierkorb. Ich habe sie herausgeholt und nicht gewusst, wohin damit."] },
        { t: "Aus den Seiten eine Anleitung fürs Team machen", m: 30, l: -10, a: 0, b: 10,
          rep: { "Kevin": 5 },
          r: "Ihr macht eine Anleitung daraus, zwei Seiten, mit Kevins Namen oben. Sie hängt drei Tage im Serverraum, bis jemand sie mitnimmt. Ein halbes Jahr später taucht sie in einer Onboarding-Mappe auf, ohne den Namen.",
          d: ["Mit Kevins Namen oben", "Aus Kevins vier Seiten eine Anleitung gemacht, zwei Seiten, sein Name steht oben. Sie hängt im Serverraum. Er ist heute viermal hineingegangen, um etwas zu holen, und kam jedes Mal ohne heraus."] }
    ]
},
{
    id: "srv_nach_wipe",
    reqStory: "path_boss_wipe",
    reqStoryAge: 1,
    title: "Was die Protokolle noch wissen",
    text: "Die Beamten sind ohne Ergebnis abgezogen. Am Morgen fällt dir ein, was du gestern nicht bedacht hast: Der Mining-Rechner ist sauber, aber der Router protokolliert weiter, seit Jahren, in ein Verzeichnis, das niemand je aufgeräumt hat.",
    opts: [
        { t: "Die Protokolle prüfen und behalten", m: 25, l: -10, a: 5, b: 0,
          r: "Du siehst sie durch. Es steht alles drin: Zeitpunkte, Datenmengen, Ziele. Du legst sie an einen Ort, den nur du kennst. Es ist keine schöne Entscheidung, aber es ist eine Entscheidung.",
          d: ["Ein Ort, den nur ich kenne", "Der Router hat alles mitgeschrieben, auch das Schürfen, das die Beamten {since} nicht gefunden haben. Ich habe die Protokolle gelesen und versteckt. Den Ort habe ich mir gemerkt. Aufgeschrieben habe ich, dass ich ihn mir gemerkt habe."] },
        { t: "Auch die Protokolle löschen", m: 15, l: -5, a: 5, b: -10,
          r: "Vier Jahre Verkehrsdaten sind in elf Sekunden weg. Der Router protokolliert ab jetzt wieder von vorn, und ab jetzt bist du derjenige, der etwas zu verbergen hat.",
          d: ["Elf Sekunden", "Vier Jahre Protokolle vom Router gelöscht, damit niemand mehr sieht, was auf dem Mining-Rechner war. Elf Sekunden. Der erste neue Eintrag lautet: 'Protokoll gelöscht', mit Uhrzeit. Mein Name steht auch dabei."] },
        { t: "Kevin sagen, was noch existiert", m: 15, l: -5, a: -5, b: 0,
          rep: { "Kevin": 5 },
          r: "Kevin wird sehr still und fragt, ob das schlimm ist. Du sagst, es sei nicht schlimm, solange niemand danach sucht. Er nickt und mined nie wieder. Zumindest nicht hier.",
          d: ["Er fragt, ob das schlimm ist", "Kevin gesagt, dass der Router noch alles weiß, was er geschürft hat. Er wurde sehr still. Nicht schlimm, solange keiner sucht, habe ich gesagt. Er grüßt seitdem den Router, wenn er vorbeigeht."] }
    ]
},
{
    id: "srv_nach_influencer",
    reqStory: "path_boss_influencer",
    reqStoryAge: 1,
    title: "Das Video ist online",
    text: "Das Video hat über Nacht zweihunderttausend Aufrufe. Man sieht einen Mann, der mit Kabelbindern an einem Rack hängt, und im Bildrand für zwei Sekunden dich. Der Titel lautet: 'IT-Typ rastet aus'. In den Kommentaren wird über dich diskutiert, und die Mehrheit ist auf deiner Seite.",
    opts: [
        { t: "Die Kommentare lesen", m: 20, l: 5, a: -10, b: 0,
          r: "Du liest zwanzig Minuten lang Kommentare von Fremden, die deinen Beruf verstehen. Einer schreibt, er habe dasselbe erlebt, mit einem Praktikanten und einer Notaus-Taste. Es ist der beste Arbeitsmoment der Woche und findet nicht bei der Arbeit statt.",
          d: ["Zwanzig Minuten Fremde", "Das Video mit dem Mann am Rack hat zweihunderttausend Aufrufe, und zwei Sekunden davon bin ich. 'IT-Typ rastet aus'. Ich habe die Kommentare gelesen. Einer hatte dasselbe erlebt, mit einem Praktikanten. Ich habe ihm ein Herz gegeben und es sofort wieder weggenommen."] },
        { t: "Chantal fragen, ob die Firma reagieren muss", m: 15, l: -5, a: 5, b: 5,
          r: "Chantal hat es längst gesehen und bereits einen Entwurf: 'Wir distanzieren uns von den Umständen.' Auf die Frage, welche Umstände gemeint seien, sagt sie, das sei genau der Punkt.",
          d: ["Von den Umständen", "Chantal hat schon einen Text, zu dem Video, das {since} von mir im Umlauf ist: 'Wir distanzieren uns von den Umständen.' Von welchen? Das sei der Punkt. Im Entwurf hieß es erst 'von Herrn M.', das hat sie nur grau gemacht."] },
        { t: "Es ignorieren und arbeiten", m: 5, l: -5, a: 0, b: 0,
          r: "Du arbeitest. Am Nachmittag kommt der Chef vorbei, sagt nichts über das Video und fragt nach etwas anderem. Beim Hinausgehen dreht er sich um: 'Gut gemacht, übrigens.' Dann ist er weg, bevor du antworten kannst.",
          d: ["Gut gemacht, übrigens", "Alle haben das Video gesehen, auf dem der Mann mit Kabelbindern an meinem Rack hängt. Ich habe gearbeitet. Nachmittags kam der Chef, redete über den Drucker und drehte sich in der Tür um. 'Gut gemacht, übrigens.' Ich weiß nicht, ob er den Drucker meinte."] }
    ]
},

/* -------------------------------------------------------------------------
   Two more aftermaths (v5.1, wave 2). The phishing call becomes a three-part
   story because it is worth telling to the end: the call, the pattern, the
   answer. It carries a compendium entry, which only works because the whole
   chain hangs off a single fight - citing several different bossfights would
   make an entry practically unreachable (a specific fight comes up in about
   10% of weeks).
   ------------------------------------------------------------------------- */
{
    id: "srv_nach_update",
    reqStory: "path_boss_update_gestoppt",
    reqStoryAge: 1,
    title: "Warum es zurückkam",
    text: "Der Verteilserver hat das Update von selbst erneut ausgerollt, und du weißt seit gestern nicht, warum. Heute findest du es: eine Wiederholungsregel, angelegt vor drei Jahren, die fehlgeschlagene Verteilungen automatisch erneut versucht. Zurückrollen zählt für sie als Fehlschlag.",
    opts: [
        { t: "Die Regel abschalten und dokumentieren", m: 25, l: -10, a: 0, b: -5,
          r: "Du schaltest sie ab und schreibst zwei Sätze dazu in die Ablage, mit Datum. Es ist eine kleine Änderung, die verhindert, dass irgendwann jemand dasselbe drei Tage lang sucht. Vermutlich du selbst.",
          d: ["Zwei Sätze mit Datum", "Gefunden, warum das Update {since} von allein wiederkam: eine Regel, drei Jahre alt. Ich habe sie abgeschaltet und zwei Sätze dazu geschrieben. Die Regel ist von mir. Es stand kein Satz dabei."] },
        { t: "Die Regel behalten, aber Rollbacks ausnehmen", m: 35, l: -15, a: 5, b: 5,
          r: "Du nimmst Rollbacks aus der Wiederholung aus, ohne die Regel zu verlieren. Es dauert länger und ist die bessere Lösung, weil die Regel für alles andere sinnvoll ist. Bemerken wird das nie jemand.",
          d: ["Außer bei Rollbacks", "Das Update kam immer wieder, weil eine Regel es so wollte. Ich habe ihr eine Ausnahme beigebracht, das war länger, aber sauberer. Dann habe ich es getestet. Sie hat gehorcht. Ich habe 'brav' gesagt, und Kevin hat 'danke' gesagt."] },
        { t: "Es so lassen, jetzt weißt du es ja", m: 5, l: 10, a: 10, b: 5,
          r: "Du rührst es nicht an. Beim nächsten fehlgeschlagenen Update wirst du daran denken, und beim übernächsten vielleicht nicht mehr. In der Ablage steht nichts, und im Kopf hält sich so etwas keine sechs Monate.",
          d: ["Jetzt weiß ich es ja", "Ich weiß jetzt, warum das Update von selbst zurückkommt, es ist eine Wiederholungsregel. Ich habe sie so gelassen. Man muss nur daran denken. Ich habe mir einen Knoten ins Schnürband gemacht, da war schon einer."] }
    ]
},
{
    id: "srv_nach_anruf",
    reqStory: "path_boss_anruf_geprueft",
    reqStoryAge: 1,
    title: "Sie hat weitertelefoniert",
    text: "Gabi erzählt beiläufig, gestern habe eine sehr freundliche Frau aus der Zentrale angerufen und nach der Durchwahl der IT gefragt. Auf Nachfrage stellt sich heraus: Sie hat mindestens vier Leute im Haus erreicht. Zwei davon haben ihr geantwortet, einer hat ihr etwas gesagt.",
    opts: [
        { t: "Aufschreiben, wen sie angerufen hat", m: 25, l: -10, a: 0, b: 0,
          next: "path_boss_anruf_liste",
          rep: { "Gabi": 5 },
          r: "Gabi geht mit dir die Liste durch, aus dem Kopf, in der richtigen Reihenfolge. Vier Namen, drei Abteilungen, ein Muster: Sie hat sich von unten nach oben durchgefragt und bei jedem etwas mehr gewusst als beim vorigen.",
          d: ["Vier Namen", "Die freundliche Frau aus der Zentrale hat {since} vier Leute im Haus angerufen. Gabi weiß alle, in der richtigen Reihenfolge. Pforte, Lager, Vertrieb, ich. Sie konnte sogar nachmachen, wie sie lacht."] },
        { t: "Eine Warnung an alle schreiben", m: 20, l: -5, a: 5, b: 5,
          r: "Du schreibst eine Rundmail: Anrufe von der Zentrale, Rückruf über die interne Liste, keine Zugänge am Telefon. Gelesen wird sie von den Leuten, die es ohnehin wissen. Aber sie steht im Postfach, und darauf kann man sich später berufen.",
          d: ["Eine Warnung an alle", "Eine Rundmail geschrieben, dass man am Telefon keine Passwörter sagt, auch nicht der netten Frau aus der Zentrale. Holger hat geantwortet, ob das Passwort vom letzten Mal noch gilt. Er hat es dazugeschrieben."] },
        { t: "Es auf sich beruhen lassen", m: 5, l: 10, a: 10, b: 0,
          r: "Du lässt es. Sie hat nichts bekommen, und Aufregung erzeugt nur Fragen. Zwei Wochen später fragt jemand aus dem Vertrieb, ob man einer Frau aus der Zentrale den Fernzugriff geben dürfe. Er fragt zum Glück vorher.",
          d: ["Er fragt zum Glück vorher", "Gabi erzählte von der Frau, die sich hier durchtelefoniert, und ich habe es gelassen. Kurz darauf fragte einer vom Vertrieb, ob er ihr den Fernzugriff geben darf. Sie habe so nett nach seinem Hund gefragt."] }
    ]
},
{
    id: "srv_nach_anruf_2",
    reqStory: "path_boss_anruf_liste",
    reqStoryAge: 1,
    title: "Von unten nach oben",
    text: "Die vier Namen ergeben ein Muster. Bei der Pforte hat sie nach Öffnungszeiten gefragt, im Lager nach dem Namen des Hausmeisters, im Vertrieb nach der Struktur der IT. Jedes Gespräch war harmlos. Zusammen ergibt es eine Landkarte des Hauses, und der letzte Anruf ging an dich.",
    opts: [
        { t: "Die Rekonstruktion Frau Elster geben", m: 30, l: -10, a: 0, b: 5,
          rep: { "Frau Elster": 10 },
          r: "Frau Elster liest die zwei Seiten zweimal und legt sie dann in eine Mappe, die sie beschriftet. 'Das gehört gemeldet', sagt sie, und zwar nicht an den Chef. Zwei Wochen später steht eine Schulung im Kalender, an der alle teilnehmen müssen.",
          d: ["Das gehört gemeldet", "Frau Elster meine zwei Seiten über die freundliche Anruferin gegeben. Sie hat sie zweimal gelesen und in eine Mappe gelegt. 'Das gehört gemeldet.' Auf die Mappe schrieb sie mit rotem Stift einen einzigen Buchstaben. Wofür er steht, hat sie nicht gesagt."] },
        { t: "Sie an die Wand im Serverraum hängen", m: 15, l: -10, a: -5, b: 0,
          r: "Du hängst die Rekonstruktion neben den Racks auf, wo sie außer dir niemand liest. Für dich reicht es: Beim nächsten freundlichen Anruf weißt du, welche Frage die dritte sein wird, und du wirst sie vorher stellen.",
          d: ["Neben den Racks", "Die Frau am Telefon hat sich {since} von der Pforte bis zu mir durchgefragt, und ich habe es aufgemalt, mit Pfeilen. Es hängt im Serverraum. Bei mir endet der letzte Pfeil. Ich habe ihn etwas dicker gemacht."] },
        { t: "Es dabei belassen, sie kommt nicht wieder", m: 5, l: 10, a: 5, b: 0,
          r: "Du legst die Notizen weg. Sie kommt nicht wieder, jedenfalls nicht unter dieser Nummer. Ob sie es bei einer anderen Firma versucht, erfährst du nie, und das ist die Art Frage, die nachts wiederkommt.",
          d: ["Unter dieser Nummer", "Die Notizen über die Anruferin weggelegt. Vier Gespräche, und zusammen kennt sie das Haus besser als der Einkauf. Sie ruft nicht mehr an. Vorhin klingelte es, und jemand hat gelacht, aber es war Gabi."] }
    ]
},
/* The orgone strand (6.3): the fruit bowl is empty, Purchasing has put the
   fruit on an orgone tray. Not the fruit BASKET of sq_obstkorb_*.
   orgone_tray -> hotline, barcodes; orgone_ordered -> parcel a night later;
   orgone_kept / _desk / _invoice -> purchasing / aura / invoice + board;
   orgone_mocked -> callback. */
{
    id: "srv_orgone_purchasing",
    title: "Gesperrte Lieferung",
    reqStory: "orgone_kept",
    text: "Für den neuen Switch fehlen die Netzteile. Laut System liegen sie seit Tagen im Einkauf, freigegeben sind sie nicht. Du rufst an. Herr Aluhut flüstert: 'Herr Müller? Die Kartons haben Strichcodes. Sie wissen, was das heißt. So kann ich die nicht freigeben, nicht mit gutem Gewissen.'",
    opts: [
        {
            t: "Ihm die Konformitätserklärung vorlesen",
            m: 20, l: -5, a: 15, b: 0,
            r: "Du liest ihm CE-Kennzeichnung, Prüfnummer und Herstelleranschrift vor. Er hört geduldig zu. 'Das würde ein Hersteller auch schreiben.'",
            d: ["Das würde er auch schreiben", "Herr Aluhut gibt meine Netzteile nicht frei, die Kartons haben Strichcodes. Ich habe ihm die ganze Konformitätserklärung vorgelesen, mit Adresse. 'Das würde ein Hersteller auch schreiben.' Er hat noch gefragt, wie meine Stimme so ruhig bleibt."]
        },
        {
            t: "Die Netzteile auf den Orgon-Akkumulator legen",
            req: "orgone_accumulator",
            m: 15, l: -5, a: -10, b: -5,
            r: "Du legst die Netzteile im Einkauf auf das Tablett, eins nach dem anderen, und rufst ihn an. Lange Stille. Dann, geflüstert: 'Freigegeben. Endlich jemand, der vorsorgt.'",
            d: ["Freigegeben", "Netzteile einzeln auf ein Tablett gelegt, das Strahlen sammelt, damit Herr Aluhut sie freigibt. Ich habe ihn {since} mit dem Ding allein gelassen. Er schwieg lange. 'Endlich jemand, der vorsorgt.' Meine Hand kribbelt, ich habe wohl darauf gelegen."]
        },
        {
            t: "Die Netzteile ohne Freigabe aus dem Einkauf holen",
            m: 10, l: 0, a: -5, b: 10,
            r: "Du legst auf und holst sie dir selbst aus dem Einkauf. Kurz darauf meldet eine Mail einen 'unautorisierten Strahlungsaustritt im Einkauf', in Kopie an Dr. Wichtig.",
            d: ["Strahlungsaustritt", "Die Netzteile selbst aus dem Einkauf geholt, Herr Aluhut hatte Bedenken wegen der Strichcodes. Jetzt gibt es eine Mail über einen 'unautorisierten Strahlungsaustritt', Dr. Wichtig steht in Kopie. Er hat gefragt, ob das auf der Haut brennt."]
        }
    ]
},
    // story of 8.2 "satz" (no best answer, lint-data 12g)
    {
        id: "srv_satz_2a",
        title: "Nicht für Müller",
        reqStory: "path_satz_eigen",
        due: true,
        text: "Vor Rack 2 steht eine Holzkiste, hüfthoch, die bei deinem letzten Besuch noch nicht da war. Eine Schleifspur führt von der Kellertreppe bis vor deine Füße. Obenauf klebt ein Zettel in Egons Blockschrift: 'NICHT FÜR MÜLLER.' Durch die Latten sieht man etwas Weißes. Es hat eine Nase.",
        opts: [
            {
                t: "Sie als Tritt für die oberste Höheneinheit benutzen",
                m: 10, l: -5, a: 0, b: 0,
                r: "Mit der Kiste unter den Füßen kommst du endlich an das oberste Fach, an das niemand mehr reicht, seit die Leiter ausgezogen ist. Du steckst das Patchkabel fest, das dort seit Monaten wackelt. Unter dir knirscht es einmal, leise und endgültig. Auf dem Deckel bleiben zwei Schuhabdrücke, genau unter dem Aufdruck 'FRAGILE'.",
                d: ["Zwei Schuhabdrücke", "Auf einer Kiste gestanden, die laut Egons Zettel nicht für mich ist, und endlich das Patchkabel ganz oben festgesteckt. Was darin ist, weiß ich nicht. Es hat unter mir einmal geknirscht. Auf dem Deckel sind jetzt meine Sohlen."]
            },
            {
                t: "Die Kiste aufhebeln",
                loot: "bubble_wrap",
                m: 10, l: 5, a: -15, b: 10,
                r: "Zwei Latten geben nach. Unter drei Lagen Luftpolsterfolie steht Dr. Wichtig in Marmor, lebensgroß bis zur Brust, den Blick in der Zukunft und ein Preisschild am Sockel. Die Folie behältst du. Die Latten nagelst du mit dem Griff des Schraubendrehers wieder an, eine sitzt schief. Durch den Spalt sieht er dich jetzt an, egal, wo du stehst.",
                d: ["Der Chef in Marmor", "Im Serverraum stand eine Kiste mit Egons Zettel 'Nicht für Müller'. Ich habe sie aufgehebelt. Darin ist eine Büste von Dr. Wichtig, weiß, mit Preisschild. Eine Latte habe ich schief wieder angenagelt. Durch den Spalt sieht man ein Auge."]
            },
            {
                t: "Die Kiste zu Dr. Wichtig hinauftragen",
                rep: { "Dr. Wichtig": 5 },
                m: 30, l: -10, a: 10, b: -5,
                r: "Der Aufzug nimmt die Kiste nur hochkant. Dr. Wichtig öffnet selbst, sieht erst die Kiste an, dann dich, dann den Flur hinunter. 'Die sollte unten bleiben. Bis zur Enthüllung.' Er überlegt. 'Sie haben nicht hineingesehen', stellt er fest. Du trägst sie wieder hinunter, und er hält dir dabei die Tür auf.",
                d: ["Hinauf und wieder hinunter", "Die Kiste aus dem Serverraum zu Dr. Wichtig getragen, weil 'Nicht für Müller' daraufstand. Sie sollte unten bleiben, bis zur Enthüllung. Ich habe sie wieder hinuntergetragen. Er hat mir die Tür aufgehalten und gefragt, ob sie schwer sei."]
            }
        ]
    },
    // end of story "satz"
    // story of 8.2 "schatten" (no best answer, lint-data 12g)
    {
        id: "srv_schatten_2a",
        title: "Zweihundertelf Fähnchen",
        reqStory: "path_schatten_lehrling",
        due: true,
        text: "Im Serverraum hängt an jedem Kabel ein weißes Fähnchen. Blockschrift, beidseitig, mit Port und Gegenstelle. Möller war hier. Du prüfst drei Stück, dann zehn. Sie stimmen alle. An dem Kabel, das du seit Jahren 'das Graue' nennst, steht, wohin es führt. Du hast es nie gewusst. Auf Rack 1 liegt ein Etikettendrucker, noch warm, daneben ein Zettel: 'Gern geschehen. M.'",
        opts: [
            {
                t: "Die Fähnchen hängen lassen",
                m: 5, l: 10, a: -10, b: 10,
                r: "Du arbeitest in einem Serverraum, in dem man etwas findet. Es ist erholsam und ein wenig demütigend. Später geht Möllers Zwischenbericht an die Geschäftsführung, eine Zeile davon in Kopie an dich: 'Infrastruktur jetzt vollständig dokumentiert. Übergabe an Dritte jederzeit möglich.'",
                d: ["Übergabe jederzeit möglich", "Möller hat jedes Kabel im Serverraum beschriftet, und alle Fähnchen stimmen. Ich habe sie hängen lassen. Das Graue führt zum Drucker im Vertrieb, das weiß ich jetzt. In seinem Bericht steht, eine Übergabe an Dritte sei jederzeit möglich."]
            },
            {
                t: "Alle Fähnchen wieder abknipsen",
                m: 20, l: -10, a: 0, b: 0,
                r: "Zweihundertelf Fähnchen. Du knipst jedes einzeln ab und sammelst sie in einem Eimer. Danach sieht der Raum wieder aus wie deiner. Beim nächsten Kabel, das du suchst, stehst du lange vor Rack 3. Dann holst du ein einzelnes Fähnchen aus dem Eimer, siehst dich um und hängst es wieder hin.",
                d: ["Ein Eimer voll", "Möller hat jedes Kabel im Serverraum beschriftet. Ich habe alle Fähnchen wieder abgeknipst, zweihundertelf, in einen Eimer. Danach suchte ich das Kabel zum Drucker und fand es nicht. Ein einziges Fähnchen hängt jetzt wieder. Ich habe mich dabei umgesehen."]
            },
            {
                t: "Zwei Fähnchen vertauschen",
                rep: { "Markus": -5 },
                m: 5, l: 5, a: -5, b: -10,
                r: "Port 14 und Port 41, mehr braucht es nicht. Als Möller dem Chef den Raum vorführt und zum Beweis ein Kabel zieht, geht im Vertrieb der Drucker aus. Man hört Markus bis in den Keller. Dr. Wichtig sieht erst Möller an, dann dich. Du hebst die Schultern, wie nur einer es kann, der hier alles im Kopf hat.",
                d: ["Port 14 und Port 41", "Möller hat den ganzen Serverraum beschriftet, richtig. Ich habe zwei Fähnchen vertauscht. Bei der Vorführung vor dem Chef zog er ein Kabel, und bei Markus ging der Drucker aus. Ich habe mit den Schultern gezuckt. Welche zwei es waren, weiß ich selbst nicht mehr sicher."]
            }
        ]
    },
    // end of story "schatten"
    // story of 8.2 "kapsel" (no best answer, lint-data 12g)
    {
        id: "srv_kapsel_1",
        title: "Die Zeitkapsel",
        text: "Hinter der Blindblende ganz unten in Rack 3 steckt eine Keksdose. Der Deckel ist rundum verlötet. Darauf steht in Edding: 'Zeitkapsel der EDV. Erst öffnen, wenn das papierlose Büro da ist.' Darunter vier Unterschriften. Eine davon ist die von Egon, mit dem Haken am G, den er heute noch macht. Draußen im Flur zieht der Drucker Papier ein. Er klingt nicht, als wäre es so weit.",
        opts: [
            {
                t: "Einen eigenen Zettel dazuklemmen und sie zurückschieben",
                next: "path_kapsel_dazu",
                m: 5, l: -5, a: -5, b: 0,
                r: "Öffnen kommt nicht in Frage, die Bedingung ist nicht erfüllt. Du schreibst auf die Rückseite eines Lieferscheins: 'Stand heute: Es ist nicht da. Der Drucker lebt. M.' Den Zettel klemmst du unter das Gummiband, die Dose schiebst du zurück hinter die Blende. Die vier Schrauben ziehst du fester an, als sie waren.",
                d: ["Stand heute", "Im Rack steckt eine Zeitkapsel der EDV, zu öffnen, wenn das papierlose Büro da ist. Ich habe sie zugelassen und einen Zettel dazugeklemmt: Es ist nicht da, der Drucker lebt. Dann habe ich die Blende wieder angeschraubt, fester als vorher."]
            },
            {
                t: "Die Dose aufhebeln",
                next: "path_kapsel_offen",
                m: 10, l: 5, a: -10, b: 0,
                r: "Das Lot gibt nach wie altes Kaugummi. Obenauf liegt ein Foto: vier Leute in Pullundern vor einem beigen Schrank, einer davon Egon mit Haaren. Darunter eine Diskette, ein Fünfmarkstück 'für den ersten Kaffee im papierlosen Büro' und vier zugeklebte Umschläge. Auf einem steht: 'An mich. Nicht an euch. E.'",
                d: ["Egon mit Haaren", "Hinter einer Blende im Rack steckte eine verlötete Keksdose, die Zeitkapsel der EDV. Ich habe sie aufgehebelt. Ein Foto, eine Diskette, ein Fünfmarkstück und vier Umschläge. Auf dem Foto hat Egon Haare. Einen der Umschläge hat er an sich selbst adressiert."]
            },
            {
                t: "Sie ungeöffnet zu Dr. Wichtig bringen",
                next: "path_kapsel_chef",
                m: 10, l: 0, a: 5, b: -5,
                r: "Dr. Wichtig hält die Dose ans Ohr und schüttelt sie. 'Müller, das ist Unternehmenskultur zum Anfassen.' Er will sie feierlich öffnen, im Foyer, vor der Belegschaft und einem Fotografen vom Stadtanzeiger. 'Sie stehen neben mir. Falls etwas Technisches darin ist.' Er übt schon das Gesicht, mit dem man einen Deckel abhebt.",
                d: ["Kultur zum Anfassen", "Im Rack lag eine verlötete Keksdose, die Zeitkapsel der EDV. Ich habe sie ungeöffnet zum Chef getragen. Er will sie im Foyer öffnen, feierlich, mit Fotograf. Ich soll danebenstehen, falls etwas Technisches darin ist. Die Dose hat er nicht mehr hergegeben."]
            }
        ]
    },
    {
        id: "srv_kapsel_2c",
        char: "Egon",
        title: "Die zweite Dose",
        reqStory: "path_kapsel_dazu",
        due: true,
        text: "Die Blende in Rack 3 sitzt schief. Jemand war an der Dose. Dein Zettel klemmt noch unter dem Gummiband, aber darunter steht jetzt etwas in Bleistift, in einer Schrift mit Haken am G: 'Wissen wir. Deswegen die Dose.' Hinter dir räuspert sich Egon. Er hält eine zweite Keksdose im Arm, größer, und einen Lötkolben, der schon warm ist. 'Für die nach uns', sagt er. 'Was legst du rein?'",
        opts: [
            {
                t: "'Einen Zettel. Den schreibst du.'",
                rep: { "Egon": 5 },
                m: 10, l: 0, a: -10, b: 0,
                r: "Egon schreibt lange, die Zunge im Mundwinkel, und deckt das Blatt mit dem Unterarm ab. Als er fertig ist, darfst du unterschreiben, aber nicht lesen. Deine Unterschrift steht jetzt unter einem Text, den du nicht kennst, in einer Dose, die keiner öffnen wird. Egon lötet. 'Steht nichts Schlimmes drin', sagt er. 'Nur die Wahrheit.'",
                d: ["Nur die Wahrheit", "Egon will eine zweite Zeitkapsel ins Rack stellen. Den Zettel dafür hat er selbst geschrieben und mit dem Arm abgedeckt. Ich durfte unterschreiben, aber nicht lesen. Es stehe nichts Schlimmes darin, sagt er, nur die Wahrheit. Dann hat er zugelötet."]
            },
            {
                t: "'Nichts. Eine reicht.'",
                rep: { "Egon": -2 },
                m: 10, l: -10, a: 0, b: 0,
                r: "Egon sieht auf die Dose, dann auf dich. 'Eine reicht', wiederholt er. Er zieht den Stecker des Lötkolbens und wickelt das Kabel auf, sehr ordentlich. In das freie Fach baust du den Switch, der seit Wochen auf dem Boden liegt. Beim Hinausgehen stellt Egon dir die leere Dose auf den Schreibtisch. Es sind noch zwei Kekse darin.",
                d: ["Zwei Kekse", "Egon wollte eine zweite Zeitkapsel ins Rack stellen. Eine reicht, habe ich gesagt, und in das freie Fach den Switch gebaut, der seit Wochen am Boden lag. Egon hat den Lötkolben eingepackt und mir die leere Dose hingestellt. Es waren noch zwei Kekse darin."]
            },
            {
                t: "Den Stick mit der Notfall-Doku hineinlegen",
                rem: "usb_stick",
                rep: { "Egon": 10 },
                m: 5, l: -5, a: -5, b: 0,
                r: "'Da ist alles drauf', sagst du. 'Wie der Laden wirklich läuft.' Egon wiegt den Stick in der Hand wie eine Schraube mit falschem Gewinde. 'Und worauf lesen die das?' Du hast keine Antwort. Er legt ihn trotzdem hinein, in ein Stofftaschentuch gewickelt, und lötet zu. Auf den Deckel schreibt er: 'Erst öffnen, wenn der Drucker geht.'",
                d: ["Wenn der Drucker geht", "Egon stand mit einer zweiten Keksdose im Serverraum, für die nach uns. Ich habe den Stick mit der Notfall-Doku hineingelegt. Worauf die das lesen sollen, wollte er wissen. Er hat ihn in ein Taschentuch gewickelt und zugelötet. Auf dem Deckel steht eine neue Bedingung."]
            }
        ]
    },
    // end of story "kapsel"
    // story of 8.2 "chor" (no best answer, lint-data 12g)
    {
        id: "srv_chor_1",
        title: "Die Probe",
        text: "Im Serverraum stehen neun Leute im Halbkreis, mit Mappen. Buchhaltung, Vertrieb, zwei aus dem Einkauf. Frau Sonntag schlägt eine Stimmgabel am Rack an und hält sie ans Ohr. 'Der Betriebschor', flüstert sie, als wäre damit alles gesagt. 'Hier sind es immer achtzehn Grad, und keiner hört uns. Wir proben für die Feier. Es soll eine Überraschung werden.' Hinten, halb verdeckt von Rack 4, steht Egon und sieht dich nicht an.",
        opts: [
            {
                t: "'Euch fehlt ein Bass.'",
                next: "path_chor_bass",
                m: 20, l: 10, a: -10, b: 0,
                r: "Du stellst dich neben Egon. Er rückt einen halben Schritt, mehr Zustimmung gibt es von ihm nicht. Frau Sonntag hebt die Hand, und zwischen den Lüftern entsteht etwas, das man mit gutem Willen 'Die Gedanken sind frei' nennen kann. Die Server brummen das tiefe D dazu. Es ist das erste Mal seit Monaten, dass in diesem Raum etwas stimmt.",
                d: ["Das tiefe D", "Im Serverraum probt heimlich der Betriebschor, wegen der achtzehn Grad. Ich habe mich als Bass neben Egon gestellt. Er ist einen halben Schritt gerückt. Wir haben 'Die Gedanken sind frei' gesungen, und die Server haben das tiefe D gehalten."]
            },
            {
                t: "Sie hinausbitten",
                next: "path_chor_raus",
                rep: { "Egon": -2 },
                m: 5, l: -5, a: 5, b: -5,
                r: "Du sagst 'Brandschutz' und 'Luftfeuchte' und meinst es sogar. Neun Leute klappen ihre Mappen zu. Frau Sonntag steckt die Stimmgabel ein wie ein beschlagnahmtes Messer. Egon geht als Letzter und macht das Licht aus, obwohl du noch drin bist. Durch die Tür hörst du sie im Flur weitersummen, etwas zu hoch.",
                d: ["Brandschutz", "Im Serverraum stand der Betriebschor und probte, neun Leute mit Mappen. Ich habe sie hinausgebeten, wegen Brandschutz und Luftfeuchte. Egon ging als Letzter und hat das Licht ausgemacht. Ich stand noch drin. Im Flur haben sie weitergesummt."]
            },
            {
                t: "'Der Raum kostet.'",
                next: "path_chor_miete",
                m: 5, l: -5, a: -5, b: 0,
                r: "Frau Sonntag nickt, als hätte sie darauf gewartet. In der Buchhaltung kennt man sich mit so etwas aus. Ihr einigt euch auf Naturalien: Der Chor singt die neue Warteschleife für die Hotline ein. Dafür proben sie weiter, zweimal die Woche. Du unterschreibst ein Blatt, auf dem 'Nutzungsüberlassung' steht. Egon liest es über deine Schulter und sagt nichts dazu.",
                d: ["Nutzungsüberlassung", "Der Betriebschor probt im Serverraum. Ich habe Miete verlangt, und Frau Sonntag hat genickt. Sie singen dafür die neue Warteschleife ein. Ich habe eine Nutzungsüberlassung unterschrieben, die sie schon dabeihatte, mit meinem Namen vorgedruckt."]
            }
        ]
    },
    {
        id: "srv_chor_2c",
        title: "Achtundsechzig Prozent",
        reqStory: "path_chor_miete",
        due: true,
        text: "An Rack 2 blinkt ein Sensor, den du für tot gehalten hast. Auf dem Display steht 'HUMIDITY 68% - WARNING'. An der kalten Rückwand läuft ein Tropfen herunter. Neun Menschen haben hier heute geprobt, zweimal die Woche soll das so gehen, und die Klimaanlage bekommt den Atem schon jetzt nicht weg. Auf dem Notenständer vor Rack 4 liegen die Noten der neuen Warteschleife. Sie ist schön geworden. Sie hat sogar einen Kanon.",
        opts: [
            {
                t: "Die Tür während der Proben offen lassen",
                m: 2, l: 5, a: -15, b: 5,
                r: "Mit offener Tür sinkt die Feuchte, und der Kanon zieht durch den Keller bis ins Treppenhaus. Bei der nächsten Probe sitzen Leute auf den Stufen und hören zu, mit Kaffee. Dr. Wichtig kommt dazu, bleibt stehen, schließt die Augen. Dann fragt er dich leise, seit wann der Serverraum eigentlich offen steht und wer hier alles einen Schlüssel hat.",
                d: ["Publikum auf der Treppe", "Der Chor atmet mir den Serverraum feucht, 68 Prozent. Ich lasse bei den Proben jetzt die Tür offen. Auf der Kellertreppe saßen Leute und hörten zu. Der Chef auch, mit geschlossenen Augen. Danach hat er gefragt, wer alles einen Schlüssel hat."]
            },
            {
                t: "Die Nutzungsüberlassung kündigen",
                m: 5, l: -5, a: 5, b: -5,
                r: "Du legst das Blatt auf den Notenständer, durchgestrichen. Zur nächsten Probe stehen neun Leute vor verschlossener Tür. Sie singen den Kanon im Flur zu Ende, bevor sie gehen. Die Warteschleife zieht Frau Sonntag zurück. Die Hotline spielt weiter das Stück, das seit Jahren bei Sekunde vierzig hängt. Der Sensor steht wieder auf Grün.",
                d: ["Sekunde vierzig", "Wegen der Feuchte im Serverraum habe ich dem Chor gekündigt. Sie standen vor der Tür und haben den Kanon im Flur zu Ende gesungen. Die neue Warteschleife bekomme ich nicht. Die alte hängt weiter bei Sekunde vierzig. Der Sensor ist grün."]
            },
            {
                t: "Einen Entfeuchter aufstellen",
rep: { "Egon": 5 },
                m: 20, l: -10, a: 0, b: 0,
                r: "Egon hat einen im Keller, 'vom Wasserschaden damals'. Das Gerät ist so laut wie zwei Server und füllt in einer Probe einen Eimer. Der Chor singt jetzt dagegen an und ist dadurch besser geworden, vor allem im Forte. Den Eimer leerst du. Das steht nicht in der Nutzungsüberlassung, aber es hat sich so ergeben.",
                d: ["Ein Eimer pro Probe", "Der Chor macht den Serverraum feucht. Egon hat mir seinen Entfeuchter vom Wasserschaden geliehen. Das Ding ist so laut, dass sie dagegen ansingen müssen. Im Forte sind sie jetzt gut. Nach jeder Probe trage ich einen Eimer Wasser zum Ausguss."]
            }
        ]
    },
    // end of story "chor"
    // story of 8.2 "mutter" (no best answer, lint-data 12g)
    {
        id: "srv_mutter_2d",
        char: "Kevin",
        title: "Zwei rechts, zwei links",
        reqStory: "path_mutter_kevin",
        due: true,
        text: "Kevin sitzt im Serverraum auf dem Boden vor Rack 2, das Diagnose-Notebook auf den Knien. Auf dem Bildschirm ist eine alte Dame mit Lesebrille, sehr nah und von unten. 'Jetzt die linke Nadel durch die Schlaufe, Kevin. Nicht reißen.' Kevin strickt. Es ist etwas Graues aus Patchkabel, schon zwanzig Zentimeter lang. 'Sie bringt es mir bei', flüstert er. 'Und sie wollte wissen, ob ich ihr WLAN machen kann. Ich hab ihr unseres gegeben.'",
        opts: [
            {
                t: "Kevin das Notebook abnehmen",
                rep: { "Kevin": -5 },
                m: 5, l: -5, a: 0, b: -5,
                r: "'Das Gerät wird gebraucht.' Kevin sagt 'Tschüss, Frau Wichtig' in die Kamera, und sie winkt, bis du den Deckel zuklappst. Er wickelt sein Gestrick sorgfältig auf und steckt es in den Rucksack. Danach arbeitet er, ohne dass man ihn bitten muss, und redet nicht mit dir. So viel hat er an einem Tag noch nie geschafft.",
                d: ["Tschüss, Frau Wichtig", "Kevin saß im Serverraum und ließ sich von der Mutter des Chefs per Video das Stricken beibringen, mit Patchkabel. Ich habe ihm das Notebook abgenommen. Sie hat gewinkt, bis der Deckel zu war. Seitdem arbeitet er und redet nicht mit mir."]
            },
            {
                t: "Sich dazusetzen",
                m: 20, l: 5, a: -20, b: 5,
                r: "Du setzt dich neben Kevin auf den Boden. Frau Wichtig mustert dich über die Brille. 'Sie sind der mit dem Weiterreichen.' Sie lässt dich trotzdem anschlagen, zwei rechts, zwei links, mit einem Patchkabel in Gelb. Nach zwanzig Minuten hast du acht Maschen und einen Krampf im Daumen. Kevin hat einen halben Schal. 'Der Bub kann das', sagt sie. Sie meint nicht dich.",
                d: ["Acht Maschen", "Kevin lernt im Serverraum stricken, per Video, von der Mutter des Chefs. Ich habe mich dazugesetzt und ein gelbes Patchkabel bekommen. Nach zwanzig Minuten hatte ich acht Maschen und einen Krampf. Kevin hat einen halben Schal. 'Der Bub kann das', hat sie gesagt."]
            },
            {
                t: "Das WLAN-Passwort ändern",
                m: 15, l: -15, a: 5, b: -5,
                r: "Du änderst es, während die beiden weiterstricken. Im ganzen Haus fallen die Handys aus dem Netz. Dein Telefon klingelt vierzehnmal, und beim fünfzehnten Mal ist es Frau Wichtig selbst, von Kevins Bildschirm aus, mit erhobenem Zeigefinger. 'Junger Mann. Der Kevin hat mir das im Vertrauen gegeben.' Du buchstabierst ihr das neue. Sie schreibt mit, wiederholt jeden Buchstaben und hat nach der Hälfte schon wieder einen falsch.",
                d: ["Im Vertrauen", "Kevin hat der Mutter des Chefs unser WLAN-Passwort gegeben, während sie ihm per Video das Stricken beibrachte. Ich habe es geändert. Vierzehn Anrufe aus dem Haus, der fünfzehnte von ihr. Ich habe ihr das neue buchstabiert. Beim dritten Buchstaben musste ich von vorn anfangen."]
            }
        ]
    },
    // end of story "mutter"
    // story of 8.2 "tipp" (no best answer, lint-data 12g)
    {
        id: "srv_tipp_2a",
        title: "Platte 3",
        reqStory: "path_tipp_nie",
        due: true,
        text: "An Rack 2 leuchtet etwas, das vorhin nicht geleuchtet hat. Platte 3, gelb. Auf dem Display steht 'DISK 3: PREDICTIVE FAILURE'. Noch nicht kaputt, aber bald. Tauschst du sie jetzt, steht der Server zehn Minuten, und zehn Minuten sind ein Ausfall. Im Umschlag von Markus liegen inzwischen über hundert Euro, und vierzehn Leute warten auf genau das. Tauschst du nicht, läuft er weiter. Vielleicht bis zum Abend.",
        opts: [
            {
                t: "Bis zum Feierabend warten",
                m: 5, l: 10, a: -10, b: 10,
                r: "Du sagst niemandem etwas. Du stellst dir nur einen Stuhl vor Rack 2 und siehst die gelbe LED an wie einen Topf, der nicht überkochen soll. Sie hält. Markus kommt vorbei, 'nur mal schauen', dann Chantal, dann einer aus dem Einkauf mit einem Kaffee für dich, den du nicht annimmst. Die Platte tauschst du heute Nacht, wenn keiner zusieht. Bis dahin atmest du flach.",
                d: ["Ein Stuhl vor Rack 2", "Ich habe gewettet, dass der Server nie ausfällt, und dann meldete Platte 3 einen baldigen Defekt. Ich habe sie nicht getauscht, sondern mich davorgesetzt. Markus und Chantal kamen schauen. Die Platte wechsle ich heute Nacht. Ich habe die LED nicht aus den Augen gelassen."]
            },
            {
                t: "Die Platte sofort tauschen",
                m: 20, l: -15, a: 10, b: -5,
                r: "Zehn Minuten Stillstand, sauber angekündigt. Im Haus wird gejubelt, du hörst es durch die Decke. Gewonnen hat Chantal, mit Herz. Sie holt den Umschlag ab und erklärt, der Server habe 'einfach die Energie gehabt'. Deine fünf Euro sind weg. Die neue Platte läuft. Auf die alte hat jemand mit Edding 'Danke!' geschrieben und sie dir auf den Schreibtisch gelegt.",
                d: ["Danke!", "Ich hatte gewettet, dass der Server nie ausfällt. Dann meldete Platte 3 einen baldigen Defekt, und ich habe sie getauscht. Zehn Minuten Stillstand. Im Haus wurde gejubelt, Chantal hat den Topf gewonnen. Die alte Platte lag später auf meinem Schreibtisch, mit 'Danke!' beschriftet."]
            },
            {
                t: "Die LED mit Panzertape abkleben",
                rem: "tape",
                m: 5, l: 10, a: -15, b: 5,
                r: "Ein Streifen Panzertape, und die Platte ist wieder gesund, jedenfalls von außen. Markus macht seinen Kontrollgang und findet nichts. 'Läuft ja wie ein Uhrwerk', sagt er enttäuscht. Hinter dem Tape blinkt es gelb weiter. Man sieht den Schein am Rand, wenn das Licht aus ist. Du machst das Licht nicht mehr aus.",
                d: ["Hinter dem Tape", "Ich habe gewettet, dass der Server nie ausfällt, und dann leuchtete Platte 3 gelb. Ich habe die LED mit Panzertape abgeklebt. Markus kam nachsehen und fand nichts. Am Rand des Tapes sieht man es blinken, wenn es dunkel ist. Das Licht im Serverraum bleibt jetzt an."]
            }
        ]
    },
    // end of story "tipp"
    // story of 8.2 "angebot" (no best answer, lint-data 12g)
    {
        id: "srv_angebot_2a",
        char: "Kevin",
        title: "Geliehen",
        reqStory: "path_angebot_geh",
        due: true,
        text: "Vor Rack 2 liegt eine Sammlung auf dem Boden, sortiert nach Größe. Drei Mäuse. Ein Switch. Der Etikettendrucker. Dein guter Seitenschneider, vermisst seit dem Sommerfest. An jedem Teil klebt ein Zettel mit einem Datum und dem Wort 'geliehen'. Kevin legt gerade das letzte Stück dazu, den Zweitschlüssel zum Serverraum. 'Damit ich sauber gehe', sagt er. 'Zu Hause hab ich noch mehr. Das meiste ist von dir.'",
        opts: [
            {
                t: "Alles ins Lager einbuchen",
                loot: "cable",
                m: 10, l: 5, a: -5, b: 5,
                r: "Was drei Jahre niemand vermisst hat, vermisst auch jetzt niemand. Du buchst alles als 'Rücklauf' ins Lager. Der Bestand stimmt jetzt auf das Stück genau, weil er aus fremden Sachen besteht. Ein LAN-Kabel steckst du selbst ein, es ist besser als deine. Kevin sieht zu. 'Dann hab ich ja eigentlich was Gutes getan', sagt er. Du widersprichst nicht laut genug.",
                d: ["Rücklauf", "Kevin will zur Konkurrenz und hat vorher alles zurückgebracht, was er sich in drei Jahren geliehen hat. Ich habe es als Rücklauf ins Lager gebucht. Der Bestand stimmt jetzt, mit fremden Sachen. Ein LAN-Kabel habe ich behalten. Meinen Seitenschneider auch."]
            },
            {
                t: "Die Sachen in seinem Namen zurückbringen",
                rep: { "Kevin": 10 },
                m: 25, l: -10, a: 5, b: 0,
                r: "Die Maus von Frau Elster. Das Headset von Gabi. Markus' Ladekabel, dessen Verschwinden er seit dem Frühjahr drei Kollegen vorwirft. Du bringst jedes Teil zurück und sagst jedes Mal denselben Satz: 'Von Kevin, mit Dank.' Frau Elster prüft die Maus gegen ihre Inventarliste. Sie stimmt. Bis du wieder unten bist, hat Kevin im Haus einen Ruf, den er nie hatte. Er gilt als zuverlässig.",
                d: ["Von Kevin, mit Dank", "Kevin hat vor seinem Abschied alles zurückgelegt, was er sich geliehen hatte. Ich habe die Sachen im Haus verteilt, in seinem Namen. Frau Elster hat ihre Maus gegen die Inventarliste geprüft. Markus hat sein Ladekabel wieder und muss sich bei drei Leuten entschuldigen."]
            },
            {
                t: "'Du hast noch gar nicht unterschrieben, oder?'",
                m: 5, l: 0, a: -10, b: 5,
                r: "Kevin erstarrt, den Schlüssel noch in der Hand. Er hat nicht unterschrieben. Er hat nicht einmal geantwortet, er wollte erst aufräumen. Ihr seht gemeinsam auf den Stapel. Dann nimmt er alles wieder an sich, Stück für Stück, in umgekehrter Reihenfolge, zuletzt deinen Seitenschneider. 'Nur bis ich es weiß', sagt er. Den Schlüssel behält er auch.",
                d: ["In umgekehrter Reihenfolge", "Kevin hatte im Serverraum alles zurückgelegt, was er sich je geliehen hat, weil er zur Konkurrenz will. Ich habe gefragt, ob er schon unterschrieben hat. Hat er nicht. Er hat alles wieder eingepackt, auch meinen Seitenschneider und den Zweitschlüssel."]
            }
        ]
    },
    // end of story "angebot"
];
