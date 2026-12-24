# StudyOS · Topics

## 1. Integration

Follow the target module in `src/modules/semester-*/`. Pair `topics/NN-slug.js`
(static named export `meta` only) with `NN-slug.mdx` (default content).
Keep the existing filename and ID convention including module prefixes.
The registered ID in `module.js` must equal `meta.id`. Keep IDs stable and URL-safe.
For each `meta.sections[]` entry provide a unique matching `<section id="…">`,
heading, precise source locator and source note. Keep title, source, estimatedMinutes,
keyTakeaways, examFocus and pitfalls accurate. Register as described in `AGENTS.md`.

Keep core content visible on first render. Use interaction where it teaches something
and preserve a static reading and print path. Reproduce source exercises in place
with `Exercise`, including available options and solution. Never invent a solution
as if it came from the script.

## 2.0 Source fidelity

Inspect every source slide visually. Inventory figures by page, content and treatment
before writing. With Markdown input, check figures, formulas, tables and exact numbers
against the associated PDF. Flag missing sources and contradictions.

- A · Rebuild tables, formulas and plots. Preserve type, scales, units, categories,
  order, labels, legends, values and reference lines.
- B · Recreate schematics with their relationships, direction, grouping and labels.
- C · Crop originals only for photos, software screenshots and maps. Supply alt text.
- D · Omit pure decoration.

Use printed values or source output first, then calibrated PDF vectors or pixels
checked against known values. Never guess. Label derivations and source errors.
Compare each rendered reconstruction with the original on desktop light and mobile dark.

## 2.1 Visual design

Start from the concept and its relationships. Preserve informative source figures.
For original explanations, explore any composition that makes the insight clearer.
Distinguish authored illustrations from source data. Use the freedom in `DESIGN.md`,
including inline SVG and custom components. Keep SVG IDs unique when several topics
render together. Use KaTeX for math. Check comprehension, contrast, clipping and print.

## 3. Component API (all auto-injected via MDXProvider — no import in `.mdx`)

Registry: `src/components/learning/visuals/index.jsx`. Heavy libs (Recharts, Mermaid, three/R3F) are
lazy-loaded inside `DataChart` / `Diagram` / `Scene3D` / `Surface3D`.

**Math & data**
- `<Formula expr="E(r_P)=w_A E(r_A)+w_B E(r_B)" title? display?={true} inline?={false} legend?={[{sym,desc}]} />`
- `<DataChart type="line|bar|area|scatter" data={[…]} series={[{key,name,color?,line?,data?}]} xKey yKey xLabel? yLabel? height?={320} markers?={[{x,y,label,color}]} xDomain? yDomain? />`
  - fidelity options: `referenceLines={[{x|y|segment, label?, position?, labelPosition?, color?, dashed?, strokeWidth?}]}`
    (means, medians, thresholds, regression lines), `xTicks` / `yTicks={[{value,label}]}` (exact source ticks),
    `stacked` (stacked bars / mosaic shares), `barCategoryGap={0}` (histograms), `tooltip={false}`
  - `series[].valueLabels` + `series[].labelPosition="center"` place printed values inside stacked segments;
    `preserveSeriesOrder` keeps the legend in series/source order instead of alphabetical order (opt-in).
  - `series[].pointRadius` optionally sets scatter-point radius in pixels (positive number); omitted values
    retain the existing Recharts default. Use smaller points for dense QQ plots without hiding observations.
  - `type="pie"` uses `xKey` for categories and `yKey` for values; optional `pieLabelKey` selects the
    source's printed slice labels. Category colours can use `data[].color` tokens; a legend is always shown.
    `pieLabelLayout="spread"` optionally separates crowded labels into two columns with leader lines;
    slice geometry/order and the default label layout remain unchanged.
  - `rightYAxis={{domain, ticks:[{value,label}], label, width?}}` adds an optional right numeric axis;
    assign a series with `series[].yAxisId="right"` (default left is `0`). `stacked` also supports areas.
  - Scatter supports `sizeKey`, `sizeRange={[minArea,maxArea]}`, optional `sizeDomain`, and
    `series[].pointShape="circle|square|diamond"` for weighted source plots; `pointRadius` overrides size.
    `intervalDiamonds={[{low,high,y,halfHeight?,color?}]}` draws a summary diamond whose horizontal
    endpoints use the actual numeric interval (e.g. a forest-plot confidence interval).
  - Bars accept range values `[low, high]` (floating/waterfall bars). Opt-in `series[].labelKey` prints another
    row field as value label (e.g. the printed amount of a range bar); `series[].markerKey` draws a tick with
    its value across each bar at that row field (e.g. a printed median inside a range bar). Defaults unchanged.
