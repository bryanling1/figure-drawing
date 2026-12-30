import {angles} from './angles.mjs'
import {armStudies} from './arm-studies.mjs'
import {backStudies, legacyUpperBack} from './back-studies.mjs'
import {browStudies} from './brow-studies.mjs'
import {checkpoints, independentAssignments} from './checkpoints.mjs'
import {cheekStudies} from './cheek-studies.mjs'
import {chestStudies} from './chest-studies.mjs'
import {chinStudies} from './chin-studies.mjs'
import {earStudies} from './ear-studies.mjs'
import {eyeStudies} from './eye-studies.mjs'
import {features} from './features.mjs'
import {faceStudies} from './face-studies.mjs'
import {jawPilot, jawStudies} from './jaw-studies.mjs'
import {figure} from './figure.mjs'
import {hairStudies} from './hair-studies.mjs'
import {footStudies} from './foot-studies.mjs'
import {handStudies} from './hand-studies.mjs'
import {kneeStudies} from './knee-studies.mjs'
import {lashStudies} from './lash-studies.mjs'
import {lipStudies} from './lip-studies.mjs'
import {limbs} from './limbs.mjs'
import {materials} from './materials.mjs'
import {legacyNeck, neckStudies} from './neck-studies.mjs'
import {noseStudies} from './nose-studies.mjs'
import {portrait} from './portrait.mjs'
import {legacyShoulder, shoulderStudies} from './shoulder-studies.mjs'
import {studio} from './studio.mjs'

export const anatomyModules = ['anatomy.mjs', 'features.mjs', 'limbs.mjs', 'angles.mjs', 'portrait.mjs',
  'figure.mjs', 'materials.mjs', 'studio.mjs', 'checkpoints.mjs', 'back-studies.mjs', 'brow-studies.mjs', 'brow-geometry.mjs', 'eye-studies.mjs',
  'eye-neon-iris.mjs', 'eye-neon-patches.mjs', 'lash-studies.mjs', 'ear-studies.mjs', 'nose-studies.mjs', 'cheek-studies.mjs', 'lip-studies.mjs', 'chin-studies.mjs', 'jaw-studies.mjs',
  'hair-studies.mjs', 'face-studies.mjs', 'neck-studies.mjs', 'shoulder-studies.mjs', 'chest-studies.mjs', 'arm-studies.mjs', 'hand-studies.mjs',
  'knee-studies.mjs', 'foot-studies.mjs']

const anatomyGridStudies = [...eyeStudies, ...lashStudies, ...earStudies, ...noseStudies, ...cheekStudies, ...lipStudies, ...chinStudies, ...jawStudies,
  ...hairStudies, ...faceStudies, ...chestStudies, ...armStudies, ...handStudies, ...kneeStudies, ...footStudies]
export const anatomyGridKeys = new Set(['front-eye', 'front-nose', 'lashes', 'ear', 'cheek', 'front-lips', 'lips', 'chin', 'jaw',
  ...anatomyGridStudies.map(({key}) => key)])

const originalKeys = [
  'front-eye', 'front-nose', 'front-lips', 'ear', 'jaw', 'collarbone',
  'upper-back', 'shoulder', 'elbow', 'hand', 'knee', 'foot',
]
const laterStudies = [...portrait, ...figure, ...materials, ...studio, ...checkpoints, ...independentAssignments,
  ...backStudies, ...browStudies, ...neckStudies, ...shoulderStudies, ...anatomyGridStudies]
export const anatomyKeys = [...originalKeys, ...angles.map(({key}) => key), ...laterStudies.map(({key}) => key)]
const specifications = new Map([...features, ...limbs, jawPilot, ...angles, ...laterStudies,
  legacyNeck, legacyShoulder, legacyUpperBack].map(spec => [spec.key, spec]))
const masterFile = spec => (spec.reference ?? spec.key) + '-reference.webp'
export const anatomyReferences = [...new Set(anatomyKeys.flatMap(key => {
  const spec = specifications.get(key)
  return [masterFile(spec), ...(spec.layerAtlas ? [spec.layerAtlas] : [])]
}))]

