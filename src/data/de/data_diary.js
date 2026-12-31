/**
 * The frame of the diary: what stands around the scenes a page tells.
 *
 * What happened on a day is told by the answers themselves, in their field `d`
 * (a headline and an entry; see EVENTS.md). Here is the rest - how a page opens
 * and closes, one figure of the day, the colleague who moved most, a warning -
 * and no page has all of it (engine/engine_diary.js buildDiary()).
 *
 * A fragment carries its own condition, so writing one is writing data. `when`
 * receives the facts of the day (the full list is at the top of the engine file)
 * and returns whether the fragment fits:
 *
 *     { id: "open_coffee", rank: 2, when: d => d.ach('ach_coffee'), lines: [...] }
 *
 * Of everything in a slot that fits, the highest `rank` wins and a draw among
 * equals decides the rest. Rank is how special the day has to be for it: from 2
 * on an opening or a closing is written more often than not, a detail of rank 3
 * always. 0 fits any day and appears now and then.
 *
 * Lines may carry placeholders: {up} {down} for the colleagues who moved most
 * today, {upBy} {downBy} for how far, {tickets} {coffee} {mails} {excuses}
 * {items} {events} {streak} {restdays} for the day's figures, {weekday}, and
 * {party} for what a gala finale without lines of its own says.
 * ~So~ a word is crossed out: now and then, and only here.
 *
 * HOW IT IS WRITTEN: what he saw, did or has in his hand, not what it teaches.
 * No line ends on a verdict.
 *
 * One line per fragment is drawn. Ids are what the anti-repetition memory
 * remembers, so renaming one makes the game forget it was ever used.
 */
