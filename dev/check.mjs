import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {watch} from 'node:fs'
import {mkdir, readFile, stat, writeFile} from 'node:fs/promises'
import {join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {chromium, expect as playwrightExpect} from '@playwright/test'
import {assets, paintingAssets} from '../assets.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const catalog = new URL('./scenes.mjs', import.meta.url)
const artifacts = resolve(root, process.env.PREVIEW_ARTIFACTS_DIR || '.dev-artifacts')
const viewport = {width: 1194, height: 834}
const expect = playwrightExpect.configure({timeout: 3500})
const usage = `Usage: node dev/check.mjs [app or scene ID ...] [options]

Apps: hub, draw, music, painting. No selection checks every scene.

  --list              List the scene IDs and labels.
  --snapshot          Save the starting view of each selected scene.
  --selector <css>    Limit the snapshot to one visible element per scene.
  --update-baseline   Save starting views as local baseline images.
  --compare           Compare starting views with the local baseline images.
  --watch             Rerun the selection when runtime or preview files change.
  --help              Show usage.

Screenshots, baselines and failure images go in .dev-artifacts/.`

function options(args, scenes) {
  let selector
  const selectorIndex = args.indexOf('--selector')
  if (selectorIndex !== -1) {
    selector = args[selectorIndex + 1]
    if (!selector || selector.startsWith('--')) throw new Error('--selector needs a CSS selector.')
    args.splice(selectorIndex, 2)
    if (!args.includes('--snapshot')) throw new Error('--selector requires --snapshot.')
  }
  const valid = new Set(['--list', '--snapshot', '--update-baseline', '--compare', '--watch', '--help'])
  const flags = new Set(args.filter(arg => arg.startsWith('-')))
  const unknown = [...flags].filter(flag => !valid.has(flag))
  if (unknown.length) throw new Error(`Unknown option: ${unknown.join(', ')}`)
  if (flags.has('--compare') && flags.has('--update-baseline')) {
    throw new Error('Choose either --compare or --update-baseline.')
  }
  if (flags.has('--watch') && flags.has('--update-baseline')) {
    throw new Error('Update baselines in a single run before watching.')
  }
  const selectors = args.filter(arg => !arg.startsWith('-'))
  const unmatched = selectors.filter(selector => !scenes.some(scene => selector === scene.app || selector === scene.id))
  if (unmatched.length) throw new Error(`Unknown app or scene: ${unmatched.join(', ')}. Use --list to see the available scene IDs.`)
  const selected = scenes.filter(scene => !selectors.length || selectors.includes(scene.app) || selectors.includes(scene.id))
  return {
    selected, selector, list: flags.has('--list'), help: flags.has('--help'), watch: flags.has('--watch'),
    snapshot: flags.has('--snapshot'), update: flags.has('--update-baseline'), compare: flags.has('--compare'),
  }
}

async function startPreview() {
  const server = spawn(process.execPath, ['dev/server.mjs'], {
    cwd: root, env: {...process.env, PORT: '0'}, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true,
  })
  const stopped = once(server, 'close').catch(() => {})
  let stdout = ''
  let stderr = ''
  server.stderr.setEncoding('utf8').on('data', chunk => { stderr += chunk })
  async function stop() {
    server.kill()
    await stopped
  }
  try {
    const port = await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Preview server did not report a port.')), 8000)
      server.once('error', reject)
      server.once('close', code => {
        clearTimeout(timeout)
        reject(new Error(`Preview server exited (${code}).`))
      })
      server.stdout.setEncoding('utf8').on('data', chunk => {
        stdout += chunk
        const match = /Preview server listening on port (\d+)/.exec(stdout)
        if (!match) return
        clearTimeout(timeout)
        resolve(Number(match[1]))
      })
    })
    return {url: `http://127.0.0.1:${port}/`, stop}
  } catch (error) {
    await stop()
    throw new Error([error.message, stderr.trim() || stdout.trim()].filter(Boolean).join('\n'), {cause: error})
  }
}

const capture = page => page.screenshot({animations: 'disabled', caret: 'hide', timeout: 5000})

async function saveImage(folder, filename, image) {
  await mkdir(join(artifacts, folder), {recursive: true})
  const file = join(artifacts, folder, filename)
  await writeFile(file, image)
  return file
}

