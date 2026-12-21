import { readFileSync } from 'node:fs'
import { check, sections } from './notebook.mjs'

if (!process.argv[3]) throw new Error('coverage.json als zweites Argument angeben')
const rows = JSON.parse(readFileSync(process.argv[3], 'utf8'))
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
console.log(rows.length, 'Details, davon', required, 'Pflichtdetails')
