import { readdirSync, readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { check, file, sections } from './notebook.mjs'

const load = name => import(pathToFileURL(file(name)).href)
const { references } = await load('shared/quellen.js')
const { module: mod } = await load('module.js')
const targets = new Set()
for (const name of readdirSync(file('topics')).filter(n => /^\d+-.*\.mdx$/.test(n))) {
  const { meta } = await load('topics/' + name.replace(/\.mdx$/, '.js'))
  if (!mod.topics.some(t => t.id === meta.id)) continue
  const body = readFileSync(file('topics/' + name), 'utf8')
  const ids = [...body.matchAll(/<section\b[^>]*\bid=["']([^"']+)["']/g)].map(m => m[1])
  for (const { id } of meta.sections) {
    if (ids.filter(value => value === id).length === 1) targets.add('/topic/' + mod.id + '/' + meta.id + '#' + id)
  }
}

const used = new Set()
let count = 0
for (const [id, part] of sections) {
  check(part.refs.length, 'Abschnitt ohne Belege ' + id)
  count += part.refs.length
  for (const key of part.refs) used.add(key)
}
for (const key of used) {
  const ref = references[key]
  check(ref?.label?.trim(), 'Fehlender Quellenbeleg ' + key)
  if (!ref) continue
  if (!ref.href) console.warn('Textbeleg ohne Direktlink, Sichtbarkeit prüfen ' + key)
  else check(targets.has(ref.href), 'Unbekanntes oder uneindeutiges Linkziel ' + key + ' ' + ref.href)
  if (!/Kap\.|Kapitel/i.test(ref.label)) {
    if (process.argv.includes('--legacy')) continue
    check(false, 'Kapitel im sichtbaren Beleg fehlt ' + key)
  }
  check(/S\.|Seite|F\.|Folie|Blatt|Abschnitt/i.test(ref.label), 'Fundstelle fehlt ' + key)
}
console.log(count, 'Belege,', used.size, 'Schlüssel,', sections.size, 'Abschnitte')
