# tips · lokaler Diagrammdatensatz

Die PDF nennt den Datensatz `tips` ausdrücklich. Der lokale CSV-Mirror stammt aus
[seaborn-data/tips.csv](https://raw.githubusercontent.com/mwaskom/seaborn-data/master/tips.csv),
abgerufen am 2026-12-11. Die App greift beim Lernen nicht auf das Netz zu.

Vor Verwendung gemäß `docs/TOPIC_BUILD_SPEC.md` §2.0 mit den Folien abgeglichen:

- 244 Beobachtungen.
- `tip ~ total_bill`: Intercept 0,92026961, Steigung 0,10502452; gerundet identisch mit Folie 310.
- Mittleres Trinkgeld `smoker=No`: 2,99185430; `Yes`: 3,00870968; identisch gerundet mit Folie 338.
- Die kategoriellen Plots behalten alle 244 Beobachtungen und die Reihenfolge Fri/Sat/Sun/Thur.
- Jitter-Plots sind ausdrücklich als horizontal neu gejittert markiert; die y-Werte bleiben unverändert.

Die Diagramme enthalten statische Werte aus diesem CSV. Der dauerhafte Check
`node tools/check-ds-module.mjs` prüft Quelle, Modellkennzahlen und Übereinstimmung der Diagrammwerte.
