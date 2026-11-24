export const meta = {
  name: 'build-remaining-topics',
  description: 'Build the 24 remaining StudyOS MDX topics (AM/BF/HR) in the approved visual-first style, wire registries, audit fidelity, quality-upgrade, then fill questions.js + exams.js — per docs/TOPIC_BUILD_SPEC.md',
  whenToUse: 'Run after the 3 reference exemplars (AM-06, BF-02, HR-01) were approved. Builds everything still missing. Style + verified source→topic mapping live in docs/TOPIC_BUILD_SPEC.md and in this script.',
  phases: [
    { title: 'Build', detail: '24 topic builders, each writes 2 files (NN-slug.js + .mdx)' },
    { title: 'Wire', detail: '3 module assemblers rewrite topics/index.js + patch module.js, then a central build' },
    { title: 'Components', detail: 'one central agent closes reported component gaps (reuse > extend > new)' },
    { title: 'Audit', detail: 'fidelity audit per topic vs its source, fixed in place' },
    { title: 'Quality', detail: 'visual-density / quality upgrade per topic, no new facts' },
    { title: 'Exams', detail: 'per module fill questions.js + exams.js' },
    { title: 'Final', detail: 'final production build + UI/UX audit, fixed green' },
  ],
}

// ---------------------------------------------------------------------------
// Verified manifest (docs/TOPIC_BUILD_SPEC.md §5). Source→topic mapping was
// confirmed against the source headers, INCLUDING the known traps:
//   - BF 02/03 source files are SWAPPED (skript-03 file holds Kap.2 content).
//   - HR 02/03 are SWAPPED vs module.js labels (HR3 = Strategie/Personalpolitik,
//     HR2 = Führung/Generationen/Ethik), confirmed via HR-structure.txt + headers.
//   - HR filename casing is inconsistent (_MD+PDF vs _md+PDF) — exact paths below.
// Already-built (EXCLUDED): AM-05, AM-06, BF-02, HR-01.
// ---------------------------------------------------------------------------
const AM_DIR = 'src/modules/semester-4/asset-management'
const BF_DIR = 'src/modules/semester-4/behavioral-finance'
const HR_DIR = 'src/modules/semester-4/human-resources'

const AM_SRC = 'sources/semester-4/asset-management/MDs/MD+PDF'
const BF_SRC = 'sources/semester-4/behavioral-finance/MDs/MD+PDF'
const HR_SRC = 'sources/semester-4/human-resources/Markitdown/Markitdown+PDF'

