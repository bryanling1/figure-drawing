import {anatomy} from './anatomy.mjs'
import {challenge} from './challenge.mjs'
import {colorJudgment} from './color.mjs'
import {control} from './control.mjs'
import {edges} from './edges.mjs'
import {eye} from './eye.mjs'
import {finish} from './finish.mjs'
import {interaction} from './interaction.mjs'
import {lighting3d} from './lighting.mjs'
import {lips} from './lips.mjs'
import {nose} from './nose.mjs'

export const paintingProgressKey = 'learn-everything:painting:v1'
const toolNames = {pen: 'Firm brush', soft: 'Soft brush', blend: 'Blend brush', erase: 'Eraser'}
const peach = {color: '#eba58b', label: 'Peach'}
const mauve = {color: '#986f89', label: 'Mauve'}
const sources = [peach, mauve]
const swatchBackground = '#f7f7f7'

function swatch(soften) {
  const image = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">
    <defs><clipPath id="block"><rect x="248" y="204" width="464" height="232" rx="18"/></clipPath>
    <linearGradient id="mix" gradientUnits="userSpaceOnUse" x1="${soften === 'overmixed' ? 239 : 425}" x2="${soften === 'overmixed' ? 722 : 535}" y1="0" y2="0"><stop stop-color="${peach.color}"/><stop offset="1" stop-color="${mauve.color}"/></linearGradient></defs>
    <g clip-path="url(#block)"><path fill="${peach.color}" d="M248 204h232v232H248z"/><path fill="${mauve.color}" d="M480 204h232v232H480z"/>
    ${soften ? `<path fill="url(#mix)" d="${soften === 'overmixed' ? 'M248 204h464v232H248z' : `M425 204h110v${soften === 'upper' ? 116 : 232}H425z`}"/>` : ''}</g>
    ${soften === 'upper' ? '<path d="M413 320h134" stroke="#fff" stroke-width="3" stroke-dasharray="6 7"/><circle cx="480" cy="320" r="6" fill="#fff"/>' : ''}
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(image)}`
}

const foundation = {
  id: 'foundation', title: 'Blend two colors', start: swatch(), target: swatch('all'), background: swatchBackground,
  actions: [
    {title: 'Cross the seam', copy: 'Sweep across the upper half in short strokes with light pressure. Overlap each pass slightly. Stop halfway down and leave the lower edge sharp.', tool: 'blend', size: 'medium', sources, halfway: {image: swatch('upper'), caption: 'The upper join softens. The dot marks the stopping point.'}},
    {title: 'Finish the join', copy: 'Use the smaller blend brush across the remaining join. Lift as soon as the hard line becomes a narrow transition.', tool: 'blend', size: 'small', sources},
  ],
  why: 'Blending moves the two existing colors across their boundary. It does not lay down a third color.',
  lookFor: 'A gradual transition with peach and mauve still visible at the ends.',
  avoid: 'Long strokes that pull the mix into the ends of the swatch.',
  finishedWhen: 'The seam is soft from top to bottom and the outer colors stay distinct.',
  repairs: [{title: 'The mix spread too far', image: swatch('overmixed'), copy: 'Erase back to the original swatch along the ends. Shorten each blend pass so it crosses just the seam.'}],
}

const recallSlot = {id: 'earlier-blend', kind: 'recall'}

const anatomyViews = {
  nose: 'Profile', eye: 'Profile', lips: 'Profile', ear: 'Profile', jaw: 'Three-quarter',
  collarbone: 'Front', 'upper-back': 'Back', shoulder: 'Three-quarter', elbow: 'Profile',
  hand: 'Back', knee: 'Three-quarter', foot: 'Profile',
}

function createStudy(key, content, {
  title, finishTitle, intro, recallAfter, drill = false, light = 'Soft daylight', previewIndex = -1,
  independent = false, subject, view, checkpoint = false, unit = drill ? 'Foundations' : 'Profile features',
}) {
  const guided = content.segments.flatMap((segment, index) =>
    !drill && !checkpoint && !independent && index === recallAfter ? [segment, recallSlot] : [segment])
  const [prefix, feature] = key.split('-')
  const angled = prefix === 'quarter' || prefix === 'front'
  const anatomy = drill ? undefined : {
    subject: subject ?? (angled ? feature[0].toUpperCase() + feature.slice(1) : title.replace(/ in profile$/, '')),
    view: view ?? (angled ? (prefix === 'quarter' ? 'Three-quarter' : 'Front') : anatomyViews[key]),
    light,
  }
  return {...content, key, title, finishTitle, intro, drill, light, guided, independent, anatomy, checkpoint, unit,
    preview: content.segments.at(previewIndex), final: content.segments.at(-1)}
}

const noseStudy = createStudy('nose', nose, {
  title: 'Nose in profile', finishTitle: 'Nose study', recallAfter: 5,
  intro: 'Paint the rounded bridge and mauve underside in soft daylight from above left. Finish with a small cream highlight and a tapered red-brown contour.',
})
const brushControlStudy = createStudy('brush-control', control, {
  title: 'Brush control', finishTitle: 'Brush control complete', drill: true, light: 'Foundations',
  intro: 'Practise pressure, lifting, overlapping passes and coverage with prepared brushes and colors.',
})
const studies = [
  brushControlStudy,
  createStudy('edges', edges, {
    title: 'Value and edges', finishTitle: 'Value and edges complete', drill: true,
    intro: 'Paint a sphere lit from the upper left. Group the light and dark, soften the turn and let part of the shadow side merge into the background.',
  }),
  createStudy('color-judgment', colorJudgment, {
    title: 'Color judgment', finishTitle: 'Color judgment complete', drill: true, light: 'Foundations',
    intro: 'Match a rose swatch across two backgrounds, shift violet warmer and cooler, then turn a block with just three colors.',
  }),
  createStudy('lighting-3d', lighting3d, {
    title: 'Lighting in 3D', finishTitle: 'Lighting in 3D complete', drill: true, light: 'Foundations', previewIndex: 0,
    intro: 'Light a box, a cylinder and a sphere. Then predict where a projecting form casts a shadow on the wall behind it.',
  }),
  createStudy('light-interaction', interaction, {
    title: 'Light interaction', finishTitle: 'Light interaction complete', drill: true, light: 'Foundations',
    intro: 'Build the light on connected shapes from broad form shadow through cast shadow, contact, reflected light and highlights.',
  }),
  createStudy('shape-finish', finish, {
    title: 'Shape and finish', finishTitle: 'Shape and finish complete', drill: true, light: 'Foundations',
    intro: 'Build the large shapes, use the spaces around them to sharpen the silhouette, and choose which edges and details to finish.',
  }),
  createStudy('foundation-challenge', challenge, {
    title: 'Foundation challenge', finishTitle: 'Foundation challenge complete', drill: true, light: 'Optional assignment', independent: true,
    intro: 'Use the prepared canvas, palette and lighting brief to paint a new subject. Reveal the instructor’s study whenever you want to compare.',
  }),
  noseStudy,
  createStudy('eye', eye, {
    title: 'Eye in profile', finishTitle: 'Eye study', recallAfter: 5,
    intro: 'Set the eye into its socket, then shape the lids around the globe. Keep the shadow beneath the upper lid close to the lid before softening it across the eye.',
  }),
  createStudy('lips', lips, {
    title: 'Lips in profile', finishTitle: 'Lips study', recallAfter: 5,
    intro: 'Turn the upper and lower lip with large color shapes. Use the seam and the shadow beneath the lower lip to show how the forms project.',
  }),
  ...anatomy.map(({key, content, options}) => createStudy(key, content, options)),
]
const studiesByKey = new Map(studies.map(study => [study.key, study]))
export const paintingStudySegments = Object.freeze(Object.fromEntries([
  [foundation.id, Object.freeze([foundation.id])],
  ...studies.map(study => [study === noseStudy ? 'nose' : study.id,
    Object.freeze(study.segments.map(segment => segment.id))]),
]))
const paintingSegmentTotal = Object.values(paintingStudySegments).reduce((sum, segments) => sum + segments.length, 0)

export function paintingProgress(record) {
  let completed = 0
  for (const [study, ids] of Object.entries(paintingStudySegments)) {
    const stages = study === 'foundation' || study === 'nose' ? record?.completed : record?.otherStudies?.[study]?.completed
    if (Array.isArray(stages)) completed += ids.filter(id => stages.includes(id)).length
  }
  return {completed, total: paintingSegmentTotal}
}

const blendSource = {study: foundation, segment: foundation, key: 'foundation/foundation'}
const practiceSources = [blendSource, ...studies.flatMap(study => study.segments.map(segment =>
  ({study, segment, key: `${study.key}/${segment.id}`})))]
const sourcesByKey = new Map(practiceSources.map(source => [source.key, source]))
const anatomyStudies = studies.filter(study => study.anatomy)
const units = [...new Set(studies.map(study => study.unit))]
const courseOrder = units.flatMap(unit => studies.filter(study => study.unit === unit).flatMap(study =>
  study === brushControlStudy ? [study, foundation] : [study]))
const studyOrder = new Map(courseOrder.map((study, index) => [study, index]))
const filters = [
  {key: 'subject', label: 'Subject', all: 'All subjects',
    choices: [...new Set(anatomyStudies.map(study => study.anatomy.subject))].sort()},
  {key: 'view', label: 'View', all: 'All views',
    choices: [...new Set(anatomyStudies.map(study => study.anatomy.view))].sort()},
  {key: 'light', label: 'Lighting', all: 'All lighting',
    choices: [...new Set(anatomyStudies.map(study => study.light))]},
]
// Older records used the same question ID before each study's cast shadow stage.
const afterLightQuestion = {nose: 'cast-shadow', eye: 'eye-cast-shadow', lips: 'lips-cast-shadow'}
const stageName = segment => segment.kind === 'recall' ? 'Earlier lesson' : segment.title
const previewImage = study => study.independent ? study.preview.prediction?.image ?? study.preview.start : study.preview.target
const paintingBackground = (study, segment) => segment?.background ?? study.background
const icon = id => `<svg aria-hidden="true"><use href="#icon-${id}"/></svg>`
const image = (src, alt = '', lazy = false) => `<img draggable="false"${lazy ? ' loading="lazy" decoding="async"' : ''} src="${esc(src)}" alt="${esc(alt)}">`

function esc(value = '') {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

function findSegment(study, id) {
  return study.guided.find(segment => segment.id === id)
}

function sourceRef(source) {
  return {study: source.study.key ?? source.study.id, segment: source.segment.id}
}

function readSource(ref) {
  if (typeof ref?.study !== 'string' || typeof ref.segment !== 'string') return undefined
  return sourcesByKey.get(`${ref.study}/${ref.segment}`)
}

function sourceTitle({study}) {
  if (study === foundation) return study.title
  return study.anatomy ? [study.anatomy.subject, study.anatomy.view, study.light].filter(Boolean).join(' · ') : study.title
}

function readStudyProgress(study, saved) {
  const accepts = id => Boolean(findSegment(study, id))
  const completed = Array.isArray(saved?.completed) ? saved.completed.filter(id =>
    accepts(id) || (study === noseStudy && id === foundation.id)) : []
  const removedQuestion = saved?.current === 'light-question'
  const previous = removedQuestion ? afterLightQuestion[study.key] : saved?.current
  const current = accepts(previous) ? previous : null
  const repaint = !study.drill && !removedQuestion && saved?.repaint === true && study.segments.some(segment => segment.id === current)
  const recallSource = readSource(saved?.recallSource)
  return {completed: new Set(completed), current, repaint, recallSource}
}

function readProgress(saved) {
  const byStudy = new Map(studies.map(study => [study, readStudyProgress(study,
    study === noseStudy ? saved : saved?.otherStudies?.[study.id])]))
  const active = studiesByKey.get(saved?.activeStudy)
  const foundationActive = saved?.activeStudy === foundation.id || saved?.current === foundation.id
  const stars = new Set(Array.isArray(saved?.stars) ? saved.stars.map(readSource).filter(Boolean) : [])
  if (saved?.starred === true) stars.add(blendSource)
  const practiceHistory = new Map(practiceSources.flatMap(source => {
    const timestamp = saved?.practiceHistory?.[source.key]
    return Number.isFinite(timestamp) && timestamp > 0 ? [[source, timestamp]] : []
  }))
  const activeStudy = foundationActive ? foundation : byStudy.get(active)?.current ? active : noseStudy
  const reopened = byStudy.get(activeStudy)
  if (saved?.recall === foundation.id && reopened?.current === recallSlot.id) {
    reopened.recallSource ??= blendSource
  }
  return {
    byStudy, active: activeStudy,
    stars, practiceHistory, dark: saved?.dark === true, swapped: saved?.swapped === true,
    recall: saved?.recall === foundation.id ? saved.recall : null,
  }
}

function serializeProgress({active, byStudy, stars, practiceHistory, dark, swapped, recall}) {
  function storedStudy(study) {
    const {completed, current, repaint, recallSource} = byStudy.get(study)
    return {completed: [...completed], current, repaint, ...(recallSource && {recallSource: sourceRef(recallSource)})}
  }

  return {...storedStudy(noseStudy), starred: stars.has(blendSource), dark, swapped, recall,
    otherStudies: Object.fromEntries(studies.filter(study => study !== noseStudy)
      .map(study => [study.id, storedStudy(study)])),
    activeStudy: active.key ?? active.id,
    ...(stars.size && {stars: [...stars].map(sourceRef)}),
    ...(practiceHistory.size && {practiceHistory: Object.fromEntries([...practiceHistory].map(([source, time]) => [source.key, time]))}),
  }
}

export function sanitizePaintingProgress(record) {
  return serializeProgress(readProgress(record))
}

export async function mountPilot(api, {progressKey = paintingProgressKey} = {}) {
  let saved
  try { saved = JSON.parse(localStorage.getItem(progressKey)) } catch {}
  const progress = readProgress(saved)

  const lab = document.querySelector('.lab')
  const bar = lab.querySelector('.bar')
  const barStart = bar.querySelector('.bar-start')
  const heading = barStart.querySelector('h1')
  const workspace = lab.querySelector('.workspace')
  const guide = workspace.querySelector('.guide')
  const guideToggle = bar.querySelector('#guide-toggle')
  const guideScroll = guide.querySelector('.guide-scroll')
  const swap = guide.querySelector('#swap')
  const paintCanvas = workspace.querySelector('#paint-canvas')
  const paintSurface = workspace.querySelector('#paint-surface')
  const rail = workspace.querySelector('.rail')
  const theme = bar.querySelector('#theme')
  const hub = bar.querySelector('.pilot-hub')
  const offline = lab.querySelector('.pilot-offline')
  const orientation = document.querySelector('.orientation p')
  if (orientation) orientation.textContent = 'The painting workspace needs a wider canvas.'

  const lessons = document.createElement('button')
  lessons.type = 'button'
  lessons.className = 'pilot-button pilot-lessons'
  lessons.innerHTML = '<span aria-hidden="true">‹</span> Lessons'
  barStart.prepend(lessons)

  const timeline = document.createElement('nav')
  timeline.className = 'pilot-timeline'
  timeline.setAttribute('aria-label', 'Lesson segments')
  barStart.after(timeline)

  const footer = document.createElement('div')
  footer.className = 'pilot-guide-footer'
  guide.append(footer)

  const lineArt = new Image()
  lineArt.className = 'pilot-line-art'
  lineArt.alt = ''
  lineArt.draggable = false
  lineArt.hidden = true
  lineArt.setAttribute('aria-hidden', 'true')
  paintSurface.append(lineArt)

  const lineArtButton = document.createElement('button')
  lineArtButton.type = 'button'
  lineArtButton.dataset.pilotLineArt = ''
  lineArtButton.title = 'Line art'
  lineArtButton.setAttribute('aria-label', 'Line art')
  lineArtButton.hidden = true
  lineArtButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM7 15c2 0 2-6 5-6 2 0 3 3 5 3"/></svg>'
  rail.prepend(lineArtButton)

  const sheet = document.createElement('main')
  sheet.className = 'pilot-sheet'
  lab.append(sheet)

  const dialog = document.createElement('dialog')
  dialog.className = 'pilot-dialog'
  lab.append(dialog)

  const notice = document.createElement('p')
  notice.className = 'pilot-notice'
  notice.setAttribute('role', 'status')
  lab.append(notice)

  const nav = {screen: 'menu', study: noseStudy, segment: null, mode: 'guided', pending: false, preview: null, freshGuided: false}
  const revealed = new Set()
  const hiddenLineArt = new Set()
  const loadedStudies = new Set()
  const recallAttempts = new Map()
  let recallSession = 0
  let comparison
  let guideOpen = true
  let repaintSession = 0
  let shelfScroll = 0
  let shelfStudy
  const shelfFilters = {subject: '', view: '', light: ''}

  const studyProgress = (study = nav.study) => progress.byStudy.get(study)
  const foundationComplete = () => studyProgress(noseStudy).completed.has(foundation.id)
  const exerciseStudy = () => nav.segment?.source?.study ?? (nav.segment === foundation ? foundation : nav.study)
  const lineArtKey = () => nav.segment?.source ? nav.segment : exerciseStudy()
  const currentSource = () => nav.segment === foundation ? blendSource : nav.segment?.source ??
    sourcesByKey.get(`${nav.study.key}/${nav.segment?.id}`)

  function recallPool(study) {
    const slotIndex = study.guided.indexOf(recallSlot)
    if (slotIndex < 0) return []
    return practiceSources.filter(({study: sourceStudy, segment}) => {
      if (sourceStudy === foundation) return foundationComplete()
      if (sourceStudy.independent) return false
      const earlier = studyOrder.get(sourceStudy) < studyOrder.get(study) ||
        (sourceStudy === study && study.guided.indexOf(segment) < slotIndex)
      return earlier && studyProgress(sourceStudy).completed.has(segment.id)
    })
  }

  function chooseRecall(study, pool) {
    const previous = studyProgress(study).recallSource
    if (pool.includes(previous)) return previous
    if (pool.length < 2) return pool[0]
    const now = Date.now()
    const weights = pool.map(source => {
      const practiced = progress.practiceHistory.get(source)
      const days = practiced ? Math.max(0, now - practiced) / 86_400_000 : Infinity
      const recencyWeight = 4 - 9 / (days + 3)
      const otherUnit = (source.study.unit ?? 'Foundations') !== study.unit
      const studyWeight = otherUnit ? 2 : source.study !== study ? 1.5 : 1
      return recencyWeight * (progress.stars.has(source) ? 4 : 1) * studyWeight
    })
    let draw = Math.random() * weights.reduce((total, weight) => total + weight, 0)
    return pool.find((source, index) => (draw -= weights[index]) < 0) ?? pool.at(-1)
  }

  function save() {
    try {
      localStorage.setItem(progressKey, JSON.stringify(serializeProgress(progress)))
    } catch {}
  }

  function setGuide(open) {
    guideOpen = open
    guide.hidden = !open
    guideToggle.setAttribute('aria-expanded', open)
  }

  function focusTitle() {
    (nav.screen === 'painting' ? guide.querySelector('h2') : sheet.querySelector('h2'))?.focus({preventScroll: true})
  }

  function setScreen(screen) {
    if (nav.screen === 'menu' && screen !== 'menu') shelfScroll = sheet.scrollTop
    nav.screen = screen
    lab.dataset.pilotScreen = screen
    const painting = screen === 'painting'
    workspace.hidden = !painting
    sheet.hidden = painting
    if (painting) sheet.replaceChildren()
    else {
      footer.replaceChildren()
      sheet.scrollTop = 0
    }
    lessonChrome(painting)
    notice.textContent = ''
    lab.style.setProperty('--pilot-art', paintingBackground(exerciseStudy(), nav.segment))
    const title = screen === 'menu' ? 'Painting lessons' : nav.segment === foundation ? 'Foundations' : nav.study.title
    document.title = `${painting ? `${nav.segment.title} · ` : ''}${title} · Learn Everything`
  }

  function lessonChrome(painting) {
    lessons.hidden = nav.screen === 'menu'
    if (hub) hub.hidden = nav.screen !== 'menu'
    if (offline) offline.hidden = nav.screen !== 'menu'
    guideToggle.hidden = !painting
    bar.querySelectorAll('.history, .bar-divider, #reset').forEach(node => node.hidden = !painting)
    heading.textContent = painting && nav.segment === foundation ? 'Foundations' : painting ? nav.study.title : 'Painting'
    syncLineArt()
    setGuide(guideOpen)
    renderTimeline()
  }

  function syncLineArt() {
    const {screen} = nav
    const study = exerciseStudy()
    const supported = screen === 'painting' && study.lineArt
    const lineArtOn = !hiddenLineArt.has(lineArtKey())
    if (supported && lineArtOn) {
      const src = typeof study.lineArt === 'function' ? study.lineArt() : study.lineArt
      if (lineArt.getAttribute('src') !== src) lineArt.src = src
    } else if (!supported) lineArt.removeAttribute('src')
    lineArtButton.hidden = !supported
    lineArt.hidden = !supported || !lineArtOn
    lineArtButton.setAttribute('aria-pressed', lineArtOn)
  }

  function applicableSegments(study = nav.study, mode = nav.mode) {
    if (mode === 'repaint' || mode === 'practice') return study.segments
    const hasRecall = recallPool(study).length > 0
    return hasRecall ? study.guided : study.segments
  }

  function renderTimeline() {
    timeline.hidden = nav.screen !== 'painting' || nav.segment === foundation || nav.mode === 'saved'
    if (timeline.hidden) return
    timeline.innerHTML = applicableSegments().map(segment => {
      const stage = nav.study.segments.indexOf(segment) + 1
      const done = nav.mode !== 'repaint' && studyProgress().completed.has(segment.id)
      const current = nav.segment.id === segment.id
      const label = `${stageName(segment)}${done ? ', completed' : ''}`
      const glyph = segment.kind === 'recall' ? icon('undo') : stage
      return `<button type="button" data-segment="${esc(segment.id)}" data-completed="${done}" ${current ? 'aria-current="step"' : ''} title="${esc(label)}" aria-label="${esc(label)}">${glyph}${done ? '<i class="pilot-segment-done" aria-hidden="true">✓</i>' : ''}</button>`
    }).join('')
  }

  function firstUnfinished(study = nav.study) {
    return applicableSegments(study, 'guided').find(segment => !studyProgress(study).completed.has(segment.id))
  }

  function studyCard(study) {
    const {completed, current, repaint} = studyProgress(study)
    const count = study.segments.filter(segment => completed.has(segment.id)).length
    const first = firstUnfinished(study)
    const previous = findSegment(study, current)
    return `<article class="pilot-lesson-card" data-pilot-study="${study.key}">
      <button type="button" class="pilot-card-art" style="--card-art: ${esc(study.background)}" data-pilot-card="${study.key}" aria-label="View ${esc(study.title)} lesson${study.drill ? '' : `, ${esc(study.light)}`}">${image(previewImage(study), `${study.title} ${study.independent ? 'brief' : 'finished study'}`, true)}</button>
      <div class="pilot-card-copy"><p class="pilot-kicker">${study.independent || !study.drill ? esc(study.light) : 'Foundations'}</p><h3>${esc(study.title)}</h3>
      <p>${count} of ${study.segments.length} painting segments complete</p>
      <div class="pilot-row">
        <button type="button" class="pilot-button pilot-primary" data-pilot-start="${study.key}">${count ? 'Guided lesson' : 'Open lesson'}</button>
        ${count === study.segments.length ? `<button type="button" class="pilot-button" data-pilot-start="practice" data-pilot-study-id="${study.key}">Practice</button>` : ''}
      </div>
      ${previous && study !== progress.active ? `<button type="button" class="pilot-list-link" data-pilot-resume-study="${study.key}"><strong>Continue${repaint ? ' repaint' : ''}</strong><span>${esc(stageName(previous))} <span aria-hidden="true">→</span></span></button>` : ''}
      ${first && count ? `<button type="button" class="pilot-list-link" data-pilot-jump="${esc(first.id)}" data-pilot-study-id="${study.key}"><strong>First unfinished</strong><span>${esc(stageName(first))} <span aria-hidden="true">→</span></span></button>` : ''}
      </div>
    </article>`
  }

  function bindShelfFilters() {
    const controls = sheet.querySelector('.pilot-filters')
    const selects = [...controls.querySelectorAll('select')]
    const clear = controls.querySelector('button')
    const status = controls.querySelector('[role="status"]')
    const library = sheet.querySelector('.pilot-units')
    const sections = [...library.children].map(section => {
      const grid = section.querySelector('.pilot-library')
      return {section, grid, cards: [...grid.children],
        link: sheet.querySelector(`[href="#${section.id}"]`), foundation: section.dataset.unit === 'Foundations'}
    })
    const matches = (study, except) => filters.every(({key}) =>
      key === except || !shelfFilters[key] || study.anatomy[key] === shelfFilters[key])

    function update() {
      const active = filters.some(({key}) => shelfFilters[key])
      const matching = anatomyStudies.filter(study => matches(study))
      const matchingKeys = new Set(matching.map(study => study.key))
      const visible = []
      const ordered = active ? [...sections.slice(1), sections[0]] : sections
      for (const {section, grid, cards, link, foundation} of ordered) {
        const matchingCards = active && !foundation ? cards.filter(card => matchingKeys.has(card.dataset.pilotStudy)) : cards
        grid.replaceChildren(...matchingCards)
        link.hidden = !matchingCards.length
        if (matchingCards.length) visible.push(section)
      }
      library.replaceChildren(...visible)
      for (const select of selects) {
        const key = select.name
        const available = new Set(anatomyStudies.filter(study => matches(study, key)).map(study => study.anatomy[key]))
        for (const option of select.options) option.disabled = Boolean(option.value) && !available.has(option.value)
        select.value = shelfFilters[key]
      }
      clear.disabled = !active
      status.textContent = active ? `${matching.length} ${matching.length === 1 ? 'lesson' : 'lessons'}` : ''
    }

    controls.addEventListener('change', event => {
      const select = event.target
      if (!selects.includes(select)) return
      shelfFilters[select.name] = select.value
      update()
    })
    clear.addEventListener('click', () => {
      for (const {key} of filters) shelfFilters[key] = ''
      update()
      selects[0].focus({preventScroll: true})
    })
    update()
  }

  function showMenu() {
    if (nav.screen === 'menu') shelfScroll = sheet.scrollTop
    nav.segment = null
    nav.mode = 'guided'
    setScreen('menu')
    const active = progress.active
    const {current, repaint} = active === foundation ? {} : studyProgress(active)
    const previous = active === foundation ? foundation : findSegment(active, current)
    sheet.innerHTML = `<div class="pilot-page">
      <div class="pilot-shelf-heading"><h2 tabindex="-1">Painting lessons</h2>
      <button type="button" data-pilot-transfer class="pilot-button">Transfer progress</button></div>
      ${previous ? `<div class="pilot-row pilot-continue"><button type="button" class="pilot-list-link" data-pilot-resume><strong>Continue${repaint ? ' repaint' : ''}</strong><span>${previous === foundation ? esc(foundation.title) : `${esc(active.title)} · ${esc(stageName(previous))}`} <span aria-hidden="true">→</span></span></button>
      ${repaint || active.checkpoint ? `<button type="button" class="pilot-button" data-pilot-start="${active.checkpoint ? 'checkpoint-outline' : 'repaint'}" data-pilot-study-id="${active.key}">Start from outline</button>` : ''}</div>` : ''}
      ${progress.stars.size ? `<section class="pilot-saved"><h3>Saved practice</h3><ul>${[...progress.stars].map(source =>
        `<li><button type="button" class="pilot-button" data-pilot-saved="${esc(source.key)}">${esc(source === blendSource ? foundation.title : `${sourceTitle(source)} · ${source.segment.title}`)}</button>
        ${starButton(source)}</li>`).join('')}</ul></section>` : ''}
      <div class="pilot-filters" role="group" aria-label="Filter lessons">
        ${filters.map(({key, label, all, choices}) => `<label>${label}<select name="${key}"><option value="">${all}</option>${choices.map(choice =>
          `<option value="${esc(choice)}">${esc(choice)}</option>`).join('')}</select></label>`).join('')}
        <button type="button" class="pilot-button">Clear filters</button>
        <span role="status"></span>
      </div>
      <nav class="pilot-unit-nav" aria-label="Lesson units">${units.map((unit, index) =>
        `<a href="#paint-unit-${index}" class="pilot-button">${esc(unit)}</a>`).join('')}</nav>
      <div class="pilot-units">
        ${units.map((unit, index) => `<section class="pilot-unit" id="paint-unit-${index}" data-unit="${esc(unit)}" aria-labelledby="paint-unit-heading-${index}">
        <h2 id="paint-unit-heading-${index}" tabindex="-1">${esc(unit)}</h2>
        <div class="pilot-library">
        ${unit === 'Foundations' ? `
        ${studyCard(brushControlStudy)}
        <article class="pilot-lesson-card">
          <button type="button" class="pilot-card-art pilot-swatch" data-pilot-card="foundation" aria-label="View ${foundation.title} drill">${image(foundation.target, 'Peach and mauve swatches with a softened join', true)}</button>
          <div class="pilot-card-copy"><p class="pilot-kicker">Foundations</p><h3>${foundation.title}</h3>
          <p>${foundationComplete() ? '✓ Complete' : 'Practice softening the join between two colors.'}</p>
          <button type="button" class="pilot-button" data-pilot-start="foundation">${foundationComplete() ? 'Replay drill' : 'Open drill'}</button></div>
        </article>` : ''}
        ${studies.filter(study => study.unit === unit && study !== brushControlStudy).map(studyCard).join('')}
        </div></section>`).join('')}
      </div>
    </div>`
    bindShelfFilters()
    sheet.querySelector('.pilot-unit-nav').addEventListener('click', event => {
      const link = event.target.closest('a')
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      const section = sheet.querySelector(link.hash)
      section.querySelector('h2').focus({preventScroll: true})
      section.scrollIntoView({block: 'start'})
    })
    sheet.scrollTop = shelfScroll
    const returnCard = shelfStudy && sheet.querySelector(`[data-pilot-card="${shelfStudy}"]`)
    if (returnCard) {
      returnCard.focus({preventScroll: true})
      returnCard.scrollIntoView({block: 'nearest'})
    } else focusTitle()
  }

  function showIntro(study = nav.study, {fresh = true} = {}) {
    nav.study = study
    nav.segment = null
    nav.mode = 'guided'
    nav.freshGuided = fresh
    setScreen('intro')
    const lightView = study.independent ? null : study.segments.flatMap(segment => segment.analysis ?? []).find(view => /light/i.test(view.label))
    const caption = study.independent ? study.preview.prediction?.label ?? 'Painting brief' : 'Finished study'
    const alt = study.independent ? study.preview.prediction?.alt ?? caption : caption
    sheet.innerHTML = `<div class="pilot-page pilot-intro">
      <figure><button type="button" class="pilot-card-art" data-pilot-intro-image="target" aria-label="Enlarge ${esc(caption.toLowerCase())}">${image(previewImage(study), alt)}</button><figcaption>${esc(caption)}</figcaption></figure>
      <div><p class="pilot-kicker">${esc(study.light)}</p><h2 tabindex="-1">${esc(study.title)}</h2>
      <p>${esc(study.intro)}</p>
      ${study.checkpoint ? '<p>Your painting carries forward through each step.</p>' : ''}
      <div class="pilot-row">
      ${lightView ? '<button type="button" class="pilot-button" data-pilot-intro-image="light">Light direction</button>' : ''}
      </div><button type="button" class="pilot-button pilot-primary" data-pilot-start="guided">Begin painting <span aria-hidden="true">→</span></button>
      </div></div>`
    sheet.querySelector('[data-pilot-intro-image="light"]')?.addEventListener('click', () => enlarge(lightView.image, lightView.label))
    focusTitle()
  }

  function showFinish() {
    setScreen('finish')
    const {study} = nav
    const first = firstUnfinished()
    const repainted = nav.mode === 'repaint'
    const pending = predictionPending(study.final)
    const caption = pending ? 'Prepared study' : 'Instructor’s finished study'
    const finishCopy = study.drill || study.independent
      ? first ? 'Continue with the first unfinished segment.' : 'Practice any segment from the Lessons shelf.'
      : repainted || study.checkpoint ? 'Review any stage or return to the lesson shelf.' : 'Repaint the study from the outline in one canvas. Your work carries forward as you move through the stages.'
    sheet.innerHTML = `<div class="pilot-page pilot-intro">
      <figure><button type="button" class="pilot-card-art" data-pilot-intro-image="target" aria-label="Enlarge ${pending ? 'prepared study' : 'finished study'}">${image(pending ? study.final.start : study.final.target, caption)}</button><figcaption>${caption}</figcaption></figure>
      <div><p class="pilot-kicker">${esc(study.light)}</p><h2 tabindex="-1">${repainted ? 'Repaint complete' : esc(study.drill && first ? study.title : study.finishTitle)}</h2>
      <p>${esc(finishCopy)}</p>
      <div class="pilot-row">${study.drill || study.independent ? '' : `<button type="button" class="pilot-button pilot-primary" data-pilot-start="${study.checkpoint ? 'checkpoint-outline' : 'repaint'}">${repainted ? 'Repaint again' : 'Start from outline'}</button>`}
      ${currentSource() ? starButton(currentSource()) : ''}
      ${study.checkpoint || study.independent ? '<button type="button" class="pilot-button" data-pilot-return-painting>Back to painting</button>' : ''}
      ${first ? `<button type="button" class="pilot-button" data-pilot-jump="${esc(first.id)}">First unfinished</button>` : ''}
      <button type="button" class="pilot-button" data-pilot-leave>Lessons</button></div></div></div>`
    focusTitle()
  }

  async function enter(segment, mode = nav.mode, {resume = false, restart = false, replay = false, study = nav.study} = {}) {
    if (!segment || nav.pending) return
    const isRecall = segment.kind === 'recall'
    let source
    if (isRecall) {
      source = chooseRecall(study, recallPool(study))
      if (!source) {
        const following = study.guided[study.guided.indexOf(recallSlot) + 1]
        return enter(following, mode, {study, resume})
      }
    }
    const artStudy = source?.study ?? (segment === foundation ? foundation : study)
    nav.pending = true
    lab.setAttribute('aria-busy', 'true')
    try {
      const exercise = source?.segment ?? segment
      loadedStudies.add(artStudy)
      await artStudy.prepare?.(exercise)
      if (isRecall) {
        const previous = recallAttempts.get(study)
        segment = previous?.source === source ? previous : {...exercise, ...recallSlot, source}
      }
      if (mode === 'repaint' && !resume) await study.prepare?.(study.segments[0])
      const blendExercise = artStudy === foundation
      const surfaceStart = mode === 'repaint' && !resume
        ? study.segments[0].startSurface ?? study.segments[0].start : segment.startSurface ?? segment.start
      const continuous = mode === 'repaint' || study.checkpoint
      const surfaceKey = isRecall ? `recall:${recallSession}:${source.key}`
        : mode === 'saved' ? `saved:${segment.id}` : continuous ? `continuous:${repaintSession}` : segment.id
      await api.loadSurface(`${study.id}:${surfaceKey}`,
        surfaceStart, {
          preserveViewport: !restart && continuous && nav.mode === mode && nav.study === study && nav.segment !== null,
          background: paintingBackground(artStudy, segment),
        })
      if (restart) await api.replaceSurface(surfaceStart)
      paintCanvas.setAttribute('aria-label', blendExercise ? 'Paintable peach and mauve color swatch'
        : segment.canvasLabel ?? artStudy.canvasLabel ?? `Paintable ${artStudy.finishTitle.toLowerCase()}`)
      api.setPalette(blendExercise ? sources : artStudy.palette)
      api.activatePreset(segment.actions[0], {announce: false})
      nav.study = study
      nav.segment = segment
      nav.mode = mode
      if (mode !== 'saved') progress.active = segment === foundation ? foundation : study
      if (mode !== 'saved' && segment !== foundation) {
        const saved = studyProgress()
        if (replay) {
          saved.recallSource = undefined
          recallAttempts.delete(study)
          recallSession++
        }
        saved.current = segment.id
        saved.repaint = mode === 'repaint'
        if (isRecall) {
          saved.recallSource = source
          recallAttempts.set(study, segment)
          progress.recall = source === blendSource ? foundation.id : null
        }
      }
      save()
      nav.preview = null
      setScreen('painting')
      renderGuide()
      focusTitle()
    } catch (error) {
      console.error('Could not prepare painting segment', error)
      notice.textContent = 'The study could not load. Open the segment again to retry.'
    } finally {
      nav.pending = false
      lab.removeAttribute('aria-busy')
    }
  }

  function starContents(starred) {
    return `<span aria-hidden="true">${starred ? '★' : '☆'}</span> ${starred ? 'Saved' : 'Save practice'}`
  }

  function starButton(source) {
    const starred = progress.stars.has(source)
    return `<button type="button" class="pilot-button pilot-star" data-pilot-star="${esc(source.key)}" aria-pressed="${starred}" aria-label="Save practice for ${esc(source.segment.title)}">${starContents(starred)}</button>`
  }

  function actionPreset(action) {
    const colors = action.sources ?? (action.color ? [exerciseStudy().palette.find(item => item.color === action.color) ?? {color: action.color}] : [])
    const swatches = colors.map(item => `<i style="--sample:${esc(item.color)}" title="${esc(item.label ?? 'Paint color')}"></i>`).join('')
    const name = action.preset ?? `${toolNames[action.tool]} · ${action.size}`
    const settings = [action.diameter ? `${action.diameter} px` : '', action.strength ? `${action.strength <= 1 ? Math.round(action.strength * 100) : action.strength}%` : ''].filter(Boolean).join(' · ')
    return `<span class="step-preset">${icon(action.tool)}<span class="size-dot" data-size="${esc(action.size)}"></span> <span>${esc(name)}${settings ? ` <small>${settings}</small>` : ''}</span><span class="pilot-swatches" aria-label="${esc(colors.map(item => item.label).filter(Boolean).join(' and '))}" role="img">${swatches}</span></span>`
  }

  function actionRow(action, index, promptOnly) {
    const halfway = action.halfway
    return `<li><button type="button" class="step" data-pilot-action="${index}" aria-pressed="false">
      <span class="step-title"><span class="step-number">${index + 1}</span>${esc(action.title)}</span>
      ${actionPreset(action)}${promptOnly ? '' : `<span class="step-copy">${esc(action.copy)}</span>`}</button>
      ${action.image && !promptOnly ? `<button type="button" class="pilot-button pilot-small pilot-technique" data-pilot-technique="${index}">Stroke path <span aria-hidden="true">↗</span></button>` : ''}
      ${halfway && !promptOnly ? `<figure class="pilot-halfway"><button type="button" class="pilot-target ${exerciseStudy() === foundation ? 'pilot-swatch' : ''}" data-pilot-halfway="${index}" aria-label="Enlarge halfway example">${image(halfway.image, 'Halfway example')}</button><figcaption>${esc(halfway.caption)}</figcaption></figure>` : ''}</li>`
  }

  function renderGuide() {
    const segment = nav.segment
    const isRecall = segment.kind === 'recall' || nav.mode === 'saved'
    const isFoundation = exerciseStudy() === foundation
    const predicting = predictionPending(segment)
    const hasTarget = !predicting && (!isRecall || revealed.has(segment))
    const views = hasTarget ? segment.analysis ?? [] : []
    const {study} = nav
    const source = currentSource()
    const recallObjective = isFoundation ? 'Two-color swatch · Flat light. Soften the join between the colors.'
      : segment.actions.some(action => action.title === segment.title) ? '' : segment.title
    const objective = isRecall ? recallObjective : segment.objective ?? segment.intro
    const currentStep = study.segments.indexOf(segment) + 1
    const mode = nav.mode
    guideScroll.innerHTML = `<div class="guide-heading pilot-guide-heading">
      <p class="pilot-kicker">${mode === 'saved' ? 'Saved practice' : isRecall ? 'Earlier lesson' : isFoundation ? 'Foundations' : mode === 'repaint' ? 'Continuous repaint' : `${study.checkpoint ? 'Checkpoint · ' : ''}${esc(study.light)} · ${currentStep} of ${study.segments.length}`}</p>
      <h2 id="exercise" tabindex="-1">${esc(isRecall ? sourceTitle(source) : segment.title)}</h2></div>
      ${objective ? `<p class="pilot-objective">${esc(objective)}</p>` : ''}
      ${hasTarget ? `<figure class="pilot-target-block"><div class="pilot-figure-head"><strong data-pilot-view-title>Target</strong><button type="button" class="pilot-button pilot-small" data-pilot-before aria-pressed="false">Show start</button></div>
      <button type="button" class="pilot-target ${isFoundation ? 'pilot-swatch' : ''}" data-pilot-target aria-label="Enlarge target. Hold to see start">${image(segment.target, `${segment.title} target`)}</button>
      ${views.length ? `<div class="pilot-views" role="group" aria-label="Analysis views">${views.map((view, index) => `<button type="button" class="pilot-button pilot-small" data-pilot-view="${index}" aria-pressed="false">${esc(view.label)}</button>`).join('')}</div>` : ''}</figure>` : ''}
      ${predicting ? `<figure class="pilot-target-block"><div class="pilot-figure-head"><strong>${esc(segment.prediction.label ?? 'Predict the shadow')}</strong><button type="button" class="pilot-button pilot-small" data-pilot-reveal>Show target</button></div>
      <button type="button" class="pilot-target" data-pilot-prediction aria-label="Enlarge ${esc(segment.prediction.label?.toLowerCase() ?? 'light direction')}">${image(segment.prediction.image, segment.prediction.alt)}</button><figcaption>${esc(segment.prediction.prompt)}</figcaption></figure>` : ''}
      ${isRecall && !predicting ? `<div class="pilot-row"><button type="button" class="pilot-button" data-pilot-recall-hint aria-expanded="false" aria-controls="pilot-recall-hint">Hint</button>${hasTarget ? '' : '<button type="button" class="pilot-button" data-pilot-reveal>Reveal</button>'}${starButton(source)}</div>
      <p id="pilot-recall-hint" class="pilot-hint" role="status" hidden>${esc(segment.recallHint ?? segment.prediction?.prompt ?? segment.actions[0].copy)}</p>` : ''}
      ${predicting ? '' : `<details class="pilot-instructions" ${mode === 'practice' || mode === 'saved' ? '' : 'open'}>
      <summary>Painting actions</summary><ol class="steps">${segment.actions.map((action, i) => actionRow(action, i, isRecall && !hasTarget)).join('')}</ol></details>
      ${hasTarget && !isRecall ? `<dl class="pilot-coaching">${[['Why', segment.why], ['Look for', segment.lookFor], ['Avoid', segment.avoid], ['Finished when', segment.finishedWhen]].filter(([, copy]) => copy).map(([title, copy]) => `<div><dt>${title}</dt><dd>${esc(copy)}</dd></div>`).join('')}</dl>` : ''}
      ${(hasTarget ? segment.repairs ?? [] : []).map((repair, index) => `<details class="pilot-repair"><summary>${esc(repair.title)}</summary>${repair.image ? `<button type="button" class="pilot-target" data-pilot-repair="${index}" aria-label="Enlarge correction">${image(repair.image, repair.title)}</button>` : ''}<p>${esc(repair.copy)}</p></details>`).join('')}
      <div class="pilot-secondary">${hasTarget ? '<button type="button" class="pilot-button" data-pilot-instructor>Use instructor version</button>' : ''}${mode === 'repaint' || study.checkpoint ? '<button type="button" class="pilot-button" data-pilot-clean-start>Use this stage’s clean start</button>' : ''}${isRecall ? '<button type="button" class="pilot-button" data-pilot-retry>Retry</button>' : ''}</div>`}
      ${!isRecall || predicting ? `<div class="pilot-row pilot-practice-actions">${starButton(source)}</div>` : ''}`
    guideScroll.querySelector('.guide-heading').append(swap)
    guideScroll.scrollTop = 0
    footer.innerHTML = `<button type="button" class="pilot-button" data-pilot-back>Back</button><button type="button" class="pilot-button" data-pilot-compare>Compare</button><button type="button" class="pilot-button pilot-primary" data-pilot-next>${isRecall || isFoundation || mode === 'saved' ? 'Continue' : 'Next'} <span aria-hidden="true">→</span></button>`
    syncAction()
    nav.preview = hasTarget ? bindTarget(segment, views) : null
  }

  function syncAction() {
    const preset = api.getPreset()
    guideScroll.querySelectorAll('[data-pilot-action]').forEach(button => {
      const action = nav.segment.actions[Number(button.dataset.pilotAction)]
      const active = preset.tool === action.tool && preset.size === action.size &&
        preset.diameter === action.diameter && preset.strength === action.strength &&
        (!action.color || preset.color === action.color)
      button.setAttribute('aria-pressed', active)
    })
  }

  function bindTarget(segment, views) {
    const target = guideScroll.querySelector('[data-pilot-target]')
    const before = guideScroll.querySelector('[data-pilot-before]')
    const label = guideScroll.querySelector('[data-pilot-view-title]')
    let shown = {image: segment.target, label: 'Target'}
    let held = false
    let beforeOn = false
    let heldTimer
    let startPoint
    function update() {
      target.firstElementChild.src = beforeOn || held ? segment.start : shown.image
      label.textContent = beforeOn || held ? 'Prepared start' : shown.label
      before.setAttribute('aria-pressed', beforeOn || held)
      before.textContent = beforeOn || held ? 'Show target' : 'Show start'
    }
    before.addEventListener('click', () => { beforeOn = !beforeOn; update() })
    target.addEventListener('pointerdown', event => {
      if (event.button !== 0) return
      startPoint = [event.clientX, event.clientY]
      heldTimer = setTimeout(() => { held = true; update() }, 250)
    })
    target.addEventListener('pointermove', event => {
      if (startPoint && Math.hypot(event.clientX - startPoint[0], event.clientY - startPoint[1]) > 10) clearTimeout(heldTimer)
    })
    for (const event of ['pointerup', 'pointerleave', 'pointercancel']) target.addEventListener(event, () => {
      clearTimeout(heldTimer)
      startPoint = null
      if (held) {
        updateAfterHold()
      }
    })
    function updateAfterHold() {
      held = false
      target.dataset.held = 'true'
      update()
      setTimeout(() => { delete target.dataset.held }, 250)
    }
    target.addEventListener('contextmenu', event => event.preventDefault())
    target.addEventListener('click', () => {
      if (target.dataset.held) return
      enlarge(beforeOn ? segment.start : shown.image, beforeOn ? 'Prepared start' : shown.label)
    })
    guideScroll.querySelectorAll('[data-pilot-view]').forEach(button => button.addEventListener('click', () => {
      const active = button.getAttribute('aria-pressed') === 'true'
      guideScroll.querySelectorAll('[data-pilot-view]').forEach(item => item.setAttribute('aria-pressed', item === button && !active))
      shown = active ? {image: segment.target, label: 'Target'} : views[Number(button.dataset.pilotView)]
      beforeOn = false
      update()
    }))
    return action => {
      if (!action.image) return
      guideScroll.querySelectorAll('[data-pilot-view]').forEach(button => button.setAttribute('aria-pressed', false))
      shown = {image: action.image, label: action.title}
      beforeOn = false
      update()
    }
  }

  function openDialog(title, body, className = '') {
    dialog.className = `pilot-dialog ${className}`
    dialog.setAttribute('aria-labelledby', 'pilot-dialog-title')
    dialog.innerHTML = `<header><h2 id="pilot-dialog-title">${esc(title)}</h2><button type="button" class="pilot-button" data-pilot-close autofocus>Close</button></header>${body}`
    if (!dialog.open) dialog.showModal()
  }

  function enlarge(src, title) {
    const swatchView = exerciseStudy() === foundation
    openDialog(title, `<figure class="pilot-enlarged ${swatchView ? 'pilot-swatch' : ''}">${image(src, title)}</figure>`, 'pilot-image-dialog')
  }

  function compare(continueAfter) {
    const segment = nav.segment
    const learner = api.captureSurface().toDataURL()
    const isRecall = segment.kind === 'recall' || nav.mode === 'saved'
    const revealOnClose = predictionPending(segment) || (isRecall && !revealed.has(segment))
    if (revealOnClose) revealed.add(segment)
    openDialog(`Compare · ${segment.title}`, `
      <div class="pilot-compare-options pilot-row">
        <button type="button" class="pilot-button pilot-small" data-pilot-compare-option="gray" aria-pressed="false">Grayscale</button>
        <button type="button" class="pilot-button pilot-small" data-pilot-compare-option="mirror" aria-pressed="false">Mirror</button>
        <button type="button" class="pilot-button pilot-small" data-pilot-compare-option="thumbnail" aria-pressed="false">Thumbnail</button>
        <button type="button" class="pilot-button pilot-small" data-pilot-compare-option="before" aria-pressed="false">Prepared start</button>
        <button type="button" class="pilot-button pilot-small" data-pilot-hold-target>Hold target</button>
      </div>
      <div class="pilot-compare-visual">
        <div class="pilot-compare-frame ${exerciseStudy() === foundation ? 'pilot-swatch' : ''}">
          <div class="pilot-compare-picture">${image(segment.targetSurface ?? segment.target, 'Instructor target')}</div>
          <div class="pilot-compare-picture pilot-compare-attempt">${image(learner, 'Your painting')}</div>
          <span class="pilot-compare-divider" aria-hidden="true"><b>‹ ›</b></span>
          <span class="pilot-compare-tag pilot-attempt-tag">Your painting</span><span class="pilot-compare-tag pilot-target-tag">Instructor target</span>
          <input type="range" min="0" max="100" value="50" aria-label="Compare split position">
        </div>
      </div>
      <div class="pilot-dialog-actions"><div class="pilot-row">${starButton(currentSource())}${isRecall ? '<button type="button" class="pilot-button" data-pilot-retry>Retry</button>' : ''}</div>
      <button type="button" class="pilot-button pilot-primary" ${continueAfter || isRecall ? 'data-pilot-compare-next' : 'data-pilot-close'}>${continueAfter || isRecall ? 'Continue' : 'Back to painting'}</button></div>`, 'pilot-compare-dialog')
    const frame = dialog.querySelector('.pilot-compare-frame')
    const slider = frame.querySelector('input')
    comparison = {segment, revealOnClose}
    slider.addEventListener('input', () => frame.style.setProperty('--split', `${slider.value}%`))
    const hold = dialog.querySelector('[data-pilot-hold-target]')
    hold.addEventListener('pointerdown', event => {
      if (event.button !== 0) return
      hold.setPointerCapture(event.pointerId)
      frame.classList.add('is-hold-target')
    })
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) {
      hold.addEventListener(event, () => frame.classList.remove('is-hold-target'))
    }
    for (const event of ['keydown', 'keyup']) hold.addEventListener(event, key => {
      if (key.code !== 'Space' && key.code !== 'Enter') return
      key.preventDefault()
      frame.classList.toggle('is-hold-target', event === 'keydown')
    })
    dialog.querySelectorAll('[data-pilot-compare-option]').forEach(button => button.addEventListener('click', () => {
      const name = button.dataset.pilotCompareOption
      const active = button.getAttribute('aria-pressed') !== 'true'
      button.setAttribute('aria-pressed', active)
      frame.classList.toggle(`is-${name}`, active)
      if (name === 'before') {
        frame.querySelector('.pilot-compare-attempt img').src = active ? segment.startSurface ?? segment.start : learner
        frame.querySelector('.pilot-attempt-tag').textContent = active ? 'Prepared start' : 'Your painting'
      }
    }))
  }

  function leave() {
    if (nav.pending) return
    if (api.hasPainted()) {
      openDialog('Leave this painting session?', '<p>Lesson progress is saved. This session’s paint and undo history will be cleared.</p><div class="pilot-dialog-actions"><button type="button" class="pilot-button" data-pilot-close>Keep painting</button><button type="button" class="pilot-button pilot-primary" data-pilot-leave-confirm>Leave lesson</button></div>', 'pilot-leave-dialog')
    } else {
      discard()
    }
  }

  function discard() {
    dialog.close()
    api.discardSurfaces()
    for (const study of loadedStudies) study.release?.()
    loadedStudies.clear()
    recallAttempts.clear()
    hiddenLineArt.clear()
    nav.preview = null
    revealed.clear()
    showMenu()
  }

  function move(direction) {
    if (nav.mode === 'saved') {
      if (direction > 0) discard()
      else leave()
      return
    }
    if (nav.segment === foundation) {
      if (direction > 0) showIntro()
      else leave()
      return
    }
    const list = applicableSegments()
    const index = list.findIndex(segment => segment.id === nav.segment.id)
    const destination = list[index + direction]
    if (destination) enter(destination)
    else if (direction > 0) showFinish()
    else showIntro(nav.study, {fresh: false})
  }

  function advance(skipCompare = false) {
    if (nav.pending) return
    const segment = nav.segment
    progress.practiceHistory.set(currentSource(), Date.now())
    if (nav.mode === 'guided') {
      studyProgress().completed.add(segment.id)
      renderTimeline()
    }
    save()
    const milestone = (segment.compare ?? segment === nav.study.segments[3]) || segment === nav.study.final
    if (!skipCompare && milestone && nav.mode !== 'practice' && nav.mode !== 'saved' && !predictionPending(segment)) compare(true)
    else move(1)
  }

  function predictionPending(segment) {
    return Boolean(segment.kind !== 'recall' && segment.prediction &&
      (nav.study.independent || nav.mode === 'guided') && !revealed.has(segment))
  }

  async function instructor(button, useStart = false) {
    if (nav.pending) return
    nav.pending = true
    button.disabled = true
    try {
      const {start, target, startSurface, targetSurface} = nav.segment
      await api.replaceSurface(useStart ? startSurface ?? start : targetSurface ?? target)
      notice.textContent = ''
    } catch (error) {
      console.error('Could not load instructor version', error)
      notice.textContent = 'The instructor version could not load. Try again.'
    } finally {
      nav.pending = false
      button.disabled = false
    }
  }

  function retry() {
    dialog.close()
    api.resetSurface()
    renderGuide()
    focusTitle()
  }

  function resume(study = progress.active) {
    if (study === foundation) return enter(foundation, 'guided', {study: noseStudy})
    const {current, repaint} = studyProgress(study)
    return enter(findSegment(study, current), repaint ? 'repaint' : 'guided', {resume: true, study})
  }

  function jump(id, mode = 'guided', study = nav.study) {
    return enter(findSegment(study, id), mode, {study})
  }

  function start(which, study = nav.study) {
    const opening = studiesByKey.get(which)
    if (opening) return showIntro(opening)
    if (which === foundation.id) return resume(foundation)
    if (which === 'repaint') repaintSession++
    if (which === 'checkpoint-outline') {
      hiddenLineArt.delete(study)
      return enter(study.segments[0], 'guided', {study, restart: nav.screen === 'finish' && nav.study === study})
    }
    return enter(study.segments[0], which, {study, replay: which === 'guided' && nav.freshGuided})
  }

  function toggleStar(source) {
    if (!source) return
    const starred = !progress.stars.delete(source)
    if (starred) progress.stars.add(source)
    save()
    if (nav.screen === 'menu') {
      const index = [...sheet.querySelectorAll('[data-pilot-star]')].findIndex(button => button.dataset.pilotStar === source.key)
      showMenu()
      const buttons = sheet.querySelectorAll('[data-pilot-star]')
      if (buttons.length) buttons[Math.min(index, buttons.length - 1)]?.focus({preventScroll: true})
      else focusTitle()
    } else lab.querySelectorAll('[data-pilot-star]').forEach(button => {
      if (button.dataset.pilotStar !== source.key) return
      button.setAttribute('aria-pressed', starred)
      button.innerHTML = starContents(starred)
    })
  }

  async function openTransfer() {
    openDialog('Transfer painting progress',
      '<div class="pilot-transfer" aria-live="polite">Opening transfer tools…</div>', 'pilot-transfer-dialog')
    const container = dialog.querySelector('.pilot-transfer')
    try {
      const {mountPaintingTransfer} = await import('./paint-transfer.mjs')
      if (!dialog.open || !container.isConnected) return
      container.replaceChildren()
      container.removeAttribute('aria-live')
      mountPaintingTransfer(container, {progressKey, sanitizePaintingProgress})
    } catch {
      container.textContent = 'Transfer tools could not load. Close and try again.'
    }
  }

  lab.addEventListener('click', event => {
    const button = event.target.closest('button')
    if (!button || nav.pending) return
    const {dataset} = button
    const segment = nav.segment
    const study = studiesByKey.get(dataset.pilotStudyId) ?? nav.study
    if (nav.screen === 'menu') shelfStudy = button.closest('.pilot-lesson-card')?.querySelector('[data-pilot-card]')?.dataset.pilotCard
    if (button === lessons || 'pilotLeave' in dataset) leave()
    else if ('pilotLeaveConfirm' in dataset) discard()
    else if ('segment' in dataset) jump(dataset.segment, nav.mode)
    else if ('pilotJump' in dataset) jump(dataset.pilotJump, 'guided', study)
    else if ('pilotReturnPainting' in dataset) enter(segment)
    else if ('pilotStart' in dataset) start(dataset.pilotStart, study)
    else if ('pilotCard' in dataset) start(dataset.pilotCard)
    else if ('pilotSaved' in dataset) {
      const source = sourcesByKey.get(dataset.pilotSaved)
      if (source) enter(source.segment, 'saved', {study: source === blendSource ? noseStudy : source.study})
    }
    else if ('pilotResume' in dataset) resume()
    else if ('pilotResumeStudy' in dataset) resume(studiesByKey.get(dataset.pilotResumeStudy))
    else if ('pilotTransfer' in dataset) openTransfer()
    else if ('pilotAction' in dataset) {
      const action = segment.actions[Number(dataset.pilotAction)]
      api.activatePreset(action)
      syncAction()
      nav.preview?.(action)
    } else if ('pilotHalfway' in dataset) {
      const halfway = segment.actions[Number(dataset.pilotHalfway)].halfway
      enlarge(halfway.image, halfway.caption)
    } else if ('pilotTechnique' in dataset) {
      const action = segment.actions[Number(dataset.pilotTechnique)]
      enlarge(action.image, action.title)
    } else if ('pilotRepair' in dataset) {
      const repair = segment.repairs[Number(dataset.pilotRepair)]
      enlarge(repair.image, repair.title)
    } else if (dataset.pilotIntroImage === 'target') {
      const picture = button.querySelector('img')
      enlarge(picture.src, picture.alt)
    } else if ('pilotPrediction' in dataset) enlarge(segment.prediction.image, segment.prediction.alt ?? 'Light direction')
    else if (button === lineArtButton) {
      const key = lineArtKey()
      if (hiddenLineArt.has(key)) hiddenLineArt.delete(key)
      else hiddenLineArt.add(key)
      syncLineArt()
    } else if ('pilotNext' in dataset) advance()
    else if ('pilotBack' in dataset) move(-1)
    else if ('pilotCompare' in dataset) compare(false)
    else if ('pilotCompareNext' in dataset) {
      dialog.close()
      advance(true)
    } else if ('pilotClose' in dataset) dialog.close()
    else if ('pilotInstructor' in dataset) instructor(button)
    else if ('pilotCleanStart' in dataset) instructor(button, true)
    else if ('pilotStar' in dataset) toggleStar(sourcesByKey.get(dataset.pilotStar))
    else if ('pilotRetry' in dataset) retry()
    else if ('pilotReveal' in dataset) {
      revealed.add(segment)
      renderGuide()
      focusTitle()
    } else if ('pilotRecallHint' in dataset) {
      const hint = guideScroll.querySelector('.pilot-hint')
      hint.hidden = !hint.hidden
      button.setAttribute('aria-expanded', !hint.hidden)
    }
  })

  dialog.addEventListener('close', () => {
    if (dialog.classList.contains('pilot-compare-dialog') && comparison?.revealOnClose &&
        comparison.segment === nav.segment && !nav.pending && nav.screen === 'painting') {
      renderGuide()
      footer.querySelector('[data-pilot-compare]').focus({preventScroll: true})
    }
    if (!dialog.open) {
      comparison = undefined
      dialog.replaceChildren()
    }
  })
  rail.addEventListener('click', () => syncAction())
  guideToggle.addEventListener('click', () => { guideOpen = !guide.hidden })
  theme.addEventListener('click', () => {
    progress.dark = document.documentElement.dataset.theme === 'dark'
    save()
  })
  swap.addEventListener('click', () => {
    progress.swapped = workspace.dataset.swapped === 'true'
    save()
  })
  if (progress.dark) theme.click()
  if (progress.swapped) swap.click()
  showMenu()
  if (progress.active === foundation || studyProgress(progress.active).current) await resume()
}
