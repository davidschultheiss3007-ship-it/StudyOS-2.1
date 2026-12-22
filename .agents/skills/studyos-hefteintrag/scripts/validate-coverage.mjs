import { readFileSync } from 'node:fs'
import { check, sections } from './notebook.mjs'

if (!process.argv[3]) throw new Error('coverage.json als zweites Argument angeben')

function readLimit(flag, fallback) {
  const idx = process.argv.indexOf(flag)
  if (idx === -1) return fallback
  const value = Number(process.argv[idx + 1])
  if (!Number.isFinite(value) || value < 0) throw new Error(`Ungültiger Wert für ${flag}`)
  return value
}

const skipBudget = process.argv.includes('--no-budget')
const maxWords = skipBudget ? 0 : readLimit('--max-words', 6500)
const maxMinutes = skipBudget ? 0 : readLimit('--max-minutes', 390)
const maxItems = skipBudget ? 0 : readLimit('--max-items', 200)

const rows = JSON.parse(readFileSync(process.argv[3], 'utf8').replace(/^\uFEFF/, ''))
if (!Array.isArray(rows) || !rows.length) throw new Error('Leere oder ungültige Auswahl')
const ids = new Set()
const text = s => typeof s === 'string' && s.trim()
let required = 0
for (const row of rows) {
  const { id, chapters, level, section, refs, evidence } = row
  check(text(id) && !ids.has(id), 'Fehlende oder doppelte Detail-ID ' + id)
  ids.add(id)
  check(Array.isArray(chapters) && chapters.length && chapters.every(text), id + ' ohne Herkunftskapitel')
  check([row.detail, row.reason, row.source].every(text), id + ' ohne Detail, Begründung oder Quelle')
  check(['A','B','C','D'].includes(level), id + ' ungültige Einstufung')
  const core = level === 'A' || level === 'B'
  if (core) required++
  if (!core && !section) continue
  const part = sections.get(section)
  check(part, id + ' fehlt im Heft · ' + section)
  if (!part) continue
  const body = core ? part.core : part.text
  check(text(evidence) && body.includes(evidence), id + ' Textbeleg fehlt im Zielbereich')
  const keys = core ? part.coreRefs : new Set(part.refs)
  check(Array.isArray(refs) && refs.length && refs.every(r => keys.has(String(r))), id + ' Quellenzuordnung fehlt')
}
check(required, 'Keine Pflichtdetails angegeben')

const totalWords = [...sections.values()].reduce((sum, part) => sum + part.coreWords, 0)
const totalMinutes = [...sections.values()].reduce((sum, part) => sum + part.budgetMin, 0)

if (maxItems > 0) {
  check(
    required <= maxItems,
    `Zu viele Pflichtkonzepte (A/B): ${required} > Deckel ${maxItems} (Mikro-Details zusammenführen oder auf C/D herabstufen)`
  )
}
if (maxWords > 0) {
  check(
    totalWords <= maxWords,
    `Umfang im Abschreibmodus überschritten: ${totalWords} Wörter > Deckel ${maxWords} (straffen oder Nebenstoff in NurLesen/Topic verschieben)`
  )
}
if (maxMinutes > 0 && totalMinutes > 0) {
  check(
    totalMinutes <= maxMinutes,
    `Zeitbudget im Abschreibmodus überschritten: ${totalMinutes} min > Deckel ${maxMinutes} min`
  )
}

console.log(
  `${rows.length} Details, davon ${required} Pflichtkonzepte` +
  (maxItems > 0 ? ` (Deckel ${maxItems})` : '') +
  ` · ${totalWords} Wörter im Abschreibmodus` +
  (maxWords > 0 ? ` (Deckel ${maxWords})` : '') +
  (totalMinutes > 0 ? ` · ${totalMinutes} min Zeitbudget` + (maxMinutes > 0 ? ` (Deckel ${maxMinutes})` : '') : '')
)