- `<BoxPlot groups={[{label,low,q1,median,q3,high,outliers?}]} domain={[min,max]} ticks={[…]} xLabel? title? source? decimal?="," />`
  (horizontal; `low`/`high` = whisker ends)
- `<Exercise title? question="…" options={[…]} answer={index|[indices]}>Lösung / Erklärung</Exercise>`
  — only for exercises that exist in the source (§0.2); omit `answer` for open questions
- `<DataTable columns={[{key,label,align?}]} rows={[{…}]} caption? highlight?={(row,i)=>bool} />`
- `<KpiGrid items={[{value,label,accent?}]} columns? />`  accent: `default|positive|negative|warning|accent`
- `<ProportionBar segments={[{label,value,color?,sub?}]} caption? source? showInline?={true} />`

**Structure & relationships**
- `<Diagram chart={\`graph LR; A-->B\`} title? source? height?={260} minWidth?={number|"content"} />` (mermaid syntax)
  `minWidth="content"` erhält die gemessene Originalbreite und damit die Schriftgröße dichter
  Quellschemata; auf schmalen Ansichten scrollt nur der Diagrammbereich horizontal.
- `<SchematicFigure title source description? width height minWidth? elements={[…]} />` rebuilds
  annotated non-metric source geometry (rect/ellipse/circle/line/path/polyline/polygon/text). Coordinates
  describe layout only; use DataChart for measured series and Diagram for ordinary node/edge graphs.
- `<Timeline events={[{label?,title,text?}]} />`
- `<DecisionTree nodes={[{label,detail?,children?:[…]}]} />`
- `<QuadrantMatrix xLabel yLabel xLow xHigh yLow yHigh caption? quadrants={[{pos:'tl|tr|bl|br',title,points?:[],accent?}]} />`
- `<SpectrumAxis markers={[{at:0–100,label,sub?}]} min? max? caption? />`
- `<ScaleProfile groups={[{title,accent?,items:[{label,value,note?}]}]} min?={1} max?={7} caption? source? />`
- `<CompareCard items={[{tag?,title,subtitle?,accent?,points:[…]}]} />`  accent: `neutral|positive|negative|warning|accent|purple`

**3D**
- `<Scene3D points={[{x,y,z?,efficient?,label?}]} frontier?={[{x,y,z?}]} title? source? hint? height?={360} />`
  (x,y in 0..1; risk/return space)
- `<Surface3D kind="concave|bowl|saddle|s-curve" title? source? hint? xLabel? yLabel? zLabel? accent? height?={380} />`
  - `concave` = diminishing-returns / risk-averse utility dome
  - `bowl` = convex variance landscape, single minimum
  - `saddle` = genuine tradeoff surface
  - `s-curve` = Prospect-Theory value (concave gains, steeper convex losses)
  - Wrap in `<Explorable>` when it is enrichment rather than core.