const TOPICS = [
  // Asset Management (7 remaining; 05 & 06 already built). accent: blue
  { mod: 'AM', dir: AM_DIR, accent: 'blue', nn: '01', slug: 'einfuehrung',                   src: `${AM_SRC}/skript-01-einfuehrung_MD+PDF.md`,                   newEntry: true,  title: 'Kapitel 1 · Einführung' },
  { mod: 'AM', dir: AM_DIR, accent: 'blue', nn: '02', slug: 'traditionelle-assetklassen',    src: `${AM_SRC}/skript-02-traditionelle-assetklassen_MD+PDF.md`,    newEntry: false },
  { mod: 'AM', dir: AM_DIR, accent: 'blue', nn: '03', slug: 'alternative-assetklassen',      src: `${AM_SRC}/skript-03-alternative-assetklassen_MD+PDF.md`,      newEntry: false },
  { mod: 'AM', dir: AM_DIR, accent: 'blue', nn: '04', slug: 'mathemat-strat-grundlagen',     src: `${AM_SRC}/skript-04-mathemat-strat-grundlagen_MD+PDF.md`,     newEntry: false },
  { mod: 'AM', dir: AM_DIR, accent: 'blue', nn: '07', slug: 'performanceanalyse',            src: `${AM_SRC}/skript-07-performanceanalyse_MD+PDF.md`,            newEntry: false },
  { mod: 'AM', dir: AM_DIR, accent: 'blue', nn: '08', slug: 'aktives-vs-passives-management', src: `${AM_SRC}/skript-08-aktives-vs-passives-management_MD+PDF.md`, newEntry: false },
  { mod: 'AM', dir: AM_DIR, accent: 'blue', nn: '09', slug: 'fintechs-im-asset-management',  src: `${AM_SRC}/skript-09-fintechs-im-asset-management_MD+PDF.md`,  newEntry: false },

  // Behavioral Finance (8 remaining; 02 already built). accent: purple. ⚠ 03 uses skript-02 file.
  { mod: 'BF', dir: BF_DIR, accent: 'purple', nn: '01', slug: 'einfuehrung',                          src: `${BF_SRC}/skript-01-einfuehrung_MD+PDF.md`,                          newEntry: false },
  { mod: 'BF', dir: BF_DIR, accent: 'purple', nn: '03', slug: 'heuristiken-und-kognitive-verzerrungen', src: `${BF_SRC}/skript-02-heuristiken-und-kognitive-verzerrungen_MD+PDF.md`, newEntry: false },
  { mod: 'BF', dir: BF_DIR, accent: 'purple', nn: '04', slug: 'entscheidungen-unter-unsicherheit',    src: `${BF_SRC}/skript-04-entscheidungen-unter-unsicherheit_MD+PDF.md`,    newEntry: false },
  { mod: 'BF', dir: BF_DIR, accent: 'purple', nn: '05', slug: 'zeit-in-der-oekonomie',                src: `${BF_SRC}/skript-05-zeit-in-der-oekonomie_MD+PDF.md`,                newEntry: false },
  { mod: 'BF', dir: BF_DIR, accent: 'purple', nn: '06', slug: 'prospect-theory-und-ihre-konsequenzen', src: `${BF_SRC}/skript-06-prospect-theory-und-ihre-konsequenzen_MD+PDF.md`, newEntry: false },
  { mod: 'BF', dir: BF_DIR, accent: 'purple', nn: '07', slug: 'altersvorsorge-und-private-finanzplanung', src: `${BF_SRC}/skript-07-altersvorsorge-und-private-finanzplanung_MD+PDF.md`, newEntry: false },
  { mod: 'BF', dir: BF_DIR, accent: 'purple', nn: '08', slug: 'spekulationsblasen-an-finanzmaerkten', src: `${BF_SRC}/skript-08-spekulationsblasen-an-finanzmaerkten_MD+PDF.md`, newEntry: true,  title: 'Kapitel 8 · Spekulationsblasen an Finanzmärkten' },
  { mod: 'BF', dir: BF_DIR, accent: 'purple', nn: '09', slug: 'kapitalanlage-und-kapitalmarktanomalien', src: `${BF_SRC}/skript-09-kapitalanlage-und-kapitalmarktanomalien_MD+PDF.md`, newEntry: true, title: 'Kapitel 9 · Kapitalanlage und Kapitalmarktanomalien' },

  // Human Resources (9 remaining; 01 already built). accent: teal. ⚠ 02←HR3, 03←HR2 (swapped).
  { mod: 'HR', dir: HR_DIR, accent: 'teal', nn: '02', slug: 'unternehmensstrategie-und-personalpolitik', src: `${HR_SRC}/HR3_MD+PDF.md`,  newEntry: false },
  { mod: 'HR', dir: HR_DIR, accent: 'teal', nn: '03', slug: 'fuehrung-und-unternehmensethik',           src: `${HR_SRC}/HR2_MD+PDF.md`,  newEntry: false },
  { mod: 'HR', dir: HR_DIR, accent: 'teal', nn: '04', slug: 'operative-personalplanung',                src: `${HR_SRC}/HR4_md+PDF.md`,  newEntry: false },
  { mod: 'HR', dir: HR_DIR, accent: 'teal', nn: '05', slug: 'personalbeschaffung',                      src: `${HR_SRC}/HR5_md+PDF.md`,  newEntry: false },
  { mod: 'HR', dir: HR_DIR, accent: 'teal', nn: '06', slug: 'personalauswahl-und-arbeitszeugnisse',     src: `${HR_SRC}/HR6_md+PDF.md`,  newEntry: false },
  { mod: 'HR', dir: HR_DIR, accent: 'teal', nn: '07', slug: 'personalauswahl-verfahren',                src: `${HR_SRC}/HR7_MD+PDF.md`,  newEntry: true,  title: 'Kapitel 7 · Personalauswahl – Verfahren' },
  { mod: 'HR', dir: HR_DIR, accent: 'teal', nn: '08', slug: 'personaladministration-sozialversicherung-dsgvo', src: `${HR_SRC}/HR8_MD+PDF.md`, newEntry: true, title: 'Kapitel 8 · Personaladministration, Sozialversicherung und DSGVO' },
  { mod: 'HR', dir: HR_DIR, accent: 'teal', nn: '09', slug: 'personalcontrolling-onboarding-laufbahnplanung', src: `${HR_SRC}/HR9_MD+PDF.md`, newEntry: true, title: 'Kapitel 9 · Personalcontrolling, Onboarding und Laufbahnplanung' },
  { mod: 'HR', dir: HR_DIR, accent: 'teal', nn: '10', slug: 'arbeitsorganisation-und-personalbeurteilung', src: `${HR_SRC}/HR10_md+PDF.md`, newEntry: true, title: 'Kapitel 10 · Arbeitsorganisation und Personalbeurteilung' },
]

