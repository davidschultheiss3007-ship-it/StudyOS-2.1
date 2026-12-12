export const exams = [
  {
    "id": "cfm-grundlagen-training",
    "title": "Training · Einführung, Finanzberichte und Unternehmenswert",
    "label": "Grundlagen · Kapitel 1–2.3",
    "description": "Historisches Grundlagentraining zu Einführung, Finanzberichten und Unternehmenswert einschließlich WACC und CAPM. Die Aufgaben des ursprünglichen 45-Punkte-Trainings bleiben erhalten. Dauer und Punkte sind didaktische Trainingsvorgaben; keine vollständige Modulabschlussklausur.",
    "durationMinutes": 45,
    "totalPoints": 45,
    "isDemo": false,
    "topics": [
      "Finanzierung und Investition",
      "Finanzberichte und Kennzahlen",
      "Shareholder Value, WACC und CAPM"
    ],
    "instructions": [
      "Bearbeite die Aufgaben schriftlich.",
      "Begründe Antworten und dokumentiere Rechenwege einschließlich Einheiten.",
      "Die reale Modulprüfung dauert laut Einstieg 90 Minuten. Dieses kürzere Grundlagentraining behandelt Einführung, Kapitel 2.1 und Shareholder Value/WACC/CAPM."
    ],
    "sections": [
      {
        "id": "cfm-a",
        "title": "Teil A · Begriffe und Verständnis",
        "points": 15,
        "tasks": [
          {
            "id": "cfm-a1",
            "type": "definition",
            "title": "Finanzierung, Investition und Bilanz",
            "points": 6,
            "task": "Grenze Finanzierung und Investition ab. Ordne beide Begriffe den Bilanzseiten zu und nenne die Bilanzidentität.",
            "solution": "Finanzierung: Bereitstellung von Eigen- und Fremdkapital, Mittelherkunft auf der Passivseite. Investition: Umwandlung von Kapital in Vermögen, Mittelverwendung auf der Aktivseite. Vermögen = Schulden + Eigenkapital.",
            "gradingHints": [
              "Finanzierung 2 P.",
              "Investition 2 P.",
              "Bilanzzuordnung und Identität je 1 P."
            ],
            "sourceRef": "Vorlesung 1 · Folien 10–11; Grundlagen · Folie 7"
          },
          {
            "id": "cfm-a2",
            "type": "single-choice",
            "title": "Gewinn und Zahlungsmittel",
            "points": 4,
            "task": "Welche Aussage trifft zu? A: Abschreibungen sind immer laufende Barauszahlungen. B: Ein positives Nettoergebnis garantiert positive operative Cashflows. C: Eine Kreditaufnahme kann den Barsaldo erhöhen, obwohl operative Cashflows negativ sind. D: Dividenden zählen zu Umsatzerlösen. Begründe deine Wahl.",
            "solution": "C ist richtig. Die Kapitalflussrechnung trennt operative, Investitions- und Finanzierungstätigkeit. Globals höhere Barmittel stammen im Beispiel aus Kreditfinanzierung; Gewinne und operative Zahlungsmittel sind nicht identisch.",
            "gradingHints": [
              "C gewählt: 2 P.",
              "Begründung zur Kreditfinanzierung und Cashflow-Trennung: 2 P."
            ],
            "sourceRef": "Grundlagen · Folien 22–28"
          },
          {
            "id": "cfm-a3",
            "type": "case-study",
            "title": "Eigentum und Kontrolle",
            "points": 5,
            "task": "Erläutere das Agency-Problem bei externem Management und nenne drei im Skript behandelte Erscheinungsformen.",
            "solution": "Kapitalgeber delegieren Kontrolle an das Management. Dieses kann eigene Interessen zulasten der Geldgeber verfolgen. Beispiele: unzureichende Anstrengungen, extravagante Investitionen, Vergünstigungen, Intransparenz, problematische Vergütungssysteme oder Bilanzmanipulation.",
            "gradingHints": [
              "Trennung von Eigentum und Kontrolle: 2 P.",
              "Drei passende Beispiele: je 1 P."
            ],
            "sourceRef": "Grundlagen · Folien 46–47"
          }
        ]
      },
      {
        "id": "cfm-b",
        "title": "Teil B · Kennzahlen im Global-Beispiel",
        "points": 15,
        "tasks": [
          {
            "id": "cfm-b1",
            "type": "calculation",
            "title": "Marktkapitalisierung, KBV und EPS",
            "points": 8,
            "task": "Global hat 3,6 Mio. Aktien zu je 14 EUR, Buch-Eigenkapital von 22,2 Mio. EUR und ein Nettoergebnis von 2,0 Mio. EUR. Berechne Marktkapitalisierung, KBV und EPS. Erkläre den Unterschied zwischen Markt- und Buchwert.",
            "solution": "Marktkapitalisierung = 3,6 × 14 = 50,4 Mio. EUR. KBV = 50,4 / 22,2 ≈ 2,27. EPS = 2,0 / 3,6 ≈ 0,556 EUR je Aktie. Buchwerte beruhen auf bilanzierten Werten/historischen Kosten; Marktwerte spiegeln die Erwartungen der Investoren an künftige Erträge wider.",
            "gradingHints": [
              "Drei Berechnungen mit Einheit: je 2 P.",
              "Markt-/Buchwert verständlich abgegrenzt: 2 P."
            ],
            "sourceRef": "Grundlagen · Folien 12–16, 20"
          },
          {
            "id": "cfm-b2",
            "type": "calculation",
            "title": "Margen vergleichen",
            "points": 7,
            "task": "Global erzielt 186,7 Mio. EUR Umsatz, 33,3 Mio. EUR Bruttogewinn, 10,4 Mio. EUR Betriebsergebnis und 2,0 Mio. EUR Nettoergebnis. Berechne Bruttomarge, operative Marge und Nettoumsatzrendite. Erkläre, warum sie auseinanderliegen.",
            "solution": "Bruttomarge = 33,3 / 186,7 ≈ 17,84 %. Operative Marge = 10,4 / 186,7 ≈ 5,57 %. Nettoumsatzrendite = 2,0 / 186,7 ≈ 1,07 %. Die Ergebnisgrößen berücksichtigen unterschiedliche Aufwendungen; insbesondere operative Aufwendungen, Zinsen und Steuern vermindern nachfolgende Ergebnisstufen.",
            "gradingHints": [
              "Jede Marge mit Ansatz und Ergebnis: 2 P.",
              "Unterschiedliche Ergebnisstufen erläutert: 1 P."
            ],
            "sourceRef": "Grundlagen · Folien 18–19, 29–30"
          }
        ]
      },
      {
        "id": "cfm-c",
        "title": "Teil C · Wertorientierung und Kapitalkosten",
        "points": 15,
        "tasks": [
          {
            "id": "cfm-c1",
            "type": "calculation",
            "title": "Eigenkapitalkosten nach CAPM",
            "points": 7,
            "task": "Verwende das Skriptbeispiel: risikoloser Zins 4 %, Marktrendite 10 %, Beta 1,3. Berechne Marktrisikoprämie und Eigenkapitalkosten. Erläutere, welche Risikoart Beta erfasst.",
            "solution": "Marktrisikoprämie = 10 % − 4 % = 6 %. r_E = 4 % + 1,3 × 6 % = 11,8 %. Beta misst das systematische, nicht diversifizierbare Risiko relativ zum Marktportfolio.",
            "gradingHints": [
              "Risikoprämie: 2 P.",
              "CAPM-Ansatz und Ergebnis: 3 P.",
              "Beta und systematisches Risiko: 2 P."
            ],
            "sourceRef": "Shareholder Value Management · Folien 18–19, 22–23, 28"
          },
          {
            "id": "cfm-c2",
            "type": "open",
            "title": "WACC und Shareholder Value",
            "points": 8,
            "task": "Erkläre das Ziel des Shareholder Value Managements, die WACC-Bestandteile einschließlich Steuerfaktor und die Rolle des Diskontierungszinssatzes für den Barwert künftiger freier Cashflows. Nenne zwei Grenzen historischer Risikoprämien.",
            "solution": "Ziel ist langfristige Steigerung des Marktwerts des Eigenkapitals innerhalb der Gesetze. WACC gewichtet Eigenkapitalkosten und Fremdkapitalkosten mit den jeweiligen Kapitalanteilen; FK-Kosten werden mit (1−Steuersatz) berücksichtigt. Bei unveränderten positiven künftigen Cashflows sinkt deren Barwert bei höherem Diskontierungssatz. Historische Risikoprämien unterliegen Noise/Schätzunsicherheit und sind möglicherweise nicht repräsentativ für heutige Erwartungen.",
            "gradingHints": [
              "Ziel: 2 P.",
              "Gewichtung und Steuerfaktor: 3 P.",
              "Diskontierungswirkung: 1 P.",
              "Zwei historische Grenzen: je 1 P."
            ],
            "sourceRef": "Shareholder Value Management · Folien 4–5, 11–14, 33"
          }
        ]
      }
    ]
  },
  {
    "id": "cfm-bewertung-eigenkapital-training",
    "title": "Training · Bewertung, Agency und Eigenkapital",
    "label": "Training · 90 Minuten / 90 Punkte",
    "description": "Didaktisches Training auf Basis der bereitgestellten Kapitel 1–4.5. Dauer, Punkte und Zusammenstellung sind Trainingsvorgaben. Keine vollständige offizielle Modulabschlussklausur: Quellen zu Finanzierungspolitik und Risikomanagement (Kapitel 5/6) fehlen.",
    "durationMinutes": 90,
    "totalPoints": 90,
    "isDemo": false,
    "topics": [
      "Grundlagen und Finanzberichte",
      "Kennzahlen und Shareholder Value",
      "Principal-Agent-Theorie",
      "Private Equity und Börsengang"
    ],
    "instructions": [
      "Bearbeite alle Aufgaben schriftlich; zeige Ansätze, Rechenschritte und Einheiten.",
      "90 Minuten und 90 Punkte sind didaktische Trainingsvorgaben. Die Einführung nennt für die reale Prüfung 90 Minuten und 100 % der Modulnote, keine hier übernommene offizielle Punkteverteilung.",
      "Es gelten die historischen Beispiele und vereinfachenden Annahmen der genannten Skripte. Quellenrundungen und rechnerisch konsistente ungerundete Lösungen werden akzeptiert."
    ],
    "sections": [
      {
        "id": "cfm-be-a",
        "title": "A · Grundlagen, Agency und Kapitalkosten",
        "points": 30,
        "tasks": [
          {
            "id": "cfm-be-a1",
            "type": "open",
            "title": "Bilanz, Gewinn und Cashflow",
            "points": 10,
            "task": "Ordne Finanzierung und Investition den Bilanzseiten zu und nenne die Bilanzidentität. Erläutere anhand des Global-Beispiels, warum positive Gewinne keine positiven operativen Cashflows garantieren und wie Barmittel dennoch steigen können. Benenne die drei Tätigkeitsbereiche der Kapitalflussrechnung.",
            "solution": "Finanzierung ist Mittelherkunft auf der Passivseite; Investition Mittelverwendung auf der Aktivseite. Vermögen = Schulden + Eigenkapital. Erfolg und Zahlung unterscheiden sich: Abschreibungen sind nicht zahlungswirksam; Forderungs- und Vorratsaufbau binden Zahlungsmittel. Global kann trotz negativer operativer Cashflows den Barsaldo durch Kreditaufnahme erhöhen. Die Kapitalflussrechnung trennt operative, Investitions- und Finanzierungstätigkeit.",
            "gradingHints": [
              "Zuordnung der beiden Begriffe: je 1 P.",
              "Bilanzidentität: 1 P.",
              "Gewinn/Zahlung mit zwei passenden Erklärungen: 2 P.",
              "Kreditaufnahme erklärt höheren Barsaldo: 2 P.",
              "Drei Tätigkeitsbereiche: je 1 P."
            ],
            "sourceRef": "Corporate Financial Management · Einführung · Folien 10–11; Grundlagen · Folien 7, 22–28"
          },
          {
            "id": "cfm-be-a2",
            "type": "case-study",
            "title": "Informationsasymmetrie und Gegenmaßnahmen",
            "points": 10,
            "task": "Grenze Hidden Information mit Adverse Selection von Hidden Action mit Moral Hazard ab. Erkläre den Lemons-Mechanismus. Unterscheide Screening, Self Selection und Signalling nach dem Akteur bzw. Vorgehen.",
            "solution": "Hidden Information betrifft vor Vertragsschluss verborgene Eigenschaften und kann zu Adverse Selection führen. Hidden Action betrifft nach Vertragsschluss nicht beobachtbares Verhalten und Moral Hazard. Können Käufer gute und schlechte Qualität nicht unterscheiden, bieten sie nur einen Mischpreis; gute Anbieter ziehen sich zurück, schlechte Qualität verdrängt gute. Screening: Principal oder Dritte prüfen den Agenten. Self Selection: Principal bietet Vertragsalternativen; die Wahl liefert Information. Signalling: Agent sendet ein Qualitätssignal.",
            "gradingHints": [
              "Hidden Information/Zeitpunkt/Folge: 2 P.",
              "Hidden Action/Zeitpunkt/Folge: 2 P.",
              "Lemons: fehlende Unterscheidbarkeit, Mischpreis und Rückzug guter Anbieter: 3 P.",
              "Screening, Self Selection, Signalling: je 1 P."
            ],
            "sourceRef": "Corporate Financial Management · Principal-Agent-Theorie · Folien 7–15"
          },
          {
            "id": "cfm-be-a3",
            "type": "calculation",
            "title": "CAPM, WACC und Wertwirkung",
            "points": 10,
            "task": "Nutze das Skriptbeispiel mit risikolosem Zins 4 %, Marktrendite 10 % und Beta 1,3. Berechne Marktrisikoprämie und Eigenkapitalkosten. Erläutere Beta, die WACC-Formel einschließlich Steuerfaktor und die Barwertwirkung eines höheren WACC bei unveränderten positiven freien Cashflows.",
            "solution": "Marktrisikoprämie = 10 % − 4 % = 6 %. r_E = 4 % + 1,3 × 6 % = 11,8 %. Beta misst systematisches, nicht diversifizierbares Risiko relativ zum Markt. WACC = E/(E+D) × r_E + D/(E+D) × r_D × (1−τ); Kapitalanteile werden auf Marktwertbasis gewichtet. Höherer WACC senkt den Barwert unveränderter positiver Cashflows.",
            "gradingHints": [
              "Prämie: 1 P.",
              "CAPM-Ansatz und Ergebnis: 3 P.",
              "Beta und Risikoart: 2 P.",
              "WACC mit Gewichtung und Steuerfaktor: 3 P.",
              "Barwertwirkung: 1 P."
            ],
            "sourceRef": "Corporate Financial Management · Shareholder Value Management · Folien 11–14, 18–19, 22–23, 28"
          }
        ]
      },
      {
        "id": "cfm-be-b",
        "title": "B · Originalfälle Global und Kenneth Cole",
        "points": 30,
        "tasks": [
          {
            "id": "cfm-be-b1",
            "type": "calculation",
            "title": "Global: Wachstum, Ergebnis und Aktienkurs",
            "points": 16,
            "task": "Global 2018: Umsatz 186,7 Mio. EUR, EBIT 10,4 Mio. EUR, Zinsaufwand 7,7 Mio. EUR, Vorsteuerergebnis 2,7 Mio. EUR, Steuern 0,7 Mio. EUR, Nettoergebnis 2,0 Mio. EUR; 3,6 Mio. Aktien zu je 14 EUR. 2019 steigen Umsätze um 15 %, die operative Marge beträgt 4,50 %. Zinsaufwand, Steueranteil am Vorsteuerergebnis, Aktienzahl und KGV bleiben unverändert. Berechne Umsatz, EBIT, Vorsteuerergebnis, Steuerquote, Nettoergebnis, EPS und Kurs 2019. Erkläre die Kursbewegung.",
            "solution": "KGV 2018 = 14/(2/3,6) = 25,2. Umsatz 2019 = 186,7 × 1,15 = 214,705 Mio. EUR. EBIT = 214,705 × 4,5 % = 9,661725 Mio. EUR. Vorsteuerergebnis = 9,661725−7,7 = 1,961725 Mio. EUR. Steuerquote = 0,7/2,7 = 25,9259 %. Steuern ≈ 0,508595 Mio. EUR; Nettoergebnis ≈ 1,453130 Mio. EUR. EPS = 1,453130/3,6 ≈ 0,40365 EUR; Kurs = 25,2 × 0,40365 ≈ 10,17 EUR, gerundet wie die Quelle 10,2 EUR. Die niedrigere operative Marge senkt trotz Umsatzwachstum Ergebnis und bei konstantem KGV den Kurs. Die Quelle rechnet mit gerundeten Zwischenwerten (214,7; 9,66; 1,96; 1,45); daher sind kleine Rundungsdifferenzen zulässig.",
            "gradingHints": [
              "KGV: 2 P.",
              "Umsatz und EBIT: je 2 P.",
              "Vorsteuerergebnis und Steuerquote: je 2 P.",
              "Nettoergebnis und EPS: je 2 P.",
              "Kurs und begründete Kursbewegung: je 1 P."
            ],
            "sourceRef": "Corporate Financial Management · Übung 2.1 · Folien 6–7"
          },
          {
            "id": "cfm-be-b2",
            "type": "calculation",
            "title": "Kenneth Cole: FCF, Fortführung und Aktienwert",
            "points": 14,
            "task": "Originalfall (Mio. USD): Umsatz 2005 = 518; Wachstum 2006 = 9 %, EBIT-Marge 9 %, Steuersatz 37 %. Nettoinvestitionen betragen 8 %, zusätzlicher NWC-Bedarf 10 % des Umsatzanstiegs. Berechne Umsatz und FCF 2006. Für die Bewertung verwende ausdrücklich die gerundeten Quellen-FCFs 2006–2011: 23,6; 26,4; 29,3; 32,2; 35,0; 37,6. WACC 11 %, dauerhaftes Wachstum ab 2011 4 %. Berechne Fortführungswert Ende 2011 und operativen Wert Anfang 2006. Leite mit Barmitteln 100, Schulden 3 und 21 Mio. Aktien den Aktienwert ab.",
            "solution": "Umsatz 2006 = 518 × 1,09 = 564,62; Umsatzanstieg 46,62. EBIT = 50,8158; nach Steuern 32,013954. Nettoinvestitionen = 3,7296; ΔNWC = 4,662. FCF = 32,013954−3,7296−4,662 = 23,622354 ≈ 23,6. Fortführungswert Ende 2011 = 37,6 × 1,04/(0,11−0,04) ≈ 558,63. Operativer Wert Anfang 2006 = Σ(FCF_t/1,11^t), t=1…6, plus 558,63/1,11^6 ≈ 424,862 (Quellentabelle: 424,8). Eigenkapitalwert mit diesen gerundeten FCFs = 424,862+100−3 = 521,862; Aktienwert = 521,862/21 ≈ 24,85 USD. Sämtliche Werte außer Aktienkurs in Mio. USD. Bei exakter Diskontierung der ausdrücklich gerundeten FCFs entstehen geringfügig andere Zwischenwerte als in der Quellentabelle.",
            "gradingHints": [
              "Umsatz und Umsatzanstieg: 2 P.",
              "EBIT nach Steuern: 2 P.",
              "Investitionen und ΔNWC auf Umsatzanstieg: 2 P.",
              "FCF: 2 P.",
              "Fortführungswert mit Jahr-2012-FCF: 2 P.",
              "Diskontierung einschließlich Zeitpunkt: 2 P.",
              "Wertbrücke und Aktienwert: 2 P."
            ],
            "sourceRef": "Corporate Financial Management · Übung 2.2 · Folien 2–4"
          }
        ]
      },
      {
        "id": "cfm-be-c",
        "title": "C · Beteiligungskapital und Börsengang",
        "points": 30,
        "tasks": [
          {
            "id": "cfm-be-c1",
            "type": "open",
            "title": "PE, VC, Business Angels und Exit",
            "points": 10,
            "task": "Grenze Private Equity im engeren Sinn, Venture Capital und Business Angels ab. Nenne vier im Skript gezeigte Exit-Wege und erläutere Trade Sale und Secondary Purchase.",
            "solution": "PE im engeren Sinn finanziert etablierte Unternehmen bzw. Later Stage, etwa Wachstum oder Buy-outs. VC ist Wagniskapital für sehr junge wachstumsstarke Unternehmen in Gründung/Aufbau, mit unternehmerischer Betreuung. Business Angels sind vermögende Privatpersonen, häufig mit eigenem Unternehmerwissen. Exit-Wege: IPO, Trade Sale, Buy Back/MBO, Secondary Purchase. Trade Sale bedeutet Verkauf an einen strategischen Investor; Secondary Purchase Verkauf an einen anderen Finanzinvestor/eine Beteiligungsgesellschaft.",
            "gradingHints": [
              "Drei Formen korrekt abgegrenzt: je 2 P.",
              "Vier Exit-Wege: zusammen 2 P.",
              "Trade Sale und Secondary Purchase erläutert: je 1 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 8 · Folien 7–13, 26"
          },
          {
            "id": "cfm-be-c2",
            "type": "open",
            "title": "PE-Performance ohne Timingfalle",
            "points": 10,
            "task": "Gib die Formeln für DPI, RVPI und TVPI mit D, NAV und PIC an und erläutere die Bestandteile. Erkläre, weshalb frühe Rückzahlungen die IRR erhöhen können, ohne mehr Gewinn zu erzeugen. Was vergleicht PME und welche wichtige Grenze bleibt?",
            "solution": "DPI = D/PIC; RVPI = NAV/PIC; TVPI = (D+NAV)/PIC = DPI+RVPI. D sind Ausschüttungen, NAV verbleibender Fondsvermögenswert, PIC eingezahltes Kapital einschließlich Gebühren. Frühe Rückzahlungen verkürzen die Kapitalbindung und erhöhen die annualisierte, zeitabhängige IRR auch ohne höheren absoluten Gewinn. PME vergleicht PE mit einer Aktienmarktanlage bei denselben Ein- und Auszahlungen und berücksichtigt Marktbewegungen/Opportunitätskosten. PME ist keine risikoadjustierte Messung; die Benchmarkwahl beeinflusst das Ergebnis.",
            "gradingHints": [
              "Drei Formeln: je 1 P.",
              "D, NAV und PIC erklärt: zusammen 2 P.",
              "IRR-Timing und unveränderter absoluter Gewinn: 2 P.",
              "PME-Vergleich: 2 P.",
              "Fehlende Risikoadjustierung: 1 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 8 · Folien 29–33"
          },
          {
            "id": "cfm-be-c3",
            "type": "case-study",
            "title": "IPO: Motive, Kosten und Preisfindung",
            "points": 10,
            "task": "Unterscheide IPO und SPO. Nenne je ein Finanzierungs- und Eigentümermotiv sowie ein Bedenken gegen den Börsengang. Ordne beim Bookbuilding Bewertung, Pre-Marketing, Marketing, Order-Taking, Closing und Zuteilung in die richtige Reihenfolge ein und erläutere den Greenshoe nach Skript.",
            "solution": "IPO ist die Erstemission/erstmalige öffentliche Aktienplatzierung eines zuvor nicht börsennotierten Unternehmens; SPO betrifft die Kapitalerhöhung einer bereits börsennotierten Gesellschaft. Motive: z.B. Eigenkapitalquote/Wachstumsfinanzierung; Nachfolge oder VC-Exit. Bedenken: z.B. Transparenz für Wettbewerber, Einflussverlust, Kosten. Ablauf: Bewertung → Pre-Marketing → Marketing/Roadshow → Bookbuilding/Order-Taking → Closing/Preisfestlegung → Zuteilung. Greenshoe ist die Mehrzuteilungsoption der Emissionsbanken, nach Quelle üblicherweise 15 % zusätzliche Aktien zum Emissionspreis zur Kurspflege in den ersten 4–6 Wochen.",
            "gradingHints": [
              "IPO/SPO: 2 P.",
              "Zwei Motive und ein Bedenken: je 1 P.",
              "Sechs Schritte in sachrichtiger Reihenfolge: 3 P.",
              "Greenshoe als Mehrzuteilungsoption und Zweck: 2 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 9 · Folien 3–9, 18–21"
          }
        ]
      }
    ]
  },
  {
    "id": "cfm-fremdfinanzierung-training",
    "title": "Training · Fremdfinanzierung, Ratings und Sonderformen",
    "label": "Training · 90 Minuten / 90 Punkte",
    "description": "Didaktisches Training auf Basis der bereitgestellten Kapitel 1–4.5. Dauer, Punkte und Zusammenstellung sind Trainingsvorgaben. Keine vollständige offizielle Modulabschlussklausur: Quellen zu Finanzierungspolitik und Risikomanagement (Kapitel 5/6) fehlen.",
    "durationMinutes": 90,
    "totalPoints": 90,
    "isDemo": false,
    "topics": [
      "Fremdkapital und kurzfristige Finanzierung",
      "Langfristige Fremdfinanzierung",
      "Ratings und Kreditderivate",
      "Mezzanine, Leasing, Factoring und ABS"
    ],
    "instructions": [
      "Bearbeite alle Aufgaben schriftlich; zeige Ansätze, Rechenschritte und Einheiten.",
      "90 Minuten und 90 Punkte sind didaktische Trainingsvorgaben. Die Einführung nennt für die reale Prüfung 90 Minuten und 100 % der Modulnote, keine hier übernommene offizielle Punkteverteilung.",
      "Es gelten die historischen Beispiele und vereinfachenden Annahmen der genannten Skripte. Quellenrundungen und rechnerisch konsistente ungerundete Lösungen werden akzeptiert."
    ],
    "sections": [
      {
        "id": "cfm-ff-a",
        "title": "A · Kreditgrundlagen und Originalrechnungen",
        "points": 30,
        "tasks": [
          {
            "id": "cfm-ff-a1",
            "type": "open",
            "title": "Kreditformen, Sicherheiten und Aval",
            "points": 10,
            "task": "Unterscheide Geldleihe und Kreditleihe anhand von Kontokorrent- und Avalkredit. Erläutere den Unterschied von Pfandrecht und Sicherungsübereignung bezüglich Eigentum und Besitz. Grenze akzessorische Hypothek und abstrakte Grundschuld im Quellenkontext einschließlich Sicherungsabrede ab.",
            "solution": "Beim Kontokorrentkredit stellt die Bank Geld innerhalb einer Kreditlinie bereit; beim Avalkredit stellt sie Kreditwürdigkeit durch Bürgschaft/Garantie bereit. Beim Pfandrecht bleibt der Kreditnehmer Eigentümer, der Kreditgeber erhält Besitz. Bei der Sicherungsübereignung wird der Kreditgeber Eigentümer, während der Kreditnehmer die Sache im unmittelbaren Besitz behält und weiter nutzt. Die Hypothek hängt rechtlich von der gesicherten Forderung ab; die Grundschuld ist nicht akzessorisch. Der Sicherungsvertrag/die Sicherungsabrede stellt den Zusammenhang zwischen Darlehen und Sicherungsgrundschuld her. Abstraktheit darf nicht mit schrankenloser Verwertung gleichgesetzt werden.",
            "gradingHints": [
              "Geldleihe/Kontokorrent und Kreditleihe/Aval: je 2 P.",
              "Pfandrecht und Sicherungsübereignung mit Eigentum/Besitz: je 2 P.",
              "Hypothek/Grundschuld und Sicherungsabrede: 2 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 10 · Folien 29, 31, 34–36, 46–48"
          },
          {
            "id": "cfm-ff-a2",
            "type": "calculation",
            "title": "Holzwurm: Preis des Lieferantenkredits",
            "points": 10,
            "task": "Holzwurm bezieht monatlich Waren für 60.000 EUR. Zahlungsziel 30 Tage; bei Zahlung innerhalb von 5 Tagen werden 2 % Skonto gewährt. Berechne mit 365 Tagen den annualisierten Zinssatz des Lieferantenkredits. Begründe den Nenner und erläutere den Zusammenhang mit der flexiblen Kontokorrentlinie.",
            "solution": "Skonto = 60.000 × 0,02 = 1.200 EUR. Alternativer Zahlbetrag = 58.800 EUR; zusätzlicher Kreditzeitraum = 30−5 = 25 Tage. i = 1.200 × 365/(58.800 × 25) ≈ 0,297959 = 29,8 % p.a. Der entgangene Skonto ist der Preis dafür, 58.800 EUR weitere 25 Tage zu behalten. Eine verfügbare Kontokorrentlinie kann die frühzeitige Zahlung und damit Skontonutzung ermöglichen; die Quelle bezeichnet sie als flexibel. Ein Kostenvorteil ist erst durch Vergleich der tatsächlichen Kreditkosten entscheidbar, die Aufgabe nennt dafür keinen Bankzins.",
            "gradingHints": [
              "Skonto: 2 P.",
              "Alternativbetrag und 25 Tage: je 1 P.",
              "Ansatz und annualisiertes Ergebnis: 3 P.",
              "Ökonomische Erklärung des Nenners: 2 P.",
              "Kontokorrent/Skontonutzung ohne unbelegten Bankzinsvergleich: 1 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 10 · Folien 41–43, 46"
          },
          {
            "id": "cfm-ff-a3",
            "type": "calculation",
            "title": "Disagio: Näherung und exakte Verzinsung",
            "points": 10,
            "task": "Berechne für das endfällige Holzwurm-Darlehen (100.000 EUR nominal, 5 Jahre, 8 % Zins, 5 % Disagio) die Auszahlung und den Effektivzins nach der Näherungsformel. Stelle anschließend für das separate Quellenbeispiel (1.000 EUR nominal, zwei Jahre, 5 % Zins, 5 % Disagio) die exakte Barwertgleichung auf und bestimme r.",
            "solution": "Holzwurm: Auszahlung 95.000 EUR, jährlicher Zins 8.000 EUR. Näherung r ≈ [8.000+(100.000−95.000)/5]/95.000 = 9.000/95.000 ≈ 9,47 %. Separates Zweijahresbeispiel: Auszahlung 950 EUR; Zahlungen 50 EUR in Jahr 1 und 1.050 EUR in Jahr 2. 950 = 50/(1+r)+1.050/(1+r)^2; äquivalent 950(1+r)^2−50(1+r)−1.050=0. Positive ökonomische Lösung r ≈ 7,796 % = 7,80 %. Die Ergebnisse sind unterschiedliche Beispiele und Verfahren; das Disagio wird entsprechend den Originalfällen als positiver Abschlag behandelt.",
            "gradingHints": [
              "Auszahlung und jährlicher Zins Holzwurm: 2 P.",
              "Näherungsansatz und 9,47 %: 3 P.",
              "Zahlungsstrom und Barwertgleichung Zweijahresfall: 3 P.",
              "Lösung 7,80 % und Unterscheidung der Verfahren: 2 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 11 · Kapitel 4.3 · Folien 3–6"
          }
        ]
      },
      {
        "id": "cfm-ff-b",
        "title": "B · Rating und Kreditrisikotransfer",
        "points": 30,
        "tasks": [
          {
            "id": "cfm-ff-b1",
            "type": "open",
            "title": "Ratings und Covenants",
            "points": 10,
            "task": "Was beurteilt ein Kreditrating und warum ist es für die Fremdkapitalkosten relevant? Unterscheide internes und externes Rating. Nenne die drei Covenant-Kategorien und gib die Formeln von EBITDA Interest Cover, DSCR und Leverage Ratio an.",
            "solution": "Ein Rating beurteilt die künftige vollständige und rechtzeitige Erfüllung von Zins- und Tilgungsverpflichtungen bzw. das Ausfallrisiko; höhere Risiken beeinflussen die geforderte Kreditvergütung. Internes Rating ist nicht öffentlich und bankbezogen; externes Rating wird veröffentlicht und richtet sich an alle Marktteilnehmer, mit laufender Überwachung nach Quelle. Information Covenants: Informationspflichten; Financial Covenants: finanzielle Kennzahlen; Non-financial Covenants: unternehmenspolitische Verhaltenspflichten. Interest Cover = EBITDA/Zinsaufwand; DSCR = verfügbarer Schuldendienst-Cashflow/(Tilgung+Zinsen); Leverage = Netto-Finanzschulden/EBITDA.",
            "gradingHints": [
              "Ratinggegenstand und Kostenbezug: 2 P.",
              "Intern/extern: 2 P.",
              "Drei Covenant-Kategorien: je 1 P.",
              "Drei korrekte Kennzahlenformeln: je 1 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 12 · Folien 2–3, 6; PDF 10 · Folien 37–38"
          },
          {
            "id": "cfm-ff-b2",
            "type": "calculation",
            "title": "Merton-Grundidee und vereinfachter Bondspread",
            "points": 10,
            "task": "Erkläre ausschließlich die prüfungsrelevante Merton-Zusammenfassung: Welche Option stellt Eigenkapital dar, was ist der Strike und wann tritt im Modell Ausfall ein? Berechne dann im vereinfachten Einjahres-Zerobond-Fall ohne Recovery bei Nennwert 100 und stetigen Renditen 5 % (risikolos) bzw. 5,25 % (Unternehmen) beide Preise und die im Skript abgeleitete Ausfallwahrscheinlichkeit. Nenne die zentrale Einschränkung der Spread-Deutung.",
            "solution": "Eigenkapital entspricht einer Call-Option auf die Unternehmensaktiva mit Fremdkapitalbetrag als Strike. Liegt der Aktiva-Wert bei Fälligkeit unter den Schulden, tritt Ausfall ein. P_f = 100e^(−0,05) ≈ 95,12294; P_c = 100e^(−0,0525) ≈ 94,88543. Differenz ≈ 0,23751. Unter der vereinfachenden Annahme reiner Ausfallvergütung ohne Recovery: PD = (P_f−P_c)/P_f = 1−e^(−0,0025) ≈ 0,2497 %. Reale Bondspreads können auch Liquiditätsprämien enthalten; die einfache PD-Ableitung ist daher keine allgemeine Gleichsetzung von Spread und tatsächlicher Ausfallwahrscheinlichkeit.",
            "gradingHints": [
              "Call, Aktiva und Strike: 2 P.",
              "Ausfallbedingung bei Fälligkeit: 1 P.",
              "Zwei Preise mit stetiger Diskontierung: 3 P.",
              "Preisverlust und PD mit geeignetem Nenner: 3 P.",
              "Liquidität/Modellgrenze: 1 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 12 · Folien 11 (prüfungsrelevante Zusammenfassung), 17"
          },
          {
            "id": "cfm-ff-b3",
            "type": "open",
            "title": "CDS: Rollen und Erfüllung",
            "points": 10,
            "task": "Erkläre die Zahlungs- und Risikoverteilung eines Credit Default Swaps sowie Physical, Cash und Binary Settlement. Ordne OTC und ISDA ein.",
            "solution": "Der Sicherungsnehmer/Protection Buyer zahlt die vereinbarte Prämie; der Sicherungsgeber/Protection Seller übernimmt gegen diese Vergütung das definierte Kreditereignisrisiko und leistet beim vereinbarten Credit Event. Physical Settlement: Referenztitel werden gegen Nominalbetrag übertragen. Cash Settlement: Zahlung Nominalbetrag minus Marktwert nach Kreditereignis. Binary Settlement: vertraglich festgelegte Zahlung. CDS werden außerbörslich (OTC) abgeschlossen; ISDA stellt standardisierte Vertragsrahmen bereit.",
            "gradingHints": [
              "Sicherungsnehmer, Prämie, Sicherungsgeber und Kreditereignis: 3 P.",
              "Drei Erfüllungsformen: je 2 P.",
              "OTC und ISDA eingeordnet: zusammen 1 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 12 · Folien 19–21"
          }
        ]
      },
      {
        "id": "cfm-ff-c",
        "title": "C · Mezzanine und Kreditsurrogate",
        "points": 30,
        "tasks": [
          {
            "id": "cfm-ff-c1",
            "type": "open",
            "title": "Mezzanine und Leasing",
            "points": 10,
            "task": "Erkläre den hybriden Charakter von Mezzanine. Unterscheide Wandel- und Optionsanleihe bei Aktienerwerb. Grenze Operating und Financial Leasing anhand Kündbarkeit und Investitionsrisiko ab und erkläre Sale-and-lease-back.",
            "solution": "Mezzanine verbindet Eigen- und Fremdkapitalmerkmale; wirtschaftliche Eigenkapitalnähe und bilanzielle Einordnung sind zu unterscheiden. Bei Wandlung wird die Anleiheforderung gegen Aktien getauscht. Bei der Optionsanleihe bleibt die Forderung bei Optionsausübung bestehen; das Optionsrecht ist gewöhnlich abtrennbar. Operating Leasing ist mietähnlich und kündbar, Investitionsrisiko beim Leasinggeber. Financial Leasing hat eine feste unkündbare Grundmietzeit; das Investitionsrisiko trägt nach Quelle im Wesentlichen der Leasingnehmer. Sale-and-lease-back: bisheriger Eigentümer verkauft das Objekt und least es zurück.",
            "gradingHints": [
              "Mezzanine einschließlich wirtschaftlich/bilanziell: 2 P.",
              "Wandel-/Optionsanleihe: 3 P.",
              "Operating/Financial mit Risiko und Kündbarkeit: 4 P.",
              "Sale-and-lease-back: 1 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 13 · Kapitel 4.5 · Folien 1–21"
          },
          {
            "id": "cfm-ff-c2",
            "type": "calculation",
            "title": "Holzmüller: Factoring und Bilanzverkürzung",
            "points": 12,
            "task": "Originalfall Holzmüller (Mio. EUR): Bilanzsumme 12, Eigenkapital 1,5; Forderungen 4; Bankverbindlichkeiten 4,5; Lieferantenverbindlichkeiten 3,5; Rückstellungen 2,5. Forderungen von 3 werden verkauft; 10 % bleiben als Sicherheitseinbehalt in sonstigen Forderungen, 2,7 werden ausgezahlt. Zinsen bleiben wie in der Quelle unberücksichtigt. Anschließend werden 2,7 Lieferantenverbindlichkeiten getilgt. Zeige die Bilanzwirkung beider Schritte und die Eigenkapitalquoten vor/nach Tilgung. Nenne drei Factoring-Funktionen.",
            "solution": "Nach Verkauf verbleiben Forderungen von 1, hinzu kommen sonstige Forderungen von 0,3 und liquide Mittel von 2,7. Nur Aktivtausch: Bilanzsumme zunächst weiterhin 12, Eigenkapital 1,5. Nach Tilgung sinken liquide Mittel um 2,7 und Lieferantenverbindlichkeiten von 3,5 auf 0,8; Bilanzsumme 9,3, Eigenkapital unverändert 1,5. EK-Quote vorher = 1,5/12 = 12,5 %; nach Tilgung = 1,5/9,3 ≈ 16,13 % (Quelle 16,1 %). Der Quoteneffekt entsteht erst durch Bilanzverkürzung, nicht durch einen Eigenkapitalzuwachs. Factoring-Funktionen: Dienstleistung/Administration, Delkredere/Risikoübernahme und Finanzierung.",
            "gradingHints": [
              "Verbliebene Forderung, Einbehalt und Auszahlung: 3 P.",
              "Aktivtausch ohne sofortige Bilanzverkürzung: 2 P.",
              "Tilgung und neue Lieferantenverbindlichkeiten/Bilanzsumme: 2 P.",
              "Zwei EK-Quoten und Erklärung ohne EK-Zuwachs: 2 P.",
              "Drei Factoring-Funktionen: je 1 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 13 · Kapitel 4.5 · Folien 22–28"
          },
          {
            "id": "cfm-ff-c3",
            "type": "case-study",
            "title": "ABS, Tranchen und Subprime-Kreislauf",
            "points": 8,
            "task": "Beschreibe Originator, Forderungspool, SPV und Anleger bei ABS. Ordne Senior- und Juniortranche nach Zahlungsrang und Verlusttragfähigkeit ein. Erkläre den in der Quelle beschriebenen Subprime-Kreislauf von steigenden Zinsen bis zum weiteren Preisverfall.",
            "solution": "Der Originator verkauft einen Forderungspool an eine Zweckgesellschaft (SPV); diese refinanziert den Kauf über Wertpapieremissionen an Anleger. Forderungs-Cashflows dienen dem Zins- und Tilgungsdienst. Seniortranchen werden vorrangig bedient; Juniortranchen tragen zuerst Verluste und sind relativ risikoreicher. Historischer Subprime-Mechanismus: steigende Zinsen erhöhen Belastungen variabel verzinster Kredite; Zahlungsausfälle führen zu Zwangsverkäufen, sinkenden Immobilienpreisen und weiteren Problemen/Ausfällen. Diese Rückkopplung wird durch schwache Kreditprüfung und geringe Eigenkapitalpuffer begünstigt.",
            "gradingHints": [
              "ABS-Akteure und Refinanzierung: 3 P.",
              "Senior/Junior mit Zahlungs- und Verlustrang: 2 P.",
              "Kausalkette Zinsanstieg, Ausfälle, Zwangsverkäufe, Preisverfall und Rückkopplung: 3 P."
            ],
            "sourceRef": "Corporate Financial Management · PDF 13 · ABS und Subprime · Folien 30–56"
          }
        ]
      }
    ]
  },
  {
    "id": "cfm-finanzierungspolitik-training",
    "title": "Training · Kapitalstruktur- und Ausschüttungspolitik",
    "label": "Kapitel 5 · Finanzierungspolitik",
    "description": "Quellenbasiertes Kapiteltraining mit Originalrechenfällen. 45 Minuten und 45 Punkte sind didaktische Vorgaben, keine Angaben zur offiziellen Klausur. Kapitel 6 ist nicht enthalten.",
    "durationMinutes": 45,
    "totalPoints": 45,
    "isDemo": false,
    "topics": [
      "Kapitalstrukturpolitik",
      "Ausschüttungspolitik"
    ],
    "instructions": [
      "Bearbeite die Aufgaben schriftlich; begründe Antworten und zeige Rechenwege.",
      "Unterscheide MM-Annahmen, Theorieaussagen und historische Quellenstände.",
      "Keine Rechenaufgabe verlangt exakte Werte aus rekonstruierten Rasterdiagrammen."
    ],
    "sections": [
      {
        "id": "cfm-k5-a",
        "title": "A · Kapitalstruktur",
        "points": 24,
        "tasks": [
          {
            "id": "cfm-k5-a1",
            "type": "calculation",
            "title": "MM-Projekt und Risiko",
            "points": 10,
            "task": "Originalprojekt: Anfangsinvestition 800 EUR; in einem Jahr Cashflows von 1.400 oder 900 EUR mit je 50 % Wahrscheinlichkeit. Risikoloser Zins 5 %, Risikoaufschlag des unverschuldeten Projekts 10 %. Berechne Barwert und Kapitalwert. Bei 500 EUR Kredit zum risikolosen Zins: Ermittle EK-Wert, EK-Zahlungen, Zustandsrenditen, erwartete EK-Rendite und WACC unter MM-Annahmen.",
            "solution": "Erwarteter Cashflow 1.150 EUR, Barwert 1.150/1,15 = 1.000 EUR, Kapitalwert 200 EUR. Kreditrückzahlung 525 EUR, EK-Wert 1.000 − 500 = 500 EUR. EK-Zahlungen 875 bzw. 375 EUR; Renditen 75 % bzw. −25 %, Erwartungswert 25 %. WACC = 0,5 × 5 % + 0,5 × 25 % = 15 %. Der Quellenfehler auf Folie 13 betrifft die Bezeichnung: EK-Kosten sind gestiegen, Gesamtkapitalkosten unverändert.",
            "gradingHints": [
              "Erwarteter CF, Barwert und Kapitalwert: 3 P.",
              "Kreditrückzahlung, EK-Wert und beide EK-Zahlungen: 3 P.",
              "Beide Renditen und Erwartungswert: 3 P.",
              "WACC mit korrekter Einordnung: 1 P."
            ],
            "sourceRef": "Corporate Financial Management · Kapitel 5 · Folien 6–15"
          },
          {
            "id": "cfm-k5-a2",
            "type": "calculation",
            "title": "JSA: faire Emission",
            "points": 6,
            "task": "Jet Sky Airlines hat kein FK, 500 Mio. Aktien zu 16 USD und benötigt 1 Mrd. USD für die bereits angekündigte Expansion. Berechne Marktwert vor Emission, neue Aktienzahl, Marktwert nach Emission und Kurs danach unter den Quellenannahmen. Erkläre den Bezug zur Verwässerung.",
            "solution": "Vorher 8 Mrd. USD. 1.000 Mio./16 = 62,5 Mio. neue Aktien; danach 562,5 Mio. Aktien. Marktwert 9 Mrd. USD; Kurs 9.000/562,5 = 16 USD. Die bereits veröffentlichten Pläne sind eingepreist. Der zusätzliche Vermögenswert gleicht die höhere Aktienzahl aus; die faire Emission allein erzeugt weder Gewinn noch Verlust.",
            "gradingHints": [
              "Marktwert vorher: 1 P.",
              "Neue und gesamte Aktienzahl: 2 P.",
              "Marktwert nachher und Kurs: 2 P.",
              "Faire Emission, Mittelzufluss und bekannte Pläne erklärt: 1 P."
            ],
            "sourceRef": "Corporate Financial Management · Kapitel 5 · Folien 16–17"
          },
          {
            "id": "cfm-k5-a3",
            "type": "open",
            "title": "Trade-Off und Pecking Order",
            "points": 8,
            "task": "Erläutere die Trade-Off-Wertgleichung mit allen Bestandteilen und erkläre, warum hohe Notlagekosten das optimale D* senken. Nenne die Pecking-Order-Reihenfolge und ihren Informationsmechanismus. Grenze beide Theorien bei Profitabilität und Unternehmensalter ab.",
            "solution": "V_L = V_U + BW(S) − BW(I): unverschuldeter Wert plus Barwert der Steuerersparnis minus Barwert erwarteter Notlagekosten. Bei hohen Kosten wird die zusätzliche Steuerersparnis früher durch zusätzliche erwartete Kosten aufgehoben; D* ist niedriger. Pecking Order: Innenfinanzierung, Fremdkapital, zuletzt Eigenkapital. Ein Managementvorsprung und das mögliche Signal einer Überbewertung belasten neue Aktienemissionen. Laut Quelle positiver Zusammenhang von Profitabilität/Alter und Verschuldung bei Trade-Off, negativer bei Pecking Order; Letztere hat keine optimale Zielstruktur.",
            "gradingHints": [
              "Wertgleichung mit Bestandteilen: 2 P.",
              "Kosten und früheres Optimum erklärt: 2 P.",
              "Reihenfolge und Informationsmechanismus: 2 P.",
              "Beide Determinanten und fehlende Pecking-Order-Zielstruktur: 2 P."
            ],
            "sourceRef": "Corporate Financial Management · Kapitel 5 · Folien 22–36"
          }
        ]
      },
      {
        "id": "cfm-k5-b",
        "title": "B · Ausschüttung",
        "points": 21,
        "tasks": [
          {
            "id": "cfm-k5-b1",
            "type": "open",
            "title": "Cashflowverwendung und Rückkäufe",
            "points": 7,
            "task": "Nenne drei thesaurierende und zwei ausschüttende Verwendungen freier Cashflows. Unterscheide Börsenrückkauf und Tender Offer anhand des Skripts; nenne einen Grund für und einen gegen Gewinnausschüttung.",
            "solution": "Thesaurierung: neue Projekte bei Wachstumspotenzial, Barreserven für Sicherheit/Übernahmen, gegebenenfalls vorzeitige FK-Tilgung. Ausschüttung: Dividende oder Rückkauf. Börsenrückkauf zum jeweiligen Marktpreis; Tender Offer zum vorab festgelegten Preis in kurzem Zeitraum, laut Quelle meist 2–3 Wochen und 10–20 % Aufschlag. Pro etwa Finanzkraftsignal/Disziplinierung; contra etwa CAPEX-/Kapitaldienstbedarf, Covenants oder geringerer Eigenkapitalpuffer.",
            "gradingHints": [
              "Drei thesaurierende Verwendungen: zusammen 2 P.",
              "Zwei ausschüttende Verwendungen: 1 P.",
              "Rückkaufverfahren einschließlich Quelle zu Preis/Zeitraum: 2 P.",
              "Je ein schlüssiges Pro- und Contraargument: je 1 P."
            ],
            "sourceRef": "Corporate Financial Management · Kapitel 5 · Folien 38–42"
          },
          {
            "id": "cfm-k5-b2",
            "type": "open",
            "title": "Ausschüttungstheorien und Klientele",
            "points": 7,
            "task": "Erkläre MM samt Homemade Dividends, Bird-in-Hand und Dividend Signalling. Warum kann dieselbe Ausschüttung positiv und negativ eingeordnet werden? Erkläre zusätzlich den steuerlichen Klienteleffekt.",
            "solution": "MM: Im vollkommenen Markt sind Dividenden irrelevant, Dividende und Rückkauf perfekte Substitute; Liquiditätsbedarf lässt sich durch Aktienverkauf, Überschuss durch Aktienkauf anpassen. Bird-in-Hand: Präferenz risikoscheuer Anleger für die sicherere Dividende gegenüber unsicheren künftigen Kapitalgewinnen. Signalling: Ausschüttungsänderungen übermitteln Managementinformationen. Positiv kann Finanzkraft, negativ fehlendes Wachstumspotenzial signalisiert werden. Unterschiedliche Besteuerung von Ausschüttungen, Kursgewinnen und Anlegergruppen schafft steuerliche Präferenzen, auf die die Politik ausgerichtet wird.",
            "gradingHints": [
              "MM mit Annahme und Homemade Dividends: 2 P.",
              "Bird-in-Hand: 1 P.",
              "Dividend Signalling: 1 P.",
              "Positives und negatives Signal: 2 P.",
              "Steuerlicher Klienteleffekt: 1 P."
            ],
            "sourceRef": "Corporate Financial Management · Kapitel 5 · Folien 43–47"
          },
          {
            "id": "cfm-k5-b3",
            "type": "case-study",
            "title": "Dividend Smoothing und GM",
            "points": 7,
            "task": "Vergleiche die Bindungs- und Signalwirkung von Dividenden und Rückkäufen. Erkläre die asymmetrische Kursreaktion auf Kürzungen und Erhöhungen und die Konsequenz für Manager. Beschreibe den GM-Verlauf der Folie 51, ohne nicht gedruckte exakte Jahreswerte zu behaupten.",
            "solution": "Dividenden haben de facto quasi-verpflichtenden Charakter, Rückkäufe sind ein Recht. Dividendenkontinuität und Glättung stärken daher das Dividendensignal. Kürzungen wirken nach Quelle besonders schmerzvoll und stark negativ; Erhöhungen bringen vergleichsweise geringen Nutzen und leicht positive Reaktionen (Bezug zur Prospect Theory). Manager vermeiden Kürzungen und erhöhen erst bei geringer Wahrscheinlichkeit späterer Senkungen: Dividend Smoothing. GM zeigt stark schwankende Gewinne bei relativ stabiler Dividende 1985–2008; um Splits bereinigt, Gewinne ohne außerordentliche Posten. Tiefe Gewinne sind im Quelldiagramm bei −5 abgeschnitten und erlauben keine Bestimmung ihrer tatsächlichen Untergrenze.",
            "gradingHints": [
              "Bindungsunterschied und Signalstärke: 2 P.",
              "Asymmetrische Reaktionen und Prospect-Theory-Bezug: 2 P.",
              "Managerverhalten und Glättung: 1 P.",
              "GM-Befund und Daten-/Darstellungsgrenzen: 2 P."
            ],
            "sourceRef": "Corporate Financial Management · Kapitel 5 · Folien 48–51"
          }
        ]
      }
    ]
  }
];