**Emphasis & layout**
- `<DefinitionBox term="…" source?>…</DefinitionBox>`
- `<Callout type="merksatz|examfocus|pitfall|info|tip|warn" title?>…</Callout>`
- `<Card title? tone="neutral|accent|purple|positive|negative|warning|teal|orange" compact? exam?>…</Card>`
- `<Columns count={2|3}>…</Columns>` (children are usually `<Card>`s)
- `<Exam>inline exam phrase</Exam>`
- `<Explorable label? note?>…</Explorable>` (collapsible; optional enrichment only)
- `<SourceNote>citation</SourceNote>` (end of a section)

---

## 4. MDX traps that break the build

- **Bare `<` / `>` in prose are parsed as JSX.** Write "größer", "kleiner", "unter pari", or use
  `<Formula inline expr="x < y" />`. Never a bare `<` or `>` before text or `*`.
- **`**bold**` inside JS string props is NOT markdown** (e.g. `title="…"`, `KpiGrid` labels,
  `DataTable` cells). Keep string props plain. Markdown works only in component *children* and in
  `CompareCard` `points`/`subtitle`.
- **`<section id>` must equal a `meta.sections[].id`.** No umlauts in ids/slugs. No duplicate ids.
- **Mermaid labels with special chars** go in quotes: `A["Text (mit Klammern)"]`.
- **`$` in prose starts inline math** (remark-math). Write currency as `\$` in Markdown text; inside JS
  string props a plain `$` is fine.
- **No HTML entities in JSX attribute strings** (`&quot;` stays literal). Use a JS string instead:
  `title={'Er sagte "Ja"'}`.
- **`{` and `}` in prose start a JS expression.** Put code containing braces in backticks / code blocks.
## 5. Source → topic mapping

### Semester 5 — Corporate Financial Management

For this module the PDFs are the primary source by explicit user instruction; Markdown is only a clarification/cross-check aid. See `docs/CFM_SOURCE_MAP.md` for the full inventory. Module: `corporate-financial-management`, topic-ID prefix: `cfm-`.

| NN | topic ID | PDF | slides |
| --- | --- | --- | --- |
| 01 | `cfm-einfuehrung` | `1.CorpFM - Vorlesung 1.pdf` | 1–16 |
| 02 | `cfm-finanzberichte-und-kennzahlen` | `2-CorpFM - Vorlesung 2 Grundlagen.pdf` | 1–47 |
| 03 | `cfm-shareholder-value-management` | `4-CorpFM - Vorlesung 2.2 Shareholder Value Management.pdf` | 1–34 (includes chapter 2.3); PDF 6 duplicates slides 15–34 |
| 04 | `cfm-finanzkennzahlen-uebung` | `3-CorpFM - Vorlesung - Kapitel 2.1-Übung.pdf` | 1–7 |
| 05 | `cfm-shareholder-value-uebung` | `5-CorpFM - Vorlesung - Kapital 2.2-Übung.pdf` | 1–4 |
| 07 | `cfm-principal-agent-theorie` | `7-CorpFM - Vorlesung - Kapitel 2.4.pdf` | 1–19 |
| 08 | `cfm-eigenkapitalfinanzierung` | `8-CorpFM - Vorlesung - Kapital 3-3.1.pdf` | 1–40 |
| 09 | `cfm-ipo` | `9-CorpFM - Vorlesung - Kapital 3.2.pdf` | 1–32 |
| 10 | `cfm-fremdkapital-grundlagen` | `10-CorpFM - Vorlesung - Kapitel 4-4.2.pdf` | 1–48 |
| 11 | `cfm-langfristige-fremdfinanzierung` | `11-CorpFM - Vorlesung - Kapital 4.3.pdf` | 1–22 |
| 12 | `cfm-ratings` | `12-CorpFM - Vorlesung - Kapitel 4.4.pdf` | 1–23 |
| 13 | `cfm-sonderformen-fremdfinanzierung` | `13-CorpFM - Vorlesung - Kapitel 4.5.pdf` | 1–56 |
| 14 | `cfm-kapitalstrukturpolitik` | `14-CorpFM - Vorlesung - Kapital 5.pdf` | 1–36 |
| 15 | `cfm-ausschuettungspolitik` | `14-CorpFM - Vorlesung - Kapital 5.pdf` | 37–51 |
| 16 | `cfm-risikomanagement` | `15-CorpFM - Vorlesung - Kapitel 6.pdf` | 1–21 |

