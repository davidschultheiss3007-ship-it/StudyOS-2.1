export const meta = {
  "id": "ds-hypothesentests",
  "title": "Kapitel 6 · Hypothesentests",
  "source": "Analyse von Finanzdaten & Data Science · Kapitel 6 · Folien 275–289 · V26-12-10",
  "estimatedMinutes": 65,
  "sections": [
    {
      "id": "ds-test-hypothesen",
      "title": "Hypothesen und Beweislast",
      "pages": "Folien 275–279"
    },
    {
      "id": "ds-test-ablauf",
      "title": "Kritischer Wert, t-Test und p-Wert",
      "pages": "Folien 280–283"
    },
    {
      "id": "ds-test-fehler",
      "title": "Fehlerarten und Teststärke",
      "pages": "Folie 284"
    },
    {
      "id": "ds-test-r-beispiele",
      "title": "t-Tests in R: Simulation und Apple",
      "pages": "Folien 285–287"
    },
    {
      "id": "ds-test-sp500",
      "title": "Hausaufgabe: S&P500 und Apple",
      "pages": "Folien 288–289"
    }
  ],
  "keyTakeaways": [
    "H0 ist die Ausgangshypothese; H1 benötigt Belege.",
    "Nichtverwerfen von H0 ist kein Beweis ihrer Wahrheit.",
    "Testniveau wird vor der Entscheidung festgelegt; p wird mit α verglichen.",
    "Typ I: H0 verwerfen, obwohl sie gilt; Typ II: H0 nicht verwerfen, obwohl H1 gilt.",
    "Die simulierten Stichproben zeigen keine signifikanten Mittelwertunterschiede auf dem 5 %-Niveau.",
    "Die mittlere Apple-Rendite unterscheidet sich signifikant von null (p = 0,0006678)."
  ],
  "examFocus": [
    "H0/H1 formulieren und Nichtablehnung sprachlich sauber erklären.",
    "Testablauf über kritischen Wert und p-Wert unterscheiden.",
    "α-/β-Fehler anhand der Entscheidungssituation zuordnen.",
    "t.test-Ausgaben einschließlich p-Wert und Konfidenzintervall interpretieren.",
    "S&P500-Analyse mit Yahoo-Ticker ^GSPC und Renditekorrelation einordnen."
  ],
  "pitfalls": [
    "p-Wert als Wahrscheinlichkeit von H0 missdeuten.",
    "H0 bei Nichtablehnung als bewiesen behandeln.",
    "Kritischen Prüfgrößenwert und Signifikanzniveau verwechseln.",
    "Für set.seed(2022) ein nicht gedrucktes Ergebnis unterstellen."
  ]
};
