import {randomUUID} from 'node:crypto'
import {watch} from 'node:fs'
import {readFile, stat} from 'node:fs/promises'
import {createServer} from 'node:http'
import {networkInterfaces} from 'node:os'
import {assets, paintingAssets} from '../assets.mjs'

const root = new URL('../', import.meta.url)
const dev = new URL('./', import.meta.url)
const scenesFile = new URL('scenes.mjs', dev)
const files = new Map(assets.map(file => ['/' + file, new URL(file, root)]))
const devFiles = ['index.html', 'preview.js', 'scenes.mjs', 'style.css', 'lab.html']
for (const file of devFiles) files.set('/dev/' + file, new URL(file, dev))
files.set('/', files.get('/dev/index.html'))
const apps = new Set(assets.filter(file => file.endsWith('.html')).map(file => '/' + file))
apps.add('/dev/lab.html')
const types = {
  html: 'text/html; charset=utf-8',
  css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  png: 'image/png',
  webp: 'image/webp',
  webmanifest: 'application/manifest+json',
}

const instance = randomUUID()
let revision = 0
let catalog
let catalogRevision
const version = () => instance + '-' + revision

async function getScenes() {
  const info = await stat(scenesFile)
  const modified = info.mtimeMs + '-' + info.size
  if (catalogRevision !== modified) {
    const {scenes} = await import(scenesFile.href + '?v=' + modified)
    const entries = new Map()
    for (const scene of scenes) {
      if (typeof scene.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(scene.id) ||
          typeof scene.app !== 'string' || typeof scene.label !== 'string' ||
          !apps.has(scene.path) || entries.has(scene.id)) {
        throw new Error('Invalid scene definition')
      }
      entries.set(scene.id, scene)
    }
    catalog = entries
    catalogRevision = modified
  }
  return catalog
}

function previewHTML(html, launcher) {
  const entry = '<script src="/dev/preview.js" data-preview="' + (launcher ? 'launcher' : 'app') +
    '" data-revision="' + version() + '"></script>'
  if (launcher) {
    return html.replace('<!-- preview entry -->',
      '<link rel="icon" href="/icon-192.png"><link rel="stylesheet" href="/dev/style.css">' + entry)
  }
  return html
    .replace(/<link\s+rel="manifest"[^>]*>/g, '')
    .replace(/<script defer src="shell\.js"><\/script>/g, '')
    .replace(/<script defer src="([^"]+)"><\/script>/g, '<script type="application/x-preview-app" data-src="$1"></script>')
    .replace(/<script type="module" src="([^"]+)"><\/script>/g, '<script type="application/x-preview-app" data-type="module" data-src="$1"></script>')
    .replace(/<script>/g, '<script type="application/x-preview-app">')
    .replace('Preparing offline copy…', 'Preview session')
    .replace(/<head>/i, '<head>' + entry)
}

function reply(request, response, status, body, type = 'text/plain; charset=utf-8') {
  response.writeHead(status, {
    'Content-Type': type,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "worker-src 'none'; object-src 'none'; base-uri 'self'",
  })
  response.end(request.method === 'HEAD' ? undefined : body)
}

const server = createServer(async (request, response) => {
  try {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.setHeader('Allow', 'GET, HEAD')
      return reply(request, response, 405, 'Method not allowed')
    }
    if (!request.url.startsWith('/') || request.url.startsWith('//')) {
      return reply(request, response, 400, 'Invalid path')
    }
    const url = new URL(request.url, 'http://preview.invalid')
    const path = url.pathname
    if (path === '/dev/revision') return reply(request, response, 200, version())
    const file = files.get(path)
    if (!file) return reply(request, response, 404, 'Not found')
    const launcher = path === '/' || path === '/dev/index.html'
    const app = apps.has(path)
    const sceneId = url.searchParams.get('scene')
    if ((launcher || app) && sceneId !== null) {
      let scene
      try {
        scene = (await getScenes()).get(sceneId)
      } catch (error) {
        console.error('Could not load scenes:', error)
        return reply(request, response, 500, 'Could not load the scene catalog. Check dev/scenes.mjs.')
      }
      if (scene ? path !== scene.path : !launcher) {
        response.setHeader('Location', (scene?.path || '/') + url.search)
        return reply(request, response, 302, '')
      }
    }

    const isHTML = launcher || app
    const extension = file.pathname.split('.').pop()
    const data = await readFile(file, isHTML || path === '/app.js' ? 'utf8' : undefined)
    const body = isHTML ? previewHTML(data, launcher) : path === '/app.js'
      ? data.replace(/^prepareOffline\(\)$/m, "showOffline('Preview session')")
      : data
    reply(request, response, 200, body, types[extension])
  } catch (error) {
    console.error('Preview request failed:', error)
    reply(request, response, 500, 'Preview request failed.')
  }
})

const watchedFiles = new Set(assets)
const watchedDevFiles = new Set([...devFiles, ...paintingAssets.map(file => file.slice('dev/'.length))])
watch(root, {persistent: false}, (_, file) => {
  if (watchedFiles.has(file)) revision++
})
watch(dev, {persistent: false}, (_, file) => {
  if (watchedDevFiles.has(file)) revision++
})

server.listen(Number(process.env.PORT || 4174), '0.0.0.0', () => {
  const {port} = server.address()
  console.log('Preview server listening on port ' + port)
  console.log('This computer  http://127.0.0.1:' + port + '/')
  for (const address of Object.values(networkInterfaces()).flat()) {
    if (address?.family === 'IPv4' && !address.internal) {
      console.log('Local network  http://' + address.address + ':' + port + '/')
    }
  }
})
