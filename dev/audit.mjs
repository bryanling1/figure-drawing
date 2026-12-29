import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { assets } from '../assets.mjs'
import { validateDrawing } from './validators/drawing.mjs'
import { validateHub } from './validators/hub.mjs'
import { validateMusic } from './validators/music.mjs'
import { validateOffline } from './validators/offline.mjs'
import { validatePainting } from './validators/painting.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const directoryEntries = new Map()
function read(filename) {
  let directory = root
  for (const part of filename.split('/')) {
    if (!directoryEntries.has(directory)) directoryEntries.set(directory, new Set(readdirSync(directory)))
    if (!directoryEntries.get(directory).has(part)) throw new Error(`file or exact path case missing at ${part}`)
    directory = join(directory, part)
  }
  return readFileSync(directory)
}

const errors = new Set()
const warnings = new Set()
const fail = (message) => errors.add(message)
const warn = (message) => warnings.add(message)
const readText = (filename) => read(filename).toString('utf8')
const progress = []
try {
  console.log(validateOffline(assets, read, fail, warn))
} catch (error) {
  fail(`Offline: ${error.message}`)
}

const courses = [
  ['Drawing', validateDrawing],
  ['Music', validateMusic],
  ['Painting', validatePainting],
]
for (const [name, validate] of courses) {
  try {
    const result = validate(readText, fail)
    console.log(result.summary)
    if (result.progress) progress.push(result.progress)
  } catch (error) {
    fail(`${name}: ${error.message}`)
  }
}
try {
  console.log(await validateHub(readText, progress, fail))
} catch (error) {
  fail(`Hub: ${error.message}`)
}

for (const warning of warnings) console.warn(`Warning: ${warning}`)
for (const error of [...errors].slice(0, 30)) console.error(`Error: ${error}`)
if (errors.size > 30) console.error(`${errors.size - 30} additional errors omitted.`)
console.log(`Course audit: ${errors.size} error(s), ${warnings.size} warning(s).`)
if (errors.size) process.exitCode = 1