// Shared contract injected into every builder/upgrader prompt so a fresh agent
// reproduces the approved look without this chat's context.
const STYLE = `
STYLE CONTRACT — match the approved exemplars exactly. READ THESE FIRST:
- docs/TOPIC_BUILD_SPEC.md (the full authoring contract: component API, MDX traps, mapping).
- The 3 approved exemplars:
  ${AM_DIR}/topics/06-portfoliomanagement.mdx (quant),
  ${BF_DIR}/topics/02-modell-der-zwei-systeme.mdx (conceptual),
  ${HR_DIR}/topics/01-einfuehrung.mdx (process/structure).
- The component registry (what exists): src/components/learning/visuals/index.jsx.

FIGURE FIDELITY — PRIMARY RULE (docs/TOPIC_BUILD_SPEC.md §2.0, ranks above everything below):
- Look at EVERY source slide as an image (render the PDF page; the Markdown/OCR loses charts, formulas,
  tables). Before writing MDX, make a figure inventory: slide, figure type, data it carries, path A–D.
- A · data charts/tables → rebuild faithfully: SAME chart type, axes, scale, categories, order, axis titles,
  labels, legend, reference lines (DataChart, BoxPlot, DataTable, ProportionBar).
  B · schemas/diagrams → same nodes, edges, direction, grouping, wording (Diagram, DecisionTree, Columns+Card).
  C · ONLY real photos, software screenshots, maps → cropped original in ../assets/ with descriptive alt
      text + enlarge link + short explanation. "Too complex to rebuild" is NOT a reason for C — charts,
      schemas, tables and formulas are never screenshotted.
  D · purely decorative → omit and note it.
- COMPONENT LADDER (SPEC §2.0 Step 2b) when the palette seems not to fit — first rung that works wins:
  1. an EXISTING component that shows the same figure type and carries ALL its information → USE IT, even if
     it is not 1:1 identical (spacing, arrow style, exact layout, colours don't matter). Reuse beats perfection.
  2. a small backward-compatible extension of an existing component, or
  3. a new generic central component.
  YOU (a parallel builder) do NOT do rungs 2–3 and do NOT touch src/components/** or package.json. Instead put
  at the figure's position:
      {/* COMPONENT-GAP: <gap-id> */}
      <Callout type="info">Abbildung Folie X (<Kurzbeschreibung>) wird als Komponente nachgebaut.</Callout>
  and report it in componentGaps (with all source values/labels/structure needed to build it later).
  gap-id = "<topic-slug>-folie-<X>". Never inline <svg> or write per-topic components.
- NEVER swap the figure type (no mean bar for a dot plot, no flowchart for a histogram).
- NEVER estimate values by eye: use printed numbers / R output first, then PDF vector coordinates
  (PyMuPDF page.get_drawings(), axes calibrated from tick labels), then calibrated pixel analysis,
  then a public dataset ONLY if the slide names it. Mark every derived value as "abgelesen/rekonstruiert".
- Reproduce and FLAG source errors/contradictions with <Callout type="warn">; never fix them silently.
- Check each rendered figure side by side with its slide (desktop light + mobile dark).

LOOK PRINCIPLE — "VISUALIZE BEFORE VERBALIZE" (for content the source presents as TEXT):
- For EVERY section, first ask: can this be a real visualization? Prefer it over bullet text.
  numbers/series → <DataChart>; process/flow/taxonomy/tree → <Diagram> (mermaid);
  3D relation z=f(x,y) (utility/value/risk) → <Surface3D>; risk/return cloud → <Scene3D>;
  steps/chronology → <Timeline>; 2-axis split → <QuadrantMatrix>; composition/% → <ProportionBar>;
  2-3 way contrast → <CompareCard>; continuum → <SpectrumAxis>; criteria tree → <DecisionTree>;
  KPIs → <KpiGrid>; tabular → <DataTable>; math → <Formula>; key term → <DefinitionBox>.
- CARD-DENSE FALLBACK for non-visualizable text: <Card title tone exam compact> blocks, grouped
  side-by-side with <Columns count={2|3}>, "### " sub-headings to group, bullets over prose.
- Mark exam-relevant bits: <Exam>inline phrase</Exam> (sparingly), <Card exam>, <Callout type="examfocus">.
- VARY the dominant visual across adjacent sections — never the same shape twice in a row.
- These components are AUTO-INJECTED (no import in .mdx): Formula, DataChart, Diagram, Scene3D, Surface3D,
  CompareCard, Timeline, DefinitionBox, Callout, DataTable, KpiGrid, DecisionTree, SpectrumAxis,
  QuadrantMatrix, ProportionBar, SourceNote, Explorable, Card, Columns, Exam, BoxPlot, Exercise.
  DataChart fidelity props: referenceLines, xTicks/yTicks, stacked, barCategoryGap={0} (histograms), tooltip.

MDX TRAPS THAT BREAK THE BUILD:
- Bare < or > in prose parse as JSX. Write "größer"/"kleiner"/"unter pari" or use <Formula inline expr="x < y" />.
  (Inside chart={\`...\`} template strings, --> and <--> are fine.)
- **bold** inside JS STRING props is NOT markdown — keep KpiGrid labels, DataTable cells, Callout/Card
  title PLAIN. Markdown works only in component CHILDREN and CompareCard points/subtitle.
- Every <section id> MUST equal a meta.sections[].id. No umlauts in ids/slugs. No duplicate ids.
- Mermaid node labels with special chars must be quoted: A["Text (x)"].
- Do NOT add per-topic CSS/wrappers; section/heading/card styling is central.
- A $ in prose opens inline math: write currency as \\$. No HTML entities (&quot;) in JSX attribute
  strings — use {'...'}. { } in prose start a JS expression — keep code in backticks.

CONTENT RULES: only facts present in the source — never invent figures/formulas/names. No SELF-AUTHORED
assessment in content (quiz/self-test/flip go to questions.js/exams.js). EXCEPTION: an exercise that
exists in the source ("Übung" + "Lösung") is reproduced faithfully with <Exercise question options answer>
+ the source solution as children, at its place in the chapter. No click-walls. Static by default
(<Explorable> only wraps optional 3D enrichment). Mark unclear source passages, don't smooth them over.
`

