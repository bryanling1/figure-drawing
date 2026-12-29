import {createBrush} from './brush.mjs'

const byId = id => document.getElementById(id)
const canvas = byId('paint-canvas')
const surface = byId('paint-surface')
const stage = byId('paint-stage')
const width = canvas.width
const height = canvas.height
const context = canvas.getContext('2d', {willReadFrequently: true})
const undo = byId('undo')
const redo = byId('redo')
const reset = byId('reset')
const fit = byId('fit')
const rotation = byId('rotation')
const theme = byId('theme')
const fullscreen = byId('fullscreen')
const fullscreenHelp = byId('fullscreen-help')
const zoom = byId('zoom')
const guide = byId('guide')
const guideToggle = byId('guide-toggle')
const swap = byId('swap')
const eyedropper = byId('eyedropper')
const customColor = byId('custom-color')
const toast = byId('preset-toast')
const workspace = document.querySelector('.workspace')
const studio = document.querySelector('.studio')
const rail = document.querySelector('.rail')
const palette = rail.querySelector('.palette')
const tools = [...document.querySelectorAll('[data-tool]')]
const sizes = [...document.querySelectorAll('[data-size]')]
const actions = [...document.querySelectorAll('[data-action]')]
const productionPainting = document.documentElement.dataset.painting === 'course'
const isPilot = productionPainting || new URLSearchParams(location.search).get('scene') === 'paint-nose'
const diameters = {
  pen: {small: 12, medium: 26, large: 52},
  soft: {small: 40, medium: 86, large: 144},
  blend: {small: 30, medium: 66, large: 114},
  erase: {small: 24, medium: 52, large: 96},
}

if (!isPilot) {
  context.save()
  context.beginPath()
  context.roundRect(248, 204, 464, 232, 18)
  context.clip()
  context.fillStyle = '#eba58b'
  context.fillRect(248, 204, 232, 232)
  context.fillStyle = '#986f89'
  context.fillRect(480, 204, 232, 232)
  context.restore()
}

const brush = createBrush(canvas, ({canUndo, canRedo, dirty}) => {
  undo.disabled = !canUndo
  redo.disabled = !canRedo
  reset.disabled = !dirty
}, {surface, background: () => getComputedStyle(stage).getPropertyValue('--stage').trim()})

const preset = {tool: 'blend', size: 'medium', color: '#eba58b', diameter: undefined, strength: undefined,
  pickedColor: null, usingSample: false, picking: false}
let toastTimer

function syncPresets() {
  for (const button of tools) button.setAttribute('aria-pressed', button.dataset.tool === preset.tool)
  for (const button of sizes) button.setAttribute('aria-pressed', button.dataset.size === preset.size)
  for (const button of palette.querySelectorAll('[data-color]')) {
    button.setAttribute('aria-pressed', !preset.usingSample && button.dataset.color === preset.color)
  }
  for (const button of actions) {
    button.setAttribute('aria-pressed', preset.tool === 'blend' && button.dataset.action === preset.size)
  }
  eyedropper.setAttribute('aria-pressed', preset.picking)
  customColor.hidden = !preset.pickedColor
  customColor.setAttribute('aria-pressed', preset.usingSample)
  if (preset.pickedColor) customColor.style.setProperty('--color', preset.pickedColor)
  stage.dataset.picking = preset.picking
}

function announcePreset(label, property, value) {
  clearTimeout(toastTimer)
  if (property) {
    const footprint = document.createElement('span')
    footprint.setAttribute('aria-hidden', 'true')
    footprint.style.setProperty(property, value)
    toast.replaceChildren(footprint, label)
  } else {
    toast.textContent = label
  }
  toastTimer = setTimeout(() => toast.replaceChildren(), 1850)
}

function activatePreset({tool = preset.tool, size = preset.size, color = preset.color, diameter, strength,
  usingSample = false},
  {announce = true} = {}) {
  endStroke()
  Object.assign(preset, {tool, size, color, diameter, strength, usingSample, picking: false})
  syncPresets()
  if (!announce) {
    clearTimeout(toastTimer)
    toast.replaceChildren()
    return
  }
  const label = tools.find(button => button.dataset.tool === tool).getAttribute('aria-label')
  const pixels = diameter ?? diameters[tool][size]
  announcePreset(`${label} · ${size}`, '--preview-size', `${Math.max(7, Math.min(25, pixels * .3))}px`)
}

function selectBrush(tool, size) {
  activatePreset({tool, size, usingSample: preset.usingSample})
}

function selectColor(color, label, usingSample = false) {
  endStroke()
  Object.assign(preset, {color, usingSample, picking: false})
  syncPresets()
  announcePreset(label, '--preview-fill', color)
}