const width = 960
const height = 640
const paper = '#fdf8ee'
const ink = '#39454c'
const skin = {base: '#e8ad91', shadow: '#a67370', light: '#f8d1ae', accent: '#815050'}
const daylightNames = {base: 'Base peach', shadow: 'Rose shadow', light: 'Warm light', accent: 'Dark accent'}
const lightingNames = {
  'Golden rim light': {base: 'Skin midtone', shadow: 'Warm shadow', light: 'Gold rim', accent: 'Deep warm accent'},
  'Cyan and pink neon': {base: 'Violet midtone', shadow: 'Blue-violet shadow', light: 'Cyan light', accent: 'Deep violet accent'},
}
const xml = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const svg = contents => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${contents}</svg>`)
const path = (d, attrs) => `<path d="${xml(d)}" ${attrs}/>`
const stroke = (d, color, size, attrs = '') => path(d,
  `fill="none" stroke="${color}" stroke-width="${size}" stroke-linecap="round" stroke-linejoin="round" ${attrs}`)
const text = (copy, x, y, align, color, backing) => `<text x="${x}" y="${y}" text-anchor="${align}" font-family="sans-serif" font-size="19"
  font-weight="600" fill="${color}" stroke="${backing}" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${xml(copy)}</text>`

function arrowhead(id, color, backing) {
  return `<marker id="${id}" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="userSpaceOnUse">
    ${stroke('M2 1L10 6 2 11', backing, 6)}${stroke('M2 1L10 6 2 11', color, 2.5)}</marker>`
}
function arrow(d, id, color, backing) {
  return stroke(d, backing, 7) + stroke(d, color, 2.6, `marker-end="url(#${id})"`)
}

function landmark([name, x, y, tx, ty], color, backing) {
  const side = Math.sign(tx - x) || 1
  const labelX = side === 1 ? Math.max(x, name.length * 10 + 12) : Math.min(x, 948 - name.length * 10)
  const leader = `M${labelX + 6 * side} ${y - 6}L${tx} ${ty}`
  return stroke(leader, backing, 5) + stroke(leader, color, 1.5) +
    `<circle cx="${tx}" cy="${ty}" r="4" fill="${color}" stroke="${backing}" stroke-width="1.5"/>` +
    text(name, labelX, y, side === 1 ? 'end' : 'start', color, backing)
}

function mask(shape, {feather, partial, halfway, zoneWidth, outline, fadeTop}) {
  const edge = feather ? `filter="url(#edge)"` : ''
  if (zoneWidth) {
    const first = halfway && !partial ? 'pathLength="1" stroke-dasharray=".55 1"' : ''
    return svg(`<defs>
      <filter id="edge" filterUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}"><feGaussianBlur stdDeviation="${feather}"/></filter>
      <clipPath id="silhouette">${path(outline, '')}</clipPath>
      </defs><g clip-path="url(#silhouette)">${stroke(partial ?? shape, '#fff', zoneWidth, `${edge} ${first}`)}</g>`)
  }
  const sweep = halfway && !partial
  const fade = fadeTop ? `<linearGradient id="top-ramp" gradientUnits="userSpaceOnUse" x1="0" x2="0"
      y1="${fadeTop[0]}" y2="${fadeTop[1]}"><stop stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#fff"/></linearGradient>
    <mask id="top-fade"><rect width="${width}" height="${height}" fill="url(#top-ramp)"/></mask>` : ''
  const area = path(partial ?? shape, `fill="${sweep ? 'url(#sweep)' : '#fff'}" ${partial ? 'clip-path="url(#area)"' : ''} ${edge}`)
  return svg(`<defs>
    <filter id="edge" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${feather}"/></filter>
    <clipPath id="area">${path(shape, '')}</clipPath>
    <linearGradient id="sweep"><stop offset=".28" stop-color="#fff"/><stop offset=".72" stop-color="#fff" stop-opacity="0"/></linearGradient>
    ${fade}</defs>${fadeTop ? `<g mask="url(#top-fade)">${area}</g>` : area}`)
}

async function loadImage(src) {
  const image = new Image()
  image.src = src
  await image.decode()
  return image
}

function drawing() {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return canvas.getContext('2d', {willReadFrequently: true})
}

function linePaths(spec, dark) {
  if (dark) {
    return [spec.outline, ...spec.lines].map(line =>
      stroke(line, '#291b33', 3.8) + stroke(line, '#e9c0db', 1.9)).join('')
  }
  return stroke(spec.outline, '#956a62', 1.9) + spec.lines.map(line => stroke(line, '#885d58', 1.8)).join('')
}

function lightDiagram(spec, lines, background, dark, labelColor, backing) {
  const lighting = spec.lighting ?? 'Soft daylight'
  const sources = {
    'Golden rim light': [{label: 'Gold from behind', color: '#ffce85', x: 95, y: 173,
      paths: ['M64 198L229 257', 'M63 246L211 300']}],
    'Cyan and pink neon': [
      {label: 'Cyan', color: '#84f6fa', x: 75, y: 258, paths: ['M67 283L212 320', 'M68 330L204 364']},
      {label: 'Pink', color: '#ffa5e2', x: 877, y: 111, align: 'end', paths: ['M879 135L740 220', 'M878 183L744 266']},
    ],
  }
  const lights = spec.lightSources ?? sources[lighting] ?? [{label: lighting, color: labelColor, x: 226, y: 60,
    paths: ['M65 74L145 148', 'M98 47L177 119', 'M131 20L210 93']}]
  return svg(`${spec.preparedBackdrop ?? `<rect width="${width}" height="${height}" fill="${background}"/>`}
    ${path(spec.outline, `fill="${dark ? spec.base ?? '#534057' : '#f4dfcb'}"`)}${lines}
    <defs>${lights.map(({color}, index) => arrowhead(`head-${index}`, color, backing)).join('')}</defs>
    ${lights.map(({label, color, x, y, align = 'start', paths}, index) =>
      paths.map(d => arrow(d, `head-${index}`, color, backing)).join('') + text(label, x, y, align, color, backing)).join('')}`)
}

function subtractMasks(layer, masks) {
  layer.globalCompositeOperation = 'destination-out'
  for (const mask of masks) layer.drawImage(mask, 0, 0)
  layer.globalCompositeOperation = 'source-over'
}

function addMasked(output, layer, master, stencil, pending, color, alpha) {
  layer.clearRect(0, 0, width, height)
  layer.globalAlpha = alpha
  if (master) layer.drawImage(master, 0, 0, width, height)
  layer.globalAlpha = 1
  subtractMasks(layer, pending)
  if (color) {
    layer.globalCompositeOperation = 'destination-over'
    layer.globalAlpha = master ? .48 : 1
    layer.fillStyle = color
    layer.fillRect(0, 0, width, height)
    layer.globalAlpha = 1
  }
  layer.globalCompositeOperation = 'destination-in'
  layer.drawImage(stencil, 0, 0)
  layer.globalCompositeOperation = 'source-over'
  output.drawImage(layer.canvas, 0, 0)
}

function paintBase(output, outline, colors, background, dark, shapes, palette, baseWash) {
  output.fillStyle = background
  output.fillRect(0, 0, width, height)
  const stops = baseWash ?? [dark ? colors.base : colors.light, colors.base, dark ? colors.shadow : colors.base]
  const wash = output.createLinearGradient(245, 85, 735, 570)
  wash.addColorStop(0, stops[0])
  wash.addColorStop(.48, stops[1])
  wash.addColorStop(1, stops[2])
  output.fillStyle = wash
  output.fill(outline)
  if (!shapes?.length) return
  output.save()
  output.clip(outline)
  for (const shape of shapes) {
    output.fillStyle = palette.find(item => item.id === shape.color)?.color ?? shape.color
    output.fill(new Path2D(shape.path))
  }
  output.restore()
}

function stageActions(stage) {
  return [stage, stage.refine, ...(stage.extraActions ?? [])].filter(Boolean)
}

function createAnatomy(spec) {
  const {key, title, intro, stages, checkpoint = false, brief, authoredStages, preparedBackdrop,
    preparedDetail, preparedDetailOpacity = 1, preparedDetailFeather = 7, preparedDetailFadeTop,
    composeFinal, previewFromBackdrop} = spec
  const masterPath = new URL(masterFile(spec), import.meta.url).href
  const background = spec.background ?? paper
  const channels = background.slice(1).match(/../g).map(value => parseInt(value, 16))
  const dark = (channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722) < 128
  const labelColor = dark ? '#fff0e9' : ink
  const backing = background
  const names = {...(lightingNames[spec.lighting] ?? daylightNames), ...spec.colorLabels}
  const colors = Object.fromEntries(Object.keys(skin).map(id => [id, spec[id] ?? skin[id]]))
  const palette = [...Object.entries(colors).map(([id, color]) => ({id, color, label: names[id]})), ...(spec.swatches ?? [])]
  let lines
  let lineArtImage
  let lightImage
  const getLines = () => lines ??= linePaths(spec, dark)
  const lineArt = () => lineArtImage ??= svg(`<g opacity="${dark ? .72 : .58}">${getLines()}</g>`)
  const light = {label: 'Light direction',
    get image() { return lightImage ??= lightDiagram(spec, getLines(), background, dark, labelColor, backing) }}
  const blank = `<rect width="${width}" height="${height}" fill="${background}"/>`
  const fallbackTarget = previewFromBackdrop ? svg(preparedBackdrop ?? blank) : masterPath
  const outlineStart = brief && {
    start: svg(blank + getLines()),
    startSurface: svg(blank),
  }
  const makeAction = (action, defaultColor) => {
    const swatch = action.color ?? defaultColor
    const color = palette.find(item => item.id === swatch)?.color ?? swatch
    const tool = action.tool ?? 'soft'
    const {title, copy, size = 'medium', preset, diameter, strength} = action
    const entry = {title, copy, tool, size, color, preset, diameter, strength}
    if (!palette.some(item => item.color === color)) palette.push({color, label: `${action.title} color`})
    if (tool === 'blend') entry.sources = [{color: colors.base, label: names.base},
      palette.find(item => item.color === color)]
    return entry
  }
  const hasMilestone = stages.some(stage => stage.compare)
  const segments = stages.map((stage, index) => {
    const defaultColor = index === 0 ? 'shadow' : index === stages.length - 1 ? 'accent' : 'light'
    const actions = stageActions(stage).map(action => makeAction(action, defaultColor))
    const {id, title, why, lookFor, avoid, finishedWhen, compare, repair, repairs} = stage
    return {id, title, actions, why, lookFor, avoid, finishedWhen,
      compare: compare ?? (!hasMilestone && index === 1),
      repairs: repairs ?? (repair ? [repair] : []),
      analysis: [light],
      ...(brief ? {...outlineStart, prediction: {
        label: 'Painting brief', image: brief.showLight ? light.image : outlineStart.start,
        prompt: brief.prompt, alt: brief.alt,
      }} : {}),
      ...(index === stages.length - 1 ? {target: fallbackTarget, targetSurface: fallbackTarget} : {})}
  })

  // All generated views use one decoded master and one compositing layer for the
  // open lesson. Compressed URLs belong to that session and are released on exit.
  const urls = new Set()
  const prepared = new Set()
  const targets = new Map()
  let assets
  let layer
  let previewPromise
  let composedTarget

  async function getAssets(previewOnly = false) {
    if (!previewOnly && assets) return assets
    const pending = Promise.all([
      loadImage(masterPath),
      !previewOnly && loadImage(svg(getLines())),
      !previewOnly && loadImage(svg(spec.landmarks.map(point => landmark(point, labelColor, backing)).join(''))),
      Promise.all(stages.map(({zone, zoneWidth, feather = 7, atlasStage, atlasFrame}) =>
        atlasStage === undefined && !atlasFrame && loadImage(mask(zone, {feather, zoneWidth, outline: spec.outline})))),
      preparedBackdrop && loadImage(svg(preparedBackdrop)),
      authoredStages && Promise.all(stages.map(stage =>
        stage.previewPaint && loadImage(svg(stage.previewPaint)))),
      preparedDetail && loadImage(mask(preparedDetail, {feather: preparedDetailFeather, fadeTop: preparedDetailFadeTop})),
      spec.layerAtlas && loadImage(new URL(spec.layerAtlas, import.meta.url).href),
    ]).catch(error => {
      if (!previewOnly) assets = undefined
      throw error
    })
    if (!previewOnly) assets = pending
    return pending
  }

  function encode(output, type = 'image/webp', keep = false) {
    return new Promise((resolve, reject) => {
      output.canvas.toBlob(blob => {
        if (!blob) return reject(new Error('Could not render the anatomy guide'))
        const url = URL.createObjectURL(blob)
        if (!keep) urls.add(url)
        resolve(url)
      }, type, .94)
    })
  }

  async function render(index, previewOnly = false) {
    const output = drawing()
    if (checkpoint && index < 0 && !preparedBackdrop && !preparedDetail) {
      output.fillStyle = background
      output.fillRect(0, 0, width, height)
      return output
    }
    const [master, , , masks, backdropImage, authoredLayers, detailMask, layerAtlas] = await getAssets(previewOnly)
    const compositor = previewOnly ? drawing() : (layer ??= drawing())
    if (authoredStages) {
      if (backdropImage) output.drawImage(backdropImage, 0, 0)
      else {
        output.fillStyle = background
        output.fillRect(0, 0, width, height)
      }
      const atlasStage = stages[index]?.atlasStage
      if (layerAtlas && atlasStage !== undefined) {
        output.drawImage(layerAtlas, 0, atlasStage * height, width, height, 0, 0, width, height)
        return output
      }
      for (let part = 0; part <= index; part++) {
        const {fill, source, atlasFrame} = stages[part]
        if (atlasFrame && layerAtlas) {
          const [x, y, frameWidth, frameHeight, atlasY] = atlasFrame
          output.drawImage(layerAtlas, 0, atlasY, frameWidth, frameHeight, x, y, frameWidth, frameHeight)
        }
        if (source !== false) {
          addMasked(output, compositor, fill ? null : master, masks[part], [],
            fill ? segments[part].actions[0].color : null, 1)
        }
        const paint = authoredLayers[part]
        if (paint) output.drawImage(paint, 0, 0)
      }
      if (detailMask) addMasked(output, compositor, master, detailMask, [], null, preparedDetailOpacity)
      return output
    }
    const outline = new Path2D(spec.outline)
    paintBase(output, outline, colors, background, dark, spec.baseShapes, palette, spec.baseWash)
    if (stages[index]?.block) return output
    if (index >= 0) {
      // Unpainted areas keep the prepared values. Peripheral brushwork fades in
      // around the taught regions as the whole study approaches the final pass.
      compositor.clearRect(0, 0, width, height)
      compositor.drawImage(master, 0, 0, width, height)
      subtractMasks(compositor, masks)
      const progress = (index + 1) / (stages.length - 1)
      output.globalAlpha = Math.min(progress, 1) ** 1.8
      output.drawImage(compositor.canvas, 0, 0)
      output.globalAlpha = 1
    }
    for (let part = 0; part <= index; part++) {
      if (stages[part].block) continue
      const first = part === 0 && index <= 0
      const pending = masks.slice(index + 1)
      const tint = (!checkpoint || part !== 0) && (first || index < stages.length - 2)
      const color = tint ? segments[part].actions[0].color : null
      addMasked(output, compositor, master, masks[part], pending, color, first ? .68 : 1)
    }
    return output
  }

  function preparePreview() {
    previewPromise ??= render(stages.length - 1, true)
      .then(output => encode(output, 'image/png', true))
      .then(url => {
        composedTarget = url
        Object.assign(segments.at(-1), {target: url, targetSurface: url})
        return url
      })
      .catch(error => {
        previewPromise = undefined
        throw error
      })
    return previewPromise
  }

  async function target(index) {
    if (index === stages.length - 1) return composeFinal ? preparePreview() : masterPath
    if (!targets.has(index)) {
      const type = authoredStages || (checkpoint && index < 0) ? 'image/png' : 'image/webp'
      targets.set(index, (async () => encode(await render(index), type))())
    }
    try {
      return await targets.get(index)
    } catch (error) {
      targets.delete(index)
      throw error
    }
  }

  function copy(image) {
    const output = drawing()
    output.drawImage(image, 0, 0)
    return output
  }

  function addLines(output, lineImage, opacity) {
    output.globalAlpha = opacity
    output.drawImage(lineImage, 0, 0)
    output.globalAlpha = 1
    return output
  }

  async function guide(targetImage, action, lineImage, opacity) {
    const output = copy(targetImage)
    if (opacity) addLines(output, lineImage, opacity)
    const note = action.note ? text(action.note, 480, 39, 'middle', labelColor, backing) : ''
    if (action.mark) {
      const head = arrowhead('head', labelColor, backing)
      const marks = Array.isArray(action.mark) ? action.mark : [action.mark]
      const arrows = marks.map(mark => arrow(mark, 'head', labelColor, backing)).join('')
      const diagram = await loadImage(svg(`<defs>${head}</defs>` + arrows + note))
      output.drawImage(diagram, 0, 0)
    }
    return encode(output)
  }

  async function prepare(segment) {
    const index = segments.indexOf(segment)
    if (prepared.has(segment) || index < 0) return
    const stage = stages[index]
    const [[master, lineImage, labels], startSurface, targetSurface, partial, halfwayPaint] = await Promise.all([
      getAssets(), target(index - 1), target(index),
      !stage.halfwayPaint && loadImage(mask(stage.zone, {feather: stage.feather ?? 7, halfway: true, partial: stage.partial,
        zoneWidth: stage.zoneWidth, outline: spec.outline})),
      stage.halfwayPaint && loadImage(svg(stage.halfwayPaint)),
    ])
    const [startImage, targetImage] = await Promise.all([
      loadImage(startSurface), targetSurface === masterPath ? master : loadImage(targetSurface),
    ])
    const opacity = index <= 1 ? .55 : .3
    const targetOpacity = targetSurface === masterPath || authoredStages ? 0 : opacity
    const midway = copy(startImage)
    if (halfwayPaint) midway.drawImage(halfwayPaint, 0, 0)
    else addMasked(midway, layer, targetImage, partial, [], null, 1)
    addLines(midway, lineImage, opacity)
    const annotated = copy(targetImage)
    if (targetOpacity) addLines(annotated, lineImage, targetOpacity)
    annotated.drawImage(labels, 0, 0)
    const [start, illustratedTarget, halfway, landmarks, ...guides] = await Promise.all([
      encode(addLines(copy(startImage), lineImage, opacity)),
      targetOpacity ? encode(addLines(copy(targetImage), lineImage, targetOpacity)) : targetSurface,
      encode(midway, 'image/png'), encode(annotated),
      ...stageActions(stage).map(action => guide(targetImage, action, lineImage, targetOpacity)),
    ])
    segment.start = start
    segment.startSurface = startSurface
    segment.target = illustratedTarget
    segment.targetSurface = targetSurface
    segment.analysis = [light, {label: 'Landmarks', image: landmarks}]
    segment.actions.forEach((action, number) => { action.image = guides[number] })
    segment.actions[0].halfway = {image: halfway, caption: stage.halfway}
    prepared.add(segment)
  }

  function release() {
    for (const url of urls) URL.revokeObjectURL(url)
    urls.clear()
    targets.clear()
    prepared.clear()
    assets = undefined
    layer = undefined
    lines = undefined
    lineArtImage = undefined
    lightImage = undefined
    for (const [index, segment] of segments.entries()) {
      const final = index === segments.length - 1
      Object.assign(segment, {start: undefined, startSurface: undefined,
        target: final ? composedTarget ?? fallbackTarget : undefined,
        targetSurface: final ? composedTarget ?? fallbackTarget : undefined, analysis: [light]})
      segment.actions.forEach(action => Object.assign(action, {image: undefined, halfway: undefined}))
    }
  }

  const {subject, view, gender, hairLength, unit = key.startsWith('quarter-') ? 'Three-quarter lighting' : 'Anatomy studies'} = spec
  const options = {title, intro, finishTitle: spec.finishTitle ?? `${title} study`,
    recallAfter: checkpoint || brief ? undefined : 1, light: spec.lighting, subject, view, gender, hairLength, unit, checkpoint,
    independent: Boolean(brief)}
  const content = {id: key, background, palette, lineArt, segments,
    ...(brief ? {} : {prepare, release}), ...(composeFinal ? {preparePreview} : {})}
  return {key, content, options}
}

export const anatomy = anatomyKeys.map(key => createAnatomy(specifications.get(key)))