// ---------------------------------------------------------------------------
// PHASE 1 — Build: 24 topics in parallel. Each builder writes ONLY its two
// NN-slug files. Uses general-purpose agents (custom .claude/agents types do
// not resolve as agentType in this harness — instructions are embedded here).
// ---------------------------------------------------------------------------
phase('Build')
log(`Building ${TOPICS.length} topics across AM/BF/HR…`)

const BUILD_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['slug', 'mdxFile', 'metaFile', 'sectionIds', 'ok'],
  properties: {
    slug: { type: 'string' },
    mdxFile: { type: 'string' },
    metaFile: { type: 'string' },
    sectionIds: { type: 'array', items: { type: 'string' } },
    pdfFallbacks: { type: 'array', items: { type: 'string' } },
    figureInventory: { type: 'array', items: { type: 'string' }, description: 'one line per source figure: "Folie X · type · path A|B|C|D|GAP · component · how values were obtained"' },
    componentGaps: {
      type: 'array',
      description: 'figures no existing component can show without losing information (SPEC §2.0 Step 2b). Empty if none.',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['gapId', 'slide', 'figureType', 'mustShow', 'whyNotExisting', 'proposal'],
        properties: {
          gapId: { type: 'string', description: '"<topic-slug>-folie-<X>", identical to the COMPONENT-GAP marker in the MDX' },
          slide: { type: 'string' },
          figureType: { type: 'string', description: 'e.g. waterfall chart, Sankey, annotated cost curve' },
          mustShow: { type: 'string', description: 'all data/labels/structure from the source, with exact values' },
          whyNotExisting: { type: 'string', description: 'which existing components were checked and what information they would lose' },
          proposal: { type: 'string', description: '"extend <Component>: <prop>" or "new <GenericName>"' },
        },
      },
    },
    notes: { type: 'string' },
    ok: { type: 'boolean', description: 'true if both files written and self-checked against the SPEC' },
  },
}

