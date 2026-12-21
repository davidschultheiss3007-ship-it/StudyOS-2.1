import { module } from './module.js';

// Printed slide numbers jump throughout the PDF. Keep the two locators
// explicit and bind them to stable section IDs, independent of topic order.
const pagesBySection = {
  'qm1-qualitaet-als-wettbewerbs-und-erfolgsfaktor': [
    ['12', 'S. 12 · F. 12'],
    ['13', 'S. 13 · F. 13'],
    ['15', 'S. 15 · F. 15'],
    ['16', 'S. 16 · F. 16'],
  ],
  'qm1-nichtqualitaet-kundenvertrauen-und-haftung': [
    ['20–21', 'S. 20–21 · F. 21–22'],
    ['22', 'S. 22 · F. 23'],
  ],
  'qm1-unvollstaendige-anforderungen-a-klasse-und-lufthansa': [
    ['25', 'S. 25 · F. 26'],
    ['27', 'S. 27 · F. 28'],
  ],
  'qm1-historische-entwicklung-der-qualitaetsverantwortung': [
    ['30–31', 'S. 30–31 · F. 31–32'],
  ],
  'qm1-gesellschaftliche-ziele-marktwandel-und-interessen': [
    ['34', 'S. 34 · F. 35'],
    ['36', 'S. 36 · F. 37'],
  ],
  'qm1-kosten-preisakzeptanz-und-rentabilitaet': [
    ['37', 'S. 37 · F. 38'],
    ['38–39', 'S. 38–39 · F. 39–40'],
  ],
  'qm1-zehnerregel-globale-wirkung-und-unternehmensfuehrung': [
    ['41', 'S. 41 · F. 42'],
  ],
  'qm1-qualitaetsbegriff-und-definitionsansaetze': [
    ['47', 'S. 47 · F. 48'],
    ['49', 'S. 49 · F. 50'],
  ],
  'qm1-merkmale-anforderungen-und-kano-modell': [
    ['54', 'S. 54 · F. 56'],
    ['58', 'S. 58 · F. 60'],
  ],
  'qm1-betriebsstruktur-7-m-und-faktor-mensch': [
    ['59', 'S. 59 · F. 61'],
    ['62', 'S. 62 · F. 64'],
  ],
  'qm1-mitarbeiterwuensche-fuehrung-und-prozessqualitaet': [
    ['75', 'S. 75 · F. 77'],
    ['82', 'S. 82 · F. 84'],
  ],
  'qm1-messgroessen-messergebnisse-und-messabweichungen': [
    ['97–98', 'S. 97–98 · F. 103–104'],
    ['99', 'S. 99 · F. 106'],
  ],
  'qm1-bewertungssegmente-und-lieferantenbewertung': [
    ['112', 'S. 112 · F. 119'],
    ['113', 'S. 113 · F. 120'],
    ['114', 'S. 114 · F. 121'],
    ['115–116', 'S. 115–116 · F. 122–123'],
    ['116', 'S. 116 · F. 123'],
    ['117', 'S. 117 · F. 124'],
    ['118', 'S. 118 · F. 125'],
    ['119', 'S. 119 · F. 126'],
    ['120', 'S. 120 · F. 127'],
  ],
  'qm2-prinzip-ziele-und-qualitaetsfaktoren': [
    ['123', 'S. 123 · F. 130'],
    ['124', 'S. 124 · F. 131'],
    ['125', 'S. 125 · F. 132'],
    ['127', 'S. 127 · F. 134'],
  ],
  'qm2-qualitaetsplanung-und-qm-prozesse': [
    ['136', 'S. 136 · F. 146'],
    ['137', 'S. 137 · F. 147'],
    ['138', 'S. 138 · F. 148'],
  ],
  'qm2-merkmale-zuverlaessigkeit-und-beschaffung': [
    ['142', 'S. 142 · F. 152'],
    ['144', 'S. 144 · F. 154'],
    ['145', 'S. 145 · F. 155'],
  ],
  'qm2-qualitaetspruefung-und-audits': [
    ['148', 'S. 148 · F. 158'],
    ['150', 'S. 150 · F. 160'],
  ],
  'qm2-pruefplan-merkmale-und-pruefumfang': [
    ['156', 'S. 156 · F. 166'],
    ['157', 'S. 157 · F. 167'],
    ['158', 'S. 158 · F. 168'],
    ['159', 'S. 159 · F. 169'],
  ],
  'qm2-pruefmittel-dokumentation-und-prognose': [
    ['161', 'S. 161 · F. 171'],
  ],
  'qm2-qualitaetslenkung-und-regelkreise': [
    ['169', 'S. 169 · F. 188'],
    ['170', 'S. 170 · F. 189'],
  ],
  'qm3-prozessbegriff-kundenanfrage-und-qm-system': [
    ['176', 'S. 176 · F. 196'],
  ],
  'qm3-organisation-prozessfluss-und-schwimmbahnen': [
    ['180', 'S. 180 · F. 202'],
  ],
  'qm3-fuenf-phasen-und-detaillierungsebenen': [
    ['181', 'S. 181 · F. 203'],
    ['183', 'S. 183 · F. 205'],
  ],
  'qm3-prozesslandschaft-und-angebotsphase': [
    ['184', 'S. 184 · F. 207'],
  ],
  'qm3-ist-prozesse-mit-dem-turtle-modell-analysieren': [
    ['186', 'S. 186 · F. 209'],
  ],
  'qm3-bewertungskriterien-und-prozessfuehrung': [
    ['187', 'S. 187 · F. 211'],
  ],
  'qm3-planung-steuerung-kontrolle-und-eingriffszeitpunkt': [
    ['189', 'S. 189 · F. 213'],
  ],
  'qm3-regelung-ueberwachung-und-spc': [
    ['193', 'S. 193 · F. 218'],
    ['191', 'S. 191 · F. 216'],
    ['192', 'S. 192 · F. 217'],
    ['AB1', 'AB 1 · S. 1'],
  ],
  'qm4-kvp-standardisierung-und-arbeitsumfeld': [
    ['200', 'S. 200 · F. 233'],
    ['201', 'S. 201 · F. 234'],
    ['202', 'S. 202 · F. 235'],
  ],
  'qm4-prozessanalyse-und-checklisten': [
    ['203', 'S. 203 · F. 236'],
    ['205', 'S. 205 · F. 238'],
  ],
  'qm4-six-sigma-dmaic-und-messphase': [
    ['207', 'S. 207 · F. 240'],
    ['208', 'S. 208 · F. 241'],
    ['209–210', 'S. 209–210 · F. 242–243'],
    ['212', 'S. 212 · F. 245'],
  ],
  'qm4-leistungsarten-und-prozesswirkungsgrad': [
    ['217', 'S. 217 · F. 250'],
    ['218', 'S. 218 · F. 251'],
    ['219', 'S. 219 · F. 252'],
  ],
  'qm4-qualitaetskosten-analyse-und-bewertung': [
    ['220', 'S. 220 · F. 253'],
    ['221', 'S. 221 · F. 254'],
    ['222', 'S. 222 · F. 255'],
    ['222–223', 'S. 222–223 · F. 255–256'],
    ['224', 'S. 224 · F. 257'],
  ],
  'qm4-pps-kanban-und-simultaneous-engineering': [
    ['230', 'S. 230 · F. 263'],
    ['231', 'S. 231 · F. 264'],
    ['232', 'S. 232 · F. 265'],
  ],
  'qm5-fmea-methodik-und-bewertung': [
    ['240–241', 'S. 240–241 · F. 273–274'],
    ['241', 'S. 241 · F. 274'],
    ['244', 'S. 244 · F. 277'],
  ],
  'qm5-fmea-arten-durchfuehrung-und-grenzen': [
    ['245', 'S. 245 · F. 278'],
    ['246', 'S. 246 · F. 280'],
  ],
  'qm5-qfd-haus-und-vorgehensweise': [
    ['249', 'S. 249 · F. 283'],
    ['250', 'S. 250 · F. 284'],
    ['251', 'S. 251 · F. 285'],
  ],
  'qm5-qfd-am-beispiel-computer-maus': [
    ['252–253', 'S. 252–253 · F. 286–287'],
    ['252', 'S. 252 · F. 286'],
    ['253–254', 'S. 253–254 · F. 287–288'],
  ],
  'qm5-benchmarking-leistungsprofile-und-arten': [
    ['255', 'S. 255 · F. 291'],
    ['256', 'S. 256 · F. 292'],
  ],
  'qm5-poka-yoke-und-menschliche-fehlhandlungen': [
    ['258', 'S. 258 · F. 294'],
    ['259', 'S. 259 · F. 295'],
  ],
  'qm5-taguchi-und-balanced-scorecard': [
    ['261', 'S. 261 · F. 297'],
    ['262', 'S. 262 · F. 298'],
    ['263', 'S. 263 · F. 299'],
  ],
  'qm6-qualitaetswerkzeuge-daten-erfassen-ursachen-verstehen': [
    ['266', 'S. 266 · F. 302'],
    ['270', 'S. 270 · F. 306'],
  ],
  'qm6-fehlersammelliste-und-histogramm': [
    ['271', 'S. 271 · F. 307'],
    ['272', 'S. 272 · F. 308'],
    ['272–273', 'S. 272–273 · F. 308–309'],
    ['273', 'S. 273 · F. 309'],
  ],
  'qm6-normalverteilung-und-regelkarten': [
    ['274', 'S. 274 · F. 310'],
    ['275–276', 'S. 275–276 · F. 311–312'],
    ['275', 'S. 275 · F. 311'],
    ['276', 'S. 276 · F. 312'],
    ['278', 'S. 278 · F. 314'],
  ],
  'qm6-regelkarten-auswaehlen-und-auswerten': [
    ['279', 'S. 279 · F. 315'],
    ['280', 'S. 280 · F. 328'],
    ['281', 'S. 281 · F. 329'],
  ],
  'qm6-pareto-und-ursache-wirkungs-diagramm': [
    ['282', 'S. 282 · F. 330'],
    ['283', 'S. 283 · F. 335'],
    ['283–284', 'S. 283–284 · F. 335–336'],
  ],
  'qm6-m7-affinitaeten-beziehungen-und-portfolio': [
    ['285', 'S. 285 · F. 337'],
    ['286', 'S. 286 · F. 338'],
    ['287', 'S. 287 · F. 339'],
    ['288', 'S. 288 · F. 340'],
    ['289', 'S. 289 · F. 341'],
  ],
  'qm6-m7-matrixdiagramm-und-baumdiagramm': [
    ['290', 'S. 290 · F. 342'],
    ['292', 'S. 292 · F. 344'],
  ],
  'qm6-m7-netzplan-und-vorsorge': [
    ['294', 'S. 294 · F. 346'],
    ['294–295', 'S. 294–295 · F. 346–347'],
    ['295', 'S. 295 · F. 347'],
    ['296', 'S. 296 · F. 348'],
  ],
  'qm7-normung-ordnung-verstaendigung-und-anforderungen': [
    ['301', 'S. 301 · F. 353'],
    ['303', 'S. 303 · F. 355'],
  ],
  'qm7-normenfamilien-und-branchenspezifische-regelwerke': [
    ['306', 'S. 306 · F. 358'],
  ],
  'qm7-integrierte-managementsysteme-und-systemaufbau': [
    ['309', 'S. 309 · F. 361'],
    ['311', 'S. 311 · F. 363'],
    ['312', 'S. 312 · F. 364'],
  ],
  'qm7-prozessorientiertes-qm-und-iso-9000-familie': [
    ['314', 'S. 314 · F. 366'],
  ],
  'qm7-dokumentation-und-auditarten': [
    ['316', 'S. 316 · F. 368'],
    ['317', 'S. 317 · F. 369'],
    ['318', 'S. 318 · F. 370'],
    ['319', 'S. 319 · F. 371'],
  ],
  'qm7-auditprozess-und-zertifizierung': [
    ['320', 'S. 320 · F. 372'],
    ['322', 'S. 322 · F. 374'],
  ],
  'qm7-tqm-efqm-und-business-excellence': [
    ['323', 'S. 323 · F. 376'],
    ['325', 'S. 325 · F. 378'],
    ['326', 'S. 326 · F. 379'],
  ],
};

export const references = Object.fromEntries(
  module.topics.flatMap(topic => topic.sections.flatMap(section =>
    (pagesBySection[section.id] ?? []).map(([page, label]) => [page, {
      label,
      href: `/topic/${module.id}/${topic.id}#${section.id}`,
      title: `${topic.title} · ${section.title}`,
    }]),
  )),
);
