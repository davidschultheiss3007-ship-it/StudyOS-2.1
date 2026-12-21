# StudyOS 2.1

Lokale Lernplattform mit React, Vite, Tailwind, shadcn/ui und MDX. Antworte auf Deutsch. Prüfe vor Änderungen Git-Status, betroffene Dateien und bestehende Konventionen. Arbeite im Auftrag, schone fremde Änderungen und vermeide unnötige Abhängigkeiten. Keine Commits, Pushes oder Deployments ohne Auftrag.

## Lerninhalte

- Für UI gelten `PRODUCT.md` und `DESIGN.md`. Für Topics zuerst `docs/TOPIC_BUILD_SPEC.md` lesen. Für modulweite Hefteinträge den Skill `studyos-hefteintrag` verwenden.
- Entscheide vom Lernziel aus. Individuelle Grafiken, SVG und lokale React-Komponenten sind willkommen, wenn sie das Verständnis verbessern. Nutze die Tokens aus `src/styles/tokens.css`.
- Belege Aussagen, erhalte Quellenbezüge, kennzeichne Herleitungen und Widersprüche. Keine erfundenen Daten oder stillen Kürzungen. Topics bilden den Stoff vollständig ab, Hefteinträge verdichten ihn nachvollziehbar.
- `topics/index.js` verbindet Metadaten und MDX als `{ ...meta, Content }`. Das Modul exportiert `{ module, topics, questions, exams }` für `src/data/moduleRegistry.js`. Eigene Fragen und Klausuren gehören in `questions.js` und `exams.js`.

## Prüfung

Prüfe Diff und betroffene Funktionen, führe `npm run lint` und `npm run build` aus. Visuelle Änderungen auf Desktop und Mobil in beiden Themes prüfen. Aktualisiere `TASK_LOG.md` kurz und berichte Änderungen, Tests und offene Punkte.