const built = await parallel(TOPICS.map((t) => () =>
  agent(
    `You are a StudyOS Markdown-to-MDX topic builder. Build the learning topic "${t.slug}" (${t.mod} Kapitel ${t.nn}), one of the remaining topics in a 24-topic build. Visual quality is the top priority.

PRIMARY SOURCE (read it FULLY — it is Markdown with per-slide visual-reconstruction briefings): ${t.src}
FIGURES / NUMBERS: glob sources/ for the matching PDF of this chapter and view every slide as an image —
the PDF is authoritative for figures, formulas, tables and exact numbers (FIGURE FIDELITY below).
This module's accent color is ${t.accent.toUpperCase()} — prefer tone="${t.accent === 'blue' ? 'accent' : t.accent}"/"accent" on emphasis cards where natural.

TARGET FILES — write EXACTLY these two (plus cropped originals in ${t.dir}/assets/ for figure path C):
  ${t.dir}/topics/${t.nn}-${t.slug}.js   (meta export; meta.id MUST equal "${t.slug}")
  ${t.dir}/topics/${t.nn}-${t.slug}.mdx  (body, 4–8 sections, each <section id> matching a meta.sections[] id)

${t.newEntry
  ? `This is a NEW topic not yet in module.js. Use title "${t.title}". Read a sibling entry in ${t.dir}/module.js to copy the "Modul · ..." source-label style and pick a sensible estimatedMinutes.`
  : `Copy title / source / estimatedMinutes VERBATIM from the matching topic entry in ${t.dir}/module.js (match by id "${t.slug}").`}

Build the meta with strong keyTakeaways (5–8), examFocus (4–8), and pitfalls (present). First reproduce
every source figure per FIGURE FIDELITY and return the figureInventory. For text-only content, vary the
dominant visual form across sections and use the richest STATIC visualization the content supports.

Do NOT edit ${t.dir}/topics/index.js or ${t.dir}/module.js — registry wiring happens centrally next.
Do NOT run a build (a central build runs after wiring).

${STYLE}

Return the structured result.`,
    { label: `build:${t.mod}-${t.nn}`, phase: 'Build', schema: BUILD_SCHEMA, agentType: 'general-purpose' },
  ),
)).then((r) => r.filter(Boolean))

const failed = built.filter((b) => !b.ok)
log(`Build: ${built.length}/${TOPICS.length} returned, ${failed.length} self-reported not-ok.`)

// ---------------------------------------------------------------------------
// PHASE 2 — Wire (BARRIER per module is correct: needs ALL topic files present),
// then ONE central build to verify the whole app compiles.
// ---------------------------------------------------------------------------
phase('Wire')

const MODULES = [
  { mod: 'AM', dir: AM_DIR, addEntries: TOPICS.filter((t) => t.mod === 'AM' && t.newEntry) },
  { mod: 'BF', dir: BF_DIR, addEntries: TOPICS.filter((t) => t.mod === 'BF' && t.newEntry) },
  { mod: 'HR', dir: HR_DIR, addEntries: TOPICS.filter((t) => t.mod === 'HR' && t.newEntry) },
]

const WIRE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['module', 'indexTopicsCount', 'ok'],
  properties: {
    module: { type: 'string' },
    indexTopicsCount: { type: 'integer' },
    moduleEntriesAdded: { type: 'array', items: { type: 'string' } },
    ok: { type: 'boolean' },
    notes: { type: 'string' },
  },
}

