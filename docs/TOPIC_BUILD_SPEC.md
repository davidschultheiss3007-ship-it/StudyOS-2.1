# StudyOS — Topic Build Spec

Canonical contract for authoring a learning topic. Every topic-builder, fidelity-auditor, and
quality-upgrader agent reads this file **first**, then the gold-standard exemplar
`src/modules/semester-4/asset-management/topics/05-grundlagen-der-portfoliotheorie.{js,mdx}`.

The goal: each topic reproduces the approved StudyOS look without needing the originating chat's context.

---

## 0. Non-negotiables (read before anything)

1. **Only facts present in the source.** Never invent figures, formulas, definitions, dates, or names.
   If a source passage is unclear, mark it (`<Callout type="warn">`) — do not smooth it over.
2. **No invented assessment inside topic content.** No self-authored quizzes, self-tests or flip cards in
   `.mdx`; knowledge checks written by us live in `questions.js` / `exams.js`.
   **Exception — source exercises:** an exercise that exists in the script ("Übung" + "Lösung Übung")
   is reproduced faithfully with `<Exercise>` at its place in the chapter (same question, same options,
   the script's solution as explanation). Its solution is always printed. Extra transfer exercises are
   allowed only when clearly labelled as an addition to the source.
3. **Figure fidelity.** Every informative figure of the source is reproduced as exactly as possible and
   sensible — see §2.0. This rule ranks **above** "visualize before verbalize".
4. **No click-walls.** All primary content is visible on first render. `<Explorable>` may wrap only
   optional 3D enrichment — never essential, exam-relevant content. (`<Exercise>` hides only the
   solution of a source exercise, never teaching content.)
5. **Static by default.** At most one interactive control per section, and only when a variable quantity
   drives the learning (a parameter that recomputes a formula/chart). Never on definitional content.
6. **Token discipline.** Components already carry the cobalt-on-cool-gray system. Authors never write
   raw hex or new colors in `.mdx`; they pass semantic `accent`/`tone`/`type` props.

---

## 1. Files per topic

```
src/modules/semester-4/<moduleId>/topics/
  NN-slug.js     ← static meta export (data only, no JSX)
  NN-slug.mdx    ← MDX body: <section> wrappers + palette components
```

`NN` = zero-padded chapter number. `slug` = kebab-case, **no umlauts** (ä→ae etc.), URL-safe.
Builders write **only these two files** (plus cropped originals in `../assets/` for figure path C,
§2.0) — never `topics/index.js` or `module.js` unless the task includes wiring. Component gaps are reported,
not built, during parallel builds (§2.0 Step 2b).

### `NN-slug.js` shape

```js
export const meta = {
  id: 'slug',                              // MUST equal the slug and a module.js topic id
  title: 'Kapitel N · Titel',
  source: 'Modul · Kapitel N · Titel · Folien XX–YY',
  estimatedMinutes: 60,
  sections: [                              // 4–8 entries; each id MUST match a <section id> in the mdx
    { id: 'section-id', title: 'Section Title', pages: 'Folien XX–YY' },
  ],
  keyTakeaways: [ /* 5–8 central statements */ ],
  examFocus:    [ /* 4–8 exam-relevant points */ ],
  pitfalls:     [ /* typical exam traps */ ],
};
```

### `NN-slug.mdx` shape

```mdx
<section id="section-id">

## Section Title

…content using palette components…

<SourceNote>Modul · Kapitel N · Folien XX–YY</SourceNote>
</section>
```

- `## ` renders as the section heading (h3), `### ` as a sub-heading separator (h4) to group cards.
- One `<section>` per `meta.sections[]` entry; ids must match exactly.
- Every section metadata entry carries a precise `pages` label (`Folie X`, `Folien X–Y`, or a compact
  comma-separated list for non-contiguous ranges) matching the section's source note.

---

## 2.0 Figure fidelity (PRIMARY — applies before §2)

The source's figures are the reference. A chapter is not finished until every informative figure is
reproduced or deliberately handled. Reference implementation: `src/modules/semester-5/data-science/`.

### Step 1 — Figure inventory (before writing MDX)
Look at **every slide as an image** (render the PDF page; Markdown/OCR exports lose charts, formulas,
tables and footers). List per figure: slide, figure type, what data/structure it carries, chosen
reconstruction path (A–D below). Keep the inventory in the build notes / final report.

### Step 2 — Reconstruction path (first that fits wins)

| Path | When | How |
| --- | --- | --- |
| **A · Faithful rebuild** | Data charts (bar, histogram, dot plot, box plot, scatter, line, mosaic, density) and tables | Same chart type, same axes and scale, same categories and order, same axis titles, labels and legend, same reference lines / annotations. `DataChart`, `BoxPlot`, `DataTable`, `ProportionBar`. |
| **B · Topology rebuild** | Schemas, process / structure diagrams, matrices, trees | Same nodes, edges, direction, grouping and wording. `Diagram`, `DecisionTree`, `QuadrantMatrix`, `Timeline`, `Columns` + `Card`. |
| **C · Original crop** | **Only** real photos, app / software screenshots and maps — images whose content *is* the pixels | Cropped original image in `../assets/NN-name.png`, imported in the MDX, descriptive `alt` text, enlarge link, short text explanation (pattern: `semester-5/corporate-financial-management`). **"Too complex to rebuild" is not a reason for path C** — see Step 2b. |
| **D · Omit** | Purely decorative images (stock photos, logos, clip art) | Leave out; note it in the inventory. |

Hard rules:
- **Never swap the figure type.** No mean-only bar chart for a dot plot, no flowchart for a histogram,
  no generic diagram for an informative chart. If no component can show the figure, follow Step 2b —
  never fall back to a screenshot of a chart, schema, table or formula.
- **Never estimate values by eye.** Get them from the source, in this order:
  1. numbers printed on the slide (tables, R output, `favstats`, `tally`, labels);
  2. vector coordinates of the PDF figure (PyMuPDF `page.get_drawings()`, axis calibrated from the tick
     label positions);
  3. pixel analysis of raster figures with axes calibrated from tick labels, cross-checked against a
     number the slide states;
  4. a public dataset only when the slide itself names it (e.g. R's `UCBAdmissions`, `anscombe`), and
     only after checking it against the slide's printed figures.
- **Label derived values.** Every value from 2–4 is marked in the visual's `source` / a `Callout type="info"`
  ("aus Folie X abgelesen / rekonstruiert"). Never present a reconstruction as printed source data.
- **Keep source quirks visible.** Errors or contradictions in the script (wrong quotes in code, mismatched
  output, label vs formula) are reproduced and flagged with `Callout type="warn"`, not silently fixed.
- **Colours** follow tokens (`--color-module-*`, semantic tones), mapped consistently to the source's
  series; colour is never the sole carrier of meaning. Original crops (path C) keep their own colours.
- Charts, schemas, tables and formulas are always rebuilt (A/B or Step 2b), even when complex. Path C stays
  reserved for photos, software screenshots and maps; say in the inventory why an image belongs there.

### Step 2b — Component ladder (when the palette seems not to fit)

Reuse beats perfection. Climb only as far as needed — **first rung that works wins**:

1. **Existing component, good enough.** Use it if it shows the same figure type and carries *all* the
   information of the figure (values, labels, structure). Purely cosmetic differences from the slide
   (spacing, arrow style, exact layout, colours) are fine — **do not build something new just because it is
   not 1:1 identical.**
2. **Small extension of an existing component.** A missing prop (extra label, annotation, axis option, new
   variant) → extend the central component backward-compatibly, tokens only. Existing usages must render
   unchanged.
3. **New central component.** Only when no existing component can show the figure *type* without losing
   information. It lives in `src/components/learning/visuals/`, is generic and reusable (named after the
   figure type, not the topic — e.g. `Waterfall`, not `CapmFigure`), uses tokens + semantic utilities only,
   works in both themes and at 390px, and is registered in `index.jsx`. Heavy dependencies are lazy-loaded.
   A new npm library only when a hand-built SVG/Recharts solution would be clearly worse; prefer libraries
   already in `package.json` (Recharts, Mermaid, three/R3F, KaTeX).

Never write per-topic components, inline `<svg>` in MDX, or per-topic CSS.

**In a parallel build (workflow), builders do not climb rungs 2–3 themselves** — concurrent edits to
`index.jsx`, shared components and `package.json` collide. Instead the builder:
- places a temporary marker at the figure's position in the MDX:
  ```mdx
  {/* COMPONENT-GAP: <gap-id> */}
  <Callout type="info">Abbildung Folie X (<Kurzbeschreibung>) wird als Komponente nachgebaut.</Callout>
  ```
- reports the gap (`componentGaps`): gap-id, slide, figure type, what it must show (data / structure /
  labels, with the source values), why rung 1 does not suffice, and a proposed rung (extend X / new).

A single central **Components** agent then deduplicates all gaps, re-checks rung 1 for each, extends or
builds the components, replaces every marker with the real figure and verifies it against the slide
(Step 3). A builder working alone (not in parallel) may climb the ladder directly.

### Step 3 — Visual check (mandatory)
Render each section and compare it **side by side with the source slide**: chart type, axes, values,
labels, order, annotations. Check desktop (light) and mobile (dark): no clipped labels, legend not
overlapping axis titles, text ≥ 12px, no horizontal overflow. Preferred: `wmux browser`; if unavailable,
headless Playwright screenshots of the dev server.

---

## 2. The look: "Visualize before verbalize" + card-dense

Visual quality is the top priority — after figure fidelity (§2.0). Where the source has a figure, §2.0
decides; the rules below apply to content the source presents as text. Two rules, in order:

### Rule 1 — Visualize before verbalize (PRIMARY)
For **every** section, first ask: *can this be a real visualization?* If yes, use it instead of bullets.

| Source content | Reach for |
| --- | --- |
| Any math expression | `<Formula>` (with `legend` for variables) |
| Quantitative data, series, trends | `<DataChart>` (line/bar/area/scatter) |
| A 3D relationship z=f(x,y): utility, value function, risk landscape | `<Surface3D>` |
| Risk/return point cloud + frontier | `<Scene3D>` |
| Process, flow, taxonomy, org/structure | `<Diagram>` (mermaid) |
| Sequence of steps / chronology | `<Timeline>` |
| 2×2 conceptual split (two axes → four cells) | `<QuadrantMatrix>` |
| A composition / 100% split | `<ProportionBar>` |
| 2–3 way contrast | `<CompareCard>` |
| A position on a continuum | `<SpectrumAxis>` |
| Competency / requirement scale profile | `<ScaleProfile>` |
| Branching decision / criteria tree | `<DecisionTree>` |
| Key figures / KPIs | `<KpiGrid>` |
| Structured tabular data | `<DataTable>` |
| A key term + definition | `<DefinitionBox>` |

### Rule 2 — Card-dense fallback (SECONDARY)
For genuinely non-visualizable text (definitions, enumerations, principles, Merksätze), use the
card-dense "Hefteintrag" look — **not** long prose:

- **Bullets over paragraphs.** Short, scannable lines.
- **Strong block separation.** Each distinct idea in its own `<Card>`. When in doubt, add another card.
- **Use horizontal space.** Put 2–3 related cards side by side with `<Columns count={2|3}>`.
- **Group** cards under `### ` sub-headings when a section covers several facets.
- **Mark exam-relevant bits:** `<Exam>inline phrase</Exam>` (sparingly), `<Card exam>` for an
  exam-central block, `<Callout type="examfocus">` for a focus box.

**Vary the dominant visual across adjacent sections** — never the same component shape section after
section. Never use a center-badge/orbiting-pills diagram, decorative webs, or horizontal arrow chains as
default scaffolding.

---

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

**3D (flagship — use where 3D genuinely explains)**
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
- **Section/heading/card styling is central** (`ContentSection.jsx`, `FullContentView.css`). Do not add
  per-topic CSS or wrapper styling that fights it.

QA: run `npm run build` (or rely on the central build step). Verify ids match, no duplicate ids,
keyTakeaways/examFocus/pitfalls populated, no self-authored assessment in content, no invented facts,
figure inventory complete and every figure checked against its slide (§2.0).

---

## 5. Source → topic mapping (verify in Phase 0 before building)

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

No topic 06 is created: `6-CorpFM - Vorlesung - Kapitel 2.3.pdf` is fully covered by topic 03.
Learning order places exercise 04 after topic 02 and exercise 05 after topic 03; existing IDs stay stable.

Figure handling follows §2.0 (applies to all modules).

For the following Semester-4 modules, the primary source for **text** is the `*_MD+PDF.md` variant (OCR
text + per-slide reconstruction briefings); fall back to the plain `.md`. For **figures, formulas, tables
and exact numbers** the PDF is authoritative whenever it is available (§2.0). **⚠ rows are ambiguous and
MUST be confirmed by reading the source header/agenda first.**

### Asset Management — `sources/semester-4/asset-management/MDs/MD+PDF/`  (accent: blue)
Module.js declares Kap 2–9; **Kap 5 already built (gold standard) — skip**. Kap 1 is a new light intro.

| NN | slug | source file | module.js | 
| --- | --- | --- | --- |
| 01 | `einfuehrung` | `skript-01-einfuehrung_MD+PDF.md` | NEW entry |
| 02 | `traditionelle-assetklassen` | `skript-02-traditionelle-assetklassen_MD+PDF.md` | exists |
| 03 | `alternative-assetklassen` | `skript-03-alternative-assetklassen_MD+PDF.md` | exists |
| 04 | `mathemat-strat-grundlagen` | `skript-04-mathemat-strat-grundlagen_MD+PDF.md` | exists |
| 05 | *(done — skip)* | — | exists |
| 06 | `portfoliomanagement` | `skript-06-portfoliomanagement_MD+PDF.md` | exists |
| 07 | `performanceanalyse` | `skript-07-performanceanalyse_MD+PDF.md` | exists |
| 08 | `aktives-vs-passives-management` | `skript-08-aktives-vs-passives-management_MD+PDF.md` | exists |
| 09 | `fintechs-im-asset-management` | `skript-09-fintechs-im-asset-management_MD+PDF.md` | exists |

→ **8 to build** (Kap 1 new + 02,03,04,06,07,08,09).

### Behavioral Finance — `sources/semester-4/behavioral-finance/MDs/MD+PDF/`  (accent: purple)
**⚠ Confirmed source-file swap on 02/03:** the file numbered `skript-02-heuristiken…` contains
**Kapitel 3** (Heuristiken); `skript-03-modell-der-zwei-systeme` contains **Kapitel 2** (Modell).

| NN | slug (= Kapitel) | source file | module.js |
| --- | --- | --- | --- |
| 01 | `einfuehrung` | `skript-01-einfuehrung_MD+PDF.md` | exists |
| 02 | `modell-der-zwei-systeme` | ⚠ `skript-03-modell-der-zwei-systeme_MD+PDF.md` | exists |
| 03 | `heuristiken-und-kognitive-verzerrungen` | ⚠ `skript-02-heuristiken-und-kognitive-verzerrungen_MD+PDF.md` | exists |
| 04 | `entscheidungen-unter-unsicherheit` | `skript-04-entscheidungen-unter-unsicherheit_MD+PDF.md` | exists |
| 05 | `zeit-in-der-oekonomie` | `skript-05-zeit-in-der-oekonomie_MD+PDF.md` | exists |
| 06 | `prospect-theory-und-ihre-konsequenzen` | `skript-06-prospect-theory-und-ihre-konsequenzen_MD+PDF.md` | exists |
| 07 | `altersvorsorge-und-private-finanzplanung` | `skript-07-altersvorsorge-und-private-finanzplanung_MD+PDF.md` | exists |
| 08 | `spekulationsblasen-an-finanzmaerkten` | `skript-08-spekulationsblasen-an-finanzmaerkten_MD+PDF.md` | NEW entry |
| 09 | `kapitalanlage-und-kapitalmarktanomalien` | `skript-09-kapitalanlage-und-kapitalmarktanomalien_MD+PDF.md` | NEW entry |

→ **9 to build**.

### Human Resources — `sources/semester-4/human-resources/Markitdown/Markitdown+PDF/`  (accent: teal)
**⚠ Filename casing is inconsistent** (`HR1_MD+PDF.md`, `HR4_md+PDF.md`, `HR10_md+PDF.md` …) — glob the
actual names. **⚠ HR2/HR3 mapping is ambiguous:** `HR-structure.txt` says HR2 = Führung/Ethik/Generationen
and HR3 = Unternehmensstrategie/Personalpolitik, which is the **reverse** of the module.js source labels.
Read the HR2 and HR3 source headers/agendas and map by *content*, not filename. **⚠ HR6** source is thin
(structure.txt notes little specific content) — confirm what it covers before mapping to the
`personalauswahl-und-arbeitszeugnisse` topic.

| NN | slug | likely source | module.js |
| --- | --- | --- | --- |
| 01 | `einfuehrung` | `HR1_MD+PDF.md` | exists |
| 02 | `unternehmensstrategie-und-personalpolitik` | ⚠ verify HR2 vs HR3 | exists |
| 03 | `fuehrung-und-unternehmensethik` | ⚠ verify HR2 vs HR3 | exists |
| 04 | `operative-personalplanung` | `HR4_md+PDF.md` | exists |
| 05 | `personalbeschaffung` | `HR5_md+PDF.md` | exists |
| 06 | `personalauswahl-und-arbeitszeugnisse` | ⚠ `HR6` (thin) | exists |
| 07 | `personalauswahl-verfahren` | `HR7_md+PDF.md` | NEW entry |
| 08 | `personaladministration-sozialversicherung-dsgvo` | `HR8_md+PDF.md` | NEW entry |
| 09 | `personalcontrolling-onboarding-laufbahnplanung` | `HR9_md+PDF.md` | NEW entry |
| 10 | `arbeitsorganisation-und-personalbeurteilung` | `HR10_md+PDF.md` | NEW entry |

→ **10 to build**.

### Business English — *no source material; placeholder only*
Keep `status: 'planned'`, `hasContent: false`. No subject content authored.

**Grand total: 8 + 9 + 10 = 27 topics to build** (plus AM-05 already done).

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