async function checkScene(browser, url, scene, config) {
  const context = await browser.newContext({viewport, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block'})
  const page = await context.newPage()
  page.setDefaultTimeout(4000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  const filename = `${scene.id}.png`
  let image
  try {
    const response = await page.goto(`${url}?scene=${encodeURIComponent(scene.id)}`)
    expect(response?.ok(), 'scene returned a successful response').toBe(true)
    expect(new URL(page.url()).pathname, 'scene opened the real app').toBe(scene.path)
    await page.waitForFunction(() => window.__previewReady === true || window.__previewError, undefined, {timeout: 7000})
    const setupError = await page.evaluate(() => window.__previewError)
    if (setupError) throw new Error(setupError)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'horizontal page overflow').toBeLessThanOrEqual(1)

    if (config.compare || config.update || (config.snapshot && !config.selector)) image = await capture(page)
    if (config.snapshot) {
      const area = config.selector ? await capture(page.locator(config.selector)) : image
      console.log(`  Snapshot ${await saveImage('screenshots', filename, area)}`)
    }
    if (config.compare) {
      const baseline = await readFile(join(artifacts, 'baseline', filename)).catch(error => {
        if (error.code !== 'ENOENT') throw error
        throw new Error(`Missing baseline for ${scene.id}. Run this scene with --update-baseline first.`)
      })
      if (!image.equals(baseline)) {
        const current = await saveImage('screenshots', filename, image)
        throw new Error(`Screenshot differs from baseline. Current image: ${current}`)
      }
    }
    await scene.check?.(page, expect)
    expect(errors, 'page and console errors').toEqual([])
    if (config.update) console.log(`  Baseline ${await saveImage('baseline', filename, image)}`)
    console.log(`PASS ${scene.id}`)
    return true
  } catch (error) {
    console.error(`FAIL ${scene.id}\n${error.message}`)
    if (errors.length) console.error(`  App errors: ${errors.join(' | ')}`)
    try {
      console.error(`  Failure image ${await saveImage('failures', filename, await capture(page))}`)
    } catch (captureError) {
      console.error(`  Could not capture failure image: ${captureError.message}`)
    }
    return false
  } finally {
    await context.close()
  }
}

async function runChecks(config, signal) {
  const preview = await startPreview()
  let browser
  try {
    // Match the project's regular Playwright checks while permitting bundled Chromium.
    browser = await chromium.launch(process.env.PREVIEW_CHROMIUM === 'bundled' ? {} : {channel: 'chrome'})
    let passed = 0
    for (const scene of config.selected) {
      if (signal?.aborted) return
      if (await checkScene(browser, preview.url, scene, config)) passed++
    }
    console.log(`${passed}/${config.selected.length} scenes passed`)
    process.exitCode = Number(passed !== config.selected.length)
  } finally {
    try { await browser?.close() } finally { await preview.stop() }
  }
}

async function watchChecks(readOptions) {
  const runtime = new Set([...assets.filter(file => !file.startsWith('dev/')), 'assets.mjs'])
  const preview = new Set(['scenes.mjs', 'server.mjs', 'index.html', 'preview.js', 'style.css',
    'lab.html', 'pilot-test.mjs', ...paintingAssets.map(file => file.slice('dev/'.length))])
  const controller = new AbortController()
  const watchers = []
  let timer, running = null, pending = true

  const stop = () => controller.abort()
  async function runPending() {
    if (running || timer || !pending || controller.signal.aborted) return
    pending = false
    running = (async () => {
      try {
        await runChecks(await readOptions(), controller.signal)
      } catch (error) {
        console.error(error.message)
        process.exitCode = 1
      }
    })()
    await running
    running = null
    void runPending()
  }

  function watchFiles(directory, names) {
    const watcher = watch(directory, (_, file) => {
      if (file && !names.has(file)) return
      pending = true
      clearTimeout(timer)
      timer = setTimeout(() => {
        timer = undefined
        void runPending()
      }, 250)
    })
    watchers.push(watcher)
    watcher.on('error', error => {
      console.error(error.message)
      process.exitCode = 1
      stop()
    })
  }

  process.once('SIGINT', stop)
  process.once('SIGTERM', stop)
  try {
    watchFiles(root, runtime)
    watchFiles(join(root, 'dev'), preview)
    console.log('Watching for runtime and preview changes. Press Ctrl+C to stop.')
    void runPending()
    await once(controller.signal, 'abort')
    await running
  } finally {
    clearTimeout(timer)
    for (const watcher of watchers) watcher.close()
    process.off('SIGINT', stop)
    process.off('SIGTERM', stop)
  }
}

async function main() {
  async function readOptions() {
    const file = await stat(catalog)
    const {scenes} = await import(`${catalog.href}?modified=${file.mtimeMs}-${file.size}`)
    return options(process.argv.slice(2), scenes)
  }
  const config = await readOptions()
  if (config.help) return console.log(usage)
  if (config.list) {
    for (const scene of config.selected) console.log(`${scene.id.padEnd(15)} ${scene.label}`)
    return
  }
  if (config.watch) await watchChecks(readOptions)
  else await runChecks(config)
}

main().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