await parallel(MODULES.map((m) => () =>
  agent(
    `Wire the topic registry for the ${m.mod} module at ${m.dir}.

1. List every file matching ${m.dir}/topics/NN-slug.js (and its .mdx). Rewrite ${m.dir}/topics/index.js so it
   imports { meta as metaNN } and ContentNN for EACH present topic in ascending NN order, and exports:
       export const topics = [ { ...metaNN, Content: ContentNN }, ... ];
       export default topics;
   Read the existing index.js first and keep its import style. KEEP topics already present (do not drop
   the already-built exemplars).
2. ${m.addEntries.length
      ? `Add these NEW topic entries to ${m.dir}/module.js topics[] in NN order, matching the sibling object
         shape exactly (id, title, status:'available', hasContent:true, source, estimatedMinutes). Read each
         topic's meta .js to copy its title/source/estimatedMinutes: ${m.addEntries.map((e) => `${e.nn}:${e.slug}`).join(', ')}.
         Place each entry at the correct chapter position in the array.`
      : 'No new module.js entries needed for this module — leave module.js unchanged.'}

Edit ONLY ${m.dir}/topics/index.js and (if needed) ${m.dir}/module.js. Do NOT touch topic content files.
Return the structured result.`,
    { label: `wire:${m.mod}`, phase: 'Wire', schema: WIRE_SCHEMA, agentType: 'general-purpose' },
  ),
)).then((r) => r.filter(Boolean))

const buildOut = await agent(
  `Run the production build and report the result.
Run \`npm run build\` in the repo root (C:/Users/zt6xjhh/OneDrive - Allianz/Uni/Lernapp/StudyOS-2.1).
If it FAILS: read the error, identify the offending topic file(s), and FIX the MDX/JS error in place.
Common causes: bare < or > in MDX prose (write "größer"/"kleiner" or <Formula inline/>), <section id> not
matching meta.sections[], **bold** inside a JS string prop, bad import path, duplicate id. Re-run until
GREEN or until an error you cannot fix without inventing content.
Report: final status (GREEN/RED), files you fixed, and any remaining errors verbatim.`,
  { label: 'build:verify', phase: 'Wire', agentType: 'general-purpose' },
)
log(`Wire/build: ${String(buildOut).slice(0, 200)}`)

// ---------------------------------------------------------------------------
// PHASE 2b — Components: ONE agent (serial on purpose — shared files like
// index.jsx / package.json must not be edited concurrently) closes every
// reported component gap, reusing existing components wherever good enough.
// ---------------------------------------------------------------------------
phase('Components')

const gaps = built.flatMap((b) => (b.componentGaps || []).map((g) => ({ ...g, slug: b.slug, mdxFile: b.mdxFile })))
log(`Components: ${gaps.length} gap(s) reported.`)

let componentsOut = 'no gaps reported'
if (gaps.length) {
  componentsOut = await agent(
    `You are the central StudyOS component builder. Topic builders reported figures that they could not
rebuild with the existing learning palette. Close EVERY gap so no topic needs a screenshot of a chart,
schema, table or formula.

READ FIRST: docs/TOPIC_BUILD_SPEC.md (esp. §2.0 incl. Step 2b, §3), DESIGN.md, src/styles/tokens.css,
src/components/learning/visuals/index.jsx and the components it exports.

GAPS (JSON):
${JSON.stringify(gaps, null, 2)}

PROCEDURE
1. View each gap's source slide as an image (glob sources/ for the chapter PDF) — the slide is the reference.
2. Deduplicate: group gaps of the same figure type across topics; one solution per group.
3. For each group climb the ladder, first rung that works wins:
   a. Re-check EXISTING components (incl. props the builder may have missed). If one shows the same figure
      type and carries all the information, use it — cosmetic differences from the slide are fine. Reuse
      beats perfection; do not build something new just because it is not 1:1 identical.
   b. Else extend an existing component backward-compatibly (new optional prop/variant; existing usages
      must render unchanged).
   c. Else build a NEW generic component in src/components/learning/visuals/, named after the figure type
      (not the topic), register it in index.jsx and document its API in docs/TOPIC_BUILD_SPEC.md §3 (so later
      builders find and reuse it).
   Rules: tokens + Tailwind semantic utilities only (no hardcoded colours, no second palette), both themes,
   no overflow at 390px, text ≥ 12px, colour never the sole carrier of meaning, motion 120–200ms
   transform/opacity only. Prefer libraries already in package.json (Recharts, Mermaid, three/R3F, KaTeX);
   add an npm dependency only if a hand-built SVG/Recharts solution would be clearly worse, lazy-load it.
4. In each affected .mdx replace the {/* COMPONENT-GAP: <gapId> */} marker AND its placeholder Callout with
   the real figure, using the exact source values from the gap (mark derived values "abgelesen/rekonstruiert").
   Update the figure's SourceNote if needed. No other content changes.
5. Run \`npm run build\` until GREEN. Then render each affected section (prefer \`wmux browser\` on the dev
   server) and compare side by side with its slide, desktop light + mobile dark.
6. Grep src/modules for "COMPONENT-GAP" — must return nothing at the end.

Report: per gap → rung used (existing / extended X / new Y), files changed, build status, any gap left open
and why.`,
    { label: 'components:build', phase: 'Components', agentType: 'general-purpose' },
  )
}
log(`Components: ${String(componentsOut).slice(0, 200)}`)