for (const button of tools) button.addEventListener('click', () => selectBrush(button.dataset.tool, preset.size))
for (const button of sizes) button.addEventListener('click', () => selectBrush(preset.tool, button.dataset.size))
for (const button of actions) button.addEventListener('click', () => selectBrush('blend', button.dataset.action))
palette.addEventListener('click', event => {
  const button = event.target.closest('[data-color]')
  if (button) selectColor(button.dataset.color, button.getAttribute('aria-label'))
})

eyedropper.addEventListener('click', () => {
  endStroke()
  preset.picking = !preset.picking
  syncPresets()
  announcePreset(preset.picking ? 'Eyedropper · tap a color' : 'Eyedropper off')
})
customColor.addEventListener('click', () => selectColor(preset.pickedColor, 'Sampled color', true))

for (const [button, action] of [[undo, brush.undo], [redo, brush.redo], [reset, brush.reset]]) {
  button.addEventListener('click', () => {
    endStroke()
    action()
  })
}

guideToggle.addEventListener('click', () => {
  guide.hidden = !guide.hidden
  guideToggle.setAttribute('aria-expanded', !guide.hidden)
})
swap.addEventListener('click', () => {
  settleViewInput()
  const swapped = workspace.dataset.swapped !== 'true'
  if (swapped) {
    workspace.prepend(rail)
    workspace.insertBefore(studio, guide)
  } else {
    workspace.append(studio, rail)
  }
  workspace.dataset.swapped = swapped
  swap.setAttribute('aria-pressed', swapped)
})

theme.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark'
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  if (productionPainting) document.querySelector('meta[name="theme-color"]').content = dark ? '#222222' : '#fafafa'
  theme.setAttribute('aria-pressed', dark)
})

function isFullscreen() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement || document.webkitIsFullScreen)
}

function syncFullscreen() {
  const active = isFullscreen()
  const label = active ? 'Exit full screen' : 'Enter full screen'
  fullscreen.dataset.active = active
  fullscreen.title = label
  fullscreen.setAttribute('aria-label', label)
  fullscreen.children[0].toggleAttribute('hidden', active)
  fullscreen.children[1].toggleAttribute('hidden', !active)
}

function showFullscreenHelp() {
  if (fullscreenHelp.open) return
  const active = isFullscreen()
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches
  const ipad = /iPad/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  let copy = 'Your browser could not enter full screen.'
  if (active) copy = 'Use your browser’s full-screen exit control to return to the window.'
  else if (standalone) copy = 'The lab is already open without the browser toolbar.'
  else if (ipad) copy = 'In Safari on iPad, open the Page Menu and choose Hide Toolbar for more painting space.'
  byId('fullscreen-help-title').textContent = active ? 'Couldn’t exit full screen' : 'Full screen unavailable'
  byId('fullscreen-help-copy').textContent = copy
  fullscreenHelp.showModal()
}

for (const event of ['fullscreenchange', 'webkitfullscreenchange']) {
  document.addEventListener(event, syncFullscreen)
}
for (const event of ['fullscreenerror', 'webkitfullscreenerror']) {
  document.addEventListener(event, showFullscreenHelp)
}

fullscreen.addEventListener('click', async () => {
  const active = isFullscreen()
  const root = document.documentElement
  const request = (document.fullscreenEnabled !== false && root.requestFullscreen) ||
    (document.webkitFullscreenEnabled !== false && (root.webkitRequestFullscreen || root.webkitRequestFullScreen))
  const legacyExit = document.webkitExitFullscreen || document.webkitCancelFullScreen
  const exit = (document.fullscreenElement && document.exitFullscreen) || legacyExit || document.exitFullscreen
  const operation = active ? exit : request
  if (!operation) {
    showFullscreenHelp()
    return
  }
  settleViewInput()
  try {
    await operation.call(active ? document : root)
  } catch {
    showFullscreenHelp()
  }
  syncFullscreen()
})
syncFullscreen()

const view = {x: 0, y: 0, zoom: 1, angle: 0, unlocked: false, fitScale: 1}

function resizeView() {
  const {clientWidth, clientHeight} = stage
  if (!clientWidth || !clientHeight) return
  settleViewInput()
  const side = Math.min(28, clientWidth * .045)
  const vertical = Math.min(66, clientHeight * .15)
  view.fitScale = Math.min((clientWidth - 2 * side) / width, (clientHeight - 2 * vertical) / height)
  drawView()
}

function drawView() {
  const scale = view.fitScale * view.zoom
  surface.style.transform = `translate(calc(-50% + ${view.x}px), calc(-50% + ${view.y}px)) rotate(${view.angle}rad) scale(${scale})`
  const percent = Math.round(view.zoom * 100) + '%'
  if (zoom.textContent !== percent) zoom.textContent = percent
}

