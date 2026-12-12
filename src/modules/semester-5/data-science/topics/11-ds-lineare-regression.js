export const meta = {
  "id": "ds-lineare-regression",
  "title": "Kapitel 7 · Lineare Regression",
  "source": "Analyse von Finanzdaten & Data Science · Kapitel 7 · Folien 290–387 · V26-12-10",
  "estimatedMinutes": 240,
  "sections": [
    {
      "id": "ds-reg-begriffe",
      "title": "Begriffe, OLS und Modellgüte",
      "pages": "Folien 290–304"
    },
    {
      "id": "ds-reg-einfach",
      "title": "Einfache Regression in R und Interpretation",
      "pages": "Folien 305–316"
    },
    {
      "id": "ds-reg-diagnostik",
      "title": "Annahmen, Ausreißer und Residualdiagnostik",
      "pages": "Folien 317–332"
    },
    {
      "id": "ds-reg-capm",
      "title": "Finanzbeispiel: Apple und Betafaktor",
      "pages": "Folien 333–336"
    },
    {
      "id": "ds-reg-kategorial",
      "title": "Regression mit kategorialen Variablen",
      "pages": "Folien 337–345"
    },
    {
      "id": "ds-reg-multipel",
      "title": "Multiple Regression und Goldpreisübung",
      "pages": "Folien 346–363"
    },
    {
      "id": "ds-reg-polynomial",
      "title": "Nichtlinearität, Transformation und Polynome",
      "pages": "Folien 364–375"
    },
    {
      "id": "ds-reg-modellauswahl",
      "title": "Globale Modellgüte und Modellauswahl",
      "pages": "Folien 376–387"
    }
  ],
  "keyTakeaways": [
    "OLS minimiert die Summe der quadrierten vertikalen Residuen.",
    "R² misst den erklärten Anteil der Variation von Y und bestätigt keine Modellform.",
    "Dummykoeffizienten vergleichen Kategorien mit der Referenz.",
    "Multiple Koeffizienten sind ceteris paribus zu interpretieren.",
    "Residualplots, Q-Q-Plots und Einflussdiagnostik ergänzen die Kennzahlen.",
    "Der Apple-Test gegen Beta=1 beantwortet eine andere Frage als der summary-Test gegen null.",
    "Transformationen und Polynome können gekrümmte Modellformen abbilden.",
    "F-Test prüft den gemeinsamen Beitrag; AIC verbindet Anpassung und Komplexität."
  ],
  "examFocus": [
    "Einfache/multiple Modellgleichung und SST=SSR+SSE erklären.",
    "R-Ausgaben einschließlich Standardfehler, t, p, R², korrigiertem R² und F interpretieren.",
    "Dummy-Referenzen und bedingte Raucherkoeffizienten identifizieren.",
    "Ausreißer, Nichtlinearität, Normalitätsabweichung und Heteroskedastizität erkennen.",
    "Apple-Alpha gegen null und Beta gegen eins prüfen.",
    "Gold-Einzelmodelle mit multipler Regression vergleichen.",
    "I(x^2), vierte Wurzel und unterschiedliche Zielskalierungen einordnen.",
    "AIC-Rückwärtswahl und Overfitting anhand tips/Gold nachvollziehen."
  ],
  "pitfalls": [
    "Ein hohes R² als Beweis eines korrekten linearen Modells ansehen.",
    "Nichtsignifikanz mit nachgewiesenem Nulleffekt gleichsetzen.",
    "Die Referenzkategorie als fehlenden Datenwert behandeln.",
    "Univariaten und ceteris-paribus-Effekt gleichsetzen.",
    "R² nach Zieltransformation ohne Skalierungsbezug vergleichen.",
    "F-Test als Nachweis jedes einzelnen Koeffizienten lesen.",
    "AIC verschiedener Konventionen ungeprüft mischen.",
    "Schrittweise Auswahl als Garantie des wahren Modells darstellen."
  ]
};
