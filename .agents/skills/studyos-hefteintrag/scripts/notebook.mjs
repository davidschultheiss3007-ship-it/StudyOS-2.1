import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createProcessor } from '@mdx-js/mdx'

export function check(ok, message) {
  if (!ok) {
    console.error(message)
    process.exitCode = 1
  }
}

export const folder = process.argv[2]
if (!folder) throw new Error('Modulordner als erstes Argument angeben')
export const file = name => resolve(folder, name)
const source = readFileSync(file('hefteintrag.mdx'), 'utf8')
const tree = createProcessor().parse(source)
export const sections = new Map()

// Walk the embedded JavaScript too, e.g. citations inside DataTable rows.
function collect(node, part, inNotes = false) {
  if (!node || typeof node !== 'object') return
  if (node.name === 'NurLesen' && !inNotes) {
    part.notes.push(node.position)
    inNotes = true
  }
  if (node.type === 'CallExpression' && node.callee?.name === 'cite') {
    const key = node.arguments[0]?.value
    check(['string', 'number'].includes(typeof key), 'cite benötigt einen statischen Schlüssel')
    part.refs.push(String(key))
    if (!inNotes) part.coreRefs.add(String(key))
  }
  for (const [k, child] of Object.entries(node)) {
    if (!['position', 'loc', 'range'].includes(k)) collect(child, part, inNotes)
  }
}

for (const node of tree.children.filter(n => n.name === 'section')) {
  const id = node.attributes.find(a => a.name === 'id')?.value
  check(typeof id === 'string' && id && !sections.has(id), 'Fehlende oder doppelte Heft-ID ' + id)
  const part = { refs: [], coreRefs: new Set(), notes: [] }
  collect(node, part)
  const { start, end } = node.position
  part.text = source.slice(start.offset, end.offset)
  part.core = part.text
  for (const note of part.notes.reverse()) {
    part.core = part.core.slice(0, note.start.offset - start.offset) + '\n' +
      part.core.slice(note.end.offset - start.offset)
  }
  sections.set(id, part)
}
check(sections.size, 'Keine Heftabschnitte gefunden')