function fitCanvas() {
  settleViewInput()
  Object.assign(view, {x: 0, y: 0, zoom: 1, angle: 0})
  drawView()
}
fit.addEventListener('click', fitCanvas)

rotation.addEventListener('click', () => {
  view.unlocked = !view.unlocked
  gesture = null
  rotation.setAttribute('aria-pressed', view.unlocked)
  rotation.title = view.unlocked ? 'Lock rotation' : 'Unlock rotation'
})

function localPoint(event, box = stage.getBoundingClientRect()) {
  return {x: event.clientX - box.left - box.width / 2, y: event.clientY - box.top - box.height / 2}
}

function transform(x, y, angle, scale) {
  const cosine = Math.cos(angle) * scale
  const sine = Math.sin(angle) * scale
  return {x: cosine * x - sine * y, y: sine * x + cosine * y}
}

function documentPoint(point) {
  const untransformed = transform(point.x - view.x, point.y - view.y, -view.angle, 1 / (view.fitScale * view.zoom))
  return {x: untransformed.x + width / 2, y: untransformed.y + height / 2}
}

const touches = new Map()
let nativeTouch = false
let gesture
let stroke
let penContact = null

function capture(event) {
  // Pointer capture requires an active platform pointer. Scripted events lack one.
  try { stage.setPointerCapture(event.pointerId) } catch {}
}

function touchGeometry() {
  const [first, second] = touches.values()
  const dx = second.x - first.x
  const dy = second.y - first.y
  return {
    center: {x: (first.x + second.x) / 2, y: (first.y + second.y) / 2},
    distance: Math.max(12, Math.hypot(dx, dy)),
    angle: Math.atan2(dy, dx),
  }
}

function updateGesture() {
  if (touches.size !== 2) {
    gesture = null
    return
  }

  const {center, distance, angle} = touchGeometry()
  if (!gesture) {
    gesture = {
      anchor: documentPoint(center),
      distance,
      zoom: view.zoom,
      angle,
    }
    return
  }

  view.zoom = Math.min(6, Math.max(.65, gesture.zoom * distance / gesture.distance))
  if (view.unlocked) {
    const delta = angle - gesture.angle
    view.angle += Math.atan2(Math.sin(delta), Math.cos(delta))
  }
  gesture.angle = angle
  const anchor = transform(gesture.anchor.x - width / 2, gesture.anchor.y - height / 2, view.angle, view.fitScale * view.zoom)
  view.x = center.x - anchor.x
  view.y = center.y - anchor.y
  drawView()
}

function clearTouches() {
  touches.clear()
  gesture = null
}

function endStroke() {
  if (!stroke) return
  stroke = null
  brush.end()
}

function settleViewInput() {
  endStroke()
  clearTouches()
}

function interruptInput() {
  settleViewInput()
  penContact = null
  nativeTouch = false
}

function pressure(event) {
  return stroke.type === 'mouse' ? .72 : event.pressure
}

stage.addEventListener('pointerdown', event => {
  const {pointerId, pointerType} = event
  event.preventDefault()
  if (pointerType === 'touch') {
    if (nativeTouch || penContact !== null || stroke) return
    touches.set(pointerId, localPoint(event))
    updateGesture()
    return
  }
  if (event.button !== 0 || (pointerType !== 'pen' && pointerType !== 'mouse')) return
  if (penContact !== null || (stroke && pointerType === 'mouse')) return
  if (pointerType === 'pen') {
    endStroke()
    penContact = pointerId
    clearTouches()
    capture(event)
  }
  const {x, y} = documentPoint(localPoint(event))
  if (preset.picking) {
    preset.pickedColor = brush.sample(x, y)
    selectColor(preset.pickedColor, 'Sampled color', true)
    return
  }
  if (pointerType === 'mouse') capture(event)
  clearTouches()
  stroke = {id: pointerId, type: pointerType}
  brush.begin(x, y, pressure(event), {
    tool: preset.tool,
    size: preset.diameter ?? diameters[preset.tool][preset.size],
    color: preset.color,
    strength: preset.strength,
  })
})

stage.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch') {
    if (!nativeTouch && touches.has(event.pointerId)) {
      touches.set(event.pointerId, localPoint(event))
      updateGesture()
    }
    return
  }
  if (stroke?.id !== event.pointerId) return
  const box = stage.getBoundingClientRect()
  const points = event.getCoalescedEvents?.()
  for (const point of points?.length ? points : [event]) {
    const {x, y} = documentPoint(localPoint(point, box))
    brush.move(x, y, pressure(point))
  }
})

function release(event) {
  if (event.pointerType === 'touch') {
    if (!nativeTouch && touches.delete(event.pointerId)) updateGesture()
    return
  }
  if (event.pointerId === penContact) {
    penContact = null
    clearTouches()
  }
  if (event.pointerId === stroke?.id) endStroke()
}