No topic 06 is created: `6-CorpFM - Vorlesung - Kapitel 2.3.pdf` is fully covered by topic 03.
Learning order places exercise 04 after topic 02 and exercise 05 after topic 03; existing IDs stay stable.

Figure handling follows §2.0 (applies to all modules).

For the following Semester-4 modules, the primary source for **text** is the `*_MD+PDF.md` variant (OCR
text + per-slide reconstruction briefings); fall back to the plain `.md`. For **figures, formulas, tables
and exact numbers** the PDF is authoritative whenever it is available (§2.0). **⚠ rows are ambiguous and
MUST be confirmed by reading the source header/agenda first.**

### Asset Management — `sources/semester-4/asset-management/MDs/MD+PDF/`  (accent: blue)

| NN | slug | source file |
| --- | --- | --- |
| 01 | `einfuehrung` | `skript-01-einfuehrung_MD+PDF.md` |
| 02 | `traditionelle-assetklassen` | `skript-02-traditionelle-assetklassen_MD+PDF.md` |
| 03 | `alternative-assetklassen` | `skript-03-alternative-assetklassen_MD+PDF.md` |
| 04 | `mathemat-strat-grundlagen` | `skript-04-mathemat-strat-grundlagen_MD+PDF.md` |
| 05 | `grundlagen-der-portfoliotheorie` | see topic source |
| 06 | `portfoliomanagement` | `skript-06-portfoliomanagement_MD+PDF.md` |
| 07 | `performanceanalyse` | `skript-07-performanceanalyse_MD+PDF.md` |
| 08 | `aktives-vs-passives-management` | `skript-08-aktives-vs-passives-management_MD+PDF.md` |
| 09 | `fintechs-im-asset-management` | `skript-09-fintechs-im-asset-management_MD+PDF.md` |

### Behavioral Finance — `sources/semester-4/behavioral-finance/MDs/MD+PDF/`  (accent: purple)
**⚠ Confirmed source-file swap on 02/03:** the file numbered `skript-02-heuristiken…` contains
**Kapitel 3** (Heuristiken); `skript-03-modell-der-zwei-systeme` contains **Kapitel 2** (Modell).

| NN | slug (= Kapitel) | source file |
| --- | --- | --- |
| 01 | `einfuehrung` | `skript-01-einfuehrung_MD+PDF.md` |
| 02 | `modell-der-zwei-systeme` | ⚠ `skript-03-modell-der-zwei-systeme_MD+PDF.md` |
| 03 | `heuristiken-und-kognitive-verzerrungen` | ⚠ `skript-02-heuristiken-und-kognitive-verzerrungen_MD+PDF.md` |
| 04 | `entscheidungen-unter-unsicherheit` | `skript-04-entscheidungen-unter-unsicherheit_MD+PDF.md` |
| 05 | `zeit-in-der-oekonomie` | `skript-05-zeit-in-der-oekonomie_MD+PDF.md` |
| 06 | `prospect-theory-und-ihre-konsequenzen` | `skript-06-prospect-theory-und-ihre-konsequenzen_MD+PDF.md` |
| 07 | `altersvorsorge-und-private-finanzplanung` | `skript-07-altersvorsorge-und-private-finanzplanung_MD+PDF.md` |
| 08 | `spekulationsblasen-an-finanzmaerkten` | `skript-08-spekulationsblasen-an-finanzmaerkten_MD+PDF.md` |
| 09 | `kapitalanlage-und-kapitalmarktanomalien` | `skript-09-kapitalanlage-und-kapitalmarktanomalien_MD+PDF.md` |

