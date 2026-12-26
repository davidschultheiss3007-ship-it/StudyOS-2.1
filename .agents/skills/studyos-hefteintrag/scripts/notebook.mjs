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
const source = readFileSync(file('hefteintrag/index.mdx'), 'utf8')
const tree = createProcessor().parse(source)
export const sections = new Map()

const SKIP_TEXT_COMPONENTS = new Set(['Cite', 'HeftCite', 'Abgeleitet', 'Zeitbudget'])
const TEXT_ATTRS = new Set(['title', 'term', 'caption', 'subtitle', 'summary', 'label', 'text'])
const DATA_ATTRS = new Set(['rows', 'columns', 'items', 'steps', 'schritte', 'stufen'])
const TECH_PROP_KEYS = new Set([
  'key', 'id', 'kind', 'tone', 'align', 'href', 'className', 'd', 'anchor',
  'variant', 'color', 'fill', 'stroke', 'role', 'icon', 'badge', 'type',
])

function countWords(value) {
  if (typeof value !== 'string') return 0
  const matches = value.match(/[\p{L}\p{N}]+/gu)
  return matches ? matches.length : 0
}

function readNumericAttr(node, attrName) {
  const attr = node.attributes?.find(a => a.name === attrName)
  if (!attr) return 0
  if (typeof attr.value === 'string') return Number(attr.value) || 0
  const expr = attr.value?.data?.estree?.body?.[0]?.expression
  return typeof expr?.value === 'number' ? expr.value : 0
}

function countEstreeWords(node, mode = 'jsx', propKey = null) {
  if (!node || typeof node !== 'object') return 0
  if (node.type === 'CallExpression' && node.callee?.name === 'cite') return 0
  if (node.type === 'JSXElement') {
    const tag = node.openingElement?.name?.name
    if (SKIP_TEXT_COMPONENTS.has(tag)) return 0
  }
  if (node.type === 'JSXText') return countWords(node.value)
  if (node.type === 'Literal' && typeof node.value === 'string') {
    if (mode === 'data' && !TECH_PROP_KEYS.has(propKey)) return countWords(node.value)
    if (mode === 'elements' && propKey === 'text') return countWords(node.value)
    return 0
  }
  if (node.type === 'Property') {
    const key = node.key?.name ?? node.key?.value ?? null
    return countEstreeWords(node.value, mode, key)
  }
  let total = 0
  for (const [k, child] of Object.entries(node)) {
    if (['position', 'loc', 'range', 'start', 'end'].includes(k)) continue
    if (Array.isArray(child)) {
      for (const item of child) total += countEstreeWords(item, mode, propKey)
    } else if (child && typeof child === 'object') {
      total += countEstreeWords(child, mode, propKey)
    }
  }
  return total
}

// Walk the embedded JavaScript too, e.g. citations inside DataTable rows.
function collect(node, part, inNotes = false, skipText = false) {
  if (!node || typeof node !== 'object') return
  const element = node.type === 'JSXElement' ? node.openingElement :
    ['mdxJsxFlowElement', 'mdxJsxTextElement'].includes(node.type) ? node : null
  const tag = element === node ? node.name : element?.name?.name
  if (tag === 'NurLesen' && !inNotes) {
    part.notes.push(node.position ?? { start: { offset: node.start }, end: { offset: node.end } })
    inNotes = true
  }
  if (tag && !skipText && !SKIP_TEXT_COMPONENTS.has(tag) && tag !== 'NurLesen') {
    const attr = element.attributes.find(a => (a.name?.name ?? a.name) === 'id')
    const value = attr?.value
    const id = typeof value === 'string' ? value : value?.value ?? value?.expression?.value ??
      value?.data?.estree?.body?.[0]?.expression?.value
    part.elements.push({ tag, id, inNotes })
  }
  if (node.name === 'Zeitbudget' && !inNotes) {
    part.budgetMin += readNumericAttr(node, 'min')
  }
  if (SKIP_TEXT_COMPONENTS.has(tag)) skipText = true

  if (!inNotes && !skipText) {
    if (node.type === 'text' || node.type === 'inlineCode' || node.type === 'code') {
      part.coreWords += countWords(node.value)
    }
    if (node.type === 'mdxJsxAttribute') {
      if (TEXT_ATTRS.has(node.name)) {
        if (typeof node.value === 'string') part.coreWords += countWords(node.value)
        else if (node.value?.data?.estree) part.coreWords += countEstreeWords(node.value.data.estree, 'jsx')
      } else if (DATA_ATTRS.has(node.name) && node.value?.data?.estree) {
        part.coreWords += countEstreeWords(node.value.data.estree, 'data')
      } else if (node.name === 'elements' && node.value?.data?.estree) {
        part.coreWords += countEstreeWords(node.value.data.estree, 'elements')
      }
    }
  }

  if (node.type === 'CallExpression' && node.callee?.name === 'cite') {
    const key = node.arguments[0]?.value
    check(['string', 'number'].includes(typeof key), 'cite benötigt einen statischen Schlüssel')
    part.refs.push(String(key))
    if (!inNotes) part.coreRefs.add(String(key))
  }
  for (const [k, child] of Object.entries(node)) {
    if (['position', 'loc', 'range'].includes(k)) continue
    if (Array.isArray(child)) {
      for (const item of child) collect(item, part, inNotes, skipText)
    } else if (child && typeof child === 'object') {
      collect(child, part, inNotes, skipText)
    }
  }
}

for (const node of tree.children.filter(n => n.name === 'section')) {
  const id = node.attributes.find(a => a.name === 'id')?.value
  check(typeof id === 'string' && id && !sections.has(id), 'Fehlende oder doppelte Heft-ID ' + id)
  const part = { elements: [], refs: [], coreRefs: new Set(), notes: [], coreWords: 0, budgetMin: 0 }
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
