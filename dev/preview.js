(() => {
  const entry = document.currentScript
  if (!entry?.dataset.preview || location.protocol !== 'http:') return

  const launcher = entry.dataset.preview === 'launcher'
  const params = new URLSearchParams(location.search)
  const auto = params.get('auto') === '1'
  const sceneId = params.get('scene')
  const pilotProgressKey = sceneId === 'paint-nose' && location.pathname === '/dev/lab.html'
    ? 'dev:paint-nose:progress' : null
  const times = {}
  const issues = []
  const input = {mouse: 0, touch: 0, pen: 0, other: 0, keydown: 0}
  const errorTypes = new Set(['Error', 'TypeError', 'ReferenceError', 'SyntaxError', 'RangeError', 'DOMException'])
  const sources = new Set(['app.js', 'music.js', 'audio.js', 'lessons.js', 'icons.js', 'scenes.mjs', 'preview.js',
    'lab.mjs', 'brush.mjs', 'pilot.mjs', 'nose.mjs'])
  let tools
  let activeScene
  let lastInput = null
  let isolationError
  window.__previewReady = false

  function scratchStorage(persistent, permittedKey) {
    const values = new Map()
    const keys = () => {
      const result = [...values.keys()]
      if (persistent && persistent.getItem(permittedKey) !== null) result.push(permittedKey)
      return result
    }
    const methods = Object.create(null)
    Object.assign(methods, {
      clear() {
        values.clear()
        persistent?.removeItem(permittedKey)
      },
      getItem(key) {
        key = String(key)
        return key === permittedKey ? persistent.getItem(key) : values.get(key) ?? null
      },
      key: index => keys()[index] ?? null,
      removeItem(key) {
        key = String(key)
        if (key === permittedKey) persistent.removeItem(key)
        else values.delete(key)
      },
      setItem(key, value) {
        key = String(key)
        if (key === permittedKey) persistent.setItem(key, String(value))
        else values.set(key, String(value))
      },
    })
    return new Proxy(methods, {
      get(target, key) {
        if (key === 'length') return keys().length
        return key in target ? target[key] : typeof key === 'string' ? target.getItem(key) ?? undefined : undefined
      },
      set(target, key, value) {
        if (typeof key === 'string' && key !== 'length' && !(key in target)) target.setItem(key, value)
        return true
      },
      deleteProperty(target, key) {
        if (key in target) return false
        if (typeof key === 'string') target.removeItem(key)
        return true
      },
      ownKeys: keys,
      getOwnPropertyDescriptor(target, key) {
        const value = typeof key === 'string' ? target.getItem(key) : null
        return value !== null ? {value, enumerable: true, configurable: true, writable: true} : undefined
      },
    })
  }

  function scratchDatabase() {
    const native = window.indexedDB
    if (!native) return
    const nonce = Array.from(crypto.getRandomValues(new Uint32Array(4)), value => value.toString(16).padStart(8, '0')).join('')
    const prefix = 'learn-everything-preview-' + nonce + ':'
    const names = new Set()
    const connections = new Set()
    let leaving = false
    const cleanup = () => {
      leaving = true
      for (const connection of connections) connection.close()
      for (const name of names) native.deleteDatabase(name)
    }
    addEventListener('pagehide', cleanup)
    addEventListener('pageshow', event => {
      if (event.persisted) location.reload()
    })
    return {
      open(name, ...version) {
        const scoped = prefix + name
        names.add(scoped)
        const request = native.open(scoped, ...version)
        request.addEventListener('success', () => {
          connections.add(request.result)
          if (leaving) cleanup()
        })
        return request
      },
      deleteDatabase: name => native.deleteDatabase(prefix + name),
      cmp: native.cmp.bind(native),
      databases: async () => {
        if (!native.databases) return []
        const list = await native.databases()
        return list.filter(db => db.name?.startsWith(prefix))
          .map(db => ({...db, name: db.name.slice(prefix.length)}))
      },
    }
  }

  if (!launcher) {
    try {
      Object.defineProperties(window, {
        localStorage: {value: pilotProgressKey
          ? scratchStorage(window.localStorage, pilotProgressKey) : scratchStorage()},
        sessionStorage: {value: scratchStorage()},
        indexedDB: {value: scratchDatabase()},
      })
      if (navigator.serviceWorker?.controller) {
        throw new Error('This origin is controlled by a service worker. Open the preview on a different port.')
      }
    } catch (error) {
      isolationError = error
    }
  }

  const noteTime = name => { times[name] = Math.round(performance.now()) }

  function noteIssue(kind, error, event) {
    const type = errorTypes.has(error?.name) ? error.name : 'Error'
    let source
    try {
      const url = new URL(event?.filename || event?.target?.src)
      const file = url.pathname.split('/').pop()
      if (url.origin === location.origin && sources.has(file)) source = file
    } catch { /* No safe source available. */ }
    issues.push({
      kind, type,
      ...(source ? {source, line: event.lineno || undefined, column: event.colno || undefined} : {}),
      timeMs: Math.round(performance.now()),
    })
    if (issues.length > 12) issues.shift()
    tools?.update()
  }

  window.addEventListener('error', event => {
    if (event instanceof ErrorEvent) noteIssue('script', event.error, event)
    else if (event.target instanceof HTMLScriptElement || event.target instanceof HTMLImageElement ||
      event.target instanceof HTMLLinkElement) noteIssue('resource', null, event)
  }, true)
  window.addEventListener('unhandledrejection', event => noteIssue('unhandled rejection', event.reason))

  function sceneURL(id, path = '/') {
    const query = new URLSearchParams()
    if (id) query.set('scene', id)
    if (auto) query.set('auto', '1')
    const search = query.toString()
    return search ? path + '?' + search : path
  }

  function sceneLink(scene) {
    const link = document.createElement('a')
    link.className = 'scene-link'
    link.href = sceneURL(scene.id, scene.path)
    const text = document.createElement('span')
    text.textContent = scene.label
    const arrow = document.createElement('span')
    arrow.className = 'scene-arrow'
    arrow.setAttribute('aria-hidden', 'true')
    arrow.textContent = '›'
    link.append(text, arrow)
    return link
  }

  const appLabels = {
    hub: 'Hub',
    draw: 'Figure drawing',
    music: 'Music production',
  }

  function renderLauncher(scenes) {
    const mark = document.querySelector('.app-mark')
    mark.src = '/icon-192.png'
    mark.hidden = false
    const autoRefresh = document.querySelector('#auto-refresh')
    autoRefresh.checked = auto
    autoRefresh.closest('label').hidden = false
    autoRefresh.addEventListener('change', () => {
      location.href = autoRefresh.checked ? '/?auto=1' : '/'
    })
    const status = document.querySelector('#launcher-status')
    status.hidden = !sceneId && sceneId !== ''
    status.textContent = 'Scene unavailable. Choose a scene below.'
    const sceneList = document.querySelector('#scene-list')
    const groups = new Map()
    for (const scene of scenes) {
      const theme = scene.app
      if (!groups.has(theme)) {
        const group = document.createElement('section')
        group.className = 'scene-group'
        if (Object.hasOwn(appLabels, theme)) group.classList.add('scene-group-' + theme)
        const heading = document.createElement('h2')
        heading.textContent = scene.appLabel || appLabels[theme] || theme
        group.append(heading)
        groups.set(theme, group)
        sceneList.append(group)
      }
      groups.get(theme).append(sceneLink(scene))
    }
  }

  function diagnostics() {
    const visual = window.visualViewport
    const navigation = performance.getEntriesByType('navigation')[0]
    return {
      scene: activeScene?.id || null,
      app: launcher ? 'launcher' : activeScene?.app || 'direct',
      status: window.__previewError ? 'failed' : window.__previewReady ? 'ready' : 'loading',
      autoRefresh: auto,
      viewport: {
        width: innerWidth, height: innerHeight,
        visualWidth: visual ? Math.round(visual.width) : null,
        visualHeight: visual ? Math.round(visual.height) : null,
        zoom: visual?.scale ?? null,
        pixelRatio: devicePixelRatio,
      },
      input: {
        ...input, last: lastInput, maxTouchPoints: navigator.maxTouchPoints,
        coarsePointer: matchMedia('(any-pointer: coarse)').matches,
      },
      timingsMs: {
        response: navigation ? Math.round(navigation.responseStart) : null,
        ...times,
      },
      errors: issues.slice(),
    }
  }
  window.__previewDiagnostics = diagnostics

  function installTools() {
    const host = document.createElement('div')
    host.id = 'preview-tools'
    const mount = document.querySelector('[data-preview-tools]')
    if (mount) {
      host.style.position = 'static'
      host.style.display = 'block'
    } else if (location.pathname === '/draw.html') host.dataset.position = 'center'
    host.setAttribute('role', 'complementary')
    host.setAttribute('aria-label', 'Scene preview')
    const shadow = host.attachShadow({mode: 'open'})
    const labTheme = mount && location.pathname === '/dev/lab.html' ? `<style>
      :host {
        color-scheme: inherit;
        --canvas: var(--lab-preview-canvas);
        --paper: var(--lab-preview-paper);
        --ink: var(--lab-preview-ink);
        --muted: var(--lab-preview-muted);
        --rule: var(--lab-preview-rule);
        --accent: var(--lab-preview-accent);
        --soft-accent: var(--lab-preview-selected);
        --warning: var(--lab-preview-ink);
      }
      .diagnostics { box-shadow: none; }
    </style>` : ''
    shadow.innerHTML = `<link rel="stylesheet" href="/dev/style.css">
      ${mount ? `<style>
        :host {
          --canvas: var(--stage, #f5f3ee);
          --paper: var(--chrome, #fffefa);
          --ink: inherit;
          --muted: inherit;
          --rule: var(--edge, #d9dce2);
          --accent: inherit;
          --soft-accent: var(--selected, #e8edfc);
          --warning: var(--ink);
          color-scheme: inherit;
        }
        .diagnostics[open] { width: 100%; }
      </style>` : ''}
      ${labTheme}
      <details class="diagnostics">
        <summary>Preview tools<span class="issue-indicator" hidden></span></summary>
        <div class="diagnostics-body">
          <strong id="diagnostic-title">Preview</strong>
          <div id="diagnostic-status" role="status"></div>
          <div class="diagnostic-actions">
            <a class="diagnostic-link" id="launcher-link">All scenes</a>
            <button type="button" id="copy-diagnostics">Copy diagnostics</button>
          </div>
          <p id="copy-status" role="status" hidden></p>
          <textarea id="diagnostic-text" readonly aria-label="Diagnostics to copy" hidden></textarea>
          <pre id="diagnostic-details"></pre>
        </div>
      </details>`
    const container = mount || document.body
    container.append(host)
    const find = selector => shadow.querySelector(selector)
    const details = find('details'), indicator = find('.issue-indicator')
    const title = find('#diagnostic-title'), status = find('#diagnostic-status')
    const view = find('#diagnostic-details'), manual = find('#diagnostic-text')
    const copyStatus = find('#copy-status')
    find('#launcher-link').href = sceneURL()
    find('#copy-diagnostics').onclick = async () => {
      copyStatus.hidden = false
      manual.value = JSON.stringify(diagnostics(), null, 2)
      try {
        await navigator.clipboard.writeText(manual.value)
        manual.hidden = true
      } catch {
        manual.hidden = false
        manual.focus()
        manual.select()
        manual.setSelectionRange(0, manual.value.length)
        let copied = false
        try { copied = document.execCommand('copy') } catch { /* Leave selected for native Copy. */ }
        manual.hidden = copied
      }
      copyStatus.textContent = manual.hidden ? 'Diagnostics copied.' : 'Use Copy on the selected text.'
    }
    const update = () => {
      const snapshot = diagnostics()
      const failed = snapshot.status === 'failed'
      title.textContent = activeScene?.label || 'App preview'
      status.textContent = failed ? 'Preview failed. Details are in the browser console.' :
        snapshot.status === 'ready' ? (auto ? 'Ready · Auto-refresh on' : 'Ready') : 'Opening scene…'
      indicator.hidden = !snapshot.errors.length
      indicator.textContent = snapshot.errors.length === 1 ? '1 error' : snapshot.errors.length + ' errors'
      if (failed) details.open = true
      if (details.open) view.textContent = JSON.stringify(snapshot, null, 2)
    }
    details.addEventListener('toggle', update)
    const countInput = (event, kind) => {
      if (event.composedPath().includes(host)) return
      input[kind]++
      lastInput = kind
      if (details.open) update()
    }
    addEventListener('pointerdown', event => {
      const type = ['mouse', 'touch', 'pen'].includes(event.pointerType) ? event.pointerType : 'other'
      countInput(event, type)
    }, {capture: true, passive: true})
    addEventListener('keydown', event => countInput(event, 'keydown'), true)
    addEventListener('resize', update)
    window.visualViewport?.addEventListener('resize', update)
    return {update}
  }

  async function loadApp() {
    for (const placeholder of document.querySelectorAll('script[type="application/x-preview-app"]')) {
      const script = document.createElement('script')
      if (!placeholder.dataset.src) {
        script.textContent = placeholder.textContent
        placeholder.replaceWith(script)
        continue
      }
      await new Promise((resolve, reject) => {
        script.src = placeholder.dataset.src
        if (placeholder.dataset.type) script.type = placeholder.dataset.type
        script.onload = resolve
        script.onerror = () => reject(new Error('Unable to load ' + placeholder.dataset.src))
        placeholder.replaceWith(script)
      })
    }
    if (location.pathname === '/index.html') {
      window.dispatchEvent(new Event('pageshow'))
    } else if (location.pathname === '/draw.html') {
      await new Promise((resolve, reject) => {
        const home = document.querySelector('#home')
        if (home.querySelector('.hero')) return resolve()
        const observer = new MutationObserver(() => {
          if (!home.querySelector('.hero')) return
          clearTimeout(timeout)
          observer.disconnect()
          resolve()
        })
        const timeout = setTimeout(() => {
          observer.disconnect()
          reject(new Error('Timed out waiting for the drawing course'))
        }, 5000)
        observer.observe(home, {childList: true, subtree: true})
      })
    }
  }

  function startAutoRefresh() {
    if (!auto) return
    setInterval(async () => {
      if (document.hidden) return
      try {
        const response = await fetch('/dev/revision')
        if (response.ok && await response.text() !== entry.dataset.revision) location.reload()
      } catch { /* Resume polling when the server comes back. */ }
    }, 1000)
  }

  document.addEventListener('DOMContentLoaded', async () => {
    noteTime('domReady')
    if (!launcher) tools = installTools()
    startAutoRefresh()
    try {
      if (isolationError) throw isolationError
      const {scenes} = await import('/dev/scenes.mjs')
      noteTime('catalogLoaded')
      if (launcher) {
        renderLauncher(scenes)
      } else {
        activeScene = scenes.find(scene => sceneId === null
          ? scene.default && scene.path === location.pathname
          : scene.id === sceneId)
        if (sceneId !== null && activeScene?.path !== location.pathname) throw new Error('Scene unavailable')
        tools.update()
        await activeScene?.seed?.(window)
        await loadApp()
        noteTime('appLoaded')
        if (issues.some(issue => issue.kind === 'script' || issue.kind === 'unhandled rejection')) {
          throw new Error('App initialization failed')
        }
        await activeScene?.setup?.(window)
        noteTime('sceneApplied')
      }
      window.__previewReady = true
      noteTime('ready')
    } catch (error) {
      window.__previewError = String(error?.message || error)
      console.error('Preview setup failed:', error)
      noteIssue('setup', error)
      if (launcher) document.querySelector('#launcher-status').textContent = 'Could not open the scene catalog. Check the preview server and refresh.'
    }
    tools?.update()
  }, {once: true})
})()
