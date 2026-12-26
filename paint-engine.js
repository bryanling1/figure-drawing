const TOOLS = [
  ['pen','Pen','PenTool'], ['brush','Brush','Paintbrush'], ['airbrush','Airbrush','SprayCan'],
  ['fill','Fill','PaintBucket'], ['gradient','Gradient','Blend'], ['blur','Blend edges','Droplets'],
  ['glow','Bloom','Sparkles'], ['eraser','Eraser','Eraser'], ['eyedropper','Eyedropper','Pipette'],
  ['lasso','Freehand selection','Lasso']
]
const MODES = {
  'source-over':'Normal', multiply:'Multiply', screen:'Screen', lighter:'Add (Glow)',
  overlay:'Overlay', 'soft-light':'Soft light', 'color-dodge':'Color dodge'
}
const DEFAULT_SIZE = {pen:8, brush:50, airbrush:100, glow:112, blur:64, eraser:38}
const COLOR_TOOLS = new Set(['pen', 'brush', 'airbrush', 'fill', 'gradient', 'glow'])
const PREF_KEY = 'learnEverything.paintTools.v1'
const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

function preferences() {
  try { return JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {} }
  catch { return {} }
}
function element(parent, tag, css, label) {
  const node = document.createElement(tag)
  if (css) node.className = css
  if (label) node.textContent = label
  parent.append(node)
  return node
}
function icon(node, name, label) {
  const library = globalThis.lucide
  if (name && library?.[name]) node.append(library.createElement(library[name], {'aria-hidden':'true'}))
  else node.textContent = label
}
function button(parent, label, name, action, css = '') {
  const node = element(parent, 'button', 'pnt-button ' + css)
  node.type = 'button'
  node.setAttribute('aria-label', label)
  node.title = label
  icon(node, name, label)
  node.addEventListener('click', action)
  return node
}
function rgba(hex, alpha) {
  const n = Number.parseInt(hex.slice(1), 16)
  return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + alpha + ')'
}
function polygon(ctx, points) {
  ctx.beginPath()
  ctx.moveTo(points[0].x, points[0].y)
  for (const point of points.slice(1)) ctx.lineTo(point.x, point.y)
  ctx.closePath()
}

