/**
 * The theme weeks (8.3): everything around their chats. The rules, who comes
 * when and where the auditors look, are engine/themes.js; the chats themselves
 * stand in data_sidequests.js under `theme`.
 *
 * Read on paper only: the company's sheet on the morning screen, and the
 * folder it is put into. None of it is read aloud, so holes ({n}, {cost}) are
 * allowed. `days` is the sheet of each morning, in two tellings, because a
 * theme comes round again; `next` is what became of yesterday's answer.
 *
 * The sheet is the company speaking, politely and past the point.
 */
export const weeks = {
    visit: {
        name: "Hoher Besuch",
        rule: "Alle sind nervös: Der Chef-Radar steigt schneller und fällt schneller.",
        task: "Jeden Tag steht jemand Fremdes am Empfang. Beim ersten Dienstgang vergibst du den Ausweis. Am Freitag fragt der Chef, wer die Zentrale war. Morgens steht hier ein Hinweis.",
        from: "Büro der Geschäftsleitung",
        days: [
            [
                {
                    head: "Die Zentrale kommt",
                    text: "Diese Woche schickt die Zentrale jemanden. Wen, sagt sie nicht. Bisher gingen wir davon aus, dass es keine Zentrale gibt. Das nehmen wir hiermit zurück. Die Besucherausweise druckt die IT, es gibt Gold, Blau und Gelb."
                },
                { head: "Grüßen", text: "Da niemand weiß, wer es ist, sind ab sofort alle Personen im Haus zu grüßen. Auch bekannte." },
                { head: "Teppich", text: "Der rote Teppich liegt jetzt vor allen vier Eingängen. Er ist dadurch sehr kurz geworden." },
                {
                    head: "Pflanzen",
                    text: "Die Zimmerpflanzen wurden über Nacht ausgetauscht. Die neuen sind aus Stoff und müssen nicht motiviert werden."
                },
                { head: "Blumen", text: "Heute gibt sich der Besuch zu erkennen. Die Blumen sind bestellt. Der Empfänger noch nicht." }
            ],
            [
                {
                    head: "Die Zentrale kommt wieder",
                    text: "Die Zentrale schickt noch einmal jemanden. Der letzte Bericht habe Fragen offengelassen, zum Beispiel, was wir herstellen. Die Ausweise druckt wieder die IT. Es sind dieselben drei Farben, sie bedeuten auch diesmal nichts Offizielles."
                },
                {
                    head: "Beschäftigung",
                    text: "Es wird gebeten, ab sofort beschäftigt auszusehen. Wer es bereits ist, macht es bitte etwas lauter."
                },
                { head: "Flure", text: "In den Fluren ist zügig zu gehen. Wer kein Ziel hat, trägt einen Ordner." },
                {
                    head: "Händedruck",
                    text: "Dr. Wichtig übt heute das Händeschütteln. Freiwillige melden sich im dritten Stock und bringen eine zweite Hand mit."
                },
                { head: "Rede", text: "Heute wird begrüßt. Dr. Wichtig hat die Rede fertig. An einer Stelle ist noch ein Name einzusetzen." }
            ]
        ],
        hints: {
            tea: [
                "Die Reisestelle der Zentrale bittet um heißes Wasser. 'Den Rest bringt der Gast mit.'",
                "Eine Rechnung der Zentrale kam aus Versehen zu uns. Position 1: Kamille, 40 Beutel."
            ],
            coffee: [
                "Die Reisestelle der Zentrale wollte wissen, welche Bohnen wir haben. Dann hat sie geseufzt.",
                "Eine Rechnung der Zentrale kam aus Versehen zu uns. Position 1: Filtertüten, Größe 4, 40 Stück."
            ],
            wheels: [
                "Der Fahrdienst der Zentrale meldet, der Kofferraum sei voll gewesen.",
                "Egon hat auf dem frisch gewischten Boden zwei schmale Spuren gefunden, gerade wie Schienen."
            ],
            free: [
                "Der Fahrdienst der Zentrale meldet, der Kofferraum sei leer geblieben.",
                "Egon hat den frisch gewischten Boden untersucht. Schuhe ja, Rollen nein."
            ],
            writes: [
                "In der Zentrale ist der erste Zwischenbericht eingegangen. Er hat neun Seiten, beidseitig.",
                "Am Kiosk gegenüber ist das Schreibpapier ausverkauft."
            ],
            quiet: [
                "Die Zentrale hat keinen Zwischenbericht bekommen und erwartet auch keinen. 'Unser Gast behält so etwas.'",
                "Gabi hat die Papierkörbe im Foyer durchgesehen. Kein Zettel, kein Stift, nicht einmal ein Kassenbon."
            ]
        },
        traits: {
            tea: "trinkt Tee",
            coffee: "trinkt Kaffee",
            wheels: "Rollkoffer",
            free: "kein Gepäck",
            writes: "schreibt alles auf",
            quiet: "schreibt nichts auf"
        },
        answers: { gold: "Gold", blue: "Blau", yellow: "Gelb", none: "ohne Ausweis" },
        cases: {
            thermos: {
                name: "Der Herr mit der Thermoskanne",
                next: {
                    gold: "Am Aufzug klebt seit gestern Abend ein Fahrplan. Er wird eingehalten.",
                    blue: "Die Buchhaltung hat das Fenster im ersten Stock für heute reserviert.",
                    yellow: "Der Hof hat seit gestern zwei Gleise. Geparkt wird auf Gleis 2.",
                    none: "Der Herr mit der Thermoskanne hat sich selbst einen Ausweis gemalt. Er ist schöner als unsere."
                },
                really: "zählt seit seiner Pensionierung Züge und hält unser Foyer für einen Bahnhof. Bisher hat ihm niemand widersprochen.",
                word: {
                    gold: "Der Rundgang war abwechslungsreich, der Aufzug mit keinem Fahrplan vereinbar. Ihr Geschäftsführer spricht auch dann weiter, wenn alle ausgestiegen sind.",
                    blue: "Der Platz am Fenster ist der beste im ganzen Konzern. Er wird ab sofort als eigene Abteilung geführt.",
                    yellow: "Ihr Hof wird seit dieser Woche pünktlich betrieben. Das ist die erste Abteilung des Hauses, über die wir das schreiben können.",
                    none: "Man hat mir keinen Ausweis gegeben. Ich war fünf Tage da. Zählen Sie bitte nach."
                }
            },
            hotel: {
                name: "Die Dame mit dem Rollkoffer",
                next: {
                    gold: "Dr. Wichtig ist bis auf Weiteres im Vorzimmer zu erreichen. Bitte leise klopfen.",
                    blue: "Im Besprechungsraum gibt es Frühstück bis zehn. Danach darf wieder besprochen werden.",
                    yellow: "Wer seine Tasse vermisst: Sie steht im Schrank, nach Größe, Henkel rechts.",
                    none: "Die Dame mit dem Rollkoffer hat sich den Schlüssel selbst vom Brett genommen. Er passt."
                },
                really: "hatte das Hotel 'Zur Zentrale' gebucht. Es wurde vor Jahren abgerissen. Seitdem stehen wir da.",
                word: {
                    gold: "Zimmer geräumig, mit Schreibtisch. Der Herr davor war höflich und hat mir mehrmals etwas erklärt. Vier von fünf Sternen.",
                    blue: "Das Bett war ein Tisch, und zum Frühstück wurde ein Quartal besprochen. Drei Sterne, einer davon für den Bademantel.",
                    yellow: "Man hat mich gebeten, selbst aufzuräumen. In keinem Haus des Konzerns hat man mir je so vertraut. Fünf Sterne.",
                    none: "Kein Empfang, kein Schlüssel, kein Kissen. Trotzdem nur zwei Sterne Abzug, wegen der Ruhe."
                }
            },
            clipboard: {
                name: "Der junge Mann mit dem Klemmbrett",
                next: {
                    gold: "Der junge Mann bittet um ein zweites Klemmbrett. Das erste ist durch die Antwort von Dr. Wichtig belegt.",
                    blue: "Frau Elster lächelt seit gestern. Wir bitten darum, sie nicht darauf anzusprechen.",
                    yellow: "Gestern wurde ein Ticket gelöst, und niemand von uns war es. Die IT wird um Stellungnahme gebeten.",
                    none: "Der junge Mann mit dem Klemmbrett hat stattdessen den Snackautomaten befragt. Das Gespräch sei ergiebig gewesen."
                },
                really: "studiert im ersten Semester Völkerkunde. Seine Hausarbeit heißt 'Rituale ohne Anlass' und hat jetzt 140 Seiten.",
                word: {
                    gold: "Frage 1 hat der Geschäftsführer ausführlich beantwortet. Wir prüfen noch, ob es eine Antwort war.",
                    blue: "Eine Person im Haus weiß, was sie tut. Die Zentrale hält das für ausreichend.",
                    yellow: "Unser Mitarbeiter hat bei Ihnen ein Ticket gelöst. Seitdem fragt er uns, was die Zentrale eigentlich genau macht. Wir hätten gern den alten zurück.",
                    none: "Niemand hat mich hereingelassen, also habe ich von draußen gefragt. Die Antworten waren dieselben."
                }
            },
            knitting: {
                name: "Die alte Dame mit dem Strickzeug",
                next: {
                    gold: "Dr. Wichtig hat gestern zu Mittag gegessen. Im Sitzen.",
                    blue: "Zwei Kündigungen wurden zurückgezogen. Die dritte ist auffallend gut formuliert.",
                    yellow: "Vor dem Serverraum liegt etwas Langes, Blaues mit Augen. Es gehört da hin.",
                    none: "Die alte Dame hat keinen Ausweis bekommen und dem Empfang dafür einen Topflappen dagelassen."
                },
                really: "ist Egons Mutter. Sie wollte nachsehen, ob er eine Mütze trägt.",
                word: {
                    gold: "Der Junge isst nicht regelmäßig. Er bekommt ab Montag von uns ein Pausenbrot. Es steht sein Name drauf.",
                    blue: "Die Leute bei Ihnen sind nett, sie erzählen nur alles zu spät. Ich komme wieder, wenn der Schal fertig ist.",
                    yellow: "Endlich hat mir jemand etwas zu tun gegeben. Hier in der Zentrale heißt es immer nur: Bleiben Sie sitzen, Frau Vorsitzende.",
                    none: "Man hat mich sitzen lassen. Ich habe in der Zeit einen Schal gestrickt. Er ist für den, der sich als Erster entschuldigt."
                }
            },
            ladder: {
                name: "Der Mann mit der Leiter",
                next: {
                    gold: "Reden der Geschäftsleitung finden ab sofort höchstens auf der dritten Sprosse statt.",
                    blue: "Der Flur ist wieder frei. Das Unglück hat sich nach Auskunft von Markus gleichmäßig verteilt.",
                    yellow: "Aus dem zweiten Stock sieht man seit gestern eine Kirchturmuhr. Maßgeblich bleiben die Uhren im Haus.",
                    none: "Der Mann mit der Leiter ist durch ein Fenster hereingekommen. Er sagt, er sei das gewohnt."
                },
                really: "ist Fensterputzer. Er kommt seit sechs Jahren jedes Quartal und ist zum ersten Mal am Empfang vorbeigekommen.",
                word: {
                    gold: "Ihr Geschäftsführer kommt gut hinauf. Hinunter kommt er nur mit Hilfe. Beides war uns bekannt.",
                    blue: "Man hat mich einen ganzen Tag lang gemieden. So viel Ruhe hatte ich seit der Gründung nicht mehr. Danke.",
                    yellow: "Durchblick hergestellt. Rechnung folgt.",
                    none: "Den Eingang habe ich nicht gefunden, die Fenster schon. Eines davon schließt nicht. Sie wissen, welches."
                }
            },
            interpreter: {
                name: "Der Herr mit dem Dolmetscher",
                next: {
                    gold: "Dr. Wichtig beantragt für seine nächste Ansprache einen Dolmetscher. Die Belegschaft unterstützt das geschlossen.",
                    blue: "Das Quartalsgespräch hatte gestern ein Ergebnis. Wir klären, wie das passieren konnte.",
                    yellow: "Die Hotline war gestern eine halbe Stunde lang leer. Drei Kollegen haben nachgesehen, ob das Telefon noch steckt.",
                    none: "Die beiden Herren haben gestern vergeblich gewartet. Der Dolmetscher übersetzt: 'Es war sehr schön.'"
                },
                really: "verkauft Übersetzungsgeräte. Der Dolmetscher war das Vorführmodell.",
                word: {
                    gold: "'Ein Haus mit Zukunft.' Anmerkung des Dolmetschers: Er hat gut gegessen.",
                    blue: "'Ihre Besprechungen sind vorbildlich.' Anmerkung des Dolmetschers: Das war ich.",
                    yellow: "'Man hat mir den Dolmetscher weggenommen.' Der Rest des Schreibens ist in einer Sprache verfasst, die niemand kennt.",
                    none: "'Sehr zurückhaltend, dieses Haus.' Anmerkung des Dolmetschers: Es hat gezogen."
                }
            },
            rule: {
                name: "Die Frau mit dem Zollstock",
                next: {
                    gold: "Dr. Wichtig hat seinen Schreibtisch in die Mitte des Raumes rücken lassen. Zur Zahl Dreizehn liegt noch keine Erklärung vor.",
                    blue: "Zwischen Kevin und Markus verläuft seit gestern eine Grenze. Bitte kein Kopierpapier daraus entnehmen.",
                    yellow: "Die Tür zum Serverraum wird nicht breiter und das Rack nicht schmaler. Damit ist die Sache erledigt.",
                    none: "Die Frau mit dem Zollstock hat gestern unsere Eingangstür ausgemessen. Sie sei zu."
                },
                really: "baut Kulissen fürs Fernsehen. Die Serie spielt in einem Büro, und man hatte ihr gesagt, so sehe es nirgends aus.",
                word: {
                    gold: "Der Geschäftsführer passt in sein Büro. Das ist nicht überall so.",
                    blue: "Vom ersten bis zum letzten Schreibtisch sind es 31 Meter. Eine Nachricht braucht dafür bei Ihnen neun Tage.",
                    yellow: "Zum ersten Mal hat jemand die Maße auch gebraucht. Ich empfehle das Haus und eine breitere Tür.",
                    none: "Von außen gemessen ist das Haus kleiner als in Ihren Berichten."
                }
            },
            cuff: {
                name: "Der Herr mit dem Koffer",
                next: {
                    gold: "Gesucht wird ein kleiner, silberner Schlüssel. Er ging vor elf Jahren verloren. Bitte sehen Sie trotzdem in Ihren Schubladen nach.",
                    blue: "Die Kantine deckt seit gestern für den Koffer mit. Er bekommt die kleine Portion.",
                    yellow: "In der Werkstatt steht ein offener Koffer. Hineinsehen ist nicht verboten. Es hat nur noch niemand darüber gesprochen.",
                    none: "Der Herr mit dem Koffer hat gestern mit der Handschelle geklopft. Man hat es bis in den dritten Stock gehört."
                },
                really: "ist Zauberer. Der Trick ging auf einer Hochzeit schief, und seitdem sucht er jemanden mit Werkzeug.",
                word: {
                    gold: "Der Koffer hat alles gesehen. Er enthält einen Stempel, ein Telefon und eine Topfpflanze. Eine weitere Zentrale ist nicht vorhanden.",
                    blue: "Danke für den zweiten Teller. Im Koffer ist die Zentrale, und selten denkt jemand daran, dass sie auch Hunger hat.",
                    yellow: "Der Koffer ist offen, die Zentrale liegt frei: ein Stempel, ein Telefon, eine Topfpflanze. Ihr Hausmeister hat sie gegossen.",
                    none: "Die Zentrale hat zwei Stunden auf Ihrem Parkplatz gestanden. Es hat geregnet. Sie ist nicht wasserdicht."
                }
            }
        },
        end: {
            head: "Schreiben der Zentrale",
            was: "Die Zentrale war: {who}.",
            others: "Und die anderen?",
            booked: "Die Zentrale hatte sich für {day} angemeldet. Sie ist unterwegs umgekehrt und lässt grüßen.",
            early: "Die Woche war vorbei, bevor der Chef fragen konnte. Die Zentrale hat trotzdem geschrieben.",
            unasked: [
                "Der Chef stand am Freitag mit Blumen im Foyer. Es kam niemand, um ihm zu sagen, wem sie gehören.",
                "Der Chef stand am Freitag am Pult, und es kam niemand, um ihm zu sagen, wen er begrüßt. Er hat 'NAME EINSETZEN' vorgelesen. Alle vier haben genickt."
            ]
        },
        news: [
            [
                "Nachtrag zur Hausordnung: Besuchern ist die Tür aufzuhalten. Da jeder ein Besucher sein kann, stehen seit acht Uhr alle Türen offen, und niemand geht hindurch.",
                "Das Grüßen läuft gut. Im zweiten Stock haben sich zwei Kollegen vorgestellt, die seit elf Jahren nebeneinandersitzen.",
                "Der Obstkorb in der Kantine ist ausschließlich für den Besuch bestimmt. Er wird stündlich gezählt. Es fehlt eine Weintraube.",
                "Das Modell des neuen Firmensitzes steht wieder im Foyer. Der alte Firmensitz wurde dafür mit einem Tuch abgedeckt.",
                "Die Blaskapelle für den Empfang ist eingetroffen. Sie kann ein Stück. Es ist nicht das bestellte, aber alle stehen dabei auf."
            ],
            [
                "Die Zentrale hat im letzten Bericht unser Lächeln gelobt. Es wurde vergrößert und hängt jetzt im Treppenhaus.",
                "Wir bitten, Besucher nicht zu fragen, was sie hier tun. Einer hat gestern zurückgefragt.",
                "Der Probealarm für hohen Besuch war erfolgreich. Das Haus war in vier Minuten aufgeräumt. Die Schränke gehen seitdem nicht mehr auf.",
                "Im Foyer liegt ein Gästebuch aus. Eingetragen haben sich bisher Egon, Egon und eine Fliege.",
                "Bei der heutigen Begrüßung bitten wir um herzlichen Beifall. Für wen, wird rechtzeitig angezeigt."
            ]
        ]
    },
    audit: {
        name: "Betriebsprüfung",
        rule: "Vormittags sitzt der Chef bei den Prüfern und sieht wenig. Ab zwölf sucht er jemanden, der schuld ist.",
        task: "Jeden Tag muss etwas verschwinden, beim ersten Dienstgang: Keller, Dach oder ganz offen in die Bücher. Die Prüfer suchen jeden Tag an einem anderen Ort. Wo, verrät der Hinweis am Morgen.",
        from: "Büro der Geschäftsleitung",
        days: [
            [
                {
                    head: "Betriebsprüfung",
                    text: "Seit heute früh sitzen zwei Prüfer im Besprechungsraum: Frau Nagel und Herr Weich. Wir haben nichts zu verbergen. Sollten Sie etwas zu verbergen haben, wenden Sie sich an die IT."
                },
                {
                    head: "Ordner",
                    text: "Die Prüfer haben 40 Ordner angefordert. Wir haben 40 Ordner geliefert. Bitte melden Sie sich, falls Ihnen heute einer fehlt."
                },
                { head: "Auskunft", text: "Fragen der Prüfer sind höflich und vollständig an eine andere Abteilung weiterzugeben." },
                { head: "Kaffee", text: "Den Prüfern ist Kaffee anzubieten. Nicht aus unserer Maschine, es soll nicht wie eine Drohung wirken." },
                {
                    head: "Abschluss",
                    text: "Heute endet die Prüfung. Das Ergebnis wird der IT mitgeteilt. Alle anderen Abteilungen sind seit eben in Terminen."
                }
            ],
            [
                {
                    head: "Nachprüfung",
                    text: "Frau Nagel und Herr Weich sind zurück. Es habe Widersprüche gegeben, vor allem zwischen dem, was wir sagen, und dem, was da ist. Für alles, was nicht da sein soll, ist wieder die IT zuständig."
                },
                {
                    head: "Stühle",
                    text: "Im Besprechungsraum fehlen zwei Stühle. Die Prüfer haben sie sichergestellt, weil sie in der Inventur doppelt vorkommen."
                },
                { head: "Pfeifen", text: "Wir bitten, in Gegenwart der Prüfer nicht zu pfeifen. Es wurde als Signal vermerkt." },
                {
                    head: "Vision",
                    text: "Dr. Wichtig hat den Prüfern gestern die Vision erläutert. Sie baten um eine Pause und danach um einen anderen Raum."
                },
                { head: "Unterschrift", text: "Heute wird unterschrieben. Frau Nagel bringt den Bericht mit, Herr Weich den Stift." }
            ]
        ],
        hints: {
            cellar: [
                "Frau Nagel ist heute in Gummistiefeln gekommen.",
                "Herr Weich hat am Empfang nach einer Taschenlampe gefragt und wie lange die Batterie hält.",
                "Die Prüfer haben sich nach Spinnen erkundigt. Auffallend beiläufig.",
                "Frau Nagel trägt eine Strickjacke. Es ist im ganzen Haus geheizt. Fast im ganzen Haus."
            ],
            roof: [
                "Herr Weich wollte wissen, ob sein Hut eine Schnur braucht.",
                "Frau Nagel hat gefragt, wer schwindelfrei ist, und dabei Herrn Weich angesehen.",
                "Die Prüfer tragen heute Windjacken. Auch im Sitzen.",
                "Herr Weich hat sich zweimal nach dem Blitzableiter erkundigt."
            ],
            books: [
                "Die Prüfer haben heute nur einen Taschenrechner und zwei Butterbrote mitgebracht.",
                "Frau Nagel spitzt seit ihrer Ankunft Bleistifte. Es sind vierzehn.",
                "Herr Weich putzt seine Lesebrille. Erst die eine Seite, dann sehr lange die andere.",
                "Die Prüfer haben um Ruhe gebeten, und um die großen Ordner."
            ]
        },
        answers: { cellar: "im Keller", roof: "auf dem Dach", books: "in den Büchern", none: "niemand hat geholfen" },
        found: "GEFUNDEN",
        kept: "NICHT GEFUNDEN",
        cases: {
            hens: {
                name: "Sieben Hühner",
                next: {
                    found: "Gefunden: sieben Hühner. Frau Nagel hat sie einzeln befragt. Herr Weich hat seitdem zwei Eier in der Aktentasche und möchte nicht darüber sprechen.",
                    kept: "Nicht gefunden: sieben Hühner. Die Prüfer loben lediglich das Frühstücksei."
                }
            },
            beach: {
                name: "Ein Strandkorb",
                next: {
                    found: "Gefunden: ein Strandkorb, gestreift. Herr Weich hat ihn auf Belastbarkeit geprüft. Das dauerte von eins bis halb drei.",
                    kept: "Nicht gefunden: ein Strandkorb. Frau Nagel hat allerdings Sand in den Schuhen und eine Frage dazu."
                }
            },
            powder: {
                name: "40 Kartons Eiweißpulver",
                next: {
                    found: "Gefunden: 40 Kartons Eiweißpulver. Frau Nagel hat gekostet und 'hm' gesagt. Die Ordner trägt sie seitdem allein.",
                    kept: "Nicht gefunden: 40 Kartons Eiweißpulver. Im Protokoll steht nur: 'Es riecht nach Kuchen. Wo ist der Kuchen?'"
                }
            },
            cents: {
                name: "Drei Cent zu viel",
                next: {
                    found: "Gefunden: ein Umschlag mit drei Cent. Frau Nagel und Frau Elster haben sich lange angesehen. Man ist jetzt per Du.",
                    kept: "Nicht gefunden: drei Cent. Frau Elster hat die Prüfer gestern Abend nach Hause begleitet, um sicherzugehen."
                }
            },
            niemann: {
                name: "Herr Niemann, Strategie",
                next: {
                    found: "Gefunden: Herr Niemann. Er hat sich zu keinem Vorwurf geäußert und auf beide Prüfer einen sehr guten Eindruck gemacht.",
                    kept: "Nicht gefunden: Herr Niemann. Das ist bei ihm der Normalfall und nicht zu beanstanden."
                }
            },
            pinball: {
                name: "Gabis Flipper",
                next: {
                    found: "Gefunden: ein Flipperautomat. Herr Weich führt jetzt mit 14,2 Millionen. Gabi spricht nicht mit ihm.",
                    kept: "Nicht gefunden: ein Flipperautomat. Die Prüfer wollten wissen, was da klingelt. Wir haben auf die Kirche verwiesen."
                }
            },
            pool: {
                name: "Kevins Whirlpool",
                next: {
                    found: "Gefunden: ein Whirlpool, in Betrieb. Herr Weich hat die Temperatur geprüft, zuerst mit dem Finger, dann gründlicher.",
                    kept: "Nicht gefunden: ein Whirlpool. Vermerkt wurde nur eine 'ungewöhnlich entspannte IT'."
                }
            },
            gnomes: {
                name: "Sechzig Gartenzwerge",
                next: {
                    found: "Gefunden: 60 Gartenzwerge. Dr. Wichtig wurde dazu gehört und hat nach dem Preis für weitere 60 gefragt.",
                    kept: "Nicht gefunden: 60 Gartenzwerge. Es sind inzwischen 59. Einer steht bei Frau Nagel im Vorgarten, sagt Gabi."
                }
            }
        },
        end: {
            head: "Prüfbericht",
            early: "Die Woche war vorbei, bevor die Prüfer fertig waren. Den Bericht haben sie unter der Tür durchgeschoben.",
            unasked: "Die Prüfer hatten am Freitag noch eine Frage. Sie haben gewartet, bis das Licht ausging.",
            stand: "Beanstandungen: {n}",
            word: [
                "Beanstandungen: keine. Das kam in 26 Dienstjahren noch nicht vor. Wir kommen deshalb nächste Woche noch einmal vorbei, privat.",
                "Beanstandungen: eine. Das ist ein guter Wert. Man müsse den Leuten etwas lassen, sagt Frau Nagel, und meint uns.",
                "Beanstandungen: zwei. Dazu ein Lob für die Ordnung in den Ordnern, in denen nichts ist.",
                "Beanstandungen: drei. Eine vierte hat Herr Weich selbst gefunden und möchte sie behalten.",
                "Beanstandungen: alle. Wir mussten zum ersten Mal Formulare nachbestellen. Im Amt gab es dazu eine kleine Feier."
            ]
        },
        news: [
            [
                "Die Prüfer haben um Auskunft gebeten, was wir tun. Fünf Abteilungen haben geantwortet, jede für eine andere.",
                "Frau Nagel wurde beim Lesen des Speiseplans beobachtet. Sie hat etwas angestrichen. Die Kantine bereitet eine Stellungnahme vor.",
                "Die Betriebsausflüge der vergangenen Jahre heißen ab sofort 'Standortbegehungen'. Bitte passen Sie Ihre Fotos an.",
                "Herr Weich hat heute gelächelt. Die Rechtsabteilung prüft, ob wir dafür etwas unterschrieben haben.",
                "Zum Abschied der Prüfer gibt es Kuchen. Er wurde erfasst, gestempelt und in zwölf gleiche Teile geschnitten. Elf sind noch da. Bitte bewahren Sie Ruhe."
            ],
            [
                "Frau Nagel hat heute früh beim Hereinkommen die Fußmatte angehoben. Für alles, was darunter lag, suchen wir einen neuen Platz.",
                "Aus der Reihe 'Fragen, die keine sind': 'Interessant, dass Sie das so machen.' Bitte antworten Sie nicht.",
                "Der Aktenvernichter ist bis zum Ende der Woche ausgebucht. Wer einen Termin hat und ihn nicht braucht, kann ihn im Intranet versteigern.",
                "Herr Weich hat nach dem Weg zur Toilette gefragt. Drei Abteilungen haben daraufhin vorsorglich gestanden.",
                "Das Ergebnis der Prüfung wird heute bekannt gegeben. Wer nervös ist, hat vermutlich einen Grund und behält ihn bitte für sich."
            ]
        ]
    },
    move: {
        name: "Umzug",
        rule: "Nichts steht, wo es stand: Aggro steigt schneller. Dafür findet der Chef dich schlechter.",
        task: "Jeden Tag landet beim ersten Dienstgang ein Karton ohne Namen bei dir, und drei Leute wollen ihn haben. Lies, was drin ist. Um Karton 17 musst du dich erst am Freitag kümmern.",
        from: "Projektbüro Umzug",
        days: [
            [
                {
                    head: "Wir ziehen um",
                    text: "Dr. Wichtig hat beschlossen, dass wir uns bewegen müssen. Ab heute zieht jede Abteilung eine Tür weiter nach links. Ziel ist es, am Freitag woanders zu sein. Kartons ohne Namen kommen zur IT."
                },
                {
                    head: "Links",
                    text: "Einige Abteilungen sind nach rechts gezogen. Links und rechts werden heute im dritten Stock erklärt, mit Schaubild."
                },
                {
                    head: "Türschilder",
                    text: "Die Türschilder ziehen erst nächste Woche um. Bis dahin klopfen Sie bitte und fragen, wer Sie sind."
                },
                { head: "Toiletten", text: "Die Toiletten bleiben, wo sie sind. Wir danken für die zahlreichen Zuschriften." },
                {
                    head: "Angekommen",
                    text: "Der Umzug ist abgeschlossen. Wer noch nicht angekommen ist, meldet sich bitte dort, wo er gerade steht."
                }
            ],
            [
                {
                    head: "Wir ziehen zurück",
                    text: "Der Umzug war ein Erfolg und wird deshalb rückgängig gemacht. Jede Abteilung zieht eine Tür weiter nach rechts. Kartons, die unterwegs den Besitzer gewechselt haben, kommen wieder zur IT."
                },
                { head: "Klebeband", text: "Das Klebeband ist aufgebraucht. Bitte halten Sie Ihre Kartons selbst zu." },
                {
                    head: "Nachbarn",
                    text: "Zwei Abteilungen sind versehentlich ins Nachbargebäude gezogen. Dort ist man zufrieden und möchte sie behalten."
                },
                { head: "Aufzug", text: "Der Aufzug ist für Kartons gesperrt. Kartons mit Namensschild gelten als Besucher." },
                { head: "Rundreise", text: "Alles steht wieder da, wo es angefangen hat. Dr. Wichtig spricht von einer Rundreise." }
            ]
        ],
        seventeen: [
            [
                "Karton 17 steht im Flur. Niemand weiß, wem er gehört. Bitte nicht öffnen.",
                "Karton 17 steht heute im dritten Stock. Niemand hat ihn getragen.",
                "Karton 17 wurde in der Kantine gesehen. Er stand in der Schlange.",
                "Karton 17 ist auf dem Dach. Er muss die Treppe genommen haben. Der Aufzug weiß von nichts.",
                "Karton 17 steht vor der IT."
            ],
            [
                "Karton 17 ist wieder aufgetaucht. Er sagt nicht, wo er war.",
                "Karton 17 steht im Keller. Er ist etwas feucht und wirkt beleidigt.",
                "Karton 17 hat gestern an einer Besprechung teilgenommen. Das Protokoll führt ihn als 'anwesend, ruhig'.",
                "Karton 17 steht auf dem Parkplatz von Dr. Wichtig. Er hat einen Strafzettel.",
                "Karton 17 steht vor der IT. Diesmal klebt etwas daran."
            ]
        ],
        answers: {
            elster: "an Frau Elster",
            kevin: "an Kevin",
            markus: "an Markus",
            egon: "an Egon",
            chantal: "an Chantal",
            boss: "an Dr. Wichtig",
            gabi: "an Gabi",
            me: "an mich",
            none: "nicht zugestellt"
        },
        found: "RICHTIG",
        kept: "FALSCH",
        cases: {
            rattle: {
                name: "Der klappernde Karton",
                next: {
                    elster: "Bei Frau Elster stimmt der Bestand wieder, bis auf eine Klammer. Sie weiß, wo sie ist.",
                    kevin: "Frau Elster hat gestern Abend eine Kette aus Büroklammern gefunden und sie nach Hause aufgerollt.",
                    markus: "Unfallbericht: 'Lineal, zweites. Der Verletzte gibt an, es sei auf ihn zugekommen.'",
                    none: "Der Karton von gestern steht noch da und klappert, wenn man an ihm vorbeigeht. Frau Elster ist heute siebzehnmal vorbeigegangen."
                }
            },
            warm: {
                name: "Der warme Karton",
                next: {
                    egon: "In der Werkstatt ist es seit gestern sehr leise und sehr warm. Bitte so lassen.",
                    chantal: "Der Nachwuchs der Marketingabteilung hat heute Nacht zum ersten Mal durchgeschlafen. Chantal nicht.",
                    kevin: "Im Netzwerk der IT ist seit gestern ein Gerät namens 'Küken'. Es hat die beste Verbindung im Haus.",
                    none: "Der warme Karton von gestern hat sich nachts selbst zugestellt. Er sitzt bei Egon auf der Schulter."
                }
            },
            heavy: {
                name: "Der schwere Karton",
                next: {
                    kevin: "Unter Kevins Tisch ist kein Platz mehr für Kevin.",
                    boss: "Das Kunstwerk im dritten Stock ist über Nacht um zwei Kabel leichter geworden. Kevin weiß von nichts.",
                    markus: "Markus ist wieder frei. Er hat den Abdruck eines Druckerkabels auf der Stirn und möchte nicht darauf angesprochen werden.",
                    none: "Der schwere Karton steht noch. Egon hat ihn angesehen und gesagt, der steht gut."
                }
            },
            ticking: {
                name: "Der tickende Karton",
                next: {
                    gabi: "Der Empfang weiß seit gestern wieder, wann Sie kommen. Bitte wundern Sie sich nicht über den Kaffee, der schon dasteht.",
                    boss: "Aus mehreren Taschen klingelt es. Bitte tauschen Sie die Wecker untereinander, bis jeder wieder weiß, wer er ist.",
                    elster: "Alle Mitarbeiter waren heute früh pünktlich. Frau Elster hat dafür nur kurz aufgesehen.",
                    none: "Der tickende Karton hat über Nacht aufgehört zu ticken. Der Empfang ist seitdem ratlos und hat Markus zweimal verpasst."
                }
            },
            singing: {
                name: "Der singende Karton",
                next: {
                    boss: "Aus dem dritten Stock war gestern Gesang zu hören. Es handelte sich um eine Telefonkonferenz.",
                    markus: "Der Fisch am Großraum wurde zum Schutz der Belegschaft stillgelegt. Jemand hat ihm über Nacht eine neue Batterie gebracht.",
                    chantal: "Das Video mit dem Fisch wurde heute Nacht 212-mal angesehen. 200-mal davon aus dem dritten Stock.",
                    none: "Der singende Karton steht noch im Flur. Nachts hat ihn jemand zugedeckt."
                }
            },
            mirror: {
                name: "Der Karton mit dem Spiegel",
                next: {
                    chantal: "Chantal hat gestern neun Kollegen den Kragen gerichtet. Wir sehen seitdem aus wie eine Firma.",
                    boss: "Dr. Wichtig hat gestern eine Gehaltserhöhung bewilligt. Der Mitarbeiter war sehr gerührt, beide waren es.",
                    kevin: "Kevin trägt heute ein Hemd. Bitte nicht erschrecken.",
                    none: "Im Karton von gestern sitzt nach Auskunft mehrerer Kollegen jemand. Es ist jedes Mal ein anderer."
                }
            },
            damp: {
                name: "Der feuchte Karton",
                next: {
                    markus: "Der Großraum ist wieder betretbar. Zwei Pflanzen haben es nicht geschafft.",
                    kevin: "Kevins Wels hat gestern zum ersten Mal gefressen. Es war Thunfisch.",
                    egon: "Hinter dem Haus ist über Nacht etwas gewachsen. Egon sagt, das sei normal, und gießt es.",
                    none: "Der feuchte Karton steht noch im Flur. Der Flur ist nicht mehr in Betrieb."
                }
            },
            mine: {
                name: "Der staubige Karton",
                next: {
                    me: "Hinter dem Schrank in der IT wurde beim Umzug nichts gefunden. Das hat Egon so unterschrieben.",
                    kevin: "Kevin gibt die Tasse ohne Henkel nicht mehr her. Er sagt, sie sei von einem, der sich ausgekannt hat.",
                    gabi: "Am Empfang liegt ein altes Kissen. Darunter ein Zettel, den Gabi niemandem zeigt. Das ist noch nie vorgekommen.",
                    none: "Für den staubigen Karton hat sich niemand gemeldet. Egon hat ihn wieder hinter den Schrank gestellt und 'noch nicht' gesagt."
                }
            }
        },
        end: {
            head: "Umzugsprotokoll",
            early: "Die Woche war vorbei, bevor alles angekommen war. Karton 17 hat allein weitergemacht.",
            unasked: "Karton 17 stand am Freitag den ganzen Tag vor deiner Tür. Am Abend war er weg. An der Klinke hing ein Zettel: 'Schade.'",
            stand: "Richtig zugestellt: {n} von 4",
            word: [
                "Richtig zugestellt: null von vier. Jeder hat jetzt etwas, das ihm nicht gehört. Die Stimmung ist ausgezeichnet.",
                "Richtig zugestellt: einer von vier. Der Empfänger war so überrascht, dass er sich setzen musste.",
                "Richtig zugestellt: zwei von vier. Das ist mehr, als die Post schafft, sagt Gabi. Sie führt darüber Buch.",
                "Richtig zugestellt: drei von vier. Zum vierten gibt es eine Arbeitsgruppe.",
                "Richtig zugestellt: vier von vier. Damit hatte niemand gerechnet. Die geplante Entschuldigung an die Belegschaft entfällt."
            ]
        },
        news: [
            [
                "Für den Umzug stehen 200 Kartons bereit. Sie stehen genau dort, wo man sie braucht, nämlich im Weg.",
                "Das Großraumbüro ist heute im Besprechungsraum, der Besprechungsraum im Flur. Besprechungen finden im Vorbeigehen statt.",
                "An alle, die gestern ein Klavier getragen haben: Wir hatten keines. Bitte sagen Sie uns, wo es jetzt steht.",
                "Die Durchwahlen ziehen mit um. Wer Sie heute anruft, erreicht den Raum, in dem Sie gestern waren.",
                "Beim Umzug sind 14 Dinge übrig geblieben, darunter eine Tür. Sie führt derzeit nirgendwohin. Bitte trotzdem schließen."
            ],
            [
                "Heute beginnt der Rückumzug. Bitte verpacken Sie alles so, wie es gekommen ist. Das meiste ist noch verpackt.",
                "Zwei Abteilungen haben beim Umzug ihre Kartons vertauscht. Sie arbeiten seitdem mit den Unterlagen der anderen und haben bessere Zahlen.",
                "Für den dritten Stock wurde eine Umleitung eingerichtet. Sie führt über den vierten.",
                "Der Kollege, der sich am Montag kurz in einem Karton ausruhen wollte, ist wohlbehalten in Gütersloh angekommen.",
                "Die Umzugsfirma verabschiedet sich. Sie hat einen Karton mehr mitgenommen, als wir ihr gegeben haben, und möchte ihn nicht behalten."
            ]
        ]
    },
    cuts: {
        name: "Sparwoche",
        rule: "Der Kaffee ist dünner und beruhigt weniger. Dafür brennt nur jede zweite Lampe, und der Chef sieht schlechter.",
        task: "Du bist Sparpate. Jeden Tag liegt beim ersten Dienstgang ein Vorschlag zur Unterschrift bei dir. Die Sparwoche selbst hat {cost} Euro gekostet. Am Freitag will jemand die Summe wissen.",
        from: "Stabsstelle Sparen",
        days: [
            [
                {
                    head: "Sparwoche",
                    text: "Wir sparen. Die Sparwoche wurde mit Plakaten, einem Berater und einer Torte eröffnet. Zum Sparpaten wurde die IT gewählt, weil sie zur Abstimmung niemanden geschickt hatte."
                },
                { head: "Plakate", text: "Die Plakate zur Sparwoche wurden aus Versehen in Farbe gedruckt. Bitte sehen Sie sie nur kurz an." },
                { head: "Stifte", text: "Kugelschreiber sind ab sofort bis zum Ende zu schreiben. Das Ende ist Frau Elster vorzulegen." },
                { head: "Beratung", text: "Der Berater empfiehlt, auf Berater zu verzichten. Er bleibt noch bis Freitag, um das zu begleiten." },
                {
                    head: "Ergebnis",
                    text: "Heute wird das Ergebnis verkündet. Dr. Wichtig hat die Rede schon gestern gehalten, um Strom zu sparen."
                }
            ],
            [
                {
                    head: "Sparwoche II",
                    text: "Nach dem Erfolg der ersten Sparwoche fehlt Geld. Wir sparen daher noch einmal. Die Torte war diesmal günstiger, weil wir zwei genommen haben. Sparpate bleibt die IT, das spart die Wahl."
                },
                { head: "Licht", text: "Wer im Dunkeln arbeitet, bekommt eine Urkunde. Sie wird im Dunkeln überreicht." },
                {
                    head: "Vorschläge",
                    text: "Im Kasten für Sparvorschläge lag ein Vorschlag: den Kasten verkaufen. Er ist seit gestern Abend weg."
                },
                { head: "Beifall", text: "Applaus ist ab sofort mit einer Hand möglich. Das schont die andere." },
                { head: "Kassensturz", text: "Heute wird zusammengezählt. Frau Elster hat dafür den guten Taschenrechner geholt." }
            ]
        ],
        answers: {},
        sum: "Gespart bisher",
        cost: "Kosten der Sparwoche",
        unsigned: "nicht unterschrieben",
        cases: {
            paper: {
                name: "Toilettenpapier",
                next: {
                    single: "Aus gegebenem Anlass: Servietten, Formulare und das Betriebsklima-Handbuch sind nicht für die Toiletten bestimmt.",
                    split: "Kevin hat gestern 32 Rollen getrennt. Er bittet darum, ihn beim zweiten Durchgang nicht anzusprechen.",
                    keep: "Das Toilettenpapier bleibt zweilagig. In mehreren Kabinen wurde applaudiert."
                }
            },
            chairs: {
                name: "Stühle",
                next: {
                    all: "Die Stühle sind wieder da. Bitte setzen Sie sich trotzdem erst einmal vorsichtig.",
                    half: "Frau Elster sitzt noch.",
                    his: "Dr. Wichtig bittet um kürzere Termine. Wir haben alle zugesagt."
                }
            },
            plants: {
                name: "Zimmerpflanzen",
                next: {
                    sponsors: "Arnold hat über Nacht ein Blatt durch die Deckenplatte geschoben. Der dritte Stock lässt ihn grüßen.",
                    sold: "Die Wände sind frisch gestrichen. Bitte lehnen Sie sich an niemanden, der sich angelehnt hat.",
                    plastic: "Die Pflanzen sind aus Plastik. Wir wiederholen: aus Plastik. Bitte stellen Sie die Gießkanne hin."
                }
            },
            lift: {
                name: "Aufzug",
                next: {
                    off: "Der Probelauf ohne Aufzug ist beendet. Dr. Wichtig empfiehlt das Treppensteigen, für andere.",
                    down: "Der Aufzug fährt wieder in beide Richtungen. Zwei Kollegen sind trotzdem unten geblieben.",
                    coins: "Der Aufzug hat gestern Markus gemahnt. Offen sind drei Euro vierzig."
                }
            },
            water: {
                name: "Wasserspender",
                next: {
                    spring: "Wer gestern aus der Kellerquelle getrunken hat und heute Latein versteht, meldet sich bitte bei der Personalabteilung.",
                    rain: "Für heute ist kein Regen gemeldet. Bitte trinken Sie gestern.",
                    ration: "Der Wasserhandel im Flur ist beendet. Kevin hat alles verloren und trinkt es jetzt."
                }
            },
            biscuits: {
                name: "Kekse",
                next: {
                    cut: "Im Besprechungsraum wurde gestern ein Bleistift gefunden, in den jemand hineingebissen hat.",
                    half: "Für die halben Kekse gibt es seit gestern ganze Beschwerden.",
                    more: "Alle Besprechungsräume sind bis Freitag ausgebucht. Tagesordnungen wurden nicht eingereicht."
                }
            },
            clean: {
                name: "Reinigung",
                next: {
                    ourselves: "Im dritten Stock läuft seit gestern Abend ein Besen. Dr. Wichtig hat eine Steckdose gefunden.",
                    visible: "Bitte heben Sie den Teppich im Flur nicht an.",
                    robot: "Norbert wird seit heute früh vermisst. Zuletzt sah man ihn auf dem Weg zum Parkplatz."
                }
            },
            vowels: {
                name: "Vokale",
                next: {
                    all: "Gtn Mrgn. Ds hr st kn Fhlr.",
                    only_e: "Das E ist zurück. Eeine Übeergangszeeit ist voorgesehen.",
                    his: "Dr Wchtg wnscht nn schnn Tg."
                }
            }
        },
        none: "Gestern hat niemand unterschrieben. Gespart wurde damit immerhin die Tinte.",
        end: {
            head: "Endabrechnung",
            early: "Die Woche war vorbei, bevor abgerechnet werden konnte. Frau Elster hat es trotzdem getan.",
            unasked: "Am Freitag wollte jemand die Summe wissen. Es kam keine. Frau Elster hat einen Strich gezogen und darunter 'folgt' geschrieben.",
            stand: "Gespart: {n} Euro",
            word: {
                more: "Gespart: {n} Euro. Kosten der Sparwoche: {cost} Euro. Damit hat sich Sparen zum ersten Mal gelohnt. Die nächste Sparwoche ist genehmigt, mit größerer Torte.",
                less: "Gespart: {n} Euro. Kosten der Sparwoche: {cost} Euro. Die Differenz ist nach Auskunft des Beraters eine Investition in das Sparen.",
                minus: "Gespart: {n} Euro. Kosten der Sparwoche: {cost} Euro. Der Berater nennt das den Normalfall. Die Rechnung dafür kommt gesondert."
            }
        },
        news: [
            [
                "Zur Eröffnung der Sparwoche wurde das rote Band nicht durchgeschnitten, sondern aufgerollt. Es wird noch gebraucht.",
                "In E-Mails wird ab sofort auf die Anrede verzichtet. Das spart im Jahr vier Stunden. Die Beschwerden darüber dauern sechs.",
                "Der Getränkeautomat füllt die Becher nur noch zu zwei Dritteln. Das letzte Drittel ist Vorfreude.",
                "Der Newsletter 'Sparen mit Dr. Wichtig' erscheint heute zum vierten Mal in dieser Woche, auf 32 Seiten und in Farbe.",
                "Zum Abschluss der Sparwoche gibt es ein Feuerwerk. Es besteht aus einer Wunderkerze. Bitte kommen Sie pünktlich."
            ],
            [
                "Die zweite Sparwoche verwendet die Plakate der ersten. Aus 'Wir sparen' wurde mit einem Filzstift 'Wir sparen noch'.",
                "Die Klimaanlage läuft nur noch, solange jemand über das Wetter spricht. Bitte wechseln Sie sich ab.",
                "Überstunden werden nicht mehr vergütet, sondern gewürdigt. Die Würdigung findet nach Dienstschluss statt.",
                "Frau Elster hat im Haus elf Cent gefunden. Sie wurden einzeln verbucht und haben jetzt eine eigene Kostenstelle.",
                "Die Einsparungen werden heute zusammengezählt. Wer noch etwas gespart hat, gibt es bitte bei Frau Elster ab."
            ]
        ]
    }
};