export const diary = {
    // How a page begins, if it does not begin with its first scene.
    opening: [
        {
            id: "open_monday", rank: 2, when: d => d.week ? d.weekDay === 1 : d.difficulty === 'hard',
            lines: [
                "Der Drucker hat mich heute als Erster begrüßt. Er wollte Papier.",
                "Neue Woche, neues Passwort. Ich habe das alte genommen und die Zahl hinten um eins erhöht.",
                "Montag. Der Kaffee war alle, der Satz stand noch drin.",
                "Markus hat mir um acht von seinem Wochenende erzählt. Es ging bis halb neun."
            ]
        },
        {
            id: "open_friday", rank: 2, when: d => d.week ? d.weekDay === 5 : d.difficulty === 'easy',
            lines: [
                "Freitag. Ab eins hat niemand mehr laut gesprochen, damit keiner eine Idee bekommt.",
                "Markus hat mir heute um neun ein schönes Wochenende gewünscht und dann noch dreimal angerufen.",
                "Freitag. In der Küche hing schon ein Zettel, dass man die Milch bitte nicht über das Wochenende stehen lässt. Daneben stand die Milch."
            ]
        },
        {
            id: "open_streak", rank: 1, when: d => d.survived && d.streak >= 5,
            lines: [
                "{streak} Tage am Stück. Der Kuli ist inzwischen der dritte.",
                "Tag {streak} ohne Unterbrechung. Gabi hat angefangen, mir im Vorbeigehen auf die Schulter zu klopfen."
            ]
        },
        {
            id: "open_rage", rank: 3, when: d => d.ach('ach_rage'),
            lines: [
                "Der Kuli hat das Blatt durchstoßen. Die nächste Seite bitte überblättern.",
                "Zähne zusammengebissen, stundenlang. Beim Abendessen tat der Kiefer weh.",
                "Heute war ich ~nett~ ausgesprochen höflich. Gabi hat gefragt, wem ich drohe."
            ]
        },
        {
            id: "open_lazy", rank: 2, when: d => d.ach('ach_lazy'),
            lines: [
                "Heute habe ich dreimal den Stuhl verstellt. Das war der anstrengende Teil.",
                "Auf meinem Bildschirm stand den ganzen Tag dieselbe Tabelle. Niemand hat gefragt, wem sie gehört.",
                "Viel Zeit zum ~Schlafen~ Nachdenken gehabt. Nachgedacht habe ich über das Mittagessen."
            ]
        },
        {
            id: "open_ascetic", rank: 2, when: d => d.ach('ach_ascetic'),
            lines: [
                "Kein Kaffee heute, den ganzen Tag. Deshalb ist die Schrift so klein.",
                "Ohne Kaffee. Gegen elf habe ich den Monitor gesiezt.",
                "Den ganzen Tag nur Wasser getrunken. Die Kaffeemaschine hat gegen drei von allein gespült."
            ]
        },
        {
            id: "open_coffee", rank: 2, when: d => d.ach('ach_coffee'),
            lines: [
                "Die Schrift zittert. Das ist der Espresso, nicht das Papier.",
                "Ich schreibe das hier in einem Zug, für Punkte bin ich zu schnell",
                "Heute habe ich das Telefon zweimal abgehoben, bevor es klingelte."
            ]
        },
        {
            id: "open_workaholic", rank: 2, when: d => d.ach('ach_workaholic'),
            lines: [
                "Zwei Kollegen haben gefragt, ob ich krank bin. Ich habe nur gearbeitet.",
                "Heute so viel erledigt, dass ich abends nachsehen musste, was.",
                "Mittags war die Liste kürzer als am Morgen. Ich habe sie ausgedruckt und niemandem gezeigt."
            ]
        },
        {
            id: "open_any", rank: 0, when: () => true,
            lines: [
                "Heute der Reihe nach, sonst glaube ich es morgen selbst nicht.",
                "Nur das Wichtigste, ich will nach Hause.",
                "Geschrieben in der Küche. Am Platz klingelt es noch.",
                "Der Stift ist von Gabi. Er glitzert.",
                "Eine Seite fehlt. Kevin hat sie als Untersetzer genommen.",
                "Auf dem Deckel dieses Hefts klebt seit heute eine Inventarnummer.",
                "Das Licht ist schon aus, ich schreibe beim Monitor.",
                "Heute hat mich niemand gefragt, ob ich kurz Zeit habe. Sie haben gleich angefangen zu reden.",
                "Der Kuli kleckst. Es ist ein Werbekuli von einer Firma, die es nicht mehr gibt.",
                "Die Hälfte davon glaubt mir keiner. Die andere habe ich weggelassen.",
                "Im Aufzug angefangen zu schreiben, zwischen zwei Etagen. Er fährt wieder.",
                "Kaffeefleck unten rechts bitte ignorieren, der ist von heute früh."
            ]
        }
    ],

    // One figure or one find of the day.
    detail: [
        {
            id: "detail_coffee_many", rank: 2, when: d => d.coffee >= 4,
            lines: [
                "{coffee} Tassen Kaffee. Nach der letzten hat der Automat gefragt, ob ich noch da bin.",
                "Kaffee: {coffee}. Wasser: keins. Gabi hat mir ein Glas hingestellt und gewartet, bis es leer war.",
                "Bei Tasse {coffee} habe ich das Zittern auf die Lüftung geschoben."
            ]
        },
        {
            id: "detail_coffee_none", rank: 2, when: d => d.coffee === 0 && d.events >= 8,
            lines: [
                "Kein Kaffee heute. Ich kam nicht dazu, und dann war es zu spät dafür.",
                "Die Tasse stand den ganzen Tag sauber auf dem Tisch. Frau Elster hat es bemerkt.",
                "Zwei Mal aufgestanden, um Kaffee zu holen. Zwei Mal kam ich mit einem Auftrag zurück."
            ]
        },
        {
            id: "detail_tickets_high", rank: 2, when: d => d.tickets >= 7,
            lines: [
                "{tickets} offene Tickets. Das Fenster hat jetzt einen Rollbalken.",
                "Bei {tickets} offenen Tickets habe ich angefangen, sie nach Länge zu sortieren.",
                "Offen: {tickets} Tickets. Drei davon fragen nach den anderen."
            ]
        },
        {
            id: "detail_tickets_zero", rank: 2, when: d => d.tickets === 0 && d.survived,
            lines: [
                "Keine offenen Tickets. Ich habe die Ansicht dreimal neu geladen und dann den Bildschirm gewischt.",
                "Die Liste war am Abend leer. Ich habe ein Foto gemacht, mit Uhr im Bild.",
                "Null Tickets. Kevin wollte aus Höflichkeit eins schreiben."
            ]
        },
        {
            id: "detail_mails", rank: 2, when: d => d.mailsIgnored >= 3,
            lines: [
                "{mails} Mails ungelesen gelöscht. Eine kam noch einmal, mit 'Erinnerung' davor.",
                "{mails} Mails sind heute in den Papierkorb gegangen. Auf dem Flur hat mich jemand gefragt, ob seine angekommen ist. Ist sie.",
                "Gelöscht: {mails} Mails. Gelesen: die Betreffzeilen."
            ]
        },
        {
            id: "detail_excuses", rank: 1, when: d => d.excusesUsed >= 1,
            lines: [
                "Ausreden heute: {excuses}. Ich schreibe sie jetzt auf, damit ich Dr. Wichtig keine zweimal erzähle.",
                "Mich einmal mehr mit einem ~wichtigen~ dringenden Termin entschuldigt. Der Termin war ein Stuhl im Serverraum.",
                "Die Ausrede hat gehalten. Ich musste danach noch zwanzig Minuten so tun, als wäre es wahr."
            ]
        },
        {
            id: "detail_lunch", rank: 1, when: d => d.lunch,
            lines: [
                "Mittags gegessen, im Sitzen, mit Besteck.",
                "In der Mittagspause saß ich am Fenster. Draußen hat jemand zwanzig Minuten lang versucht einzuparken.",
                "In der Kantine hat sich keiner zu mir gesetzt. Ich habe zweimal nachgenommen.",
                "Mittagspause gemacht. Auf dem Rückweg wusste ich für einen Moment das Passwort nicht mehr."
            ]
        },
        {
            id: "detail_items", rank: 1, when: d => d.items >= 5,
            lines: [
                "Im Rucksack sind jetzt {items} Dinge, von denen mir keins gehört. Eins davon klebt.",
                "Der Rucksack ist abends schwerer als morgens. Gabi hat ihn angesehen und nichts gesagt.",
                "Den Rucksack zu Hause ausgeschüttet und alles wieder eingepackt. {items} Teile."
            ]
        },
        {
            id: "detail_leet", rank: 1, when: d => d.leet,
            lines: [
                "Um 13:37 Uhr auf die Uhr gesehen. Niemandem davon erzählt.",
                "13:37 Uhr. Kevin hat es auch gemerkt, wir haben uns kurz angesehen.",
                "Heute war es wieder 13:37 Uhr, eine ganze Minute lang."
            ]
        },
        {
            // The machine on the third floor (6.3). Mueller refuses to write it down - in
            // his own diary - which is Kevin's 'die lesen mit' taken seriously.
            id: "detail_vending", rank: 3, when: d => d.vending,
            lines: [
                "Über den dritten Stock schreibe ich hier nichts. Man weiß nie, wer mitliest.",
                "Heute war ich hinten im dritten Stock. Mehr steht dazu nicht in diesem Buch.",
                "Eine Stelle in diesem Tag lasse ich aus. Wer im Club ist, weiß, welche."
            ]
        },
        {
            // The noticeboard, opened while the coffee machine dawdles
            // (cof_bulletin_board): a door (CMD:) has no lines of its own, this is its
            // place. Only when the scene opened it, not the side panel (7.1).
            id: "detail_board", rank: 3, when: d => d.board,
            lines: [
                "Beim Warten auf den Kaffee das Schwarze Brett gelesen. Jemand verkauft dort ein Aquarium, jemand anderes sucht seinen Fisch.",
                "Vor dem Schwarzen Brett gestanden, bis der Kaffee kalt war. Einen der Zettel habe ich mit vier Nadeln wieder gerade gehängt.",
                "Am Schwarzen Brett alles gelesen, auch die Rückseiten."
            ]
        },
        {
            // The intranet, opened in a panic with Dr. Wichtig in the doorway
            // (sq_boss_snoop). Like the board, the scene only.
            id: "detail_intranet", rank: 3, when: d => d.intranet,
            lines: [
                "Als Dr. Wichtig in der Tür stand, war auf meinem Bildschirm gerade das Intranet offen. Er hat genickt und ist wieder gegangen.",
                "Vor Dr. Wichtig in Panik das Intranet geöffnet. Danach musste ich es auch lesen, er blieb stehen.",
                "Den Speiseplan der Agile Kitchen von vorn bis hinten gelesen, mit Dr. Wichtig hinter mir."
            ]
        },
        {
            // Behind the HR login: Mueller's own file. A secret inside the intranet, and
            // rarer than anything else on the page.
            id: "detail_hr_own", rank: 4, when: d => d.hrOwn,
            lines: [
                "Heute meine eigene Personalakte gelesen. Das Foto ist von jemand anderem.",
                "Meine Personalakte ist mit demselben Passwort geschützt wie alle anderen. Ich habe zweimal nachgesehen, ob ich das eingerichtet habe."
            ]
        },
        {
            // Behind the HR login: Schnösel's file, the password off the ticker.
            id: "detail_hr_other", rank: 4, when: d => d.hrOther,
            lines: [
                "Ich weiß jetzt, was in Schnösels Personalakte steht. Das Passwort lief durch den Ticker.",
                "Schnösels Personalakte gelesen. Vierzehn Monate Probezeit, drei Stunden Anfahrt."
            ]
        },
        {
            // Two more files behind the same login (8.3).
            id: "detail_hr_stone", rank: 4, when: d => d.hrStone,
            lines: [
                "Die Personalakte von Stefan gelesen. Er ist ein Stein, und er ist unbefristet.",
                "Stefan hat null Krankentage und dreißig Tage Urlaub. Ich habe mir die Akte zweimal durchgelesen und dann aus dem Fenster gesehen."
            ]
        },
        {
            id: "detail_hr_boss", rank: 4, when: d => d.hrBoss,
            lines: [
                "In Dr. Wichtigs Personalakte liegt seine Bewerbung. Seine Mutter hat eine sehr schöne Handschrift.",
                "Dr. Wichtig ist auch noch in der Probezeit. Zum 31. Mal. Ich werde es niemandem sagen, aber ich gehe morgen anders an ihm vorbei."
            ]
        },
        {
            id: "detail_lore", rank: 1, when: d => d.lore,
            lines: [
                "In der Firmenchronik gelesen. Der Baron hätte mich eingestellt, fürchte ich.",
                "In der Chronik ist ein Kaffeefleck auf der Seite mit der Gründung. Er ist älter als ich.",
                "Die Firmenchronik mit in die Pause genommen. Ganz hinten sind noch Seiten frei."
            ]
        },
        {
            id: "detail_streak", rank: 1, when: d => d.survived && d.streak >= 3,
            lines: [
                "Tag {streak} in Folge. Der Kaktus auf dem Fensterbrett hat es auch geschafft.",
                "{streak} Tage hintereinander überstanden. Kevin führt eine Strichliste, ich habe sie gesehen.",
                "{streak} Tage ohne Karton in der Hand."
            ]
        }
    ],

    // Who moved today, measured against this morning rather than against zero.
    // Three lines each at least: these fit on most days, and the memory can only
    // skip a line while another one is left.
    people: [
        {
            id: "people_both", rank: 3, when: d => d.upBy >= 5 && d.downBy >= 5,
            lines: [
                "{up} hat mir heute einen Stuhl freigehalten. {down} hat ihn weggenommen.",
                "{up} grüßt jetzt zuerst. {down} hat heute durch mich hindurch gegrüßt, die Wand hinter mir.",
                "Von {up} kam ein Keks. Von {down} kam nichts, und zwar deutlich."
            ]
        },
        {
            id: "people_up_strong", rank: 2, when: d => d.upBy >= 15,
            lines: [
                "{up} hat heute 'gern' zu mir gesagt. Ich habe mich umgedreht, ob jemand hinter mir steht.",
                "Auf meinem Platz stand am Nachmittag ein Stück Kuchen, mit einem Zettel von {up}: 'Danke.'",
                "Was ich heute für {up} getan habe, erzählt inzwischen die ganze Etage. In der Fassung kann ich fliegen."
            ]
        },
        {
            id: "people_down_strong", rank: 2, when: d => d.downBy >= 15,
            lines: [
                "{down} spricht seit heute nur noch schriftlich mit mir. Der erste Zettel hing an meinem Monitor.",
                "Meine Tasse stand nachmittags im Müll. Es war ~{down}~ irgendjemand.",
                "{down} hat heute meinen Namen gesagt wie eine Diagnose."
            ]
        },
        {
            id: "people_up", rank: 1, when: d => d.upBy >= 5,
            lines: [
                "{up} hat mir heute die Tür aufgehalten, obwohl ich noch weit weg war. Ich bin gerannt.",
                "{up} war auffällig freundlich. Ich rechne mit einer Bitte, noch in dieser Woche.",
                "Von {up} einen Kaffee bekommen, ungefragt, mit der richtigen Menge Milch."
            ]
        },
        {
            id: "people_down", rank: 1, when: d => d.downBy >= 5,
            lines: [
                "Als ich heute an {down} vorbeiging, hörte das Gespräch auf und fing hinter mir wieder an.",
                "{down} hat 'aha' gesagt und sonst nichts.",
                "{down} ist heute vor mir in den Aufzug gestiegen und hat die Tür zugehen lassen."
            ]
        },
        {
            id: "people_quiet", rank: 0, when: d => d.upBy < 5 && d.downBy < 5 && d.events >= 10,
            lines: [
                "Mit niemandem gestritten. Im Flur zweimal 'Mahlzeit' gesagt, einmal davon um halb vier.",
                "Die Kollegen und ich haben heute höflich aneinander vorbeigearbeitet.",
                "Im Aufzug standen wir zu fünft und haben alle die Anzeige gelesen."
            ]
        }
    ],

    // The valve and the written warning, on the day they happened.
    warnings: [
        {
            id: "warn_both", rank: 1, when: d => d.rageWarned && d.chefWarned,
            lines: [
                "Erst bin ich ausgerastet, dann hat Dr. Wichtig mich angeschrien. Es war beide Male derselbe Teppich.",
                "Eine Abmahnung und eine kaputte Tür an einem Tag. Die Tür zahle ich."
            ]
        },
        {
            id: "warn_rage", rank: 0, when: d => d.rageWarned,
            lines: [
                "Zwischendurch musste ich kurz in die Besenkammer. Egon hat von draußen gefragt, ob er später wiederkommen soll.",
                "Einmal bin ich laut geworden. Danach war es im Großraumbüro so still, dass man die Kühlung hörte.",
                "Ein Locher hat den Tag nicht überstanden. Ich habe ihn ~geworfen~ begraben, im gelben Sack."
            ]
        },
        {
            id: "warn_chef", rank: 0, when: d => d.chefWarned,
            lines: [
                "Abmahnung bekommen, mit Unterschrift und Durchschlag. Der Durchschlag ist für mich.",
                "Dr. Wichtig war heute ~unmöglich~ sehr laut. Mein Name kam vor, der Rest ging im Flur verloren.",
                "Dr. Wichtig hat mir gesagt, dass beim nächsten Mal hier jemand fliegt. Er hat dabei mich angesehen und auf Kevin gezeigt."
            ]
        }
    ],

    // A note added afterwards, only on days that were survived.
    postscript: [
        {
            id: "blind_hard", rank: 2, when: d => d.survived && d.blind && d.difficulty === 'hard',
            lines: [
                "Nachtrag: Den ganzen Montag keine einzige Zahl gesehen. Ich habe den Tag an der Tür vom Chef abgelesen: offen, zu, zugeknallt.",
                "Nachtrag: Blind durch einen Montag. Gabis 'Guten Morgen' hat gereicht, um zu wissen, wie es steht.",
                "Nachtrag: Alle Anzeigen waren aus, und es war Montag. Gegen vier wusste ich am Geräusch des Aufzugs, wer kommt."
            ]
        },
        {
            id: "blind_easy", rank: 2, when: d => d.survived && d.blind && d.difficulty === 'easy',
            lines: [
                "Nachtrag: Heute alle Anzeigen ausgeblendet. Es war ruhig im Kopf, wie in einem Auto ohne Radio.",
                "Nachtrag: Der ganze Tag ohne Zahlen. Wie es um mich steht, hat mir Frau Elster gesagt, ungefragt."
            ]
        },
        {
            id: "blind_normal", rank: 2, when: d => d.survived && d.blind,
            lines: [
                "Nachtrag: Heute sämtliche Anzeigen abgeschaltet und nach Gefühl gearbeitet. Das Gefühl war Hunger.",
                "Nachtrag: Blind gearbeitet, von acht bis Feierabend. Mittags fragte jemand, wie es steht. Ich habe 'Keine Ahnung' gesagt, und er war beruhigt.",
                "Nachtrag: Kein Balken, kein Zähler, den ganzen Tag. Ich habe die Tickets nach dem Klang des Telefons geschätzt."
            ]
        },
        {
            // The colleagues have been at the book (data_margins.js), the evening before.
            id: "post_noted_first", rank: 3, when: d => d.survived && d.notedFirst,
            lines: [
                "Nachtrag: In diesem Heft ist eine fremde Schrift. Ich habe zurückgeblättert, bis ich sie gefunden hatte, und dabei gelesen, was da alles steht.",
                "Nachtrag: Jemand hat in dieses Heft geschrieben, auf eine ältere Seite. Es liegt ab heute in der unteren Schublade, unter den Kabelbindern.",
                "Nachtrag: In meinem Tagebuch steht eine Notiz, die nicht von mir ist. Ich habe sie dreimal gelesen und das Heft dann in die Jacke gesteckt."
            ]
        },
        {
            id: "post_noted_egon", rank: 1, when: d => d.survived && d.noted === 'egon',
            lines: [
                "Nachtrag: Egon schreibt hier jetzt mit, in Großbuchstaben, wie auf einen Karton. Das Heft lag im Weg, sagt er.",
                "Nachtrag: Die Bleistiftnotiz weiter vorn ist von Egon. Den Stift trägt er hinterm Ohr."
            ]
        },
        {
            id: "post_noted_elster", rank: 1, when: d => d.survived && d.noted === 'elster',
            lines: [
                "Nachtrag: Frau Elster war an diesem Heft, mit rotem Stift und Lineal. Ob sie alles gelesen hat, habe ich gefragt. 'Stichproben', sagte sie."
            ]
        },
        {
            id: "post_noted_kevin", rank: 1, when: d => d.survived && d.noted === 'kevin',
            lines: [
                "Nachtrag: Kevin liest das hier. Hallo, Kevin.",
                "Nachtrag: Kevin schwört, dass er mein Tagebuch noch nie gesehen hat. Sein Daumen ist orange."
            ]
        },
        {
            id: "post_noted_chantal", rank: 1, when: d => d.survived && d.noted === 'chantal',
            lines: [
                "Nachtrag: In diesem Heft ist jetzt ein rosa Herz. Chantal hat heute zweimal gefragt, ob ich gern lese."
            ]
        },
        {
            id: "post_noted_chef", rank: 1, when: d => d.survived && d.noted === 'chef',
            lines: [
                "Nachtrag: Dr. Wichtig hat in mein Tagebuch geschrieben, mit dem Füller. Man sieht es noch zwei Seiten weiter."
            ]
        },
        {
            id: "post_noted_gabi", rank: 1, when: d => d.survived && d.noted === 'gabi',
            lines: [
                "Nachtrag: Gabi hat das Heft nur abgestaubt, sagt sie. Seitdem steht etwas in Lila drin."
            ]
        },
        {
            id: "post_noted_markus", rank: 1, when: d => d.survived && d.noted === 'markus',
            lines: [
                "Nachtrag: Markus hat in meinem Tagebuch gelesen. Er nennt es 'Content'."
            ]
        },
        {
            id: "post_noted_bello", rank: 1, when: d => d.survived && d.noted === 'bello',
            lines: [
                "Nachtrag: Auf einer der Seiten ist ein Pfotenabdruck. Er riecht nach Teich."
            ]
        },
        {
            id: "post_noted_gunter", rank: 1, when: d => d.survived && d.noted === 'gunter',
            lines: [
                "Nachtrag: In diesem Heft ist eine grüne Schrift, sehr klein und sehr höflich. Grüne Stifte haben wir gar nicht, ich war im Lager."
            ]
        },
        {
            id: "post_week_baggage", rank: 1, when: d => d.week && d.survived && d.weekDay < 5 && d.tickets > 1,
            lines: [
                "Nachtrag: {tickets} Tickets sind noch offen. Ich habe ihnen eine gute Nacht gewünscht, laut, und Egon stand in der Tür.",
                "Nachtrag: offene Tickets {tickets}. Auf dem Heimweg fiel mir ein, wie man eins davon löst. Zu Hause war es weg.",
                "Nachtrag: {tickets} Tickets für morgen. Ich habe einen Zettel an den Monitor geklebt, auf dem 'ja, ja' steht."
            ]
        },
        {
            id: "post_week_clean", rank: 1, when: d => d.week && d.survived && d.weekDay < 5 && d.tickets === 0,
            lines: [
                "Nachtrag: Die Warteschlange ist leer. Ich habe den Rechner trotzdem leise zugemacht.",
                "Nachtrag: Kein Ticket bleibt über Nacht offen. Beim Zähneputzen zweimal aufs Telefon gesehen."
            ]
        }
    ],

    // How a page ends. A day that ended early always has one, and so has the gala;
    // {party} is what a finale without lines of its own says.
    closing: [
        {
            id: "end_week_won", rank: 2, when: d => d.week && d.weekDay === 5 && d.end === 'WIN',
            lines: [
                "Der Rechner ist aus. Montag mache ich ihn wieder an.",
                "Wochenende. Das Diensttelefon liegt in der Schublade, unter dem Tacker.",
                "Fünf Tage. Gabi hat mir ein schönes Wochenende gewünscht, und ich habe vergessen, etwas zu antworten. Von unterwegs habe ich ihr geschrieben: 'Dir auch.'"
            ]
        },
        {
            id: "end_week_thursday", rank: 2, when: d => d.week && d.weekDay === 4 && d.end === 'WIN',
            lines: [
                "Morgen ist Freitag. Ich habe das Hemd schon ~gebügelt~ rausgelegt.",
                "Noch ein Tag. Ich habe den Wecker dreimal kontrolliert und ihn dabei einmal ausgeschaltet."
            ]
        },
        {
            id: "end_week_night", rank: 1, when: d => d.week && d.weekDay < 5 && d.end === 'WIN',
            lines: [
                "Noch {restdays} Tage. Ich habe sie auf die Schreibtischunterlage gemalt und den heutigen durchgestrichen.",
                "Jetzt noch Wäsche. Das Hemd mit dem Fleck muss bis Freitag reichen.",
                "Der Rechner rechnet die Nacht durch. Ich habe ihm das Fenster gekippt gelassen.",
                "Zu Hause gab es Brot."
            ]
        },
        {
            id: "end_win_empty", rank: 1, when: d => d.end === 'WIN' && d.tickets === 0,
            lines: [
                "Die Liste ist leer. Bis ich die Jacke anhatte, war sie es immer noch.",
                "Halb fünf und nichts mehr offen. Ich bin noch zehn Minuten sitzen geblieben, um es mir anzusehen."
            ]
        },
        {
            id: "end_win_close", rank: 1, when: d => d.end === 'WIN' && d.peakValue >= 85,
            lines: [
                "Gabi hat mir beim Gehen ein Taschentuch in die Hand gedrückt. Ich weiß nicht, was sie gesehen hat.",
                "Am Empfang stand ein leerer Karton. Gabi hat gesagt, der sei für etwas anderes."
            ]
        },
        {
            id: "end_win_more", rank: 0, when: d => d.end === 'WIN',
            lines: [
                "Feierabend um halb fünf. Um 16:31 hat es noch einmal geklingelt.",
                "Das Licht im Flur ist beim Rausgehen von allein ausgegangen. Ich habe mich bedankt.",
                "Die Tasse gespült. Morgen ist sie wieder weg.",
                "Der Aufzug kam sofort. Ich bin trotzdem gelaufen.",
                "Beim Abendbrot hat das Telefon gebrummt, bis es vom Tisch gefallen ist.",
                "Morgen ist die Tastatur dran. Unter dem N liegt etwas.",
                "Kurz vor dem Einschlafen fiel mir ein, dass in der Küche noch das Fenster offen steht.",
                "Den Rest schreibe ich morgen, falls morgen nichts passiert."
            ]
        },
        {
            id: "end_rage", rank: 0, when: d => d.end === 'RAGE',
            lines: [
                "Geschrieben auf dem Parkplatz. Der Monitor liegt neben mir.",
                "Ich habe alles gesagt, was ich seit Monaten sagen wollte. Am Ende kam auch noch der Speiseplan dran.",
                "Die Tür war aus Glas. Das wusste ich.",
                "Frau Elster hat mir den Monitor in Rechnung gestellt. Er lag noch auf der Treppe."
            ]
        },
        {
            id: "end_tickets", rank: 0, when: d => d.end === 'TICKETS',
            lines: [
                "Zum Schluss hat mir das Ticketsystem selbst ein Ticket geschickt. Betreff: Ticketsystem.",
                "Dr. Wichtig hat den Stecker gezogen. Zum ersten Mal war es der richtige.",
                "Beim letzten Ticket ging das Fenster nicht mehr auf. Da habe ich die Jacke geholt."
            ]
        },
        {
            id: "end_fired", rank: 0, when: d => d.end === 'FIRED',
            lines: [
                "Der Karton stand schon am Empfang. Mein Name war falsch geschrieben.",
                "Mein Zugang war gesperrt, bevor der Aufzug kam. So schnell war die IT noch nie, und ich saß gar nicht am Platz.",
                "Egon hat mir den Karton bis zur Schranke getragen. Obenauf lag ein Schraubenzieher, der nicht mir gehört."
            ]
        },
        {
            id: "end_party", rank: 0, when: d => d.end === 'PARTY',
            lines: [
                "Und abends die Gala. {party}"
            ]
        }
    ]
};