export function createStudio(host, {
  base, target, mask, lines, seed, palette = [], tool = 'brush', color, blend = 'source-over', clip,
  requireColor = false, onChange = () => {}, draft = null
}) {
  const width = target.width, height = target.height
  if (typeof draft !== 'string' || !draft.startsWith('data:image/png;base64,')) draft = null
  const prefs = preferences()
  const root = element(host, 'div', 'pnt-studio')
  const chrome = element(root, 'div', 'pnt-chrome')
  const view = element(root, 'div', 'pnt-view')
  const board = element(view, 'div', 'pnt-board')
  const colorPrompt = element(view, 'div', 'pnt-color-prompt')
  colorPrompt.setAttribute('role', 'status')
  colorPrompt.setAttribute('aria-atomic', 'true')
  const bar = element(root, 'div', 'pnt-colors')
  const display = element(board, 'canvas', 'pnt-display')
  display.setAttribute('aria-label', 'Painting canvas')
  view.setAttribute('aria-label', 'Painting canvas')
  view.tabIndex = 0
  Object.assign(board.style, {width:width + 'px', height:height + 'px'})

  function layer(canvas = document.createElement('canvas'), read = false) {
    canvas.width = width
    canvas.height = height
    return canvas.getContext('2d', {willReadFrequently:read})
  }
  function pixels(source) {
    if (!source) return null
    const ctx = layer(undefined, true)
    ctx.drawImage(source, 0, 0)
    return ctx.getImageData(0, 0, width, height).data
  }
  const paper = layer(display), ink = layer(undefined, true), wet = layer(), preview = layer()
  const sample = layer(undefined, true), scratch = layer()
  const silhouette = pixels(mask), linePixels = pixels(lines), expected = pixels(target), initialPixels = pixels(seed)
  let activeTool = TOOLS.some(([id]) => id === tool) ? tool : 'brush'
  let activeColor = requireColor ? null : (color || palette[0] || '#293654').toLowerCase()
  let activeBlend = Object.hasOwn(MODES, blend) ? blend : 'source-over'
  let clipping = Boolean(mask) && (clip ?? !['glow', 'pen'].includes(activeTool))
  let visibleBase = true, visibleInk = true, visibleLines = true
  let reference = false, destroyed = false, loaded = !draft, frame = 0
  let selection = null, operation = null, lastPen = -Infinity
  const touches = new Map()
  let gesture = null, usedGesture = false
  const undoSteps = [], redoSteps = []
  let zoom = 1, panX = 0, panY = 0
  const sizes = {...DEFAULT_SIZE, ...prefs.sizes}
  let pressure = prefs.pressure !== false
  let fingerPaint = prefs.fingerPaint !== false
  let opacity = Number.isFinite(prefs.opacity) ? clamp(prefs.opacity, .01, 1) : 1
  let tolerance = Number.isFinite(prefs.tolerance) ? clamp(prefs.tolerance, 0, 140) : 38
  const listeners = new AbortController()

  function remember() {
    try { localStorage.setItem(PREF_KEY, JSON.stringify({sizes, pressure, fingerPaint, opacity, tolerance})) }
    catch { /* Painting works with local storage disabled. */ }
  }
  function size() {
    return clamp(Number(sizes[activeTool]) || DEFAULT_SIZE[activeTool] || 50, 1, 250)
  }
  function empty(ctx) { ctx.clearRect(0, 0, width, height) }
  function layout() {
    const fit = Math.min((view.clientWidth - 22) / width, (view.clientHeight - 22) / height)
    const scale = Math.max(.01, fit) * zoom
    const maxX = Math.max(0, (width * scale - view.clientWidth) / 2 + 12)
    const maxY = Math.max(0, (height * scale - view.clientHeight) / 2 + 12)
    panX = clamp(panX, -maxX, maxX)
    panY = clamp(panY, -maxY, maxY)
    board.style.transform = 'translate(calc(-50% + ' + panX + 'px),calc(-50% + ' + panY + 'px)) scale(' + scale + ')'
    fitButton.textContent = Math.round(zoom * 100) + '%'
  }
  function setZoom(next, x, y) {
    next = clamp(next, 1, 3)
    const ratio = next / zoom
    const rect = view.getBoundingClientRect()
    const anchorX = x === undefined ? 0 : x - rect.x - rect.width / 2
    const anchorY = y === undefined ? 0 : y - rect.y - rect.height / 2
    panX = anchorX + (panX - anchorX) * ratio
    panY = anchorY + (panY - anchorY) * ratio
    zoom = next
    layout()
  }
  function applyStroke(ctx) {
    const {kind, strength, clipped} = operation
    empty(scratch)
    scratch.drawImage(wet.canvas, 0, 0)
    if (mask && clipped) {
      scratch.globalCompositeOperation = 'destination-in'
      scratch.drawImage(mask, 0, 0)
      scratch.globalCompositeOperation = 'source-over'
    }
    ctx.save()
    if (selection) {
      polygon(ctx, selection)
      ctx.clip()
    }
    ctx.globalAlpha = strength
    ctx.globalCompositeOperation = kind === 'eraser' || kind === 'blur' ? 'destination-out' : 'source-over'
    ctx.drawImage(scratch.canvas, 0, 0)
    if (kind === 'blur') {
      ctx.globalCompositeOperation = 'lighter'
      ctx.drawImage(operation.blurPaint.canvas, 0, 0)
    }
    ctx.restore()
  }
  function render() {
    frame = 0
    empty(paper)
    if (visibleBase && base) paper.drawImage(base, 0, 0)
    if (visibleInk) {
      paper.save()
      paper.globalCompositeOperation = reference ? blend : activeBlend
      if (reference) paper.drawImage(target, 0, 0)
      else if (operation && operation.kind !== 'lasso') {
        empty(preview)
        preview.drawImage(ink.canvas, 0, 0)
        applyStroke(preview)
        paper.drawImage(preview.canvas, 0, 0)
      } else paper.drawImage(ink.canvas, 0, 0)
      paper.restore()
    }
    if (visibleLines && lines) paper.drawImage(lines, 0, 0)
    const outline = operation?.kind === 'lasso' ? operation.points : selection
    if (outline?.length > 2 && !reference) {
      paper.save()
      polygon(paper, outline)
      paper.strokeStyle = '#fff'
      paper.lineWidth = 2
      paper.stroke()
      paper.strokeStyle = '#293654'
      paper.lineWidth = 1.5
      paper.setLineDash([5, 5])
      paper.stroke()
      paper.restore()
    }
  }
  function repaint() {
    if (!destroyed && !frame) frame = requestAnimationFrame(render)
  }
  function updateHistoryButtons() {
    undoButton.disabled = !undoSteps.length || reference
    redoButton.disabled = !redoSteps.length || reference
  }
  function contentChanged() {
    updateHistoryButtons()
    repaint()
    onChange()
  }
  function saveStep() {
    undoSteps.push(ink.getImageData(0, 0, width, height))
    if (undoSteps.length > 12) undoSteps.shift()
    redoSteps.length = 0
  }
  function history(from, to) {
    if (reference || operation || !loaded || !from.length) return
    to.push(ink.getImageData(0, 0, width, height))
    ink.putImageData(from.pop(), 0, 0)
    contentChanged()
  }
  function clear() {
    if (reference || !loaded || operation) return
    saveStep()
    empty(ink)
    if (seed) ink.drawImage(seed, 0, 0)
    contentChanged()
  }
  function position(event) {
    const box = display.getBoundingClientRect()
    return {x:(event.clientX - box.left) * width / box.width, y:(event.clientY - box.top) * height / box.height,
      press:pressure && event.pointerType === 'pen' ? clamp(event.pressure || .35, .05, 1) : 1}
  }
  function atPixel(point) {
    const x = Math.floor(point.x), y = Math.floor(point.y)
    return x >= 0 && x < width && y >= 0 && y < height ? y * width + x : -1
  }
  function readPaint(includeLines = false) {
    empty(sample)
    if (base) sample.drawImage(base, 0, 0)
    sample.globalCompositeOperation = activeBlend
    sample.drawImage(ink.canvas, 0, 0)
    sample.globalCompositeOperation = 'source-over'
    if (includeLines && lines) sample.drawImage(lines, 0, 0)
    return sample.getImageData(0, 0, width, height).data
  }
  function fillAt(point) {
    const seedPixel = atPixel(point)
    if (seedPixel < 0 || (clipping && silhouette[seedPixel * 4 + 3] < 64) || linePixels?.[seedPixel * 4 + 3] >= 170) return false
    const read = readPaint(), seedIndex = seedPixel * 4
    const queue = new Int32Array(width * height)
    const visited = new Uint8Array(width * height)
    const out = wet.createImageData(width, height)
    const picked = Number.parseInt(activeColor.slice(1), 16)
    const red = picked >> 16, green = (picked >> 8) & 255, blue = picked & 255
    let start = 0, end = 0
    function enqueue(index) {
      if (visited[index]) return
      visited[index] = 1
      const j = index * 4
      if ((clipping && silhouette[j + 3] < 64) || linePixels?.[j + 3] >= 170) return
      const seedAlpha = read[seedIndex + 3], alpha = read[j + 3]
      if (Math.abs(seedAlpha - alpha) > tolerance) return
      if (Math.max(seedAlpha, alpha) > 20 && Math.max(
        Math.abs(read[j] - read[seedIndex]), Math.abs(read[j + 1] - read[seedIndex + 1]),
        Math.abs(read[j + 2] - read[seedIndex + 2])) > tolerance) return
      queue[end++] = index
      out.data[j] = red
      out.data[j + 1] = green
      out.data[j + 2] = blue
      out.data[j + 3] = 255
    }
    enqueue(seedPixel)
    while (start < end) {
      const index = queue[start++]
      if (index % width !== 0) enqueue(index - 1)
      if (index % width !== width - 1) enqueue(index + 1)
      if (index >= width) enqueue(index - width)
      if (index < width * (height - 1)) enqueue(index + width)
    }
    wet.putImageData(out, 0, 0)
    return end > 0
  }
  function dab(at) {
    const {kind, color:strokeColor, diameter} = operation
    const radius = Math.max(.55, diameter * (.23 + .77 * at.press) / 2)
    if (kind === 'glow' || kind === 'airbrush' || kind === 'blur') {
      const gradient = wet.createRadialGradient(at.x, at.y, 0, at.x, at.y, radius)
      const tint = kind === 'blur' ? '#ffffff' : strokeColor
      gradient.addColorStop(0, rgba(tint, kind === 'airbrush' ? .25 : .66))
      gradient.addColorStop(.22, rgba(tint, kind === 'airbrush' ? .21 : .4))
      gradient.addColorStop(.65, rgba(tint, .10))
      gradient.addColorStop(1, rgba(tint, 0))
      wet.fillStyle = gradient
    } else wet.fillStyle = kind === 'eraser' ? '#000' : strokeColor
    wet.beginPath()
    wet.arc(at.x, at.y, radius, 0, Math.PI * 2)
    wet.fill()
  }
  function paintTo(at, force = false) {
    if (!operation) return
    const {kind, previous, start, diameter} = operation
    const distance = Math.hypot(at.x - previous.x, at.y - previous.y)
    if (kind === 'lasso') {
      if (distance < 2) return
      operation.points.push(at)
    } else if (kind === 'gradient') {
      const endX = at.x === start.x && at.y === start.y ? at.x + 2 : at.x
      empty(wet)
      const gradient = wet.createLinearGradient(start.x, start.y, endX, at.y)
      gradient.addColorStop(0, operation.color)
      gradient.addColorStop(1, rgba(operation.color, 0))
      wet.fillStyle = gradient
      wet.fillRect(0, 0, width, height)
    } else if (kind !== 'fill') {
      const soft = kind === 'airbrush' || kind === 'glow' || kind === 'blur'
      const spacing = Math.max(.65, diameter * (soft ? .17 : .13))
      if (!force && distance < spacing) return
      const steps = Math.min(240, Math.max(1, Math.ceil(distance / spacing)))
      for (let step = 1; step <= steps; step++) {
        const t = step / steps
        dab({x:previous.x + (at.x - previous.x) * t, y:previous.y + (at.y - previous.y) * t,
          press:previous.press + (at.press - previous.press) * t})
      }
      if (kind === 'blur') {
        const ctx = operation.blurPaint
        empty(ctx)
        ctx.drawImage(operation.blurred.canvas, 0, 0)
        ctx.globalCompositeOperation = 'destination-in'
        ctx.drawImage(wet.canvas, 0, 0)
        if (operation.clipped && mask) ctx.drawImage(mask, 0, 0)
        ctx.globalCompositeOperation = 'source-over'
      }
    }
    operation.previous = at
    repaint()
  }
  function soften(source, output, radius) {
    // Two separable passes avoid relying on Canvas filter support in Safari.
    const intermediate = layer()
    const weights = [.02, .11, .23, .28, .23, .11, .02]
    function pass(ctx, input, horizontal) {
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      for (let i = 0; i < weights.length; i++) {
        const offset = Math.round((i - 3) * radius / 2)
        ctx.globalAlpha = weights[i]
        ctx.drawImage(input, horizontal ? offset : 0, horizontal ? 0 : offset)
      }
      ctx.restore()
    }
    pass(intermediate, source, true)
    pass(output, intermediate.canvas, false)
  }
  function startStroke(event, at = position(event)) {
    if (reference || !loaded || operation || atPixel(at) < 0) return
    if (!activeColor && COLOR_TOOLS.has(activeTool)) {
      colorPrompt.textContent = 'Select a color'
      return
    }
    if (activeTool === 'eyedropper') {
      const px = readPaint(true), i = atPixel(at) * 4
      if (px[i + 3] > 32) chooseColor('#' + Array.from(px.slice(i, i + 3), n => n.toString(16).padStart(2, '0')).join(''))
      return
    }
    empty(wet)
    operation = {pointer:event.pointerId, kind:activeTool, start:at, previous:at, strength:opacity,
      clipped:clipping, color:activeColor, diameter:size()}
    if (activeTool === 'lasso') operation.points = [at]
    else if (activeTool === 'fill') {
      if (!fillAt(at)) operation = null
    } else {
      if (activeTool === 'blur') {
        operation.blurPaint = layer()
        operation.blurred = layer()
        soften(ink.canvas, operation.blurred, Math.max(1, Math.round(size() / 7)))
      }
      paintTo(at, true)
    }
    repaint()
  }
  function endStroke(commit) {
    if (!operation) return
    if (commit) {
      if (operation.kind === 'lasso') {
        selection = operation.points.length > 2 ? operation.points : null
        if (selection) selectTool('brush')
      } else {
        saveStep()
        applyStroke(ink)
        operation = null
        contentChanged()
      }
    }
    operation = null
    repaint()
  }
  function updateGesture() {
    const [a, b] = [...touches.values()]
    if (!a || !b) return
    const distance = Math.max(Math.hypot(a.x - b.x, a.y - b.y), 12)
    const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2
    if (!gesture) {
      usedGesture = true
      if (operation && touches.has(operation.pointer)) endStroke(false)
    } else {
      setZoom(zoom * distance / gesture.distance, gesture.x, gesture.y)
      panX += x - gesture.x
      panY += y - gesture.y
      layout()
    }
    gesture = {distance, x, y}
  }
  function down(event) {
    if (event.button !== 0) return
    event.preventDefault()
    view.setPointerCapture(event.pointerId)
    if (event.pointerType === 'pen') {
      lastPen = performance.now()
      if (operation && touches.has(operation.pointer)) endStroke(false)
      touches.clear()
      gesture = null
      startStroke(event)
      return
    }
    if (event.pointerType === 'touch') {
      if (performance.now() - lastPen < 750 || (event.width > 25 && event.height > 25)) return
      if (!touches.size) usedGesture = false
      touches.set(event.pointerId, {x:event.clientX, y:event.clientY, start:position(event)})
      if (touches.size > 1) updateGesture()
      return
    }
    startStroke(event)
  }
  function move(event) {
    if (event.pointerType === 'pen') lastPen = performance.now()
    if (event.pointerType === 'touch') {
      const touch = touches.get(event.pointerId)
      if (!touch) return
      touch.x = event.clientX
      touch.y = event.clientY
      if (touches.size > 1) { updateGesture(); return }
      if (!fingerPaint || usedGesture) return
      const at = position(event)
      if (!operation && Math.hypot(at.x - touch.start.x, at.y - touch.start.y) > 4) startStroke(event, touch.start)
    }
    if (operation?.pointer !== event.pointerId) return
    for (const point of event.getCoalescedEvents?.() || []) paintTo(position(point))
    paintTo(position(event))
  }
  function up(event, commit) {
    if (event.pointerType === 'pen' && commit) lastPen = performance.now()
    if (event.pointerType === 'touch') {
      const touch = touches.get(event.pointerId)
      if (commit && fingerPaint && touch && !usedGesture && !operation && touches.size === 1) startStroke(event, touch.start)
      touches.delete(event.pointerId)
      if (touches.size < 2) gesture = null
    }
    if (operation?.pointer === event.pointerId) {
      if (commit && operation.kind === 'gradient') paintTo(position(event), true)
      endStroke(commit)
    }
  }

  const tools = element(chrome, 'div', 'pnt-group pnt-tools')
  tools.setAttribute('aria-label', 'Painting tools')
  const toolButtons = new Map()
  for (const [id, label, name] of TOOLS) toolButtons.set(id, button(tools, label, name, () => selectTool(id)))
  const extras = element(chrome, 'div', 'pnt-group pnt-extras')
  const undoButton = button(extras, 'Undo', 'Undo2', () => history(undoSteps, redoSteps))
  const redoButton = button(extras, 'Redo', 'Redo2', () => history(redoSteps, undoSteps))
  const options = element(extras, 'details', 'pnt-options')
  const summary = element(options, 'summary', 'pnt-button')
  summary.setAttribute('aria-label', 'Brush and layer settings')
  summary.title = 'Brush and layer settings'
  icon(summary, 'SlidersHorizontal', 'Settings')
  const settings = element(options, 'div', 'pnt-settings')
  const settingsTitle = element(settings, 'div', 'pnt-setting-heading', 'Brush settings')

  function range(name, from, to, value, change) {
    const row = element(settings, 'label', 'pnt-range')
    element(row, 'span', '', name)
    const meter = element(row, 'output', '', String(value))
    const input = element(row, 'input')
    Object.assign(input, {type:'range', min:from, max:to, value})
    input.setAttribute('aria-label', name)
    input.addEventListener('input', () => {
      meter.value = input.value
      change(Number(input.value))
      remember()
    })
    return [input, meter]
  }
  function toggle(name, value, change) {
    const row = element(settings, 'label', 'pnt-toggle')
    element(row, 'span', '', name)
    const input = element(row, 'input')
    Object.assign(input, {type:'checkbox', checked:value})
    input.addEventListener('change', () => change(input.checked))
    return input
  }

  const [sizeInput, sizeMeter] = range('Size', 1, 250, size(), n => { sizes[activeTool] = n })
  range('Opacity', 1, 100, Math.round(opacity * 100), n => { opacity = n / 100 })
  const [toleranceInput] = range('Fill tolerance', 0, 140, tolerance, n => { tolerance = n })
  toggle('Pencil pressure', pressure, value => { pressure = value; remember() })
  toggle('Finger painting', fingerPaint, value => { fingerPaint = value; remember() })
  element(settings, 'div', 'pnt-setting-heading', 'Layers')
  const blendRow = element(settings, 'label', 'pnt-blend')
  element(blendRow, 'span', '', 'Blend mode')
  const blendSelect = element(blendRow, 'select')
  for (const [id, label] of Object.entries(MODES)) element(blendSelect, 'option', '', label).value = id
  blendSelect.value = activeBlend
  blendSelect.addEventListener('change', () => {
    activeBlend = blendSelect.value
    repaint()
  })
  const clipInput = toggle('Clip to shape', clipping, value => { clipping = value })
  clipInput.disabled = !mask
  toggle('Line art', visibleLines, value => { visibleLines = value; repaint() })
  toggle('Paint layer', visibleInk, value => { visibleInk = value; repaint() })
  toggle('Starting layers', visibleBase, value => { visibleBase = value; repaint() })
  const swatchGroup = element(bar, 'div', 'pnt-swatches')
  swatchGroup.setAttribute('aria-label', 'Lesson colors')
  const swatches = new Map()
  const colors = [...new Set(palette.map(hex => hex.toLowerCase()))]
  if (requireColor) {
    for (let last = colors.length - 1; last > 0; last--) {
      const other = Math.floor(Math.random() * (last + 1))
      const swap = colors[last]
      colors[last] = colors[other]
      colors[other] = swap
    }
  }
  for (const hex of colors) {
    const swatch = button(swatchGroup, hex, null, () => chooseColor(hex), 'pnt-swatch')
    swatch.textContent = ''
    swatch.style.setProperty('--swatch', hex)
    swatch.setAttribute('aria-pressed', 'false')
    swatches.set(swatch, hex)
  }
  const custom = element(swatchGroup, 'input', 'pnt-custom')
  custom.type = 'color'
  custom.value = '#808080'
  custom.setAttribute('aria-label', 'Custom paint color')
  custom.title = 'Custom paint color'
  custom.addEventListener('input', () => chooseColor(custom.value))
  const selectedLabel = element(bar, 'output', 'pnt-active-tool')
  const utility = element(bar, 'div', 'pnt-group pnt-utility')
  const clearSelection = button(utility, 'Deselect', 'SquareDashed', () => {
    selection = null
    clearSelection.hidden = true
    repaint()
  })
  clearSelection.hidden = true
  button(utility, 'Zoom out', 'Minus', () => setZoom(zoom / 1.25))
  const fitButton = button(utility, 'Fit canvas', null, () => { zoom = 1; panX = panY = 0; layout() }, 'pnt-fit')
  button(utility, 'Zoom in', 'Plus', () => setZoom(zoom * 1.25))

  function chooseColor(next) {
    activeColor = next.toLowerCase()
    colorPrompt.textContent = ''
    custom.value = activeColor
    for (const [swatch, hex] of swatches) swatch.setAttribute('aria-pressed', String(hex.toLowerCase() === activeColor))
    if (activeTool === 'eyedropper') selectTool('brush')
  }
  function selectTool(id) {
    activeTool = id
    if (!COLOR_TOOLS.has(id)) colorPrompt.textContent = ''
    for (const [name, node] of toolButtons) node.setAttribute('aria-pressed', String(name === id))
    sizeInput.value = String(size())
    sizeMeter.value = String(size())
    selectedLabel.value = selectedLabel.title = TOOLS.find(([name]) => name === id)[1]
    settingsTitle.textContent = selectedLabel.value + ' settings'
    toleranceInput.closest('label').hidden = id !== 'fill'
    sizeInput.closest('label').hidden = !Object.hasOwn(DEFAULT_SIZE, id)
    view.dataset.tool = id
  }
  function reveal(show) {
    reference = Boolean(show)
    endStroke(false)
    updateHistoryButtons()
    root.classList.toggle('pnt-reveal', reference)
    repaint()
  }
  function score() {
    const actual = ink.getImageData(0, 0, width, height).data
    if (initialPixels) return correctionScore(actual)
    const exact = matchingScore(actual, expected)
    if (exact === 100) return exact
    // Aggregate across small local neighborhoods so a near miss still earns
    // credit. The shifted grid reduces the effect of arbitrary cell edges.
    const nearby = Math.max(neighborhoodScore(actual, 0), neighborhoodScore(actual, 5))
    return Math.round(Math.max(exact, .18 * exact + .82 * nearby))
  }
  function correctionScore(actual) {
    let error = 0, expectedChange = 0, actualChange = 0
    for (let i = 0; i < expected.length; i += 4) {
      const a = actual[i + 3] / 255, t = expected[i + 3] / 255, s = initialPixels[i + 3] / 255
      error += Math.abs(a - t) * 255
      expectedChange += Math.abs(t - s) * 255
      actualChange += Math.abs(a - s) * 255
      for (let c = i; c < i + 3; c++) {
        const wanted = expected[c] * t, got = actual[c] * a, original = initialPixels[c] * s
        error += Math.abs(wanted - got)
        expectedChange += Math.abs(wanted - original)
        actualChange += Math.abs(got - original)
      }
    }
    const total = expectedChange + actualChange
    return total ? Math.round(100 * clamp(1 - error / total, 0, 1)) : 100
  }
  function matchingScore(actual, ideal) {
    let covered = 0, expectedMass = 0, paintedMass = 0, matchedColor = 0
    for (let i = 0; i < ideal.length; i += 4) {
      const want = ideal[i + 3], got = actual[i + 3]
      if (!want && !got) continue
      const common = Math.min(got, want)
      covered += common
      expectedMass += want
      paintedMass += got
      if (common) {
        const delta = Math.hypot(ideal[i] - actual[i], ideal[i + 1] - actual[i + 1], ideal[i + 2] - actual[i + 2])
        matchedColor += common * Math.max(0, 1 - delta / 245)
      }
    }
    if (!expectedMass) return paintedMass ? 0 : 100
    if (!paintedMass) return 0
    const overlap = 2 * covered / (paintedMass + expectedMass)
    const colorAccuracy = covered ? matchedColor / covered : 0
    return 100 * overlap * (.58 + colorAccuracy * .42)
  }
  function neighborhoodScore(actual, shift) {
    const cell = 10
    const cols = Math.ceil((width + shift) / cell)
    const slots = cols * Math.ceil((height + shift) / cell) * 4
    function accumulate(source) {
      const blocks = new Float32Array(slots)
      for (let y = 0; y < height; y++) {
        const row = Math.floor((y + shift) / cell) * cols
        for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4, alpha = source[i + 3]
          if (!alpha) continue
          const j = (row + Math.floor((x + shift) / cell)) * 4
          for (let k = 0; k < 3; k++) blocks[j + k] += source[i + k] * alpha
          blocks[j + 3] += alpha
        }
      }
      for (let j = 0; j < blocks.length; j += 4) {
        const alpha = blocks[j + 3]
        if (alpha) for (let k = 0; k < 3; k++) blocks[j + k] /= alpha
      }
      return blocks
    }
    return matchingScore(accumulate(actual), accumulate(expected))
  }
  function hasWork() {
    if (!loaded) return Boolean(draft)
    const actual = ink.getImageData(0, 0, width, height).data
    if (initialPixels) return actual.some((value, index) => value !== initialPixels[index])
    for (let i = 3; i < actual.length; i += 4) if (actual[i]) return true
    return false
  }
  function snapshot() { return loaded ? ink.canvas.toDataURL('image/png') : draft }
  function listen(name, callback, parent = view) {
    parent.addEventListener(name, callback, {signal:listeners.signal})
  }

  listen('pointerdown', down)
  listen('pointermove', move)
  listen('pointerup', event => { up(event, true); clearSelection.hidden = !selection })
  listen('pointercancel', event => up(event, false))
  listen('lostpointercapture', event => up(event, false))
  listen('wheel', event => {
    if (!event.ctrlKey && !event.metaKey) return
    event.preventDefault()
    setZoom(zoom * Math.exp(-event.deltaY * .012), event.clientX, event.clientY)
  })
  listen('keydown', event => {
    if (event.key === 'Escape' && selection) { selection = null; clearSelection.hidden = true; repaint() }
  })
  listen('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
      event.preventDefault()
      if (event.shiftKey) history(redoSteps, undoSteps)
      else history(undoSteps, redoSteps)
    }
  }, root)
  const observer = new ResizeObserver(layout)
  observer.observe(view)
  if (draft) {
    const image = new Image()
    image.onload = () => {
      if (destroyed) return
      ink.drawImage(image, 0, 0, width, height)
      loaded = true
      repaint()
    }
    image.onerror = () => {
      if (destroyed) return
      if (seed) ink.drawImage(seed, 0, 0)
      loaded = true
      repaint()
    }
    image.src = draft
  } else if (seed) ink.drawImage(seed, 0, 0)
  const initialTool = activeTool
  if (activeColor) chooseColor(activeColor)
  selectTool(initialTool)
  updateHistoryButtons()
  layout()
  render()
  return {
    destroy() {
      if (destroyed) return
      destroyed = true
      listeners.abort()
      observer.disconnect()
      cancelAnimationFrame(frame)
      undoSteps.length = redoSteps.length = 0
      root.remove()
    },
    clear, score, snapshot, reveal, hasWork
  }
}
