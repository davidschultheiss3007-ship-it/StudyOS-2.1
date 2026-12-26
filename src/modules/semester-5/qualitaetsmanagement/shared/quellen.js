import { module } from '../module.js';

// Belege des Hefteintrags. Schlüssel = PDF-Seite im Gesamtskript (ab Deckblatt)
// bzw. 'AB1'–'AB7' für die Arbeitsblätter Prozessmanagement. Jede Zeile bindet
// Seiten an einen stabilen Topic-Abschnitt: [Abschnitts-ID, Originalkapitel,
// [PDF-Seite, gedruckte Folie] …]. Originalkapitel 1 und 2 liegen gemeinsam in
// StudyOS-Kapitel 1, deshalb weicht die StudyOS-Nummer ab Original 3 um eins ab.
const table = [
  ['qm1-veranstaltung-lernziele-und-vorlesungsstruktur', 0, [5, 5], [6, 6]],
  ['qm1-qualitaet-als-wettbewerbs-und-erfolgsfaktor', 1, [8, 8], [9, 9], [10, 10], [11, 11], [12, 12], [13, 13], [14, 14], [15, 15], [16, 16], [17, 17]],
  ['qm1-nichtqualitaet-kundenvertrauen-und-haftung', 1, [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25]],
  ['qm1-unvollstaendige-anforderungen-a-klasse-und-lufthansa', 1, [25, 26], [26, 27], [27, 28], [28, 29]],
  ['qm1-historische-entwicklung-der-qualitaetsverantwortung', 1, [29, 30], [30, 31], [31, 32], [32, 33]],
  ['qm1-gesellschaftliche-ziele-marktwandel-und-interessen', 1, [33, 34], [34, 35], [35, 36], [36, 37]],
  ['qm1-kosten-preisakzeptanz-und-rentabilitaet', 1, [37, 38], [38, 39], [39, 40], [40, 41]],
  ['qm1-zehnerregel-globale-wirkung-und-unternehmensfuehrung', 1, [41, 42], [42, 43], [43, 44]],
  ['qm1-qualitaetsbegriff-und-definitionsansaetze', 2, [44, 45], [45, 46], [46, 47], [47, 48], [48, 49], [49, 50], [50, 51]],
  ['qm1-merkmale-anforderungen-und-kano-modell', 2, [51, 52], [52, 53], [53, 54], [54, 56], [55, 57], [56, 58], [57, 59], [58, 60], [61, 63]],
  ['qm1-betriebsstruktur-7-m-und-faktor-mensch', 2, [59, 61], [60, 62], [62, 64], [63, 65], [64, 66], [65, 67], [66, 68], [67, 69], [68, 70], [69, 71], [70, 72]],
  ['qm1-mitarbeiterwuensche-fuehrung-und-prozessqualitaet', 2, [71, 73], [72, 74], [73, 75], [74, 76], [75, 77], [76, 78], [77, 79], [78, 80], [79, 81], [80, 82], [81, 83], [82, 84], [83, 85], [84, 86], [85, 87], [86, 88]],
  ['qm1-maschine-material-und-methode', 2, [87, 89], [88, 90], [89, 91], [90, 92], [91, 93], [92, 94], [93, 95], [94, 96]],
  ['qm1-messgroessen-messergebnisse-und-messabweichungen', 2, [95, 100], [96, 101], [97, 103], [98, 104], [99, 106]],
  ['qm1-management-und-mitwelt', 2, [100, 107], [101, 108], [102, 109], [103, 110], [104, 111], [105, 112], [106, 113], [107, 114], [108, 115], [109, 116], [110, 117]],
  ['qm1-bewertungssegmente-und-lieferantenbewertung', 2, [111, 118], [112, 119], [113, 120], [114, 121], [115, 122], [116, 123], [117, 124], [118, 125], [119, 126], [120, 127]],
  ['qm2-prinzip-ziele-und-qualitaetsfaktoren', 3, [121, 128], [122, 129], [123, 130], [124, 131], [125, 132], [126, 133], [127, 134]],
  ['qm2-elemente-qualitaetspolitik-und-ebenen', 3, [128, 135], [129, 137], [130, 138], [131, 140], [132, 142], [133, 143], [134, 144], [135, 145]],
  ['qm2-qualitaetsplanung-und-qm-prozesse', 3, [136, 146], [137, 147], [138, 148], [139, 149], [140, 150]],
  ['qm2-merkmale-zuverlaessigkeit-und-beschaffung', 3, [141, 151], [142, 152], [143, 153], [144, 154], [145, 155], [146, 156], [147, 157]],
  ['qm2-qualitaetspruefung-und-audits', 3, [148, 158], [149, 159], [150, 160], [151, 161], [152, 162], [153, 163], [154, 164]],
  ['qm2-pruefplan-merkmale-und-pruefumfang', 3, [155, 165], [156, 166], [157, 167], [158, 168], [159, 169], [160, 170]],
  ['qm2-pruefmittel-dokumentation-und-prognose', 3, [161, 171], [162, 172], [163, 173], [164, 174], [165, 175], [166, 176], [167, 177]],
  ['qm2-qualitaetslenkung-und-regelkreise', 3, [168, 187], [169, 188], [170, 189], [171, 190], [172, 191], [173, 192]],
  ['qm3-prozessbegriff-kundenanfrage-und-qm-system', 4, [174, 193], [175, 194], [176, 196], [177, 197], [178, 198]],
  ['qm3-organisation-prozessfluss-und-schwimmbahnen', 4, [179, 200], [180, 202]],
  ['qm3-fuenf-phasen-und-detaillierungsebenen', 4, [181, 203], [182, 204], [183, 205]],
  ['qm3-prozesslandschaft-und-angebotsphase', 4, [184, 207], [185, 208]],
  ['qm3-ist-prozesse-mit-dem-turtle-modell-analysieren', 4, [186, 209]],
  ['qm3-bewertungskriterien-und-prozessfuehrung', 4, [187, 211], [188, 212]],
  ['qm3-planung-steuerung-kontrolle-und-eingriffszeitpunkt', 4, [189, 213], [190, 214]],
  ['qm3-regelung-ueberwachung-und-spc', 4, [191, 216], [192, 217], [193, 218], 'AB1', 'AB2', 'AB3', 'AB4', 'AB5', 'AB6', 'AB7'],
  ['qm4-ziele-und-abhaengigkeiten', 5, [194, 224], [195, 225], [196, 226], [197, 227], [198, 228]],
  ['qm4-kvp-standardisierung-und-arbeitsumfeld', 5, [199, 232], [200, 233], [201, 234], [202, 235]],
  ['qm4-prozessanalyse-und-checklisten', 5, [203, 236], [204, 237], [205, 238]],
  ['qm4-six-sigma-dmaic-und-messphase', 5, [206, 239], [207, 240], [208, 241], [209, 242], [210, 243], [211, 244], [212, 245], [213, 246], [214, 247]],
  ['qm4-leistungsarten-und-prozesswirkungsgrad', 5, [215, 248], [216, 249], [217, 250], [218, 251], [219, 252]],
  ['qm4-qualitaetskosten-analyse-und-bewertung', 5, [220, 253], [221, 254], [222, 255], [223, 256], [224, 257], [225, 258], [226, 259], [227, 260], [228, 261]],
  ['qm4-pps-kanban-und-simultaneous-engineering', 5, [229, 262], [230, 263], [231, 264], [232, 265]],
  ['qm4-gruppenarbeit-und-shortpaper', 5, [233, 266], [234, 267]],
  ['qm5-qualitaetstechniken-und-werkzeuge', 6, [235, 268], [236, 269], [238, 271], [239, 272]],
  ['qm5-fmea-methodik-und-bewertung', 6, [240, 273], [241, 274], [242, 275], [243, 276], [244, 277]],
  ['qm5-fmea-arten-durchfuehrung-und-grenzen', 6, [245, 278], [246, 280], [247, 281], [248, 282]],
  ['qm5-qfd-haus-und-vorgehensweise', 6, [249, 283], [250, 284], [251, 285]],
  ['qm5-qfd-am-beispiel-computer-maus', 6, [252, 286], [253, 287], [254, 288]],
  ['qm5-benchmarking-leistungsprofile-und-arten', 6, [255, 291], [256, 292]],
  ['qm5-poka-yoke-und-menschliche-fehlhandlungen', 6, [257, 293], [258, 294], [259, 295]],
  ['qm5-taguchi-und-balanced-scorecard', 6, [260, 296], [261, 297], [262, 298], [263, 299]],
  ['qm6-qualitaetswerkzeuge-daten-erfassen-ursachen-verstehen', 7, [264, 300], [265, 301], [266, 302], [268, 304], [269, 305], [270, 306]],
  ['qm6-m7-netzplan-und-vorsorge', 7, [267, 303], [294, 346], [295, 347], [296, 348], [297, 349]],
  ['qm6-fehlersammelliste-und-histogramm', 7, [271, 307], [272, 308], [273, 309]],
  ['qm6-normalverteilung-und-regelkarten', 7, [274, 310], [275, 311], [276, 312], [278, 314]],
  ['qm6-regelkarten-auswaehlen-und-auswerten', 7, [277, 313], [279, 315], [280, 328], [281, 329]],
  ['qm6-pareto-und-ursache-wirkungs-diagramm', 7, [282, 330], [283, 335], [284, 336]],
  ['qm6-m7-affinitaeten-beziehungen-und-portfolio', 7, [285, 337], [286, 338], [287, 339], [288, 340], [289, 341]],
  ['qm6-m7-matrixdiagramm-und-baumdiagramm', 7, [290, 342], [291, 343], [292, 344], [293, 345]],
  ['qm7-normung-ordnung-verstaendigung-und-anforderungen', 8, [300, 352], [301, 353], [302, 354], [303, 355], [304, 356]],
  ['qm7-normenfamilien-und-branchenspezifische-regelwerke', 8, [305, 357], [306, 358], [307, 359], [308, 360]],
  ['qm7-integrierte-managementsysteme-und-systemaufbau', 8, [309, 361], [310, 362], [311, 363], [312, 364]],
  ['qm7-prozessorientiertes-qm-und-iso-9000-familie', 8, [313, 365], [314, 366], [315, 367]],
  ['qm7-dokumentation-und-auditarten', 8, [316, 368], [317, 369], [318, 370], [319, 371]],
  ['qm7-auditprozess-und-zertifizierung', 8, [320, 372], [321, 373], [322, 374]],
  ['qm7-tqm-efqm-und-business-excellence', 8, [323, 376], [324, 377], [325, 378], [326, 379], [327, 380]],
];

const where = new Map();
for (const topic of module.topics) {
  for (const section of topic.sections ?? []) where.set(section.id, { topic, section });
}

function entry(sectionId, chapter, label) {
  const target = where.get(sectionId);
  if (!target) return { label };
  const { topic, section } = target;
  const original = chapter ? `Originalkapitel ${chapter}` : 'Überblick';
  return {
    label,
    href: `/topic/${module.id}/${topic.id}#${section.id}`,
    title: `${original} · StudyOS ${topic.title} · ${section.title}`,
  };
}

export const references = {};
for (const [sectionId, chapter, ...pages] of table) {
  for (const page of pages) {
    if (typeof page === 'string') {
      references[page] = entry(sectionId, chapter, `Kap. ${chapter} · Arbeitsblatt S. ${page.slice(2)}`);
    } else {
      const [pdf, slide] = page;
      const kap = chapter ? `Kap. ${chapter}` : 'Überblick vor Kap. 1';
      references[String(pdf)] = entry(sectionId, chapter, `${kap} · S. ${pdf} · F. ${slide}`);
    }
  }
}
