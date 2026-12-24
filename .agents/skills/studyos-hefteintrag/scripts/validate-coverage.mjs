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
if (skipBudget && process.argv.some(arg => ['--max-words', '--max-items', '--max-minutes'].includes(arg))) {
  throw new Error('--no-budget ist nicht mit expliziten Limits kombinierbar')
}
const maxWords = skipBudget ? 0 : readLimit('--max-words', 6500)
const maxMinutes = skipBudget ? 0 : readLimit('--max-minutes', 390)
const maxItems = skipBudget ? 0 : readLimit('--max-items', 200)

const rows = JSON.parse(readFileSync(process.argv[3], 'utf8').replace(/^\uFEFF/, ''))
if (!Array.isArray(rows) || !rows.length) throw new Error('Leere oder ungültige Auswahl')
const ids = new Set()
const text = s => typeof s === 'string' && s.trim()
// A locator establishes presence only. Meaning and visibility need a rendered review.
function checkEvidence(id, evidence, part, core) {
  if (text(evidence)) {
    check((core ? part.core : part.text).includes(evidence), id + ' Textbeleg fehlt im Zielbereich')
    return
  }
  const { component, elementId } = evidence ?? {}
  if (!(text(component) || text(elementId)) ||
      Object.keys(evidence).some(key => !['component', 'elementId'].includes(key) || !text(evidence[key]))) {
    check(false, id + ' ungültiger Nachweis · Text, component oder elementId angeben')
    return
  }
  const matches = part.elements.filter(el => (!core || !el.inNotes) &&
    (!component || component === el.tag) && (!elementId || elementId === el.id))
  check(matches.length === 1, id + (matches.length ? ' Nachweis mehrdeutig · ID ergänzen' : ' Element fehlt im Zielbereich'))
}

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
  checkEvidence(id, evidence, part, core)
  const keys = core ? part.coreRefs : new Set(part.refs)
  check(Array.isArray(refs) && refs.length && refs.every(r => keys.has(String(r))), id + ' Quellenzuordnung fehlt')
}
check(required, 'Keine Pflichtdetails angegeben')

const totalWords = [...sections.values()].reduce((sum, part) => sum + part.coreWords, 0)
const totalMinutes = [...sections.values()].reduce((sum, part) => sum + part.budgetMin, 0)

function assess(flag, label, actual, limit) {
  if (!limit || actual <= limit) return
  const message = `${label}: ${actual} > ${limit}`
  if (process.argv.includes(flag)) check(false, message + ' (explizites Limit)')
  else console.warn('Hinweis · ' + message + ' · Lernwert und Abschreibaufwand prüfen')
}

assess('--max-items', 'Pflichtkonzepte', required, maxItems)
assess('--max-words', 'Geschätzte Wörter', totalWords, maxWords)
assess('--max-minutes', 'Zeitbudget in Minuten', totalMinutes, maxMinutes)
if (maxMinutes && !totalMinutes) {
  if (process.argv.includes('--max-minutes')) check(false, 'Minutenlimit ohne Zeitbudget nicht prüfbar')
  else console.warn('Hinweis · Kein Zeitbudget erfasst')
}

console.log(
  `${rows.length} Einträge, davon ${required} Pflichtkonzepte · ca. ${totalWords} Wörter im Abschreibmodus` +
  (totalMinutes > 0 ? ` · ${totalMinutes} min Zeitbudget` : '')
)
