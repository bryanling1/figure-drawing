import { createHash } from 'node:crypto'
import { posix } from 'node:path'
import { paintingAssets } from '../../assets.mjs'

const MiB = 1024 * 1024
const totalBudget = 4 * MiB
const fileBudget = 2 * MiB
const heavyFile = MiB
const paintingBudget = 2 * MiB
const paintingReferenceBudget = 128 * 1024
const paintingFiles = new Set(['paint.html', ...paintingAssets])
const releaseWorker = 'sw.js'
const workerTemplate = 'worker.template.js'
const origin = new URL('https://offline.invalid/studio/')

function size(bytes) {
  return bytes >= MiB ? `${(bytes / MiB).toFixed(2)} MiB` : `${(bytes / 1024).toFixed(1)} KiB`
}

function localReference(filename, value) {
  if (!value || /^(?:[a-z][\w+.-]*:|\/\/|#|\$\{)/i.test(value)) return
  if (value.startsWith('/')) return value
  const url = new URL(value, new URL(filename, origin))
  if (!url.href.startsWith(origin.href)) return value
  const path = decodeURIComponent(url.pathname.slice(origin.pathname.length))
  return path.endsWith('/') || path === '' ? path + 'index.html' : path
}

function references(filename, bytes) {
  const extension = posix.extname(filename)
  if (!['.html', '.svg', '.js', '.mjs', '.css', '.webmanifest'].includes(extension)) return []
  const source = bytes.toString('utf8')
  const values = []
  if (['.html', '.svg', '.js', '.mjs'].includes(extension)) {
    for (const [, , value] of source.matchAll(/(?<![\w-])(?:src|href|poster)\s*=\s*(["'])([^"']+)\1/gi)) values.push(value)
  }
  if (['.js', '.mjs'].includes(extension)) {
    for (const [, , value] of source.matchAll(/(?:\bfrom\s+|\bimport\s*\(?\s*)(["'])(\.{0,2}\/[^"'\n]+)\1/g)) values.push(value)
    for (const [, , value] of source.matchAll(/(?:\bfetch|\.register)\(\s*(["'])([^"'\n]+)\1/g)) values.push(value)
    for (const [, , value] of source.matchAll(/\bnew URL\(\s*(["'])([^"'\n]+)\1,\s*import\.meta\.url\s*\)/g)) values.push(value)
  }
  if (['.css', '.html', '.svg'].includes(extension)) {
    for (const [, , value] of source.matchAll(/\burl\(\s*(["']?)([^()"']+)\1\s*\)/gi)) values.push(value.trim())
    for (const [, , value] of source.matchAll(/@import\s+(["'])([^"']+)\1/gi)) values.push(value)
  }
  if (extension === '.webmanifest') {
    const manifest = JSON.parse(source)
    values.push(manifest.start_url, ...(manifest.icons ?? []).map(({ src }) => src))
  }
  return new Set(values.map(value => localReference(filename, value)).filter(Boolean))
}

export function validateOffline(assets, read, fail, warn) {
  if (!Array.isArray(assets)) throw new Error('assets.mjs must export an assets array')
  const paths = new Set()
  const contents = new Map()
  const fingerprints = new Map()
  let total = 0
  let paintingTotal = 0
  for (const filename of assets) {
    if (typeof filename !== 'string' ||
        !filename.split('/').every(part => /^[\w-][\w.-]*$/.test(part)) ||
        filename === releaseWorker ||
        filename === workerTemplate) {
      fail(`Offline: invalid asset path ${JSON.stringify(filename)} in assets.mjs`)
      continue
    }
    const key = filename.toLowerCase()
    if (paths.has(key)) {
      fail(`Offline: duplicate asset path ${filename} in assets.mjs`)
      continue
    }
    paths.add(key)
    try {
      const bytes = read(filename)
      contents.set(filename, bytes)
      total += bytes.length
      if (paintingFiles.has(filename)) paintingTotal += bytes.length
      if (!bytes.length) fail(`Offline: ${filename} is empty`)
      else if (bytes.length > fileBudget) {
        warn(`Offline: ${filename} is ${size(bytes.length)}, above the ${size(fileBudget)} per-file budget`)
      } else if (bytes.length > heavyFile) {
        warn(`Offline: ${filename} is ${size(bytes.length)}, above the ${size(heavyFile)} large-file threshold`)
      } else if (paintingFiles.has(filename) && filename.endsWith('.webp') && bytes.length > paintingReferenceBudget) {
        warn(`Offline: ${filename} is ${size(bytes.length)}, above the ${size(paintingReferenceBudget)} painting reference budget`)
      }
      const fingerprint = createHash('sha256').update(bytes).digest('hex')
      const duplicate = fingerprints.get(fingerprint)
      if (duplicate) warn(`Offline: ${filename} contains the same bytes as ${duplicate}`)
      fingerprints.set(fingerprint, filename)
    } catch (error) {
      fail(`Offline: cannot read listed asset ${filename} (${error.code || error.message})`)
    }
  }

  if (!contents.has('index.html')) fail('Offline: add the hub entry page index.html to assets.mjs')
  const originalTotal = total - paintingTotal
  if (originalTotal > totalBudget) warn(`Offline: drawing, music and shared files total ${size(originalTotal)}, above the ${size(totalBudget)} precache budget`)
  if (paintingTotal > paintingBudget) warn(`Offline: painting totals ${size(paintingTotal)}, above the ${size(paintingBudget)} painting precache budget`)
  for (const [filename, bytes] of contents) {
    try {
      for (const path of references(filename, bytes)) {
        if (!contents.has(path) && path !== releaseWorker) {
          fail(`Offline: ${filename} references ${path}. Check the path and add it to assets.mjs.`)
        }
      }
    } catch (error) {
      fail(`Offline: could not read references in ${filename} (${error.message})`)
    }
  }

  let release = 'unchecked'
  if (contents.size === assets.length) {
    const worker = read(workerTemplate).toString('utf8')
    const hash = createHash('sha256').update(worker)
    for (const [filename, bytes] of contents) hash.update(filename).update(bytes)
    release = hash.digest('hex').slice(0, 16)
    const expected = `// Generated by npm run build\nconst release=${JSON.stringify(release)}\nconst assets=${JSON.stringify(assets)}\n${worker}`
    try {
      if (!Buffer.from(expected).equals(read(releaseWorker))) {
        fail(`Offline: sw.js is stale for release ${release}. Run npm run build.`)
      }
    } catch {
      fail('Offline: sw.js is missing or unreadable. Run npm run build.')
    }
  }
  return `Offline: ${contents.size} assets, ${size(total)} total, including ${size(paintingTotal)} painting (advisory budget ${size(paintingBudget)}), expected release ${release}`
}