### Human Resources — `sources/semester-4/human-resources/Markitdown/Markitdown+PDF/`  (accent: teal)
**⚠ Filename casing is inconsistent** (`HR1_MD+PDF.md`, `HR4_md+PDF.md`, `HR10_md+PDF.md` …) — glob the
actual names. **⚠ HR2/HR3 mapping is ambiguous:** `HR-structure.txt` says HR2 = Führung/Ethik/Generationen
and HR3 = Unternehmensstrategie/Personalpolitik, which is the **reverse** of the module.js source labels.
Read the HR2 and HR3 source headers/agendas and map by *content*, not filename. **⚠ HR6** source is thin
(structure.txt notes little specific content) — confirm what it covers before mapping to the
`personalauswahl-und-arbeitszeugnisse` topic.

| NN | slug | likely source |
| --- | --- | --- |
| 01 | `einfuehrung` | `HR1_MD+PDF.md` |
| 02 | `unternehmensstrategie-und-personalpolitik` | ⚠ verify HR2 vs HR3 |
| 03 | `fuehrung-und-unternehmensethik` | ⚠ verify HR2 vs HR3 |
| 04 | `operative-personalplanung` | `HR4_md+PDF.md` |
| 05 | `personalbeschaffung` | `HR5_md+PDF.md` |
| 06 | `personalauswahl-und-arbeitszeugnisse` | ⚠ `HR6` (thin) |
| 07 | `personalauswahl-verfahren` | `HR7_md+PDF.md` |
| 08 | `personaladministration-sozialversicherung-dsgvo` | `HR8_md+PDF.md` |
| 09 | `personalcontrolling-onboarding-laufbahnplanung` | `HR9_md+PDF.md` |
| 10 | `arbeitsorganisation-und-personalbeurteilung` | `HR10_md+PDF.md` |

### Semester 5 — Analyse von Finanzdaten & Data Science

App module: `data-science`; sources: `sources/semester-5/Data Science/` (existing folder name).
The same topic contract applies under `src/modules/semester-5/data-science/`.
Use the `ds-` topic-ID prefix to keep progress IDs distinct across modules.

| NN | slug | source | status |
| --- | --- | --- | --- |
| 01 | `ds-einfuehrung` | `MD/1_Data Science_Einstieg.md` + `1_Data Science_Einstieg.pdf`, slides 1–21 | Pilot |
| 02 | `ds-grundlagen-quantitativer-datenanalyse` | `MD/2_Data Science_Grundlagen quantitativer Datenanalyse.md` + PDF, slides 22–66 | Built |
| 03 | `ds-einfuehrung-in-r` | `MD/3_Data Science_Einführung R.md` + PDF, slides 67–101 | Built |
| 04 | `ds-eda-datenimport` | `MD/4_Data Science_Explorative Datenanalyse.md` + PDF, slides 102–110 | Built |
| 05 | `ds-eda-kategoriale-daten` | same source, slides 111–139 | Built |
| 06 | `ds-eda-numerische-daten` | same source, slides 140–194 | Built |
| 07 | `ds-eda-zusammenhaenge` | same source, slides 195–225 | Built |
| 08 | `ds-eda-zusammenfassung` | same source, slides 226–229 | Built |
| 09 | `ds-normalverteilung` | `5_Data_Science_WS26_Kapitel_5.pdf`, slides 230–274 | Built |
| 10 | `ds-hypothesentests` | `Data_Science_WS26_Kapitel_6.pdf`, slides 275–289 | Built |
| 11 | `ds-lineare-regression` | `Data_Science_WS26_Kapitel_7.pdf`, slides 290–387 | Built |

Read `docs/SEMESTER_5_PREPARATION.md` for the verified source inventory and proposed remaining
topic mapping. PDFs are authoritative for broken OCR, figures and exact numbers. The module
assessment is a paper (75%) and presentation (25%), both at least grade 4.0; do not invent a
written exam. Source slides 8 and 11 contain different agendas: preserve that uncertainty.
