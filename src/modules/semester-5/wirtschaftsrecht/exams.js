// Eigene Trainingsaufgaben auf Grundlage der neun Vorlesungs-PDFs.
// Dauer und Punkte sind Trainingsvorgaben, kein offizielles Prüfungsformat.
export const exams = [
  {
    "id": "wr-probeklausur-a",
    "title": "Trainingsklausur A · Wirtschaftsrecht 2",
    "label": "Alle neun Vorlesungen",
    "description": "Quellenbasierte Fallprüfung über alle neun Vorlesungen mit ausformulierten Musterlösungen. Aufgabenfassung, 150 Minuten und 100 Punkte sind eigene Trainingsvorgaben; ein offizielles Klausurformat ist damit nicht belegt.",
    "durationMinutes": 150,
    "totalPoints": 100,
    "isDemo": false,
    "topics": [
      "Kaufleute",
      "Handelsregister",
      "Firmenrecht",
      "Prokura und Handlungsvollmacht",
      "Handelsvertreter",
      "Handelsgeschäfte und Handelskauf",
      "Personengesellschaften",
      "GmbH",
      "Verein, AG und SE"
    ],
    "instructions": [
      "Bearbeite alle zehn Aufgaben mit Sachverhaltsbezug und nenne die maßgeblichen Normen.",
      "Löse jeden Fall getrennt; die Varianten aus den Vorlesungen bilden keine durchgehende gemeinsame Sachverhaltskette.",
      "Zeit, Punkte und Bewertungshinweise sind frei gesetzte Trainingsvorgaben, keine Angaben zu einer offiziellen Prüfung.",
      "Nutze zum Training die bereitgestellten Gesetzestexte; eine reale Hilfsmittelzulassung wird damit nicht behauptet.",
      "Für die Aufgaben 9 und 10 zu Verein, AG und SE enthält die Gesetzessammlung nur einzelne Normen; arbeite dort mit den Normschemata aus Vorlesung 9. Die im Topic markierten Abweichungen zum heutigen Recht bleiben ausdrücklich gekennzeichnet.",
      "Rechtsaussagen beziehen sich auf die Vorlesungsunterlagen WS 2026/2027. Quellenstreitstände und dort genannte Unsicherheiten kenntlich lassen."
    ],
    "sections": [
      {
        "id": "wr-a-teil-1",
        "title": "Teil 1 · Kaufmann, Register, Firma und Vertretung",
        "points": 40,
        "tasks": [
          {
            "id": "wr-a-aufgabe-01",
            "topicId": "wr-kaufleute",
            "type": "open",
            "title": "Anna am Küchentisch",
            "points": 10,
            "task": "Anna bietet dauerhaft entgeltliche einfache Webseiten an. Sie arbeitet allein, hat wenige gleichartige Aufträge, kein Lager und keine Kredit- oder Lieferantenbeziehungen. Eine einfache Übersicht über Aufträge, Rechnungen und Zahlungen genügt. Sie ist nicht eingetragen. Prüfe Gewerbe, Istkaufmannsstatus und die Unternehmereigenschaft bei einer betrieblichen Visitenkartenbestellung. Erläutere, wie sie freiwillig den Kaufmannsstatus erwerben kann.",
            "solution": "Die dauerhafte selbständige, planmäßige, nach außen erkennbare und entgeltliche Tätigkeit ist im Quellenfall Gewerbe. In der Gesamtwürdigung nach Art und Umfang ist keine kaufmännische Einrichtung erforderlich: Kleingewerbe, kein Istkaufmann nach § 1 Abs. 2 HGB. Keine starre Eurogrenze anwenden. Die Bestellung der Visitenkarten erfolgt in Ausübung der gewerblichen Tätigkeit, deshalb ist Anna Unternehmerin nach § 14 BGB. Freiwillige Eintragung nach § 2 HGB macht sie konstitutiv zur Kannkauffrau; bloßer Antrag genügt nicht.",
            "gradingHints": [
              "Gewerbemerkmale am Sachverhalt prüfen: 3 P.",
              "Organisationsbedarf, Gesamtwürdigung und Kleingewerbe: 3 P.",
              "Unternehmereigenschaft geschäftsbezogen begründen: 2 P.",
              "§ 2 HGB und konstitutive Eintragung: 2 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 1 · Folien 17–24"
          },
          {
            "id": "wr-a-aufgabe-02",
            "topicId": "wr-handelsregister",
            "type": "open",
            "title": "Paula geht – die Löschung fehlt",
            "points": 10,
            "task": "Die GmbH widerruft am Montag wirksam Paulas eingetragene Prokura. Die Löschung wird mehrere Wochen nicht angemeldet. In dieser Zeit kauft Paula im Namen der GmbH bei DataRack Server für 60.000 Euro. DataRack kennt den Widerruf nicht. Prüfe materielle Vertretungsmacht und Bindung der GmbH. Ändert es etwas, wenn DataRack keinen Registerauszug angesehen hat?",
            "solution": "Mit dem Widerruf ist die Prokura materiell nach § 52 Abs. 1 HGB erloschen. Ohne weitere Grundlage handelt Paula als Vertreterin ohne Vertretungsmacht (§ 177 BGB). Das Erlöschen ist nach § 53 Abs. 2 HGB eintragungspflichtig, aber nicht eingetragen. § 15 Abs. 1 HGB schützt den Dritten ohne positive Kenntnis: Die GmbH kann DataRack den Widerruf nicht entgegenhalten und wird an den Kauf über 60.000 Euro gebunden. Fahrlässigkeit schadet im Rahmen dieser Norm nicht; tatsächliche Registereinsicht ist für den abstrakten Schutz nicht erforderlich.",
            "gradingHints": [
              "Materielles Erlöschen von Registerstand trennen: 3 P.",
              "Eintragungspflicht und Voraussetzungen des § 15 Abs. 1 HGB: 4 P.",
              "Vertragsbindung und Betrag: 1 P.",
              "Keine notwendige Einsicht; nur positive Kenntnis schadet: 2 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 2 · Folien 18–21"
          },
          {
            "id": "wr-a-aufgabe-03",
            "topicId": "wr-firmenrecht",
            "type": "open",
            "title": "Nur der Name PixelCraft",
            "points": 10,
            "task": "Oliver Brandt betreibt die Webagentur PixelCraft e.K. Er bietet der Weber Digital Studio GmbH nur den Namen für 30.000 Euro an; Betrieb, Kunden und Mitarbeiter will er behalten. Prüfe, ob die Firma isoliert übertragen werden kann. Grenze Firma und Marke ab und erläutere, welche Alternative die Quelle nennt.",
            "solution": "Die Firma ist der Name des Kaufmanns (§ 17 HGB), nicht das Unternehmen und nicht automatisch eine Marke. § 23 HGB verbietet die Veräußerung der Firma ohne das Handelsgeschäft; der hohe Kaufpreis ändert daran nichts. Der prägende Kern des Unternehmens müsste mitgehen. Auch eine isolierte Firmenlizenz wird in der Quelle verneint. Eine Marke kann dagegen nach § 27 MarkenG übertragen oder nach § 30 MarkenG lizenziert werden; sie bleibt ein Kennzeichen und ist keine Übertragung der Firma als solcher.",
            "gradingHints": [
              "Begriff Firma und Abgrenzung zum Unternehmen: 2 P.",
              "§ 23 HGB und Anwendung auf beibehaltenen Betrieb: 4 P.",
              "Firmenlizenz im Quellenansatz abgrenzen: 1 P.",
              "Markenübertragung/-lizenz als gesonderte Alternative: 3 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 3 · Folien 5–8, 37–40"
          },
          {
            "id": "wr-a-aufgabe-04",
            "topicId": "wr-prokura-und-handlungsvollmacht",
            "type": "open",
            "title": "Loft, Grundschuld und Lagerhalle",
            "points": 10,
            "task": "Die Gesamtprokuristen Bernd und Carla handeln gemeinsam: Sie kaufen für die GmbH ein Loft für 900.000 Euro, bestellen daran eine Grundschuld und verkaufen die Lagerhalle der GmbH. Eine besondere Grundstücksbefugnis wurde nie erteilt. Prüfe die drei Geschäfte und die Möglichkeit einer Genehmigung; erhalte die in der Quelle genannte Streitfrage zur Kaufpreisfinanzierung.",
            "solution": "Das gemeinsame Handeln genügt der Gesamtprokura nach § 48 Abs. 2 HGB. Der Grundstückserwerb ist grundsätzlich von § 49 Abs. 1 HGB gedeckt; § 49 Abs. 2 HGB nimmt ihn nicht aus. Belastung durch Grundschuld und Veräußerung der Lagerhalle verlangen besondere Befugnis, die fehlt. Nach der Quellenlösung sind beide nicht gedeckt und nach § 177 BGB genehmigungsbedürftig; Anna kann als zuständige Vertreterin der GmbH genehmigen. Die Quelle weist ausdrücklich darauf hin, dass eine Ausnahme für Kaufpreisfinanzierung umstritten ist; die Grundschuld ist deshalb nicht als vorbehaltlos eindeutige Ausnahme darzustellen.",
            "gradingHints": [
              "Gemeinsames Handeln und Gesamtprokura: 1 P.",
              "Erwerb gedeckt, nachvollziehbare Normbegründung: 3 P.",
              "Belastung und Veräußerung ohne besondere Befugnis: 3 P.",
              "§ 177 BGB und Genehmigung: 2 P.",
              "Streitfrage der Kaufpreisfinanzierung kenntlich: 1 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 4 · Folien 18–21"
          }
        ]
      },
      {
        "id": "wr-a-teil-2",
        "title": "Teil 2 · Vertrieb, Handelsgeschäfte und Gesellschaften",
        "points": 40,
        "tasks": [
          {
            "id": "wr-a-aufgabe-05",
            "topicId": "wr-handelsvertreter",
            "type": "open",
            "title": "Bistro Bella und Max’ Zusage",
            "points": 10,
            "task": "Max vermittelt für die GmbH den Vertrag mit Bella über 18.000 Euro. Bella zahlt nicht; eine Bonitätsauskunft hätte schon bei Vertragsschluss deutliche Warnungen gezeigt, Max hat keine eingeholt. Später sagt er am Telefon zu, für Bella und zwei weitere bestimmte Kunden gegen zwei Prozent Extravergütung einzustehen; Anna stimmt telefonisch zu. Prüfe Ausfallrisiko, Pflichtverletzung und Wirksamkeit des Delkredere.",
            "solution": "Grundsätzlich trägt die GmbH als Unternehmerin den Kundenausfall; Max garantiert ohne vereinbartes Delkredere nicht die 18.000 Euro. Davon zu trennen ist Schadensersatz wegen verletzter Interessenwahrung und Sorgfalt: Unterlassene Bonitätsprüfung trotz erkennbarer Warnung kann nach § 86 Abs. 1, 3 HGB und § 280 BGB eine Haftung auslösen; die Quelle nennt auch Mitverschulden (§ 254 BGB). Für Delkredere verlangt § 86b HGB bestimmte Geschäfte oder Dritte und Schriftform. Die Kundenbestimmtheit allein genügt nicht: Die Telefonzusage ist formnichtig (§ 125 BGB). Bei wirksamer Vereinbarung steht eine besondere Delkredereprovision zu, die nicht im Voraus ausgeschlossen werden kann.",
            "gradingHints": [
              "Ausfallrisiko und fehlende Garantie trennen: 2 P.",
              "Pflichtverletzung, Anspruch und Mitverschulden: 3 P.",
              "Bestimmtheit plus Schriftform; Telefonzusage nichtig: 3 P.",
              "Besondere nicht vorab ausschließbare Provision: 2 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 5 · Folien 22–25"
          },
          {
            "id": "wr-a-aufgabe-06",
            "topicId": "wr-handelsgeschaefte-und-handelskauf",
            "type": "open",
            "title": "Zwanzig Laptops im Lager",
            "points": 10,
            "task": "Beim beiderseitigen Handelskauf werden am 3. November 20 Laptops geliefert. Ungeöffnet lagern sie bis zum 24. November; dann werden sofort sichtbare Displaybrüche gerügt. Ein bei Eingangsprüfung nicht erkennbarer Speicherfehler wird am 12. Januar ermittelt und am 13. Januar konkret per E-Mail gerügt; erste Abstürze gab es schon Anfang Januar. Prüfe die beiden Mängel getrennt und benenne die Unsicherheit.",
            "solution": "§ 377 HGB verlangt nach Ablieferung unverzügliche Untersuchung und bei offenen Mängeln unverzügliche Anzeige. Für die erkennbaren Displayschäden ist die Rüge vom 24. November nach Lieferung am 3. November zu spät: Genehmigungsfiktion, Mängelrechte aus diesen Schäden verloren; der geplante Nutzungsbeginn am 1. Dezember hilft nicht. Der Speicherfehler ist verdeckt: Rüge unverzüglich nach Entdeckung (§ 377 Abs. 3), rechtzeitige Absendung genügt nach Abs. 4. Bei Entdeckung am 12. Januar ist die Anzeige am 13. Januar im Quellenfall rechtzeitig. Die Quelle warnt aber: Waren die ersten Abstürze bereits Entdeckung, kann die Frist früher begonnen haben. Arglist nach Abs. 5 ist nicht ersichtlich.",
            "gradingHints": [
              "§ 377-Voraussetzungen und offene Displaymängel: 3 P.",
              "Genehmigungsfiktion und irrelevanter späterer Nutzungsbeginn: 2 P.",
              "Verdeckter Fehler, Entdeckung und Absendung: 3 P.",
              "Unsicherheit früherer Abstürze und Arglistabgrenzung: 2 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 6 · Folien 54–57"
          },
          {
            "id": "wr-a-aufgabe-07",
            "topicId": "wr-personengesellschaften",
            "type": "open",
            "title": "Felix bestellt allein",
            "points": 10,
            "task": "Anna und Felix betreiben eine rechtsfähige GbR; eine abweichende Vertretungsregel besteht nicht. Felix bestellt allein im Gesellschaftsnamen eine Küche für 18.000 Euro. Anna verweigert die Genehmigung. Später beauftragt Felix wegen eines nächtlichen Rohrbruchs bei unerreichbarer Anna den Notdienst für 900 Euro. Prüfe Innenverhältnis, Außenverhältnis und Folgen in beiden Fällen.",
            "solution": "Geschäftsführung (§ 715 Abs. 3 BGB) und Vertretung (§ 720 Abs. 1 BGB) sind grundsätzlich gemeinschaftlich. Für die Küche fehlt Felix die Einzelvertretungsmacht; der Vertrag ist nach § 177 BGB zunächst schwebend unwirksam. Anna kann im Quellenfall die Genehmigung verweigern; dann wird die GbR nicht gebunden, Felix wird auf § 179 BGB geprüft. Beim Rohrbruch erlaubt § 715a BGB das erforderliche Notgeschäft im Innenverhältnis, schafft aber keine Vertretungsmacht. Außen bleibt § 177 BGB zu prüfen; nach der Quellenlösung muss Anna wegen der Treuepflicht genehmigen, dann schuldet die GbR die 900 Euro. Bei Bestellung im eigenen Namen behandelt die Quelle alternativ Aufwendungsersatz nach § 716 Abs. 1 BGB.",
            "gradingHints": [
              "Dürfen und Können samt gemeinschaftlicher Grundregel: 2 P.",
              "Küchenfall: fehlende Vertretungsmacht, Genehmigung, § 179: 3 P.",
              "Notgeschäftsführung ohne automatische Vertretung: 3 P.",
              "Genehmigungspflicht/900 Euro und alternative eigene Bestellung: 2 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 7 · Folien 10–13"
          },
          {
            "id": "wr-a-aufgabe-08",
            "topicId": "wr-gmbh",
            "type": "open",
            "title": "Zwei Wege der Einlagenrückzahlung",
            "points": 10,
            "task": "Lea zahlt 10.000 Euro Bareinlage ein und erhält den Betrag vereinbarungsgemäß vier Tage später als Darlehen zurück; die Anmeldung legt dies nicht offen. Anna zahlt 15.000 Euro ein; die GmbH kauft im Zusammenhang damit private Rechner für 15.000 Euro von ihr, deren Wert nur 9.000 Euro beträgt. Ordne beide Gestaltungen ein und ermittle die noch offenen Einlagen.",
            "solution": "Leas Gestaltung ist Hin- und Herzahlen (§ 19 Abs. 5 GmbHG). Befreiung setzt einen vollwertigen, jederzeit fälligen Rückgewähranspruch und Offenlegung in der Anmeldung voraus. Die Quelle hält die Vollwertigkeit für zweifelhaft; jedenfalls fehlt Offenlegung. Die 10.000 Euro sind nicht wirksam geleistet und bleiben offen. Annas Gestaltung ist verdeckte Sacheinlage (§ 19 Abs. 4 GmbHG): Die Geldeinlage soll wirtschaftlich durch die Rechner ersetzt werden. Kauf und Übereignung bleiben wirksam; der von Anna nachzuweisende Sachwert von 9.000 Euro wird angerechnet. Es bleiben 6.000 Euro offen. Die Quelle nennt zusätzlich Haftungs- und Strafbarkeitsrisiken bei falscher Versicherung der freien Verfügung, ohne die Fälle als folgenloses Darlehen/Kauf zu behandeln.",
            "gradingHints": [
              "Lea: § 19 Abs. 5 und Voraussetzungen: 3 P.",
              "Fehlende Offenlegung und offene 10.000 Euro: 2 P.",
              "Anna: verdeckte Sacheinlage, wirksame Verträge: 2 P.",
              "Wertanrechnung/Beweislast und offene 6.000 Euro: 3 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 8 · Folien 14–17"
          }
        ]
      },
      {
        "id": "wr-a-teil-3",
        "title": "Teil 3 · Verein, AG und SE",
        "points": 20,
        "tasks": [
          {
            "id": "wr-a-aufgabe-09",
            "topicId": "wr-verein-ag-und-se",
            "type": "open",
            "title": "Der Kauf ohne Zustimmung",
            "points": 10,
            "task": "Anna und Sophie Lang kaufen für die Weber Cloud AG ein Unternehmen für 3 Millionen Euro ohne die für Erwerbe über 1 Million Euro erforderliche Aufsichtsratszustimmung. Bücher und Wertgutachten prüfen sie nicht. Es entsteht ein Schaden von 2 Millionen Euro. Prüfe Außenwirksamkeit, interne Pflichtverletzung, Business Judgment Rule und Haftung. Darf der Aufsichtsrat wegen erteilter Entlastung auf die Verfolgung verzichten?",
            "solution": "Der Erwerb ist nach außen wirksam, weil die Vertretungsmacht unbeschränkbar ist (§ 82 Abs. 1 AktG). Innen wurde der Zustimmungsvorbehalt verletzt (§§ 82 Abs. 2, 111 Abs. 4 AktG). Der Rechtsverstoß ist keine Ermessensentscheidung; ohne Prüfung fehlt zudem angemessene Information für § 93 Abs. 1 Satz 2 AktG. Beide haften der AG gesamtschuldnerisch für den Schaden von 2 Millionen Euro und müssen ihre Sorgfalt beweisen (§ 93 Abs. 2 AktG). Der Aufsichtsrat muss aussichtsreiche Ansprüche grundsätzlich verfolgen (ARAG/Garmenbeck); sonst droht eigene Haftung (§ 116 AktG). Entlastung ist kein Verzicht (§ 120 Abs. 2 Satz 2 AktG). Ein Verzicht setzt unter anderem drei Jahre und Zustimmung der Hauptversammlung voraus (§ 93 Abs. 4 AktG).",
            "gradingHints": [
              "Außenwirksamkeit und interne Pflichtverletzung: 3 P.",
              "Informationsgrundlage und BJR: 2 P.",
              "Schaden, Gesamtschuld und Beweislast: 2 P.",
              "Verfolgungspflicht und Entlastung versus Verzicht: 3 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 9 · Folien 30–37"
          },
          {
            "id": "wr-a-aufgabe-10",
            "topicId": "wr-verein-ag-und-se",
            "type": "open",
            "title": "Beschlüsse, Vorstand und Hauptversammlung",
            "points": 10,
            "task": "A: Im Verein mit 30 Mitgliedern stimmen 16 von 20 Anwesenden für eine Zweckänderung. Die Einladung nennt nur „Satzungsänderung“. Ist der Beschluss wirksam? B: Anna schließt für die AG allein einen Lizenzvertrag. Die Satzung schweigt zur Vertretung. Später widerruft der Aufsichtsrat ihre Bestellung allein wegen strategischer Differenzen. Prüfe Vertrag und Widerruf. C: Der Vorstand will das Plattformgeschäft mit 80 Prozent von Umsatz und Vermögen ausgliedern. Er hält die Hauptversammlung für unzuständig. Zu einer Versammlung lädt er ohne Satzungsregel per E-Mail 14 Tage vorher; Tim Hofer fehlt. Prüfe Zuständigkeit und Einberufungsmängel nach der Quelle.",
            "solution": "A: Der Beschluss ist unwirksam. Die pauschale Ankündigung bezeichnet den Gegenstand nicht bestimmt genug (§ 32 Abs. 1 Satz 2 BGB). Für die Zweckänderung müssen alle 30 Mitglieder zustimmen (§ 33 Abs. 1 Satz 2 BGB); 16 von 20 reichen trotz 80 Prozent nicht. B: Bei schweigender Satzung gilt Gesamtvertretung (§ 78 Abs. 2 Satz 1 AktG); Annas Vertrag ist zunächst schwebend unwirksam und kann durch Sophie Lang genehmigt werden. Strategische Differenzen sind im Quellenfall kein wichtiger Grund für den Widerruf (§ 84 Abs. 4 AktG). Er wirkt dennoch bis zur rechtskräftigen Feststellung des Gegenteils; Anna muss klagen. C: Bei dem tiefen Eingriff in Aktionärsrechte verlangt die Quelle einen Hauptversammlungsbeschluss mit Dreiviertelmehrheit (Holzmüller/Gelatine); die Außenvertretung bleibt nach § 82 Abs. 1 AktG unberührt. E-Mail ohne Satzungsregel verfehlt die Form (§ 121 Abs. 4 AktG), Beschlüsse sind nichtig (§ 241 Nr. 1 AktG). 14 statt mindestens 30 Tagen verfehlen die Frist (§ 123 Abs. 1 AktG): Anfechtbarkeit. Keine Heilung durch Vollversammlung, weil Tim fehlt (§ 121 Abs. 6 AktG).",
            "gradingHints": [
              "A: unbestimmte Ankündigung und Zustimmung aller 30 Mitglieder: 3 P.",
              "B: Gesamtvertretung/Genehmigung sowie fehlender wichtiger Grund/Wirkung bis zur Feststellung: 3 P.",
              "C: ungeschriebene Zuständigkeit und Mehrheit, Form/Nichtigkeit, Frist/Anfechtbarkeit und keine Heilung: 4 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 9 · Stationen 3, 6 und 9 · Folien 14–17, 26–29, 38–41"
          }
        ]
      }
    ]
  },
  {
    "id": "wr-probeklausur-b",
    "title": "Trainingsklausur B · Wirtschaftsrecht 2",
    "label": "Alle neun Vorlesungen",
    "description": "Quellenbasierte Fallprüfung über alle neun Vorlesungen mit ausformulierten Musterlösungen. Aufgabenfassung, 150 Minuten und 100 Punkte sind eigene Trainingsvorgaben; ein offizielles Klausurformat ist damit nicht belegt.",
    "durationMinutes": 150,
    "totalPoints": 100,
    "isDemo": false,
    "topics": [
      "Kaufleute",
      "Handelsregister",
      "Firmenrecht",
      "Prokura und Handlungsvollmacht",
      "Handelsvertreter",
      "Handelsgeschäfte und Handelskauf",
      "Personengesellschaften",
      "GmbH",
      "Verein, AG und SE"
    ],
    "instructions": [
      "Bearbeite alle zehn Aufgaben mit Sachverhaltsbezug und nenne die maßgeblichen Normen.",
      "Löse jeden Fall getrennt; die Varianten aus den Vorlesungen bilden keine durchgehende gemeinsame Sachverhaltskette.",
      "Zeit, Punkte und Bewertungshinweise sind frei gesetzte Trainingsvorgaben, keine Angaben zu einer offiziellen Prüfung.",
      "Nutze zum Training die bereitgestellten Gesetzestexte; eine reale Hilfsmittelzulassung wird damit nicht behauptet.",
      "Für die Aufgaben 9 und 10 zu Verein, AG und SE enthält die Gesetzessammlung nur einzelne Normen; arbeite dort mit den Normschemata aus Vorlesung 9. Die im Topic markierten Abweichungen zum heutigen Recht bleiben ausdrücklich gekennzeichnet.",
      "Rechtsaussagen beziehen sich auf die Vorlesungsunterlagen WS 2026/2027. Quellenstreitstände und dort genannte Unsicherheiten kenntlich lassen."
    ],
    "sections": [
      {
        "id": "wr-b-teil-1",
        "title": "Teil 1 · Kaufmann, Register, Firma und Vertretung",
        "points": 40,
        "tasks": [
          {
            "id": "wr-b-aufgabe-01",
            "topicId": "wr-kaufleute",
            "type": "open",
            "title": "Der Sonnenhof",
            "points": 10,
            "task": "Stefan Brunner betreibt als Einzelunternehmer den Sonnenhof mit 120 Hektar, Milchkühen, Kartoffeln und Getreide. Der Umsatz eigener Erzeugnisse beträgt rund 600.000 Euro; kaufmännische Organisation ist erforderlich, eine Registereintragung fehlt. Ein neuer Webshop verkauft ausschließlich eigene Erzeugnisse und bringt weitere rund 150.000 Euro. Prüfe den Status vor und nach dem Webshop. Erläutere den Weg zum Kaufmann und die Abgrenzung zu einem verselbständigten Handelsbetrieb.",
            "solution": "Für Land- und Forstwirtschaft gilt § 1 HGB nach § 3 Abs. 1 HGB nicht. Größe und Organisationsbedarf machen Stefan ohne Eintragung nicht automatisch zum Istkaufmann. Der Webshop bleibt ein neuer Absatzweg für ausschließlich eigene Erzeugnisse; er macht aus dem Hof keinen selbständigen Warenhandelsbetrieb. Der große Hof kann durch Eintragung nach § 3 Abs. 2 HGB konstitutiv Kaufmann werden. Ein wirtschaftlich untergeordnetes Nebengewerbe folgt § 3 Abs. 3 HGB dem Hof; ein verselbständigter Handelsbetrieb ist dagegen gesondert nach § 1 HGB zu beurteilen. Umsatz allein ist keine feste Grenze.",
            "gradingHints": [
              "Landwirtschaft und Ausschluss von § 1: 3 P.",
              "Webshop als Absatzweg eigener Erzeugnisse: 2 P.",
              "Konstitutive Eintragung nach § 3 Abs. 2: 2 P.",
              "Nebengewerbe/Verselbständigung und keine starre Umsatzgrenze: 3 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 1 · Folien 29–36"
          },
          {
            "id": "wr-b-aufgabe-02",
            "topicId": "wr-handelsregister",
            "type": "open",
            "title": "Falsch eingetragene Einzelprokura",
            "points": 10,
            "task": "Die GmbH erteilt Paula und Martin Gesamtprokura. Wegen eines Fehlers in Annas Anmeldung wird Paula als allein vertretungsberechtigt eingetragen. HardTech prüft den Auszug und kauft mit Paula allein Netzwerktechnik für 90.000 Euro; die Unrichtigkeit kennt HardTech nicht. Prüfe die Bindung der GmbH. Wie ändert sich die Diskussion, wenn allein das Registergericht den Fehler verursacht?",
            "solution": "Materiell besteht Gesamtprokura (§ 48 Abs. 2 HGB), sodass Paula allein nicht hinreichend vertreten kann. § 15 Abs. 3 HGB schützt den Dritten bei unrichtig publizierter eintragungspflichtiger Tatsache ohne Kenntnis der Unrichtigkeit. Der Fehler in Annas Anmeldung ist der GmbH zurechenbar; nach beiden in der Quelle genannten Ansichten darf HardTech sich auf die Einzelprokura berufen, die GmbH wird über 90.000 Euro gebunden. Beim reinen Gerichtsfehler ist der Streit offenzulegen: Die verbreitete Auffassung fordert zurechenbare Veranlassung und verneint insoweit Bindung; die Gegenansicht argumentiert mit dem Wortlaut auch zugunsten eines Schutzes bei Gerichtsfehlern. Die Quelle nennt ergänzend Amtshaftung. Keine der Ansichten als allein unstreitige Rechtslage ausgeben.",
            "gradingHints": [
              "Materielle Gesamtprokura von Registerlage trennen: 2 P.",
              "Voraussetzungen des § 15 Abs. 3: 3 P.",
              "Zurechenbarer Anmeldungsfehler und Vertragsbindung: 2 P.",
              "Gerichtsfehler: beide Ansichten, Veranlassung und Amtshaftung: 3 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 2 · Folien 26–29"
          },
          {
            "id": "wr-b-aufgabe-03",
            "topicId": "wr-firmenrecht",
            "type": "open",
            "title": "Alter Name, alte Rechnung",
            "points": 10,
            "task": "Die PixelCraft GmbH übernimmt Olivers Handelsgeschäft und führt PixelCraft weiter. ServerPark verlangt 25.000 Euro für vor dem Erwerb erbrachte Serverleistungen. Der Kaufvertrag lässt Altverbindlichkeiten beim Verkäufer; diese Klausel ist weder eingetragen noch ServerPark mitgeteilt. Prüfe die Außenhaftung der Erwerberin und Olivers, den Innenausgleich sowie die Frage, ob Annas Muttergesellschaft und Anna persönlich automatisch mithaften.",
            "solution": "§ 25 Abs. 1 HGB: Erwerb eines Handelsgeschäfts unter Lebenden, Fortführung des Geschäfts und der Firma sowie betriebliche Altschuld begründen die Haftung der PixelCraft GmbH. Die interne Klausel genügt gegenüber ServerPark nicht; § 25 Abs. 2 HGB verlangt die in der Quelle genannte unverzügliche Eintragung/Bekanntmachung oder Mitteilung. PixelCraft GmbH schuldet 25.000 Euro. Oliver haftet daneben gesamtschuldnerisch; die Quelle behandelt seine zeitlich begrenzte Nachhaftung nach § 26 HGB. Intern ist Erstattung durch Oliver nach § 426 BGB und dem Kaufvertrag zu prüfen. Die Weber Digital Studio GmbH als Mutter und Anna persönlich haften im Quellenfall nicht allein wegen Beteiligung oder Geschäftsführung (§ 13 Abs. 2 GmbHG).",
            "gradingHints": [
              "Erwerberhaftung: vier Voraussetzungen und Anwendung: 3 P.",
              "Unwirksamer bloß interner Ausschluss: 2 P.",
              "Oliver/Gesamtschuld/Nachhaftung und Innenausgleich: 3 P.",
              "Keine automatische Haftung von Muttergesellschaft und Anna: 2 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 3 · Folien 46–49"
          },
          {
            "id": "wr-b-aufgabe-04",
            "topicId": "wr-prokura-und-handlungsvollmacht",
            "type": "open",
            "title": "Evas Handlungsvollmacht",
            "points": 10,
            "task": "Eva hat Vollmacht für alle gewöhnlichen Agenturgeschäfte; intern sind Bestellungen auf 20.000 Euro begrenzt. Sie mietet einen Kopierer für 15.000 Euro, kauft gewöhnliche Software für 25.000 Euro bei einem Händler ohne Kenntnis oder Kennenmüssen der Grenze und nimmt ohne besondere Darlehensbefugnis 30.000 Euro Bankkredit auf. Prüfe die Geschäfte und vergleiche die Handlungsvollmacht mit Prokura.",
            "solution": "Eva besitzt eine Generalhandlungsvollmacht im gewöhnlichen Rahmen (§ 54 Abs. 1 HGB). Der Kopierer und die im Fall gewöhnliche Software sind gedeckt. Die bloß interne Bestellgrenze wirkt nach § 54 Abs. 3 HGB nur, wenn der Dritte sie kannte oder kennen musste; der Softwarehändler ist nach der Aufgabenangabe nicht betroffen. Für Darlehen verlangt § 54 Abs. 2 HGB eine besondere Befugnis, die fehlt; das Bankdarlehen ist nicht gedeckt. Prokura erfasst nach § 49 Abs. 1 HGB Geschäfte irgendeines Handelsgewerbes einschließlich ungewöhnlicher Geschäfte und grundsätzlich Darlehen; ihre sonstigen internen Grenzen sind nach § 50 Abs. 1 HGB grundsätzlich außen unwirksam, Missbrauch bleibt gesondert zu prüfen.",
            "gradingHints": [
              "§ 54 Abs. 1 und gewöhnlicher Rahmen: 2 P.",
              "Kopierer/Software und Kenntnisregel der internen Grenze: 3 P.",
              "Darlehen ohne besondere Befugnis nicht gedeckt: 2 P.",
              "Vergleich mit Prokura einschließlich interner Grenzen: 3 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 4 · Folien 14–17, 22–25, 42–45"
          }
        ]
      },
      {
        "id": "wr-b-teil-2",
        "title": "Teil 2 · Vertrieb, Handelsgeschäfte und Gesellschaften",
        "points": 40,
        "tasks": [
          {
            "id": "wr-b-aufgabe-05",
            "topicId": "wr-handelsvertreter",
            "type": "open",
            "title": "Max’ Ausgleich",
            "points": 10,
            "task": "Max hat 60 weiterbestellende Kunden geworben. Der Vertrag enthält einen vorab vereinbarten Ausschluss des Ausgleichs. Seine Jahresprovisionen betragen 30.000, 36.000 und im laufenden Jahr hochgerechnet 42.000 Euro. Prüfe anhand der Quellenvariante eine ordentliche Kündigung wegen Umstellung der GmbH auf einen Onlineshop ohne weiteren wichtigen Kündigungsgrund: Voraussetzungen, Klausel, Höchstbetrag und Geltendmachungsfrist. Grenze die in der Quelle behandelte fristlose Kündigung wegen schuldhafter Konkurrenz ab.",
            "solution": "§ 89b Abs. 1 HGB verlangt Vertragsende, erhebliche fortbestehende Unternehmervorteile aus geworbenen Kunden und Billigkeit, insbesondere entgehende Provisionen. Der vorab vereinbarte Ausschluss ist nach Abs. 4 unwirksam. In der Quellenvariante einer ordentlichen Kündigung wegen Onlineshopumstellung ist Ausgleich grundsätzlich möglich; Billigkeit bleibt gesondert zu würdigen, die Quelle erwähnt mögliche Minderung durch Konkurrenz. Der Höchstbetrag nach Abs. 2 beträgt im vereinfachten Quellenansatz (30.000 + 36.000 + 42.000) / 3 = 36.000 Euro. Das ist eine Obergrenze, kein automatisch geschuldeter Betrag. Geltendmachung binnen eines Jahres nach Beendigung. Bei fristloser Kündigung wegen schuldhafter Konkurrenz greift im Ausgangsfall § 89b Abs. 3 Nr. 2 HGB: kein Ausgleich.",
            "gradingHints": [
              "Voraussetzungen und Billigkeit: 3 P.",
              "Unwirksamer Vorausverzicht: 1 P.",
              "Rechnung/Höchstbetrag 36.000 Euro, kein Automatismus: 3 P.",
              "Jahresfrist und Abgrenzung schuldhafte Konkurrenz: 3 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 5 · Folien 38–41"
          },
          {
            "id": "wr-b-aufgabe-06",
            "topicId": "wr-handelsgeschaefte-und-handelskauf",
            "type": "open",
            "title": "Die Encoder kommen zu spät",
            "points": 10,
            "task": "StreamTec bestätigt zehn konfigurierte Encoder für 15.000 Euro: Lieferung fix am 14. April bis 10 Uhr, wesentlich wegen der Liveübertragung am 15. April. Am 14. April nachmittags wird Lieferung für den 16. April angekündigt. Die Käufer-GmbH zeigt nicht sofort an, auf Erfüllung zu bestehen, kauft für 18.000 Euro Ersatz und verweigert am 16. April die Annahme. Prüfe Rücktritt, weiteres Erfüllungsverlangen und die 3.000 Euro Mehrkosten.",
            "solution": "Der bestätigte wesentliche Fixtermin führt im Quellenfall zu § 376 HGB; bei der Werklieferung gilt § 381 Abs. 2 HGB. Nach Fristablauf kann die Käuferin ohne Nachfrist und ohne Verschulden des Verkäufers zurücktreten. Weil sie nicht sofort das Festhalten an Erfüllung anzeigt, bleibt kein Erfüllungsanspruch nach § 376 Abs. 1 Satz 2 HGB. Der Rücktritt selbst muss nicht unverzüglich erklärt werden. Schadensersatz verlangt Verzug; der Termin ist kalendermäßig bestimmt, Vertretenmüssen wird vermutet, Entlastung bleibt möglich (§ 286 Abs. 4 BGB). Mangels Börsen-/Marktpreises erfolgt konkrete Berechnung: 18.000 minus 15.000 gleich 3.000 Euro; diese sind ersatzfähig, wenn keine Entlastung greift.",
            "gradingHints": [
              "Fixabrede und Werklieferung zuordnen: 2 P.",
              "Rücktritt ohne Nachfrist/Verschulden: 2 P.",
              "Fehlende sofortige Erfüllungsanzeige und Abgrenzung Rücktritt: 2 P.",
              "Verzug/Vertretenmüssen und konkrete Mehrkosten 3.000 Euro: 4 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 6 · Folien 50–53"
          },
          {
            "id": "wr-b-aufgabe-07",
            "topicId": "wr-personengesellschaften",
            "type": "open",
            "title": "Felix in der Immobilien-KG",
            "points": 10,
            "task": "Die vermögensverwaltende Weber Immobilien GmbH & Co. KG wird im März eingetragen. Komplementärin ist eine GmbH. Felix’ Haftsumme beträgt 50.000 Euro; zunächst zahlt er 20.000 Euro. Unterscheide seine Haftung für einen Vertrag nach Eintragung und für einen bereits im Februar abgeschlossenen Vertrag. In einer späteren Fallstation zahlt Felix voll ein, sein Kapitalanteil sinkt durch 30.000 Euro Verlustanteil, und er entnimmt 15.000 Euro Gewinnvorab. Berechne die jeweilige Haftung und trenne Haftsumme von Pflichteinlage.",
            "solution": "Nach Eintragung haftet Felix unmittelbar bis zur offenen Haftsumme (§ 171 Abs. 1 HGB): 50.000 minus 20.000 gleich 30.000 Euro. Die intern geschuldete Pflichteinlage und die eingetragene Außenhaftsumme sind verschiedene Größen. Im Februar besteht die nur vermögensverwaltende Gesellschaft mangels konstitutiver Eintragung noch als GbR (§ 107 über § 161 Abs. 2 HGB); Felix haftet für diesen Vertrag nach § 721 BGB unbeschränkt. § 176 HGB ist dafür nicht die passende Grundlage, weil eine KG in dieser Konstellation vorher noch nicht besteht. Später sind die 50.000 Euro vollständig eingezahlt; der Verlust mindert den Kapitalanteil auf 20.000 Euro. Die Entnahme von 15.000 Euro bei gemindertem Anteil lässt die Haftung in dieser Höhe nach § 172 Abs. 4 HGB wieder aufleben. Die Komplementär-GmbH haftet unbeschränkt, aber nur mit ihrem tatsächlichen Gesellschaftsvermögen, nicht mit einer generellen Obergrenze des Stammkapitals.",
            "gradingHints": [
              "Offene Haftsumme 30.000 Euro und Abgrenzung Pflichteinlage: 3 P.",
              "Vor Eintragung vermögensverwaltende GbR; § 721 statt § 176: 3 P.",
              "Kapitalanteil 20.000 Euro und Wiederaufleben 15.000 Euro: 3 P.",
              "Vermögenshaftung der Komplementär-GmbH richtig einordnen: 1 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 7 · Folien 34–45"
          },
          {
            "id": "wr-b-aufgabe-08",
            "topicId": "wr-gmbh",
            "type": "open",
            "title": "Die LernPilot GmbH in der Krise",
            "points": 10,
            "task": "Am 1. Juni stehen 80.000 Euro fälligen Verbindlichkeiten nur 20.000 Euro liquide Mittel gegenüber; Kredit und zeitnahe Sanierung fehlen. Lea wartet auf einen Förderbescheid im Herbst. Am 20. Juni zahlt sie Anna die letzten 20.000 Euro auf deren Gesellschafterdarlehen zurück. Mehr als die Hälfte des Stammkapitals ist verloren. Prüfe Insolvenzreife, Antragspflicht, Zahlung und Darlehensrang. Erläutere, warum ein freiwilliger Auflösungsbeschluss keine Ersatzlösung für den Insolvenzantrag wäre.",
            "solution": "Die Liquiditätslücke beträgt (80.000 minus 20.000) / 80.000 = 75 Prozent. Sie überschreitet die in der Quelle genannte Zehnprozentgrenze und ist nicht binnen drei Wochen zu schließen: Zahlungsunfähigkeit (§ 17 InsO). Nach § 15a InsO ist ohne schuldhaftes Zögern Antrag zu stellen, spätestens innerhalb von drei Wochen bei Zahlungsunfähigkeit; die Höchstfrist ist keine freie Wartefrist, Hoffnung auf Herbstförderung genügt nicht. Die Rückzahlung nach Insolvenzreife ist im Fall nach § 15b InsO pflichtwidrig; Lea muss ersetzen. Gesellschafterdarlehen sind nach § 39 Abs. 1 Nr. 5 InsO nachrangig, Rückzahlungen im letzten Jahr vor Antrag nach § 135 Abs. 1 Nr. 2 InsO anfechtbar. Schon der Verlust der Hälfte des Stammkapitals verlangt Einberufung der Gesellschafterversammlung (§ 49 Abs. 3 GmbHG). Freiwillige Liquidation ersetzt bei Insolvenzreife den Insolvenzantrag nicht; die Quelle trennt solvente Abwicklung nach §§ 60 ff. GmbHG und Insolvenz.",
            "gradingHints": [
              "75-Prozent-Lücke und Zahlungsunfähigkeit begründen: 2 P.",
              "Antrag ohne Zögern, Höchstfrist statt Wartefrist: 3 P.",
              "Zahlungsverbot/Ersatz, Nachrang und Anfechtung: 3 P.",
              "Versammlung bei halbem Kapitalverlust und keine Ersatz-Liquidation: 2 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 8 · Folien 46–49, 54–57"
          }
        ]
      },
      {
        "id": "wr-b-teil-3",
        "title": "Teil 3 · Verein, AG und SE",
        "points": 20,
        "tasks": [
          {
            "id": "wr-b-aufgabe-09",
            "topicId": "wr-verein-ag-und-se",
            "type": "open",
            "title": "Gesellschaft für Europa",
            "points": 10,
            "task": "Weber Cloud AG und Alpencode AG (Wien) wollen eine SE gründen. Vergleiche Privatgründung durch Anna und Dr. Hofmann, Umwandlung bei einer ausländischen Tochter seit 14 Monaten und Verschmelzung beider AG. Prüfe Sitz München bei Hauptverwaltung Wien sowie das monistische System und die Behauptung, Arbeitnehmer hätten automatisch ein Drittel der Sitze.",
            "solution": "Natürliche Personen können keine SE gründen (Art. 2 SE-VO). Die Umwandlung setzt eine Tochter in einem anderen Mitgliedstaat seit zwei Jahren voraus; 14 Monate genügen nicht. Die Verschmelzung der beiden AG aus verschiedenen Mitgliedstaaten ist offen. Sitz und Hauptverwaltung müssen im selben Mitgliedstaat liegen (Art. 7 SE-VO); München/Wien scheidet aus. Art. 38 SE-VO erlaubt das monistische System mit Verwaltungsrat und weisungsgebundenen geschäftsführenden Direktoren. Arbeitnehmerbeteiligung wird verhandelt (§ 21 SEBG); kein automatisches Drittel, im Quellenfall nach Auffangregelung null Sitze (§ 35 SEBG). Ohne Beteiligungsverfahren keine Eintragung (Art. 12 Abs. 2 SE-VO).",
            "gradingHints": [
              "Gründungswege und Zweijahresfrist: 4 P.",
              "Sitz und Hauptverwaltung: 2 P.",
              "Monistisches System: 2 P.",
              "Verhandlung, Auffangregelung und Eintragung: 2 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 9 · Folien 50–57"
          },
          {
            "id": "wr-b-aufgabe-10",
            "topicId": "wr-verein-ag-und-se",
            "type": "open",
            "title": "Ausschluss, Weisung und Vollversammlung",
            "points": 10,
            "task": "A: Im Verein beschließt die Mitgliederversammlung unter „Verschiedenes“ Bernds Ausschluss mit 15 zu 5 Stimmen. Bernd wurde nicht eingeladen und nicht angehört. Laut Satzung entscheidet der Vorstand nach Anhörung über den Ausschluss. Prüfe den Ausschluss. B: Dr. Brandt als Aufsichtsratsvorsitzender weist Anna an, das Italien-Projekt zu stoppen. Anna und Sophie Lang bilden den Vorstand; die Satzung regelt die Vertretung nicht. Anna unterschreibt allein den Lizenzvertrag mit der CodeBase GmbH. Muss sie der Weisung folgen, und wie kann der Vertrag wirksam werden? C: Variante zur Einberufung aus Station 9: Die AG lädt ohne entsprechende Satzungsregel per E-Mail 14 Tage vor der Versammlung ein. Diesmal erscheinen sämtliche Aktionäre einschließlich Tim Hofer; keiner widerspricht der Beschlussfassung. Prüfe zunächst die Form- und Fristfehler und anschließend, ob die Vollversammlung diese Einberufungsmängel heilt.",
            "solution": "A: Der Ausschluss ist unwirksam. Nach der Satzung ist der Vorstand zuständig, nicht die Mitgliederversammlung. Die Behandlung unter „Verschiedenes“ und die fehlende Einladung Bernds genügen nicht; außerdem fehlt das rechtliche Gehör durch Anhörung. Die Mehrheit von 15 zu 5 beseitigt diese Mängel nicht. B: Die Weisung bindet Anna nicht: Der Vorstand leitet unter eigener Verantwortung (§ 76 Abs. 1 AktG), der Aufsichtsrat führt nicht die Geschäfte (§ 111 Abs. 4 Satz 1 AktG). Bei schweigender Satzung vertreten die Vorstandsmitglieder gemeinschaftlich (§ 78 Abs. 2 Satz 1 AktG). Der allein geschlossene Vertrag ist zunächst schwebend unwirksam; Genehmigung durch Sophie Lang ist nach der Quellenlösung möglich. C: E-Mail ohne Satzungsregel verfehlt die Form (§ 121 Abs. 4 AktG); die Quelle ordnet dies § 241 Nr. 1 AktG zu. 14 statt mindestens 30 Tagen verfehlen die Frist (§ 123 Abs. 1 AktG); die Quelle nennt Anfechtbarkeit. Anders als im Originalfall fehlt hier niemand: Sämtliche Aktionäre sind erschienen und widersprechen der Beschlussfassung nicht. Damit greift die auf Folie 40 genannte Heilung durch Vollversammlung (§ 121 Abs. 6 AktG). Diese Aussage betrifft die Einberufungsmängel, nicht die Heilung beliebiger inhaltlicher Beschlussfehler.",
            "gradingHints": [
              "A: Zuständigkeit nach Satzung, Ankündigung/Ladung und fehlende Anhörung: 3 P.",
              "B: eigenverantwortliche Leitung/keine bindende Weisung sowie Gesamtvertretung und Genehmigung: 3 P.",
              "C: Form und Frist mit unterschiedlichen Fehlerfolgen: 2 P.; Vollversammlung ohne Widerspruch und Abgrenzung zum Originalfall: 2 P."
            ],
            "sourceRef": "Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 9 · Stationen 3, 6 und 9 · Folien 14–17, 26–29, 38–41"
          }
        ]
      }
    ]
  }
];