for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  stage.addEventListener(name, release)
}

function handleTouch(event) {
  const fingers = Array.from(event.changedTouches).filter(touch => touch.touchType !== 'stylus')
  if (!fingers.length) return
  event.preventDefault()
  if (event.type === 'touchstart') {
    // Prefer one native snapshot when the browser provides both event families.
    if (!nativeTouch) clearTouches()
    nativeTouch = true
    if (penContact === null && !stroke) {
      for (const finger of fingers) touches.set(finger.identifier, localPoint(finger))
    }
  } else if (event.type === 'touchmove') {
    if (!nativeTouch) return
    for (const finger of fingers) {
      if (touches.has(finger.identifier)) touches.set(finger.identifier, localPoint(finger))
    }
  } else {
    if (!nativeTouch) return
    for (const finger of fingers) touches.delete(finger.identifier)
    if (!event.touches.length) nativeTouch = false
  }
  updateGesture()
}

for (const name of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) {
  stage.addEventListener(name, handleTouch, {passive: false})
}
for (const name of ['gesturestart', 'gesturechange', 'gestureend', 'contextmenu']) {
  stage.addEventListener(name, event => event.preventDefault(), {passive: false})
}
window.addEventListener('blur', interruptInput)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) interruptInput()
})
matchMedia('(orientation: portrait)').addEventListener('change', interruptInput)
new ResizeObserver(resizeView).observe(stage)

syncPresets()
resizeView()

async function mountPaintingPilot() {
  const documents = new Map()
  let current = null

  function createRaster() {
    const raster = document.createElement('canvas')
    raster.width = width
    raster.height = height
    return raster
  }

  async function imageContext(image) {
    const raster = createRaster()
    const pixels = raster.getContext('2d', {willReadFrequently: true})
    if (typeof image === 'string') {
      const element = new Image()
      element.src = image
      await element.decode()
      image = element
    }
    if (image) {
      pixels.imageSmoothingQuality = 'high'
      pixels.drawImage(image, 0, 0, width, height)
    }
    return pixels
  }

  async function loadSurface(documentKey, image, {preserveViewport = false, background} = {}) {
    let entry = documents.get(documentKey)
    if (!entry) {
      const source = await imageContext(image)
      entry = {state: brush.createDocument(source), background}
      documents.set(documentKey, entry)
    }
    settleViewInput()
    brush.switchDocument(entry.state)
    current = entry
    if (entry.background) stage.style.setProperty('--stage', entry.background)
    else stage.style.removeProperty('--stage')
    if (!preserveViewport) fitCanvas()
  }

  function discardSurfaces() {
    settleViewInput()
    brush.switchDocument(brush.createDocument(createRaster().getContext('2d', {willReadFrequently: true})))
    current = null
    documents.clear()
    stage.style.removeProperty('--stage')
    fitCanvas()
  }

  async function replaceSurface(image) {
    const replacement = await imageContext(image)
    settleViewInput()
    brush.replace(replacement)
  }

  function captureSurface() {
    const raster = createRaster()
    const pixels = raster.getContext('2d')
    pixels.fillStyle = getComputedStyle(stage).getPropertyValue('--stage').trim()
    pixels.fillRect(0, 0, width, height)
    pixels.drawImage(canvas, 0, 0)
    return raster
  }

  function setPalette(items) {
    palette.replaceChildren(...items.map(({color, label}) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.dataset.color = color
      button.title = label
      button.setAttribute('aria-label', label)
      const swatch = document.createElement('span')
      swatch.className = 'color-dot'
      swatch.style.setProperty('--color', color)
      button.append(swatch)
      return button
    }))
    syncPresets()
  }

  const styleReady = productionPainting ? undefined : new Promise((resolve, reject) => {
    const stylesheet = document.createElement('link')
    stylesheet.rel = 'stylesheet'
    stylesheet.href = new URL('./pilot.css', import.meta.url).href
    stylesheet.onload = resolve
    stylesheet.onerror = () => reject(new Error('Could not load the painting lesson styles.'))
    document.head.append(stylesheet)
  })
  const [{mountPilot}] = await Promise.all([import('./pilot.mjs'), styleReady])
  await mountPilot({
    loadSurface, discardSurfaces, replaceSurface, captureSurface, activatePreset, setPalette, fitCanvas,
    getPreset: () => ({...preset}),
    getDirty: () => Boolean(current?.state.working.size),
    hasPainted: () => [...documents.values()].some(({state}) => state.painted),
    resetSurface: () => {
      settleViewInput()
      brush.reset()
    },
  }, productionPainting ? undefined : {progressKey: 'dev:paint-nose:progress'})
}

if (isPilot) await mountPaintingPilot()
stage.dataset.ready = 'true'
