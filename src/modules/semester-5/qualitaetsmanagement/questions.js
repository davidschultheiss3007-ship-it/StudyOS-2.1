// Self-check questions per chapter. Every answer is taken from the chapter
// content (script V 2.0, Oktober 2025); historic norm editions are kept as in the script.
const K1 = 'qm-bedeutung-und-eigenschaften-der-qualitaet';
const K2 = 'qm-prinzip-des-qualitaetsmanagements';
const K3 = 'qm-prozessmanagement';
const K4 = 'qm-qualitaets-und-prozessoptimierung';
const K5 = 'qm-qualitaetstechniken';
const K6 = 'qm-qualitaetswerkzeuge';
const K7 = 'qm-normen-und-qm-systeme';
const SRC = 'Qualitätsmanagement · V 2.0, Oktober 2025';

const raw = [
  // Kapitel 1 · Bedeutung und Eigenschaften der Qualität
  {
    id: 'qm1-q01', topicId: K1, source: `${SRC} · Folie 42`, type: 'single',
    question: 'Wie verändert sich laut Zehnerregel der Kostenfaktor je Fehler über die Wertschöpfungsstufen von der Kundenberatung bis zum Betrieb beim Kunden?',
    options: [
      'Er verdoppelt sich je Stufe: 1 → 2 → 4 → 8 → 16.',
      'Er steigt je Stufe um den Faktor 10: 0,1 → 1 → 10 → 100 → 1.000.',
      'Er bleibt konstant, nur die Anzahl der Fehler steigt.',
      'Er sinkt, weil spätere Stufen bessere Prüfmittel haben.',
    ],
    correctAnswer: 1,
    explanation: 'Die Zehnerregel zeigt den Kostenfaktor 0,1 → 1 → 10 → 100 → 1.000. Ein Fehler, der erst beim Kunden auffällt (Reklamation, Rückruf, Marktanteile), kostet ein Vielfaches eines früh entdeckten Fehlers.',
  },
  {
    id: 'qm1-q02', topicId: K1, source: `${SRC} · Begriffsentwicklung · ISO 9000:2005`, type: 'single',
    question: 'Welche Formulierung entspricht der Qualitätsdefinition nach ISO 9000:2005 im Skript?',
    options: [
      'Qualität ist die Abwesenheit von Fehlern im Endprodukt.',
      'Qualität ist das, was der Hersteller als hochwertig festlegt.',
      'Qualität ist der Grad, in dem ein Satz inhärenter Merkmale alle Anforderungen erfüllt.',
      'Qualität ist das Verhältnis von Preis zu Leistung.',
    ],
    correctAnswer: 2,
    explanation: 'ISO 9000:2005: „Grad, in dem ein Satz inhärenter Merkmale alle Anforderungen erfüllt.“ Qualität ist damit ein Erfüllungsgrad, nicht ein einzelnes Merkmal.',
  },
  {
    id: 'qm1-q03', topicId: K1, source: `${SRC} · Garvin`, type: 'multiple',
    question: 'Welche Ansätze gehören zu den fünf Qualitätsansätzen nach Garvin?',
    options: ['Transzendenter Ansatz', 'Produktbezogener Ansatz', 'Kostenrechnungsbezogener Ansatz', 'Wertbezogener Ansatz', 'Produktionsbezogener Ansatz'],
    correctAnswers: [0, 1, 3, 4],
    explanation: 'Garvin unterscheidet transzendente, produkt-, kunden-, wert- und produktionsbezogene Ansätze. Einen „kostenrechnungsbezogenen“ Ansatz gibt es nicht.',
  },
  {
    id: 'qm1-q04', topicId: K1, source: `${SRC} · Kano-Modell`, type: 'single',
    question: 'Ein Kunde erwartet stillschweigend, dass ein Neuwagen nicht rostet. Um welche Forderung nach Kano handelt es sich?',
    options: ['Begeisterungsforderung', 'Leistungsforderung', 'Basisforderung', 'Keine Forderung, da unausgesprochen'],
    correctAnswer: 2,
    explanation: 'Basisforderungen sind unausgesprochen und selbstverständlich. Ihre Erfüllung begeistert nicht, ihre Nichterfüllung (Rost) erzeugt starke Unzufriedenheit.',
  },
  {
    id: 'qm1-q05', topicId: K1, source: `${SRC} · Kano-Modell · zeitliche Tendenz`, type: 'single',
    question: 'Welche zeitliche Tendenz zeigt das Kano-Modell?',
    options: [
      'Basisforderungen werden mit der Zeit zu Begeisterungsforderungen.',
      'Begeisterungsforderungen werden mit der Zeit zu Leistungs- und schließlich zu Basisforderungen.',
      'Leistungsforderungen verschwinden mit der Zeit.',
      'Die Kategorien bleiben dauerhaft stabil.',
    ],
    correctAnswer: 1,
    explanation: 'Was heute begeistert (z. B. Sonderausstattung), wird später erwartet: Begeisterung → Leistung → Basis.',
  },
  {
    id: 'qm1-q06', topicId: K1, source: `${SRC} · 7 M`, type: 'multiple',
    question: 'Welche Begriffe gehören zu den sieben M der Qualitätseinflussfaktoren?',
    options: ['Mensch', 'Marketing', 'Messbarkeit', 'Mitwelt', 'Management', 'Methode'],
    correctAnswers: [0, 2, 3, 4, 5],
    explanation: 'Die 7 M sind Mensch, Maschine, Material, Messbarkeit, Management, Methode und Mitwelt. Marketing gehört nicht dazu.',
  },
  {
    id: 'qm1-q07', topicId: K1, source: `${SRC} · Hersteller- und Kundenmarkt`, type: 'single',
    question: 'Wie verschiebt sich der Fokus beim Übergang vom Hersteller- zum Kundenmarkt?',
    options: [
      'Von Kundenwunscherfüllung zu Stückzahlmaximierung.',
      'Von Produktionsoptimierung und Stückzahl zu Kundenwunscherfüllung, Innovation, Qualität und Zuverlässigkeit.',
      'Von Qualität zu reinem Preiswettbewerb.',
      'Es gibt keine Verschiebung, nur die Anbieterzahl ändert sich.',
    ],
    correctAnswer: 1,
    explanation: 'Im Kundenmarkt entscheidet der Kunde; Unternehmen müssen Wünsche erfüllen und über Qualität, Innovation und Zuverlässigkeit überzeugen.',
  },
  {
    id: 'qm1-q08', topicId: K1, source: `${SRC} · Messabweichungen`, type: 'single',
    question: 'Woraus besteht das vollständige Messergebnis?',
    options: [
      'Aus dem größten gemessenen Einzelwert.',
      'Aus dem um bekannte systematische Abweichungen berichtigten Mittelwert und der abgeschätzten Messunsicherheit.',
      'Aus dem Mittelwert ohne jede Korrektur.',
      'Aus Sollwert plus Toleranz.',
    ],
    correctAnswer: 1,
    explanation: 'Bekannte systematische Abweichungen werden korrigiert; die verbleibende Unsicherheit wird als Messunsicherheit angegeben.',
  },
  {
    id: 'qm1-q09', topicId: K1, source: `${SRC} · Merkmale`, type: 'single',
    question: 'Was unterscheidet weiche von harten Qualitätsmerkmalen?',
    options: [
      'Weiche Merkmale sind unwichtig.',
      'Harte Merkmale sind messbar; weiche Merkmale (z. B. „gut aussehen“) werden auf einer Skala bewertet und gewichtet.',
      'Weiche Merkmale betreffen nur Software.',
      'Es gibt keinen Unterschied in der Bewertung.',
    ],
    correctAnswer: 1,
    explanation: 'Harte und weiche Merkmale verlangen unterschiedliche Mess- und Bewertungsverfahren; weiche Merkmale werden z. B. auf einer Skala von 1–10 bewertet und anschließend in % gewichtet.',
  },
  {
    id: 'qm1-q10', topicId: K1, source: `${SRC} · Führung und Mitarbeitermerkmale`, type: 'single',
    question: 'Wie sind die dargestellten Zusammenhänge zwischen Führung, Mitarbeitermerkmalen und Qualität zu interpretieren?',
    options: [
      'Als bewiesene Ursache-Wirkungs-Beziehungen.',
      'Als Korrelationen, die keinen Kausalbeweis darstellen.',
      'Als Zufallswerte ohne Aussagekraft.',
      'Als gesetzliche Vorgaben.',
    ],
    correctAnswer: 1,
    explanation: 'Die Schemata zeigen Korrelationen. Korrelation ist kein Kausalbeweis, das ist eine typische Prüfungsfalle.',
  },

  // Kapitel 2 · Prinzip des Qualitätsmanagements
  {
    id: 'qm2-q01', topicId: K2, source: `${SRC} · Prinzip des QM`, type: 'single',
    question: 'Welcher Leitsatz fasst das Prinzip des Qualitätsmanagements zusammen?',
    options: ['Qualität wird am Ende geprüft.', 'Qualität nicht erprüfen, sondern Qualität erzeugen.', 'Qualität ist Aufgabe der Qualitätsabteilung.', 'Qualität entsteht durch Kontrolle der Lieferanten.'],
    correctAnswer: 1,
    explanation: 'Qualität soll in allen Prozessen erzeugt werden. Eine reine Endprüfung übersieht die vorgelagerten Prozesse.',
  },
  {
    id: 'qm2-q02', topicId: K2, source: `${SRC} · Ebenen des QM`, type: 'multiple',
    question: 'Welche Ebenen des Qualitätsmanagements unterscheidet das Skript?',
    options: ['Strategische Ebene', 'Operative Ebene', 'Methodische Ebene', 'Organisatorische Ebene', 'Juristische Ebene'],
    correctAnswers: [0, 1, 2, 3],
    explanation: 'QM verbindet strategische, operative, methodische und organisatorische Ebenen.',
  },
  {
    id: 'qm2-q03', topicId: K2, source: `${SRC} · Qualitätsplanung`, type: 'single',
    question: 'Was legt die Qualitätsplanung fest?',
    options: [
      'Nur das Budget der Qualitätsabteilung.',
      'Qualitätsziele, Ausführungsprozesse, Ressourcen, Merkmale, Sollwerte und Toleranzen.',
      'Ausschließlich die Prüfmittel.',
      'Die Vergütung der Mitarbeiter.',
    ],
    correctAnswer: 1,
    explanation: 'Die Qualitätsplanung schafft die Grundlage: Ziele, Prozesse und Ressourcen sowie Merkmale mit Sollwerten und Toleranzen.',
  },
  {
    id: 'qm2-q04', topicId: K2, source: `${SRC} · Prüfplanung`, type: 'multiple',
    question: 'Welche Bestandteile gehören zur Prüfplanung?',
    options: ['Merkmalauswahl', 'Prüfplanbestimmung', 'Prüfmittelüberwachung', 'Prüfdatenauswertung und -dokumentation', 'Lieferantenauswahl nach Preis'],
    correctAnswers: [0, 1, 2, 3],
    explanation: 'Prüfplanung umfasst Merkmalauswahl, Prüfplanbestimmung, Prüfmittelüberwachung sowie Auswertung und Dokumentation der Prüfdaten.',
  },
  {
    id: 'qm2-q05', topicId: K2, source: `${SRC} · Dynamisierte Prüfung`, type: 'single',
    question: 'Was bewirkt ein dynamisierter Prüfumfang?',
    options: [
      'Die Prüfhäufigkeit wird dem erreichten Qualitätsniveau angepasst.',
      'Es wird immer 100 % geprüft.',
      'Es wird nie mehr geprüft, sobald einmal gute Qualität erreicht ist.',
      'Der Prüfumfang hängt nur vom Liefertermin ab.',
    ],
    correctAnswer: 0,
    explanation: 'Bei gutem Qualitätsniveau wird weniger, bei schlechtem mehr geprüft. Im Skriptbeispiel wird dadurch die Anschaffung einer zweiten Messmaschine vermieden.',
  },
  {
    id: 'qm2-q06', topicId: K2, source: `${SRC} · Qualitätslenkung`, type: 'single',
    question: 'Worin unterscheiden sich unmittelbare und mittelbare Qualitätslenkung?',
    options: [
      'Unmittelbare Lenkung beeinflusst Tätigkeiten und Ergebnisse direkt; mittelbare verbessert die Voraussetzungen künftiger Realisierungen.',
      'Unmittelbare Lenkung betrifft nur Lieferanten.',
      'Mittelbare Lenkung ist eine Endprüfung.',
      'Beide Begriffe sind gleichbedeutend.',
    ],
    correctAnswer: 0,
    explanation: 'Direkter Eingriff in laufende Tätigkeiten = unmittelbar; Verbesserung der Voraussetzungen (z. B. Schulung, Methoden) = mittelbar.',
  },
  {
    id: 'qm2-q07', topicId: K2, source: `${SRC} · Merkmalsarten`, type: 'single',
    question: 'Welche Merkmalsart liegt vor, wenn nur eine Rangfolge ohne messbare Abstände besteht (z. B. gut – mittel – schlecht)?',
    options: ['Nominal', 'Ordinal', 'Kontinuierlich', 'Dimensionsbehaftet'],
    correctAnswer: 1,
    explanation: 'Ordinale Merkmale haben eine Ordnung, aber keine definierten Abstände. Nominale Merkmale haben nicht einmal eine Rangfolge.',
  },
  {
    id: 'qm2-q08', topicId: K2, source: `${SRC} · Qualitätspolitik`, type: 'single',
    question: 'Wie ordnet das Skript die Qualitätspolitik ein?',
    options: [
      'Als eigenständige Politik ohne Bezug zur Unternehmensführung.',
      'Als Bestandteil der Unternehmenspolitik; Qualitätsstrategie und QM setzen die Qualitätsziele um.',
      'Als Aufgabe der Produktion allein.',
      'Als gesetzliche Vorschrift.',
    ],
    correctAnswer: 1,
    explanation: 'Die Qualitätspolitik ist Teil der Unternehmenspolitik; Strategie und QM übersetzen sie in Ziele und Maßnahmen.',
  },

  // Kapitel 3 · Prozessmanagement
  {
    id: 'qm3-q01', topicId: K3, source: `${SRC} · Prozessbegriff`, type: 'multiple',
    question: 'Welche Eigenschaften hat ein Prozess laut Skript?',
    options: ['Messbarer Input und Output', 'Er fügt Werte hinzu', 'Er ist wiederholbar', 'Er endet immer an der Abteilungsgrenze', 'Er orientiert sich an Kundenanforderungen'],
    correctAnswers: [0, 1, 2, 4],
    explanation: 'Prozesse haben messbaren Input/Output, schaffen Wert, sind wiederholbar und folgen Kundenanforderungen. Sie verlaufen gerade über Abteilungsgrenzen hinweg.',
  },
  {
    id: 'qm3-q02', topicId: K3, source: `${SRC} · Fünf-Phasen-Methode`, type: 'single',
    question: 'Welche Reihenfolge hat die Fünf-Phasen-Methode?',
    options: [
      'Realisierung → Ist-Analyse → Soll-Konzeption → Identifikation → Validierung',
      'Identifikation und Abgrenzung → Ist-Analyse → Soll-Konzeption → Realisierung → Ergebnisvalidierung',
      'Soll-Konzeption → Identifikation → Realisierung → Ist-Analyse → Validierung',
      'Ist-Analyse → Realisierung → Identifikation → Soll-Konzeption → Validierung',
    ],
    correctAnswer: 1,
    explanation: 'Erst den Prozess identifizieren und abgrenzen, dann Ist aufnehmen, Soll entwerfen, umsetzen und das Ergebnis validieren.',
  },
  {
    id: 'qm3-q03', topicId: K3, source: `${SRC} · Turtle-Modell`, type: 'multiple',
    question: 'Welche Felder gehören zum Turtle-Modell?',
    options: ['Input und Output', 'Ressourcen', 'Personal', 'Leistungsindikatoren', 'Prozessrisiken und Prozessverantwortung', 'Marketingbudget'],
    correctAnswers: [0, 1, 2, 3, 4],
    explanation: 'Das Turtle-Modell verknüpft Input/Output mit Ressourcen, Personal, Leistungsindikatoren, Methoden, Prozessrisiken und Prozessverantwortung.',
  },
  {
    id: 'qm3-q04', topicId: K3, source: `${SRC} · Prozesslandschaft`, type: 'single',
    question: 'In welche drei Prozessarten gliedert eine Prozesslandschaft?',
    options: ['Führungs-, Kern- und Unterstützungsprozesse', 'Einkaufs-, Verkaufs- und Lagerprozesse', 'Haupt-, Neben- und Nullprozesse', 'Interne, externe und hybride Prozesse'],
    correctAnswer: 0,
    explanation: 'Führungsprozesse steuern, Kernprozesse schaffen den Kundennutzen, Unterstützungsprozesse stellen Ressourcen bereit.',
  },
  {
    id: 'qm3-q05', topicId: K3, source: `${SRC} · Regelung und Überwachung`, type: 'single',
    question: 'Was unterscheidet eine Regelung von einer Überwachung?',
    options: [
      'Regelung enthält eine Rückkopplung zum Prozess, Überwachung unterscheidet gut/schlecht.',
      'Überwachung greift automatisch in den Prozess ein.',
      'Regelung ist immer eine 100-%-Prüfung.',
      'Es gibt keinen Unterschied.',
    ],
    correctAnswer: 0,
    explanation: 'Entscheidend ist die Rückkopplung: Nur die Regelung wirkt auf den Prozess zurück. Eine 100-%-Prüfung ist ohne Rückkopplung keine Regelung.',
  },
  {
    id: 'qm3-q06', topicId: K3, source: `${SRC} · SPC`, type: 'single',
    question: 'Welchen Vorteil bietet SPC im Werkzeugwechsel-Beispiel?',
    options: [
      'Fehlerhafte Teile werden nachträglich aussortiert.',
      'Über Stichproben und Regelkarten kann rechtzeitig vor Ausschuss eingegriffen werden (Werkzeugwechsel).',
      'Es entfällt jede Prüfung.',
      'Werkzeuge müssen nie gewechselt werden.',
    ],
    correctAnswer: 1,
    explanation: 'SPC erkennt den Trend (z. B. Werkzeugverschleiß) und ermöglicht den Eingriff, bevor Toleranzgrenzen verletzt werden.',
  },
  {
    id: 'qm3-q07', topicId: K3, source: `${SRC} · Eingriffszeitpunkt`, type: 'single',
    question: 'Warum ist verspätetes Eingreifen in einen Prozess ungünstig?',
    options: [
      'Weil der Prozess dann schneller wird.',
      'Weil sich Abweichungen über die Verzögerungszeit weiter auswirken, bevor die Maßnahme greift.',
      'Weil Eingriffe grundsätzlich verboten sind.',
      'Weil sich Soll und Ist dann angleichen.',
    ],
    correctAnswer: 1,
    explanation: 'Prozesslenkung verbindet Planung, Soll-Ist-Vergleich und Maßnahmen; wegen der Verzögerungszeit wirkt ein später Eingriff zu spät.',
  },
  {
    id: 'qm3-q08', topicId: K3, source: `${SRC} · Detaillierungsebenen`, type: 'single',
    question: 'Welche Aussage zu Fünf-Phasen-Methode und Detaillierungsebenen ist richtig?',
    options: [
      'Beides sind dasselbe: fünf Ebenen.',
      'Es gibt fünf Methodenphasen und davon getrennt sechs Detaillierungsebenen.',
      'Es gibt sechs Phasen und fünf Ebenen.',
      'Detaillierungsebenen gibt es nur in der Produktion.',
    ],
    correctAnswer: 1,
    explanation: 'Die Phasen beschreiben das Vorgehen, die Ebenen den Detaillierungsgrad von der Prozesslandschaft bis zur Verfahrensanweisung.',
  },

  // Kapitel 4 · Qualitäts- und Prozessoptimierung
  {
    id: 'qm4-q01', topicId: K4, source: `${SRC} · DMAIC`, type: 'single',
    question: 'Wofür steht DMAIC?',
    options: ['Design, Make, Assess, Inspect, Correct', 'Define, Measure, Analyze, Improve, Control', 'Data, Method, Action, Impact, Check', 'Define, Monitor, Act, Inspect, Close'],
    correctAnswer: 1,
    explanation: 'Six Sigma strukturiert Verbesserungsprojekte mit Define, Measure, Analyze, Improve und Control.',
  },
  {
    id: 'qm4-q02', topicId: K4, source: `${SRC} · Six Sigma`, type: 'single',
    question: 'Welche Fehlerrate nennt das Skript für Six Sigma, und unter welcher Annahme?',
    options: [
      '0 ppm ohne Annahmen',
      '3,4 ppm unter Berücksichtigung eines langfristigen Mittelwertshifts von ±1,5σ',
      '66.807 ppm bei 3σ ohne Shift',
      '1 % bei normalverteilten Prozessen',
    ],
    correctAnswer: 1,
    explanation: 'Der statistische Ansatz berücksichtigt einen langfristigen Shift von ±1,5σ; daraus ergeben sich 3,4 ppm. Ziel von Six Sigma ist die Verminderung der Streuung.',
  },
  {
    id: 'qm4-q03', topicId: K4, source: `${SRC} · 3Mu`, type: 'single',
    question: 'Wie werden Muda, Muri und Mura richtig zugeordnet?',
    options: [
      'Muda = Überlastung, Muri = Verschwendung, Mura = Unregelmäßigkeit',
      'Muda = Verschwendung, Muri = Überlastung, Mura = Unregelmäßigkeit',
      'Muda = Unregelmäßigkeit, Muri = Verschwendung, Mura = Überlastung',
      'Alle drei bedeuten Verschwendung.',
    ],
    correctAnswer: 1,
    explanation: 'Muda = Verschwendung, Muri = Überlastung, Mura = Unregelmäßigkeit.',
  },
  {
    id: 'qm4-q04', topicId: K4, source: `${SRC} · Standardisierung`, type: 'single',
    question: 'Wie versteht das Skript Standardisierung?',
    options: [
      'Als dauerhafte, unveränderliche Festschreibung.',
      'Als zeitlich befristete Festschreibung des derzeit besten und einfachsten Ablaufs (SDCA).',
      'Als Verzicht auf Verbesserung.',
      'Als Normung durch das DIN.',
    ],
    correctAnswer: 1,
    explanation: 'Standardisierung sichert den derzeit besten Ablauf, bis eine Verbesserung (KVP) einen neuen Standard setzt.',
  },
  {
    id: 'qm4-q05', topicId: K4, source: `${SRC} · Leistungsarten`, type: 'multiple',
    question: 'Welche Leistungsarten sind ungeplant, nicht werterhöhend und damit vermeidbar?',
    options: ['Nutzleistung', 'Stützleistung', 'Blindleistung', 'Fehlleistung'],
    correctAnswers: [2, 3],
    explanation: 'Blindleistung (z. B. stehende Maschine) und Fehlleistung (z. B. Nacharbeit, Ausschuss) sind ungeplant und vermeidbar. Nutz- und Stützleistung sind geplant.',
  },
  {
    id: 'qm4-q06', topicId: K4, source: `${SRC} · Prozesswirkungsgrad`, type: 'single',
    question: 'Wie wird der Prozesswirkungsgrad berechnet?',
    options: [
      'Nutzleistung / (Stütz- + Fehl- + Blind- + Nutzleistung)',
      'Fehlleistung / Nutzleistung',
      '(Nutz- + Stützleistung) / Blindleistung',
      'Nutzleistung − Fehlleistung',
    ],
    correctAnswer: 0,
    explanation: 'Der Prozesswirkungsgrad setzt die Nutzleistung ins Verhältnis zur gesamten aufgewendeten Leistung.',
  },
  {
    id: 'qm4-q07', topicId: K4, source: `${SRC} · Gesamtprozesswirkungsgrad`, type: 'single',
    question: 'Zwei Teilprozesse haben Wirkungsgrade von 0,8 und 0,5. Wie hoch ist der Gesamtprozesswirkungsgrad?',
    options: ['1,3', '0,65', '0,4', '0,3'],
    correctAnswer: 2,
    explanation: 'Teilprozesswirkungsgrade werden multipliziert: 0,8 · 0,5 = 0,4. Addieren ist eine typische Falle.',
  },
  {
    id: 'qm4-q08', topicId: K4, source: `${SRC} · Kanban und Simultaneous Engineering`, type: 'single',
    question: 'Wodurch verkürzt Simultaneous Engineering die Entwicklungszeit?',
    options: [
      'Durch strikt nacheinander ablaufende Phasen.',
      'Durch überlappende Phasen mit Korrekturschleifen.',
      'Durch Verzicht auf Tests.',
      'Durch Auslagerung der gesamten Entwicklung.',
    ],
    correctAnswer: 1,
    explanation: 'Phasen laufen teilweise parallel; Korrekturschleifen fangen Änderungen ab. Kanban zeigt dagegen gegenläufigen Material- und Informationsfluss.',
  },

  // Kapitel 5 · Qualitätstechniken
  {
    id: 'qm5-q01', topicId: K5, source: `${SRC} · FMEA`, type: 'single',
    question: 'Wie wird die Risikoprioritätszahl (RPZ) gebildet?',
    options: ['RPZ = B + A + E', 'RPZ = B · A · E', 'RPZ = (B + A) · E', 'RPZ = A / E'],
    correctAnswer: 1,
    explanation: 'RPZ = Bedeutung · Auftretenswahrscheinlichkeit · Entdeckungswahrscheinlichkeit; jede Ziffer reicht von 1 bis 10, die RPZ also von 1 bis 1.000.',
  },
  {
    id: 'qm5-q02', topicId: K5, source: `${SRC} · FMEA · Entdeckung`, type: 'single',
    question: 'Ein Fehler ist nur durch Zersägen der Stoßstange erkennbar. Welcher E-Wert passt?',
    options: ['E = 1, weil der Fehler sicher gefunden wird', 'E = 10, weil der Fehler praktisch nicht entdeckbar ist', 'E = 5 als Mittelwert', 'E wird nicht bewertet'],
    correctAnswer: 1,
    explanation: 'Hohe Entdeckungswahrscheinlichkeit = niedriger E-Wert. Ein nicht prüfbares Merkmal erhält E = 10.',
  },
  {
    id: 'qm5-q03', topicId: K5, source: `${SRC} · FMEA · Stoßstange`, type: 'single',
    question: 'Im Stoßstangenbeispiel gilt B = 6, A = 10, E = 10. Nach einer Konstruktionsänderung ist A = 1. Welche RPZ ergibt sich?',
    options: ['600 → 60', '600 → 0', '26 → 17', '1.000 → 100'],
    correctAnswer: 0,
    explanation: '6 · 10 · 10 = 600; nach der Änderung 6 · 1 · 10 = 60. 60 ist nicht null: Bedeutung und Entdeckbarkeit bleiben unverändert.',
  },
  {
    id: 'qm5-q04', topicId: K5, source: `${SRC} · FMEA · Maßnahmenbereich`, type: 'single',
    question: 'Ab welchem RPZ-Bereich sollten laut Skript Optimierungsmaßnahmen eingeleitet werden?',
    options: ['Ab 10', 'Im Bereich zwischen 100 und 150', 'Erst ab 1.000', 'Nie, die RPZ ist nur informativ'],
    correctAnswer: 1,
    explanation: 'Das Skript nennt einen Bereich zwischen 100 und 150, keinen einzelnen, für alle Fälle identischen Grenzwert.',
  },
  {
    id: 'qm5-q05', topicId: K5, source: `${SRC} · QFD`, type: 'single',
    question: 'Was leistet Quality Function Deployment (QFD)?',
    options: [
      'Es berechnet die Prozessfähigkeit.',
      'Es übersetzt Kundenforderungen (WAS) in technische Qualitätsmerkmale (WIE) mit Zielwerten, Wechselwirkungen und Wettbewerbsvergleich.',
      'Es ersetzt die FMEA.',
      'Es ist ein Zertifizierungsverfahren.',
    ],
    correctAnswer: 1,
    explanation: 'Im House of Quality stehen WAS (Kundenforderungen), WIE (Merkmale), WIE VIEL (Zielwerte), WARUM (Wettbewerb) und das Korrelationsdach.',
  },
  {
    id: 'qm5-q06', topicId: K5, source: `${SRC} · Benchmarking`, type: 'single',
    question: 'Welche Benchmarking-Art hat den Vorteil einer einfachen Datenerfassung?',
    options: ['Wettbewerbsorientiertes Benchmarking', 'Internes Benchmarking', 'Funktionales Benchmarking', 'Allgemeines Benchmarking'],
    correctAnswer: 1,
    explanation: 'Beim internen Benchmarking liegen die Daten im eigenen Unternehmen vor. Wettbewerbsorientiertes Benchmarking zeigt dagegen die eindeutige Position zum Wettbewerb.',
  },
  {
    id: 'qm5-q07', topicId: K5, source: `${SRC} · Taguchi`, type: 'single',
    question: 'Welche Kernaussage hat die Verlustfunktion nach Taguchi?',
    options: [
      'Innerhalb der Toleranz entsteht kein Verlust.',
      'Jede Abweichung vom Zielwert verursacht Verlust, auch innerhalb der Toleranzgrenzen; das Minimum liegt am Zielwert.',
      'Verluste entstehen nur bei Ausschuss.',
      'Der Verlust ist unabhängig vom Zielwert.',
    ],
    correctAnswer: 1,
    explanation: 'Das klassische Verständnis setzt Verlust erst außerhalb der Grenzen an. Taguchi bewertet jede Abweichung vom Zielwert als Verlust.',
  },
  {
    id: 'qm5-q08', topicId: K5, source: `${SRC} · Balanced Scorecard`, type: 'multiple',
    question: 'Welche Perspektiven verbindet die Balanced Scorecard mit Vision und Strategie?',
    options: ['Finanzen', 'Kunden', 'Interne Geschäftsprozesse', 'Lernen und Entwicklung', 'Wettbewerbsrecht'],
    correctAnswers: [0, 1, 2, 3],
    explanation: 'Die vier Perspektiven sind Finanzen, Kunden, interne Geschäftsprozesse sowie Lernen und Entwicklung; jede mit Ziel, Kennzahl, Vorgabe und Maßnahme.',
  },

  // Kapitel 6 · Qualitätswerkzeuge
  {
    id: 'qm6-q01', topicId: K6, source: `${SRC} · Folien 305–306, 337`, type: 'single',
    question: 'Was unterscheidet Q7 von M7?',
    options: [
      'Q7 arbeitet vor allem mit Zahlen zur Datenerfassung und -analyse, M7 mit Ideen und Beziehungen zur Lösungsfindung und -realisierung.',
      'Q7 ist für Manager, M7 für die Produktion.',
      'M7 ersetzt Q7 vollständig.',
      'Beide Gruppen enthalten identische Werkzeuge.',
    ],
    correctAnswer: 0,
    explanation: 'Q7 (z. B. Fehlersammelliste, Histogramm, Pareto) liefert Fakten; M7 (z. B. Affinitätsdiagramm, Netzplan) macht daraus Entscheidungen und Pläne.',
  },
  {
    id: 'qm6-q02', topicId: K6, source: `${SRC} · Folie 330`, type: 'single',
    question: 'Im Pareto-Beispiel tritt „Verschmutzung“ mit 32 Fällen am häufigsten auf. Warum ist sie trotzdem kein A-Fehler?',
    options: [
      'Weil nach Gesamtkosten sortiert wird und die Kosten je Fehler (2,82 €) niedrig sind.',
      'Weil Verschmutzung kein Fehler ist.',
      'Weil das Diagramm alphabetisch sortiert ist.',
      'Weil A-Fehler immer die seltensten sind.',
    ],
    correctAnswer: 0,
    explanation: 'Sortiert wird nach Gesamtkosten je Fehlerart. Verschmutzung verursacht nur 4,3 % der Kosten; die A-Fehler (Kratzer, Montagefehler, Drehknopf) 75,3 %.',
  },
  {
    id: 'qm6-q03', topicId: K6, source: `${SRC} · Folie 314`, type: 'single',
    question: 'Wo liegen bei normalverteilten Prozessen die Eingriffsgrenzen einer Qualitätsregelkarte?',
    options: ['μ ± 1σ', 'μ ± 2σ (95,45 %)', 'μ ± 3σ (99,73 %)', 'An den Toleranzgrenzen'],
    correctAnswer: 2,
    explanation: 'Warngrenzen liegen bei ± 2σ (95,45 %), Eingriffsgrenzen bei ± 3σ (99,73 %) der Verteilung der dargestellten Stichprobenkenngröße.',
  },
  {
    id: 'qm6-q04', topicId: K6, source: `${SRC} · Folien 328–329`, type: 'single',
    question: 'Ein Stichprobenwert liegt zwischen Warn- und Eingriffsgrenze. Was ist zu tun?',
    options: [
      'Sofort eingreifen und alle Teile 100 % prüfen.',
      'Teile freigeben und sogleich die nächste Stichprobe ziehen.',
      'Nichts, der Wert ist unkritisch.',
      'Die Regelkarte neu berechnen.',
    ],
    correctAnswer: 1,
    explanation: 'Zwischen WG und EG heißt „Achtung“: freigeben, aber sofort nachprüfen. Erst außerhalb der Eingriffsgrenze wird eingegriffen und 100 % geprüft.',
  },
  {
    id: 'qm6-q05', topicId: K6, source: `${SRC} · Folie 315`, type: 'single',
    question: 'Welche Regelkarte passt zu großen Stichproben mit normalerweise mehr als 10 Teilen?',
    options: ['x̃/R-Karte', 'x̄/R-Karte', 'x̄/s-Karte', 'p-Karte'],
    correctAnswer: 2,
    explanation: 'Große Stichproben: Mittelwert/Standardabweichung (x̄/s). Kleine Stichproben mit 3–5 Teilen: x̄/R; mit Medianwert: x̃/R.',
  },
  {
    id: 'qm6-q06', topicId: K6, source: `${SRC} · Folien 335–336`, type: 'single',
    question: 'Was liefert ein Ursache-Wirkungs-Diagramm?',
    options: [
      'Den Beweis der eigentlichen Fehlerursache.',
      'Eine geordnete Sammlung möglicher Ursachen nach Hauptursachen; die eigentliche Ursache wird danach gezielt untersucht.',
      'Eine Rangfolge der Fehlerkosten.',
      'Einen Zeitplan für Maßnahmen.',
    ],
    correctAnswer: 1,
    explanation: 'Im Beispiel werden Ursachen per Brainstorming gesammelt und den M zugeordnet; zur Spezifizierung der eigentlichen Ursache werden einzelne Einflussfaktoren untersucht.',
  },
  {
    id: 'qm6-q07', topicId: K6, source: `${SRC} · Folie 340`, type: 'single',
    question: 'Wie erkennt man im Relationsdiagramm die Hauptursache?',
    options: ['Am Faktor mit den meisten eingehenden Pfeilen', 'Am Faktor mit den meisten ausgehenden Pfeilen', 'Am Faktor in der Mitte', 'Am zuletzt notierten Faktor'],
    correctAnswer: 1,
    explanation: 'Hauptursache = meiste ausgehende Pfeile (Geschäftsleitung, 0/5). Hauptwirkung = meiste eingehende Pfeile (Einführung der Software, 6/0).',
  },
  {
    id: 'qm6-q08', topicId: K6, source: `${SRC} · Folie 308`, type: 'single',
    question: 'Im Histogrammbeispiel fallen 9 von 25 Messwerten in die Klasse 5,0 mm. Wie groß ist die relative Häufigkeit?',
    options: ['0,09', '0,25', '0,36', '0,9'],
    correctAnswer: 2,
    explanation: 'hᵢ = nᵢ / n = 9 / 25 = 0,36.',
  },
  {
    id: 'qm6-q09', topicId: K6, source: `${SRC} · Folien 346–347`, type: 'single',
    question: 'Was beschreibt der kritische Pfad im Netzplan?',
    options: [
      'Die kürzeste Vorgangskette.',
      'Die längste Vorgangskette; jede Verzögerung darauf verschiebt das Projektende.',
      'Alle Vorgänge mit Puffer.',
      'Die teuersten Vorgänge.',
    ],
    correctAnswer: 1,
    explanation: 'Im Beispiel verläuft er über 1 → 3 → 4 → 5, weil die Vorort-Kontrolle (18) länger dauert als das Sichten der Dokumentation (14).',
  },

  // Kapitel 7 · Normen, Richtlinien und QM-Systeme
  {
    id: 'qm7-q01', topicId: K7, source: `${SRC} · Folie 353`, type: 'single',
    question: 'Was unterscheidet Normung von einer Norm?',
    options: [
      'Normung ist der Vorgang der gemeinschaftlichen Vereinheitlichung, die Norm das im Konsens erstellte, anerkannte Dokument.',
      'Normung ist ein Gesetz, die Norm eine Empfehlung.',
      'Beide Begriffe sind identisch.',
      'Normung betrifft nur Produkte, Normen nur Prozesse.',
    ],
    correctAnswer: 0,
    explanation: 'DIN 820-1 definiert Normung als planmäßige gemeinschaftliche Vereinheitlichung; DIN EN 45020 die Norm als im Konsens erstelltes, anerkanntes Dokument.',
  },
  {
    id: 'qm7-q02', topicId: K7, source: `${SRC} · Folie 355`, type: 'single',
    question: 'Eine Norm legt Begriffe, Zeichen und Systeme fest. Um welche Normart handelt es sich?',
    options: ['Produktnorm', 'Verfahrensnorm', 'Verständigungsnorm', 'Sicherheitsnorm'],
    correctAnswer: 2,
    explanation: 'Verständigungsnormen: Begriffe, Zeichen, Systeme. Verfahrensnormen: Abläufe. Produktnormen: Merkmale von Produkten einschließlich Dienstleistungen.',
  },
  {
    id: 'qm7-q03', topicId: K7, source: `${SRC} · Folien 357, 367`, type: 'single',
    question: 'Welche Rolle hat die ISO 9001 in der dargestellten Normenfamilie?',
    options: ['Grundlagen und Begriffe', 'Anforderungen an das QM-System', 'Leistungsverbesserung', 'Leitfaden für Audits'],
    correctAnswer: 1,
    explanation: 'ISO 9000 = Grundlagen und Begriffe, ISO 9001 = Anforderungen, ISO 9004 = Leistungsverbesserung, ISO 19011 = Auditleitfaden (Skriptstand).',
  },
  {
    id: 'qm7-q04', topicId: K7, source: `${SRC} · Folie 367`, type: 'single',
    question: 'Welche Abschnitte der ISO 9001:2008 sind laut Skript bei einer Zertifizierung nachzuweisen?',
    options: ['Abschnitte 0 bis 3', 'Abschnitte 4 bis 8', 'Nur Abschnitt 7', 'Alle neun Abschnitte gleichermaßen'],
    correctAnswer: 1,
    explanation: 'Abschnitte 0–3 sind Einleitung, Anwendungsbereich, Verweisungen und Begriffe. Nachzuweisen sind die konkreten Forderungen der Abschnitte 4–8.',
  },
  {
    id: 'qm7-q05', topicId: K7, source: `${SRC} · Folie 371`, type: 'single',
    question: 'Eine Zertifizierungsstelle auditiert im Auftrag der Geschäftsleitung das QM-System. Welche Auditart liegt vor?',
    options: ['First party audit', 'Second party audit', 'Third party audit', 'Produktaudit'],
    correctAnswer: 2,
    explanation: 'Third party = externes Audit durch eine Zertifizierungsstelle zum Erwerb eines Zertifikats. Second party = Audit in der Lieferantenorganisation.',
  },
  {
    id: 'qm7-q06', topicId: K7, source: `${SRC} · Folien 370–371`, type: 'single',
    question: 'Welche Aussage zu Auditgegenstand und Auditart ist richtig?',
    options: [
      'Ein System-Audit ist immer ein internes Audit.',
      'Prozess-, Produkt- und System-Audit bezeichnen den Gegenstand; first, second und third party die Beteiligten. Beides lässt sich kombinieren.',
      'Ein Produkt-Audit ist dasselbe wie eine Zertifizierung.',
      'Second party audits werden von eigenen Mitarbeitern durchgeführt.',
    ],
    correctAnswer: 1,
    explanation: 'Es sind zwei verschiedene Unterscheidungen. Ein System-Audit kann z. B. intern (first party) oder extern (third party) stattfinden.',
  },
  {
    id: 'qm7-q07', topicId: K7, source: `${SRC} · Folie 368`, type: 'single',
    question: 'Welche Aussage zur Dokumentationspyramide ist richtig?',
    options: [
      'Arbeitsanweisungen gelten für die gesamte Organisation.',
      'Nach unten wächst der Detaillierungsgrad; das QM-Handbuch oben ist am besten für externe Verteilung geeignet.',
      'Das QM-Handbuch ist das detaillierteste Dokument.',
      'Qualitätsziele stehen an der Basis der Pyramide.',
    ],
    correctAnswer: 1,
    explanation: 'QM-Handbuch (gesamte Organisation) → Prozess-/Verfahrensanweisungen (Abteilungen) → Arbeits-/Prüfanweisungen (einzelne Tätigkeiten). Qualitätspolitik und -ziele stehen an der Spitze.',
  },
  {
    id: 'qm7-q08', topicId: K7, source: `${SRC} · Folie 378`, type: 'single',
    question: 'Wie verteilen sich die Gewichte im dargestellten EFQM-Modell (LEP 2014) auf Befähiger und Ergebnisse?',
    options: ['70 % Befähiger, 30 % Ergebnisse', '50 % Befähiger, 50 % Ergebnisse', '30 % Befähiger, 70 % Ergebnisse', 'Alle neun Kriterien je 11 %'],
    correctAnswer: 1,
    explanation: 'Fünf Befähiger je 10 % = 50 %; Ergebnisse 10 + 15 + 10 + 15 = 50 %. Kunden- und Schlüsselergebnisse sind mit je 15 % am stärksten gewichtet.',
  },
  {
    id: 'qm7-q09', topicId: K7, source: `${SRC} · Folie 379`, type: 'single',
    question: 'Wofür steht RADAR im EFQM-Kontext?',
    options: [
      'Results, Approach, Deployment, Assessment & Review',
      'Risk, Audit, Documentation, Assessment, Reporting',
      'Requirements, Analysis, Design, Action, Result',
      'Review, Adjust, Do, Act, Repeat',
    ],
    correctAnswer: 0,
    explanation: 'Ergebnisse festlegen, Vorgehen planen, umsetzen, bewerten und überprüfen.',
  },
  {
    id: 'qm7-q10', topicId: K7, source: `${SRC} · Folie 376`, type: 'single',
    question: 'Wie definiert ISO 9000 laut Skript TQM (umfassendes Qualitätsmanagement)?',
    options: [
      'Als Zertifikat nach ISO 9001.',
      'Als Qualitätsmanagement einer Organisation, das die gesamte Organisation einschließt.',
      'Als Prüfung aller Produkte.',
      'Als Aufgabe der Qualitätsabteilung.',
    ],
    correctAnswer: 1,
    explanation: 'TQM schließt die gesamte Organisation ein; die ursprüngliche Philosophie betont die Mitwirkung aller Mitglieder und Kundenzufriedenheit für langfristigen Erfolg.',
  },
];

// Rotate options so the correct answer is spread evenly across positions
// (deterministic, content unchanged).
function balance(q, index) {
  if (q.type !== "single") return q;
  const n = q.options.length;
  const shift = ((index % n) - q.correctAnswer + n) % n;
  const options = q.options.map((_, i) => q.options[(i - shift + n) % n]);
  return { ...q, options, correctAnswer: (q.correctAnswer + shift) % n };
}

export const questions = raw.map(balance);