// ---------------------------------------------------------------------------
// PHASE 3+4 — Audit then Quality, PIPELINED per topic (no barrier): each topic
// is audited against its source and fixed, then quality/visual-density upgraded.
// ---------------------------------------------------------------------------
const AUDIT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['slug', 'ok'],
  properties: {
    slug: { type: 'string' },
    findings: { type: 'array', items: { type: 'string' } },
    fixesApplied: { type: 'array', items: { type: 'string' } },
    ok: { type: 'boolean' },
  },
}

const reviewed = await pipeline(
  TOPICS,
  // Stage 1 — fidelity audit + fix in place
  (t) => agent(
    `You are a content-fidelity auditor for StudyOS. Audit ${t.dir}/topics/${t.nn}-${t.slug}.mdx (and its .js)
against its source ${t.src}.
Check for: invented claims/figures/formulas NOT in the source; materially wrong statements; missing
exam-relevant content; shortened/incorrect definitions; wrong citations; <section id> not matching
meta.sections[].
FIGURE FIDELITY (SPEC §2.0): view every slide of the matching PDF as an image and check that each
informative figure is present with the SAME type, axes, scale, categories/order, labels and values;
values not printed on the slide must be marked "abgelesen/rekonstruiert"; source errors must be flagged,
not silently fixed; source exercises must appear as <Exercise> with the source solution.
Original crops (images from ../assets/) are allowed ONLY for photos, software screenshots and maps — a crop
of a chart, schema, table or formula is a finding: rebuild it with an existing component (good enough beats
1:1) or, if none fits, report it as a remaining gap. Never replace a rebuilt figure with a crop.
FIX issues in place in the .mdx/.js, preserving the approved style (docs/TOPIC_BUILD_SPEC.md).
NEVER invent content to fill a gap — if the source lacks it, flag it instead. Keep changes minimal and
faithful. Return the structured result (findings + fixesApplied).`,
    { label: `audit:${t.mod}-${t.nn}`, phase: 'Audit', schema: AUDIT_SCHEMA, agentType: 'general-purpose' },
  ),
  // Stage 2 — quality / visual-density upgrade
  (audit, t) => agent(
    `You are a learning-design + visual-quality editor for StudyOS. Upgrade ${t.dir}/topics/${t.nn}-${t.slug}.mdx.
Enforce "VISUALIZE BEFORE VERBALIZE": any bullet-Card that could be a real visualization (numbers→DataChart,
process→Diagram/Timeline, contrast→CompareCard, 2-axis split→QuadrantMatrix, composition→ProportionBar,
3D relation→Surface3D) should be UPGRADED to that form. Add <Card>/<Columns> block separation, "### "
sub-headings to group cards, <Exam> markers on testable phrases, convert leftover prose to bullets, and
raise visual density. Ensure the dominant visual VARIES across adjacent sections.
NEVER replace or restyle a faithful reconstruction of a source figure (SPEC §2.0) into a different form —
figure fidelity beats variety and density. Never turn a source <Exercise> into static text or vice versa.
Do NOT add subject-matter facts not already present. Keep meta keyTakeaways/examFocus/pitfalls strong.
Follow docs/TOPIC_BUILD_SPEC.md and avoid the MDX traps (no bare < > in prose; no **bold** in string props).
After editing, the topic must still build. Return a one-line summary of the changes you made.`,
    { label: `quality:${t.mod}-${t.nn}`, phase: 'Quality', agentType: 'general-purpose' },
  ),
)
log(`Audit+Quality complete for ${reviewed.filter(Boolean).length}/${TOPICS.length} topics.`)

