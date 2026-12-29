const tileSize = 64
const pixelsPerTile = tileSize * tileSize
const historyBytes = 32 * 1024 * 1024
const historySteps = 48
const empty = new Uint32Array(pixelsPerTile)
const clamp = (value, low, high) => Math.max(low, Math.min(high, value))
const pressure = value => Number.isFinite(value) ? clamp(value, 0, 1) : 0.5
const colorValue = color => Number.parseInt(color?.slice(1), 16) || 0
const tileKey = (x, y) => x + ',' + y
const samePixels = (a, b) => a === b || a.every((pixel, i) => pixel === b[i])

export function createBrush(canvas, onHistory = () => {}, {surface, background = () => '#fffdf8'} = {}) {
  const {width, height, ownerDocument} = canvas
  const context = canvas.getContext('2d', {willReadFrequently: true})
  const displayed = new Map()
  const pending = new Map()
  let stroke
  let scratch = new Uint32Array()
  let eraseTarget = new Uint32Array()
  const displayImage = context.createImageData(tileSize, tileSize)

  function readTiles(source) {
    const tiles = new Map()
    // Work in premultiplied RGBA so redistributing color also carries pigment onto blank paper.
    for (let y = 0; y < height; y += tileSize) {
      for (let x = 0; x < width; x += tileSize) {
        const pixels = source.getImageData(x, y, tileSize, tileSize).data
        for (let i = 0; i < pixels.length; i += 4) {
          const opacity = pixels[i + 3] / 255
          pixels[i] *= opacity
          pixels[i + 1] *= opacity
          pixels[i + 2] *= opacity
        }
        const data = new Uint32Array(pixels.buffer)
        if (!samePixels(data, empty)) tiles.set(tileKey(x, y), data)
      }
    }
    return tiles
  }

  function createDocument(source) {
    return {prepared: readTiles(source), working: new Map(), history: [], cursor: 0, bytes: 0, painted: false}
  }

  let activeDocument = createDocument(context)

  function markTile(key) {
    const [x, y] = key.split(',').map(Number)
    pending.set(key, {x, y})
    return {x, y}
  }

  function switchDocument(next) {
    end()
    if (activeDocument !== next) {
      for (const state of [activeDocument, next]) {
        for (const key of state.prepared.keys()) markTile(key)
        for (const key of state.working.keys()) markTile(key)
      }
      activeDocument = next
      flush()
    }
    announce()
  }

  function announce() {
    onHistory({
      canUndo: activeDocument.cursor > 0,
      canRedo: activeDocument.cursor < activeDocument.history.length,
      dirty: activeDocument.working.size > 0,
    })
  }

  function tileData(key) {
    return activeDocument.working.get(key) ?? activeDocument.prepared.get(key) ?? empty
  }

  function visitTiles({x0, y0, x1, y1}, visit) {
    for (let y = Math.floor(y0 / tileSize) * tileSize; y < y1; y += tileSize) {
      for (let x = Math.floor(x0 / tileSize) * tileSize; x < x1; x += tileSize) {
        visit(x, y, tileKey(x, y), Math.max(x, x0), Math.max(y, y0), Math.min(x + tileSize, x1), Math.min(y + tileSize, y1))
      }
    }
  }

  function readRegion(bounds, destination, readTile) {
    const {x0, y0, x1, y1} = bounds
    const stride = x1 - x0
    destination.fill(0, 0, stride * (y1 - y0))
    visitTiles(bounds, (x, y, key, left, top, right, bottom) => {
      const data = readTile(key)
      if (!data || data === empty) return
      for (let row = top; row < bottom; row++) {
        const start = (row - y) * tileSize + left - x
        destination.set(data.subarray(start, start + right - left), (row - y0) * stride + left - x0)
      }
    })
  }

  function recordTile(key, data, x, y) {
    if (!stroke.before.has(key)) stroke.before.set(key, {key, x, y, data})
    if (data === tileData(key)) activeDocument.working.set(key, data.slice())
    return activeDocument.working.get(key)
  }

  function writeRegion(bounds) {
    const {x0, y0, x1} = bounds
    const stride = x1 - x0
    visitTiles(bounds, (x, y, key, left, top, right, bottom) => {
      let data = tileData(key)
      let recorded = false
      for (let row = top; row < bottom; row++) {
        let target = (row - y) * tileSize + left - x
        let source = (row - y0) * stride + left - x0
        for (let col = left; col < right; col++, target++, source++) {
          if (data[target] === scratch[source]) continue
          if (!recorded) {
            data = stroke.before.has(key) ? activeDocument.working.get(key) : recordTile(key, data, x, y)
            recorded = true
          }
          data[target] = scratch[source]
        }
      }
      if (recorded) pending.set(key, {x, y})
    })
  }

  function present(data, target, x, y) {
    const bytes = new Uint8ClampedArray(data.buffer)
    const output = displayImage.data
    for (let i = 0; i < bytes.length; i += 4) {
      const alpha = bytes[i + 3]
      const scale = alpha > 0 ? 255 / alpha : 0
      output[i] = bytes[i] * scale
      output[i + 1] = bytes[i + 1] * scale
      output[i + 2] = bytes[i + 2] * scale
      output[i + 3] = alpha
    }
    target.putImageData(displayImage, x, y)
  }

  function flush() {
    for (const [key, {x, y}] of pending) {
      const data = tileData(key)
      if (x >= 0 && y >= 0 && x < width && y < height) {
        present(data, context, x, y)
        continue
      }
      let tile = displayed.get(key)
      if (samePixels(data, empty)) {
        tile?.canvas.remove()
        displayed.delete(key)
        continue
      }
      if (!tile) {
        const element = ownerDocument.createElement('canvas')
        element.width = tileSize
        element.height = tileSize
        element.dataset.x = x
        element.dataset.y = y
        element.setAttribute('aria-hidden', 'true')
        Object.assign(element.style, {
          position: 'absolute', left: x + 'px', top: y + 'px', pointerEvents: 'none',
        })
        surface.append(element)
        tile = element.getContext('2d', {willReadFrequently: true})
        displayed.set(key, tile)
      }
      present(data, tile, 0, 0)
    }
    pending.clear()
  }

  function setTile(key, data) {
    const start = activeDocument.prepared.get(key) ?? empty
    if (samePixels(start, data)) activeDocument.working.delete(key)
    else activeDocument.working.set(key, data)
  }

  function commit(changes) {
    if (!changes.length) return
    const {history} = activeDocument
    const cost = changes.length * pixelsPerTile * 8
    for (const edit of history.splice(activeDocument.cursor)) activeDocument.bytes -= edit.cost
    history.push({changes, cost})
    activeDocument.bytes += cost
    while (history.length > 1 && (activeDocument.bytes > historyBytes || history.length > historySteps)) {
      activeDocument.bytes -= history.shift().cost
    }
    activeDocument.cursor = history.length
    announce()
  }

  function paintDab(x, y, radius, p, {x0, y0, x1, y1}) {
    const {tool, red, green, blue} = stroke
    const pixels = new Uint8ClampedArray(scratch.buffer)
    const originalPixels = new Uint8ClampedArray(eraseTarget.buffer)
    const stride = x1 - x0
    const soft = tool === 'soft'
    const erase = tool === 'erase'
    const flow = soft ? 0.085 + 0.28 * p : 0.48 + 0.52 * p
    const radiusSquared = radius ** 2
    const outer = soft ? radiusSquared : (radius + 0.5) ** 2
    const inner = Math.max(0, radius - 0.5) ** 2
    const inverseRadiusSquared = 1 / radiusSquared
    for (let row = y0; row < y1; row++) {
      const dy2 = (row + 0.5 - y) ** 2
      for (let col = x0; col < x1; col++) {
        const distance = (col + 0.5 - x) ** 2 + dy2
        if (distance >= outer) continue
        const index = (row - y0) * stride + col - x0
        const offset = index * 4
        if (erase && scratch[index] === eraseTarget[index]) continue
        let amount
        if (soft) {
          const falloff = 1 - distance * inverseRadiusSquared
          amount = flow * falloff * falloff
        } else {
          const coverage = distance <= inner ? 1 : radius + 0.5 - Math.sqrt(distance)
          if (erase && coverage === 1) {
            scratch[index] = eraseTarget[index]
            continue
          }
          amount = coverage * flow
        }
        const targetRed = erase ? originalPixels[offset] : red
        const targetGreen = erase ? originalPixels[offset + 1] : green
        const targetBlue = erase ? originalPixels[offset + 2] : blue
        const targetAlpha = erase ? originalPixels[offset + 3] : 255
        pixels[offset] += (targetRed - pixels[offset]) * amount
        pixels[offset + 1] += (targetGreen - pixels[offset + 1]) * amount
        pixels[offset + 2] += (targetBlue - pixels[offset + 2]) * amount
        pixels[offset + 3] += (targetAlpha - pixels[offset + 3]) * amount
      }
    }
  }

  function mixDab(x, y, radius, p, {x0, y0, x1, y1}) {
    const pixels = new Uint8ClampedArray(scratch.buffer)
    const stride = x1 - x0
    const radiusSquared = radius ** 2
    const strength = (0.13 + 0.32 * p) * stroke.strength / radiusSquared
    // Vary the distance to distribute color through neighboring pixels instead of fixed bands.
    const reach = Math.max(1, Math.round(radius * (0.15 + 0.06 * (stroke.dabs % 5))))
    for (let axis = 0; axis < 2; axis++) {
      const horizontal = (axis + stroke.dabs) % 2 === 0
      const dx = horizontal ? reach : 0
      const dy = horizontal ? 0 : reach
      const jump = reach * (horizontal ? 1 : stride)
      const byteJump = jump * 4
      for (let row = y0; row < y1 - dy; row++) {
        const fromY2 = (row + 0.5 - y) ** 2
        const toY2 = (row + dy + 0.5 - y) ** 2
        if (Math.max(fromY2, toY2) >= radiusSquared) continue
        const fromHalfWidth = Math.sqrt(radiusSquared - fromY2)
        const toHalfWidth = Math.sqrt(radiusSquared - toY2)
        const left = Math.max(x0, Math.ceil(x - 0.5 - Math.min(fromHalfWidth, toHalfWidth + dx)))
        const right = Math.min(x1 - dx, Math.floor(x - 0.5 + Math.min(fromHalfWidth, toHalfWidth - dx)) + 1)
        for (let col = left; col < right; col++) {
          const index = (row - y0) * stride + col - x0
          if (scratch[index] === scratch[index + jump]) continue
          const fromDistance = (col + 0.5 - x) ** 2 + fromY2
          const toDistance = (col + dx + 0.5 - x) ** 2 + toY2
          const distance = Math.max(fromDistance, toDistance)
          if (distance >= radiusSquared) continue
          const amount = (radiusSquared - distance) * strength
          // Equal and opposite exchanges conserve premultiplied color and alpha.
          const first = index * 4
          for (let source = first; source < first + 4; source++) {
            const target = source + byteJump
            const exchange = Math.round((pixels[target] - pixels[source]) * amount)
            pixels[source] += exchange
            pixels[target] -= exchange
          }
        }
      }
    }
  }

  function dab(x, y, p) {
    const {tool, size} = stroke
    const scale = tool === 'pen' ? 0.21 + 0.79 * Math.sqrt(p) : 0.65 + 0.35 * p
    const radius = Math.max(0.75, size * scale / 2)
    const edge = radius + 0.5
    const x0 = surface ? Math.floor(x - edge) : Math.max(0, Math.floor(x - edge))
    const y0 = surface ? Math.floor(y - edge) : Math.max(0, Math.floor(y - edge))
    const x1 = surface ? Math.ceil(x + edge) : Math.min(width, Math.ceil(x + edge))
    const y1 = surface ? Math.ceil(y + edge) : Math.min(height, Math.ceil(y + edge))
    if (x1 <= x0 || y1 <= y0) return
    const bounds = {x0, y0, x1, y1}
    const length = (x1 - x0) * (y1 - y0)
    if (scratch.length < length) scratch = new Uint32Array(length)
    readRegion(bounds, scratch, tileData)
    if (tool === 'erase') {
      if (eraseTarget.length < length) eraseTarget = new Uint32Array(length)
      readRegion(bounds, eraseTarget, key => activeDocument.prepared.get(key))
    }
    if (tool === 'blend') mixDab(x, y, radius, p, bounds)
    else paintDab(x, y, radius, p, bounds)
    writeRegion(bounds)
    stroke.dabs++
  }

  function begin(x, y, p, {tool, size, color, strength = 1}) {
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(size) || size <= 0) return
    end()
    const rgb = colorValue(color)
    stroke = {
      tool, size, strength, red: rgb >> 16, green: (rgb >> 8) & 255, blue: rgb & 255,
      x, y, p: pressure(p), dabs: 0, before: new Map(),
      spacing: Math.max(0.65, size * (tool === 'pen' ? 0.09 : 0.14)), remainder: 0,
    }
    dab(x, y, stroke.p)
    flush()
  }

  function move(x, y, p) {
    if (!stroke || !Number.isFinite(x) || !Number.isFinite(y)) return
    const {x: previousX, y: previousY, p: previousPressure, spacing} = stroke
    const dx = x - previousX
    const dy = y - previousY
    const distance = Math.hypot(dx, dy)
    const nextPressure = pressure(p)
    // Carry sub-spacing motion across samples so event frequency does not change paint flow.
    let offset = spacing - stroke.remainder
    for (; offset <= distance; offset += spacing) {
      const t = offset / distance
      dab(previousX + dx * t, previousY + dy * t, previousPressure + (nextPressure - previousPressure) * t)
    }
    stroke.remainder = distance - offset + spacing
    stroke.x = x
    stroke.y = y
    stroke.p = nextPressure
    flush()
  }

  function end() {
    if (!stroke) return
    if (stroke.remainder > Math.min(0.75, stroke.spacing / 3)) dab(stroke.x, stroke.y, stroke.p)
    flush()
    const changes = []
    for (const {key, x, y, data: before} of stroke.before.values()) {
      const after = tileData(key)
      setTile(key, after)
      if (!samePixels(before, after)) changes.push({key, x, y, before, after})
    }
    stroke = undefined
    if (changes.length) activeDocument.painted = true
    commit(changes)
  }

  function applyEdit({changes}, frame) {
    for (const change of changes) {
      const {key, x, y} = change
      setTile(key, change[frame])
      pending.set(key, {x, y})
    }
    flush()
    announce()
  }

  function undo() {
    end()
    if (activeDocument.cursor > 0) applyEdit(activeDocument.history[--activeDocument.cursor], 'before')
  }

  function redo() {
    end()
    if (activeDocument.cursor < activeDocument.history.length) applyEdit(activeDocument.history[activeDocument.cursor++], 'after')
  }

  function reset() {
    replaceTiles(activeDocument.prepared)
  }

  function replaceTiles(replacement) {
    end()
    const changes = []
    const keys = new Set([...activeDocument.prepared.keys(), ...activeDocument.working.keys(), ...replacement.keys()])
    for (const key of keys) {
      const before = tileData(key)
      const after = replacement.get(key) ?? empty
      if (samePixels(before, after)) continue
      const {x, y} = markTile(key)
      changes.push({key, x, y, before, after})
      setTile(key, after)
    }
    flush()
    commit(changes)
  }

  function replace(source) {
    replaceTiles(readTiles(source))
  }

  function sample(x, y) {
    if (!surface) {
      x = clamp(x, 0, width - 1)
      y = clamp(y, 0, height - 1)
    }
    const tileX = Math.floor(x / tileSize) * tileSize
    const tileY = Math.floor(y / tileSize) * tileSize
    const data = tileData(tileKey(tileX, tileY))
    const index = ((Math.floor(y) - tileY) * tileSize + Math.floor(x) - tileX) * 4
    const pixels = new Uint8ClampedArray(data.buffer)
    const remainder = 1 - pixels[index + 3] / 255
    const backdrop = remainder > 0 ? colorValue(background()) : 0
    const red = Math.round(pixels[index] + (backdrop >> 16) * remainder)
    const green = Math.round(pixels[index + 1] + ((backdrop >> 8) & 255) * remainder)
    const blue = Math.round(pixels[index + 2] + (backdrop & 255) * remainder)
    const rgb = (red << 16) | (green << 8) | blue
    return '#' + rgb.toString(16).padStart(6, '0')
  }

  announce()
  return {begin, move, end, undo, redo, reset, sample, createDocument, switchDocument, replace}
}