// ---------------------------------------------------------------------------
// PHASE 5 — Exams: one builder per module fills questions.js + exams.js.
// ---------------------------------------------------------------------------
phase('Exams')

await parallel(['asset-management', 'behavioral-finance', 'human-resources'].map((modId) => () =>
  agent(
    `You are an exam-content builder for StudyOS. Build exam-focused assessment for module
src/modules/semester-4/${modId}, grounded ONLY in that module's now-complete topics and its sources.

Populate (read existing files first; for asset-management ADD to / round out what already exists rather
than overwriting good content):
  src/modules/semester-4/${modId}/questions.js — quiz questions. Shape per the existing
    asset-management/questions.js: { id, type:'single'|'multiple', question, options:[...],
    correctAnswer:<idx> | correctAnswers:[...], explanation }. Export \`export const questions = [...]\`
    and a default export. Cover EVERY topic in the module; aim for a solid set per topic.
  src/modules/semester-4/${modId}/exams.js — paper-style practice exams. Match the schema in
    src/modules/semester-4/asset-management/exams.js exactly (id, title, label, description, durationMinutes,
    totalPoints, topics[], instructions[], sections[].tasks[] with task types single-choice/multiple-choice/
    definition/calculation/case-study, each with solution + gradingHints). Provide at least one substantive
    exam covering the module. Export \`export const exams = [...]\` and a default export.

Rules: only content grounded in the sources/topics — no invented facts. All ids unique. Do NOT modify any
topic .mdx/.js files or index.js/module.js. After writing, sanity-check the files are valid JS.
Return a summary: counts of questions and exam tasks created.`,
    { label: `exams:${modId}`, phase: 'Exams', agentType: 'general-purpose' },
  ),
)).then((r) => r.filter(Boolean))

// ---------------------------------------------------------------------------
// PHASE 6 — Final build + UI/UX audit.
// ---------------------------------------------------------------------------
phase('Final')

const finalBuild = await agent(
  `Run the final production build: \`npm run build\` in the repo root
(C:/Users/zt6xjhh/OneDrive - Allianz/Uni/Lernapp/StudyOS-2.1). Fix any errors in place until GREEN — do NOT
invent content. Common causes are listed in docs/TOPIC_BUILD_SPEC.md §4 (bare < >, section-id mismatch,
bold-in-string-prop, duplicate ids, bad import). Report final status (GREEN/RED), files fixed, and any
remaining errors verbatim.`,
  { label: 'build:final', phase: 'Final', agentType: 'general-purpose' },
)

const uiux = await agent(
  `You are a UI/UX quality auditor for StudyOS (React 19 + Tailwind 4 + shadcn). Audit the newly built
topics for visual/usability issues ONLY (not content). Read DESIGN.md and a few of the new
src/modules/semester-4/*/topics/*.mdx plus src/components/learning/visuals/* and FullContentView.css.
Check: horizontal overflow, token discipline (no hardcoded hex / second grayscale; uses tokens), card/
table/callout/chart consistency, repeated-identical-silhouette monotony across a topic's sections,
mobile plausibility, motion budget. Apply MINIMAL in-place fixes for any CRITICAL issues only (do not
redesign, do not change content). Then run \`npm run build\` once more to confirm GREEN.
Report: a short prioritized findings list (critical/medium/low) with file + fix, and final build status.`,
  { label: 'uiux:audit', phase: 'Final', agentType: 'general-purpose' },
)

return {
  built: built.length,
  notOk: failed.map((f) => f.slug),
  reviewed: reviewed.filter(Boolean).length,
  buildAfterWire: String(buildOut).slice(0, 300),
  componentGaps: gaps.map((g) => g.gapId),
  components: String(componentsOut).slice(0, 300),
  finalBuild: String(finalBuild).slice(0, 300),
  uiux: String(uiux).slice(0, 300),
}
