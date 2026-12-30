import {anatomy, anatomyGridKeys} from './anatomy.mjs'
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
  elbow: 'Profile', hand: 'Back', knee: 'Three-quarter', foot: 'Profile',
}

function createStudy(key, content, {
  title, finishTitle, intro, recallAfter, drill = false, light = 'Soft daylight', previewIndex = -1,
  independent = false, subject, view, gender, hairLength, checkpoint = false, unit = drill ? 'Foundations' : 'Profile features',
}) {
  const guided = content.segments.flatMap((segment, index) =>
    !drill && !checkpoint && !independent && index === recallAfter ? [segment, recallSlot] : [segment])
  const [prefix, feature] = key.split('-')
  const angled = prefix === 'quarter' || prefix === 'front'
  const anatomy = drill ? undefined : {
    subject: subject ?? (angled ? feature[0].toUpperCase() + feature.slice(1) : title.replace(/ in profile$/, '')),
    view: view ?? (angled ? (prefix === 'quarter' ? 'Three-quarter' : 'Front') : anatomyViews[key]),
    light, gender, hairLength,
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
    title: 'Lips in profile', finishTitle: 'Lips study', view: 'Side', recallAfter: 5,
    intro: 'Turn the upper and lower lip with large color shapes. Use the seam and the shadow beneath the lower lip to show how the forms project.',
  }),
  ...anatomy.map(({key, content, options}) => createStudy(key, content, options)),
]
const studiesByKey = new Map(studies.map(study => [study.key, study]))
const studiesById = new Map(studies.map(study => [study.id, study]))
const retiredNoseStudies = new Map(studies.filter(study => study.key.startsWith('nose-female-')).map(study => {
  const key = study.key.replace('nose-female-', 'nose-male-')
  const segments = new Map(study.guided.map(({id}) => [id.replace(study.key, key), id]))
  return [key, {study, segments}]
}))
const frontNose = studiesByKey.get('front-nose')
retiredNoseStudies.set('nose-male-front-daylight', {
  study: frontNose,
  segments: new Map([
    ...['bridge', 'tip', 'shadow', 'details', 'light'].map((stage, index) =>
      [`nose-male-front-daylight-${stage}`, frontNose.segments[index].id]),
    [recallSlot.id, recallSlot.id],
  ]),
})

function sharedNoseProgress(saved) {
  const records = saved?.otherStudies
  let merged = records
  for (const [key, {study, segments}] of retiredNoseStudies) {
    const retired = records?.[key]
    if (!retired) continue
    if (merged === records) merged = {...records}
    const shared = merged[study.id]
    const sharedCurrent = findSegment(study, shared?.current)?.id
    const retiredCurrent = segments.get(retired.current)
    // Keep the active cursor. Inactive conflicts use the existing shared
    // cursor, or the retired cursor if this is the only valid saved step.
    const resumeRetired = Boolean(retiredCurrent && (saved.activeStudy === key || !sharedCurrent))
    const completed = Array.isArray(shared?.completed) ? shared.completed : []
    const retiredCompleted = Array.isArray(retired.completed) ? retired.completed : []
    const otherSource = resumeRetired ? shared?.recallSource : retired.recallSource
    const resume = resumeRetired ? retired : shared
    merged[study.id] = {
      completed: [...new Set([...completed, ...retiredCompleted.map(id => segments.get(id)).filter(Boolean)])],
      current: resumeRetired ? retiredCurrent : sharedCurrent,
      repaint: resume?.repaint,
      recallSource: resume?.recallSource ?? otherSource,
    }
    delete merged[key]
  }
  return merged
}

export const paintingStudySegments = Object.freeze(Object.fromEntries([
  [foundation.id, Object.freeze([foundation.id])],
  ...studies.map(study => [study === noseStudy ? 'nose' : study.id,
    Object.freeze(study.segments.map(segment => segment.id))]),
]))
const paintingSegmentTotal = Object.values(paintingStudySegments).reduce((sum, segments) => sum + segments.length, 0)

export function paintingProgress(record) {
  let completed = 0
  const otherStudies = sharedNoseProgress(record)
  for (const [study, ids] of Object.entries(paintingStudySegments)) {
    const stages = study === 'foundation' || study === 'nose' ? record?.completed : otherStudies?.[study]?.completed
    if (Array.isArray(stages)) completed += ids.filter(id => stages.includes(id)).length
  }
  return {completed, total: paintingSegmentTotal}
}

const blendSource = {study: foundation, segment: foundation, key: 'foundation/foundation'}
const practiceSources = [blendSource, ...studies.flatMap(study => study.segments.map(segment =>
  ({study, segment, key: `${study.key}/${segment.id}`})))]
const sourcesByKey = new Map(practiceSources.map(source => [source.key, source]))
const units = [...new Set(studies.map(study => study.unit))]
const courseOrder = units.flatMap(unit => studies.filter(study => study.unit === unit).flatMap(study =>
  study === brushControlStudy ? [study, foundation] : [study]))
const studyOrder = new Map(courseOrder.map((study, index) => [study, index]))
const menuGroups = [
  ['Head and face', [
    ['Brows', 'brow'], ['Eyes', 'eye'], ['Lashes', 'lashes'],
    ['Ears', 'ear'], ['Nose', 'nose'], ['Cheeks', 'cheek'], ['Lips', 'lips'],
    ['Chin', 'chin'], ['Jaw', 'jaw'], ['Hair', 'chestnut-lock'], ['Combined face', 'combined-face'],
  ]],
  ['Upper body', [
    ['Neck', 'collarbone'], ['Shoulders', 'shoulder'], ['Upper back', 'upper-back'], ['Chest', 'chest'],
    ['Abdomen', 'abdomen'], ['Lower back', 'lower-back'], ['Arms', 'arm-female-front-daylight'],
    ['Upper arm', 'flexed-bicep'], ['Elbow', 'elbow'], ['Forearm', 'forearm'], ['Hands', 'hand'],
    ['Combined upper body', 'combined-torso'],
  ]],
  ['Lower body', [
    ['Hips', 'hip-tilt'], ['Thigh', 'thigh'], ['Knees', 'knee'], ['Shin', 'shin'], ['Calf', 'calf'],
    ['Feet', 'foot'], ['Combined lower body', 'combined-leg'],
  ]],
  ['Other studies', [
    ['Foundations', 'brush-control'], ['Clothing & shoes', 'structured-jacket'], ['Accessories', 'leather-bag'],
    ['Portrait lighting', 'overcast-portrait'], ['Full characters', 'daylight-walk'],
    ['Assignments', 'lighting-assignment'], ['Saved practice'],
  ]],
]
const subjectGroups = new Map([
  ['Brow', 'Brows'], ['Eye', 'Eyes'], ['Ear', 'Ears'], ['Cheek', 'Cheeks'],
  ['Face', 'Combined face'], ['Full head', 'Combined face'],
  ['Back', 'Lower back'], ['Chest and pectorals', 'Chest'],
  ['Torso', 'Combined upper body'], ['Arm', 'Combined upper body'], ['Hand', 'Hands'],
  ['Hip', 'Hips'], ['Knee', 'Knees'], ['Foot', 'Feet'], ['Leg', 'Combined lower body'],
])
const unitGroups = new Map([
  ['Clothing and Materials', 'Clothing & shoes'], ['Advanced lighting', 'Portrait lighting'],
])
const combinedMenuSubjects = new Set(['Combined face', 'Combined upper body', 'Combined lower body'])
const matrixMenuSubjects = new Set(['Brows', 'Neck', 'Shoulders', 'Upper back', 'Portrait lighting'])
const menuStudies = new Map(menuGroups.flatMap(([, subjects]) => subjects.map(([subject]) => [subject, []])))

function menuSubject(study) {
  if (study.independent) return 'Assignments'
  const subject = study.anatomy?.subject
  return subjectGroups.get(subject) ?? unitGroups.get(study.unit) ?? (menuStudies.has(subject) ? subject : study.unit)
}

for (const study of studies) menuStudies.get(menuSubject(study)).push(study)

export function paintingMenuLocation(key) {
  if (key === foundation.id) return {subject: 'Foundations'}
  const study = studiesByKey.get(key) ?? studiesById.get(key) ?? retiredNoseStudies.get(key)?.study
  if (study) {
    const {gender, hairLength} = study.anatomy ?? {}
    return {subject: menuSubject(study), gender, ...(hairLength && {hairLength})}
  }
}

const lightingOrder = ['Daylight', 'Side light', 'Rim light', 'Neon']
const viewOrder = ['Front', '¾ front', 'Back', '¾ back', 'Side', 'Above', 'Below']
const earViewOrder = ['Front', '¾ front', 'Side', '¾ rear', 'Rear']
const lightCaption = light => ({'Soft daylight': 'Daylight', 'Golden rim light': 'Rim light', 'Cyan and pink neon': 'Neon'}[light] ?? light)
// Older records used the same question ID before each study's cast shadow stage.
const afterLightQuestion = {nose: 'cast-shadow', eye: 'eye-cast-shadow', lips: 'lips-cast-shadow'}
const stageName = segment => segment.kind === 'recall' ? 'Earlier lesson' : segment.title
const previewImage = study => study.independent ? study.preview.prediction?.image ?? study.preview.start : study.preview.target
const paintingBackground = (study, segment) => segment?.background ?? study.background
const icon = id => `<svg aria-hidden="true"><use href="#icon-${id}"/></svg>`
const menuIcon = path => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`
const chevron = menuIcon('m9 5 7 7-7 7')
const searchIcon = menuIcon('M17.3 17.3 22 22M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z')
const checkpointIcon = menuIcon('m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5')
const lightingIcons = {
  Daylight: icon('sun'),
  'Side light': menuIcon('M12 3a9 9 0 1 0 0 18M12 3a9 9 0 1 1 0 18M12 3v18'),
  'Rim light': menuIcon('M2 21c2-3 4-3 6-4-1-4 0-12 4-12s5 8 4 12c2 1 4 1 6 4'),
  Neon: menuIcon('M12 2c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z'),
}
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
  const retired = retiredNoseStudies.get(ref.study)
  if (retired) return sourcesByKey.get(`${retired.study.key}/${retired.segments.get(ref.segment)}`)
  return sourcesByKey.get(`${ref.study}/${ref.segment}`)
}

function sourceTitle({study}) {
  if (study === foundation) return study.title
  return study.anatomy
    ? [study.anatomy.subject, study.anatomy.gender ?? study.anatomy.hairLength, study.anatomy.view, study.light].filter(Boolean).join(' · ')
    : study.title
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
  const otherStudies = sharedNoseProgress(saved)
  const byStudy = new Map(studies.map(study => [study, readStudyProgress(study,
    study === noseStudy ? saved : otherStudies?.[study.id])]))
  const active = studiesByKey.get(saved?.activeStudy) ?? retiredNoseStudies.get(saved?.activeStudy)?.study
  const foundationActive = saved?.activeStudy === foundation.id || saved?.current === foundation.id
  const stars = new Set(Array.isArray(saved?.stars) ? saved.stars.map(readSource).filter(Boolean) : [])
  if (saved?.starred === true) stars.add(blendSource)
  const practiceHistory = new Map()
  for (const [key, timestamp] of Object.entries(saved?.practiceHistory ?? {})) {
    const [study, segment, extra] = key.split('/')
    const source = extra === undefined && readSource({study, segment})
    if (source && Number.isFinite(timestamp) && timestamp > (practiceHistory.get(source) ?? 0)) {
      practiceHistory.set(source, timestamp)
    }
  }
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

  const courseProgress = document.createElement('div')
  courseProgress.className = 'pilot-course-progress'
  timeline.after(courseProgress)
  if (hub) {
    hub.innerHTML = menuIcon('m15 5-7 7 7 7')
    hub.setAttribute('aria-label', 'Back to Learn Everything')
    hub.title = 'Back to Learn Everything'
  }
  theme.insertAdjacentHTML('beforeend', '<span class="pilot-theme-label" aria-hidden="true">Dark mode</span><span class="pilot-theme-switch" aria-hidden="true"></span>')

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
  let shelfStudy
  let shelfReturn
  let sidebarScroll
  let menuQuery = ''
  let searchOpen = false
  const menuScroll = new Map()
  const initialMenu = paintingMenuLocation(progress.active.key ?? progress.active.id)
  let menuSubjectName = progress.active === foundation || progress.active !== noseStudy || progress.byStudy.get(noseStudy).current
    ? initialMenu.subject : 'Upper back'
  const menuGenders = new Map(initialMenu.gender ? [[initialMenu.subject, initialMenu.gender]] : [])
  let menuHairLength = initialMenu.hairLength ?? 'Short'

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
    if (nav.screen === 'menu' && screen !== 'menu') rememberMenuScroll()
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
    courseProgress.hidden = nav.screen !== 'menu'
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

  function progressBar(done, total) {
    return `<span class="pilot-progress-track" aria-hidden="true"><i style="--pilot-progress:${total ? done / total * 100 : 0}%"></i></span>`
  }

  function completion(study) {
    if (study === foundation) return {done: Number(foundationComplete()), total: 1}
    const {completed} = studyProgress(study)
    return {
      done: study.segments.filter(segment => completed.has(segment.id)).length,
      total: study.segments.length,
    }
  }

  function studyPreview(study, alt = '', lazy = false) {
    const markup = image(study === foundation ? foundation.target : previewImage(study), alt, lazy)
    return study.preparePreview ? markup.replace('<img', `<img data-pilot-preview="${esc(study.key)}"`) : markup
  }

  async function prepareStudyPreviews() {
    const previews = [...sheet.querySelectorAll('[data-pilot-preview]')]
    const batchSize = 4
    for (let start = 0; start < previews.length; start += batchSize) {
      const batch = previews.slice(start, start + batchSize).filter(element => element.isConnected)
      await Promise.all(batch.map(element => {
        const study = studiesByKey.get(element.dataset.pilotPreview)
        return study.preparePreview().then(src => { if (element.isConnected) element.src = src }, () => {})
      }))
    }
  }

  function menuThumbnail(study) {
    return study ? studyPreview(study, '', true) : ''
  }

  function menuSearch() {
    const query = menuQuery.trim().toLowerCase()
    let found = false
    for (const group of sheet.querySelectorAll('.pilot-subject-group')) {
      let groupFound = false
      const region = group.querySelector('h3').textContent
      for (const button of group.querySelectorAll('[data-pilot-subject]')) {
        const subject = button.dataset.pilotSubject
        const terms = [region, subject, ...menuStudies.get(subject).flatMap(study =>
          [study.title, study.anatomy?.subject, study.anatomy?.view, study.anatomy?.gender, study.anatomy?.hairLength, study.light]),
        ...(subject === 'Foundations' ? [foundation.title] : [])]
        button.hidden = !terms.join(' ').toLowerCase().includes(query)
        groupFound ||= !button.hidden
      }
      group.hidden = !groupFound
      found ||= groupFound
    }
    sheet.querySelector('.pilot-search-empty').hidden = found
  }

  function menuSubjectButton(subject, preview) {
    const items = subject === 'Foundations' ? [foundation, ...menuStudies.get(subject)] : menuStudies.get(subject)
    let done = 0
    let total = 0
    for (const study of items) {
      const count = completion(study)
      done += count.done
      total += count.total
    }
    return `<button type="button" class="pilot-subject" data-pilot-subject="${esc(subject)}" aria-pressed="${menuSubjectName === subject}"${total ? ` aria-description="${done} of ${total} painting segments complete"` : ''}>
      <span class="pilot-subject-art">${menuThumbnail(studiesByKey.get(preview)) || menuIcon('m2 5 5 1 5-2 5 2 5-1v15l-5 1-5-2-5 2-5-1V5Zm10 0v14')}</span>
      <span class="pilot-subject-copy"><strong>${esc(subject)}</strong>${total ? progressBar(done, total) : ''}</span>
      ${chevron}
    </button>`
  }

  function menuSidebar() {
    const groups = menuGroups.map(([region, subjects], index) => `<section class="pilot-subject-group" aria-labelledby="pilot-region-${index}">
      <h3 id="pilot-region-${index}">${esc(region)}</h3>
      ${subjects.map(([subject, preview]) => menuSubjectButton(subject, preview)).join('')}
    </section>`).join('')
    return `<aside class="pilot-menu-sidebar" aria-labelledby="pilot-subjects-heading">
      <div class="pilot-sidebar-heading">
        <div><h2 id="pilot-subjects-heading">Body parts</h2><button type="button" class="pilot-search-button" data-pilot-search aria-label="Search lesson categories" aria-expanded="${searchOpen}" aria-controls="pilot-subject-search">${searchIcon}</button></div>
        <input id="pilot-subject-search" class="pilot-subject-search" type="search" aria-label="Search lesson categories" placeholder="Search lessons" value="${esc(menuQuery)}"${searchOpen ? '' : ' hidden'}>
      </div>
      <nav class="pilot-subjects" aria-label="Lesson categories">${groups}
        <p class="pilot-search-empty" role="status" hidden>No matching subjects</p>
      </nav>
      <div class="pilot-menu-tools">
        <button type="button" data-pilot-transfer class="pilot-button">Transfer progress</button>
      </div>
    </aside>`
  }

  function studyTile(study, {showName = true, showDetails = false, active = false} = {}) {
    const key = study.key ?? study.id
    const {done, total} = completion(study)
    const complete = done === total
    const description = `${done} of ${total} painting segments complete`
    const label = `View ${study.title} ${study === foundation ? 'drill' : 'lesson'}${study.drill || study === foundation ? '' : `, ${study.light}`}`
    const details = showDetails && study.anatomy && !study.independent
      ? [study.anatomy.view, lightCaption(study.light)].filter(Boolean).join(' · ') : ''
    const artBackground = !showName && ['Ears', 'Nose', 'Cheeks', 'Hair', 'Combined face'].includes(menuSubjectName)
      ? ` style="background:${esc(study.background)}"` : ''
    return `<button type="button" class="pilot-study-tile" data-pilot-study="${esc(study === noseStudy ? key : study.id)}" data-pilot-card="${esc(key)}"${study === foundation ? ' data-pilot-start="foundation"' : ''} aria-label="${esc(label)}" aria-description="${description}"${active ? ' aria-current="true"' : ''} title="${esc(study.title)}">
      <span class="pilot-study-art"${artBackground}>${menuThumbnail(study)}</span>
      ${showName ? `<span class="pilot-study-name">${esc(study.title)}${details ? `<span class="pilot-study-details">${esc(details)}</span>` : ''}</span>` : ''}
      ${complete ? '<span class="pilot-study-check" aria-hidden="true">✓</span>' : done ? progressBar(done, total) : ''}
    </button>`
  }

  function menuMatrix(items, featured, authoredOrder = false) {
    const lights = [...new Set(items.map(study => lightCaption(study.anatomy.light)))]
    const ordered = [...lightingOrder.filter(light => lights.includes(light)), ...lights.filter(light => !lightingOrder.includes(light))]
    const hasMultipleSubjects = new Set(items.map(study => study.anatomy.subject)).size > 1
    const rows = new Map()
    for (const study of items) {
      const {subject, view, light} = study.anatomy
      const row = hasMultipleSubjects ? `${subject} · ${view}` : view || subject
      if (!rows.has(row)) rows.set(row, new Map())
      const cells = rows.get(row)
      const column = lightCaption(light)
      if (!cells.has(column)) cells.set(column, [])
      cells.get(column).push(study)
    }
    const views = [...rows.keys()]
    const orderedViews = menuSubjectName === 'Ears' ? earViewOrder.filter(view => rows.has(view)) :
      authoredOrder && !['Cheeks', 'Lips', 'Jaw'].includes(menuSubjectName)
      ? views : [...viewOrder.filter(view => rows.has(view)), ...views.filter(view => !viewOrder.includes(view))]
    const matrixClass = {Eyes: ' pilot-eye-matrix', Ears: ' pilot-ear-matrix', Nose: ' pilot-nose-matrix', Cheeks: ' pilot-cheek-matrix',
      Hair: ' pilot-hair-matrix', 'Combined face': ' pilot-face-matrix', Hands: ' pilot-hand-matrix', Feet: ' pilot-foot-matrix'}[menuSubjectName] ?? ''
    return `<div class="pilot-matrix-wrap"><table class="pilot-matrix${matrixClass}" aria-label="${esc(menuSubjectName)} studies" style="--pilot-columns:${ordered.length}">
      <thead><tr><td></td>${ordered.map(light => `<th scope="col"><span>${lightingIcons[light] ?? ''}${esc(light)}</span></th>`).join('')}</tr></thead>
      <tbody>${orderedViews.map(view => `<tr><th scope="row">${esc(view)}</th>
        ${ordered.map(light => {
          const cell = rows.get(view).get(light) ?? []
          return `<td>${cell.map(study => studyTile(study, {showName: cell.length > 1, active: study === featured})).join('')}</td>`
        }).join('')}
      </tr>`).join('')}</tbody>
    </table></div>`
  }

  function menuTiles(items, featured) {
    return items.length ? `<div class="pilot-menu-gallery">${items.map(study =>
      studyTile(study, {showDetails: true, active: study === featured})).join('')}</div>` : ''
  }

  function menuCheckpointLinks(items) {
    return items.length ? `<div class="pilot-checkpoints">${items.map(study => {
      const {done, total} = completion(study)
      return `<button type="button" class="pilot-checkpoint-link" data-pilot-card="${esc(study.key)}" data-pilot-study="${esc(study.id)}" aria-description="${done} of ${total} painting segments complete">
        ${checkpointIcon}<strong>${esc(study.title)}</strong>${done === total ? '<span class="pilot-study-check" aria-hidden="true">✓</span>' : ''}${chevron}
      </button>`
    }).join('')}</div>` : ''
  }

  function continueBanner(featured, current, matrix) {
    if (!featured) return ''
    const study = featured
    const repaint = study !== foundation && studyProgress(study).repaint
    const steps = study === foundation ? [foundation] : applicableSegments(study, repaint ? 'repaint' : 'guided')
    const step = current ? steps.findIndex(segment => segment.id === current.id) + 1 : 1
    const view = study.anatomy?.view
    const title = view && matrix && study.anatomy.subject === menuSubjectName && !study.checkpoint
      ? `${view} view · ${lightCaption(study.anatomy.light)}` : study.title
    const action = current
      ? study === progress.active ? 'data-pilot-resume' : `data-pilot-resume-study="${esc(study.key)}"`
      : `data-pilot-start="${esc(study.key ?? study.id)}"`
    return `<div class="pilot-menu-continue">
      <span class="pilot-continue-art"${['Hair', 'Combined face'].includes(menuSubjectName) ? ` style="background:${esc(study.background)}"` : ''}>${menuThumbnail(study)}</span>
      <div><strong>${esc(title)}</strong><span>${step ? `Step ${step} of ${steps.length}` : esc(stageName(current))}</span></div>
      <button type="button" class="pilot-button pilot-primary" ${action}>${current ? repaint ? 'Continue repaint' : 'Continue' : 'Open lesson'} <span aria-hidden="true">→</span></button>
    </div>`
  }

  function renderMenuContent() {
    const subject = menuSubjectName
    const studiesInGroup = menuStudies.get(subject)
    const genders = ['Female', 'Male'].filter(gender => studiesInGroup.some(study => study.anatomy?.gender === gender))
    const gender = menuGenders.get(subject) ?? genders[0]
    const hairLengths = subject === 'Hair' ? ['Short', 'Long'].filter(length =>
      studiesInGroup.some(study => study.anatomy?.hairLength === length)) : []
    const items = (subject === 'Foundations' ? [foundation, ...studiesInGroup] : studiesInGroup).filter(study =>
      (genders.length < 2 || !study.anatomy?.gender || study.anatomy.gender === gender) &&
      (hairLengths.length < 2 || !study.anatomy?.hairLength || study.anatomy.hairLength === menuHairLength))
    const regular = items.filter(study => !study.checkpoint)
    const checkpoints = items.filter(study => study.checkpoint)
    const gridStudies = regular.filter(study => anatomyGridKeys.has(study.key))
    const hasGrid = gridStudies.length > 0
    const isCombined = combinedMenuSubjects.has(subject) && !hasGrid
    const matrix = hasGrid || matrixMenuSubjects.has(subject)
    const primary = hasGrid ? gridStudies : isCombined ? items : regular
    const additional = hasGrid ? items.filter(study => !anatomyGridKeys.has(study.key)) : []
    const lessons = subject === 'Hair' && hasGrid ? gridStudies : isCombined ? items : regular.length ? regular : checkpoints
    const finished = items.filter(study => {
      const {done, total} = completion(study)
      return done === total
    })
    const inProgress = study => study === foundation
      ? progress.active === foundation : Boolean(studyProgress(study).current)
    const active = items.includes(progress.active) && inProgress(progress.active) ? progress.active : undefined
    const resuming = active ?? items.find(study => inProgress(study) && !finished.includes(study))
    const featured = resuming ?? primary.find(study => !finished.includes(study)) ??
      regular.find(study => !finished.includes(study))
    const current = resuming === foundation ? foundation : resuming && findSegment(resuming, studyProgress(resuming).current)
    const heading = `<div class="pilot-menu-heading">
      <div><h2 id="pilot-menu-heading" tabindex="-1">${esc(subject)}</h2>
        ${lessons.length ? `<p>${lessons.filter(study => finished.includes(study)).length} of ${lessons.length} ${lessons.length === 1 ? 'lesson' : 'lessons'}</p>` : ''}</div>
      ${genders.length > 1 ? `<div class="pilot-genders" role="group" aria-label="Study models">${genders.map(option =>
        `<button type="button" data-pilot-gender="${option}" aria-pressed="${option === gender}">${option}</button>`).join('')}</div>` : ''}
      ${hairLengths.length > 1 ? `<div class="pilot-genders" role="group" aria-label="Hair length">${hairLengths.map(option =>
        `<button type="button" data-pilot-hair-length="${option}" aria-pressed="${option === menuHairLength}">${option}</button>`).join('')}</div>` : ''}
    </div>`
    const gallery = subject === 'Saved practice'
      ? `<section class="pilot-saved" aria-label="Saved painting exercises">${progress.stars.size ? `<ul>${[...progress.stars].map(source =>
        `<li><button type="button" class="pilot-button" data-pilot-saved="${esc(source.key)}">${esc(source === blendSource ? foundation.title : `${sourceTitle(source)} · ${source.segment.title}`)}</button>
        ${starButton(source)}</li>`).join('')}</ul>` : '<p>Save an exercise while painting to find it here.</p>'}</section>`
      : matrix
        ? menuMatrix(primary, featured, hasGrid)
        : menuTiles(primary, featured)
    const links = isCombined ? '' : menuCheckpointLinks(hasGrid
      ? checkpoints.filter(study => anatomyGridKeys.has(study.key)) : checkpoints)
    const extras = additional.length ? `<section class="pilot-menu-extras" aria-labelledby="pilot-extras-heading">
      <h3 id="pilot-extras-heading">Additional studies</h3>
      ${menuTiles(additional.filter(study => !study.checkpoint), featured)}
      ${menuCheckpointLinks(additional.filter(study => study.checkpoint))}
    </section>` : ''
    const globalResume = progress.active !== resuming && inProgress(progress.active)
      ? `<button type="button" class="pilot-menu-resume-link pilot-button" data-pilot-resume>Continue ${esc(progress.active.title)} <span aria-hidden="true">→</span></button>` : ''
    const content = sheet.querySelector('.pilot-menu-content')
    content.innerHTML = `${heading}${continueBanner(featured, current, matrix && primary.includes(featured))}${gallery}${links}${extras}${globalResume}`
    content.scrollTop = menuScroll.get(subject) ?? 0
    prepareStudyPreviews()
  }

  function rememberMenuScroll() {
    const sidebar = sheet.querySelector('.pilot-menu-sidebar')
    const content = sheet.querySelector('.pilot-menu-content')
    if (sidebar) sidebarScroll = sidebar.scrollTop
    if (content) menuScroll.set(menuSubjectName, content.scrollTop)
  }

  function showSelectedSubject({showRegion = false} = {}) {
    const selected = sheet.querySelector('[data-pilot-subject][aria-pressed="true"]')
    if (showRegion) selected?.closest('.pilot-subject-group').scrollIntoView({block: 'start'})
    selected?.scrollIntoView({block: 'nearest'})
  }

  function chooseMenuSubject(subject) {
    rememberMenuScroll()
    menuSubjectName = subject
    for (const button of sheet.querySelectorAll('[data-pilot-subject]')) {
      button.setAttribute('aria-pressed', button.dataset.pilotSubject === subject)
    }
    renderMenuContent()
  }

  function showMenu() {
    if (nav.screen === 'menu') rememberMenuScroll()
    nav.segment = null
    nav.mode = 'guided'
    setScreen('menu')
    const {completed, total} = paintingProgress(serializeProgress(progress))
    const percentage = Math.round(completed / total * 100)
    courseProgress.innerHTML = `${progressBar(completed, total)}<span>${percentage}% complete</span>`
    sheet.innerHTML = `<div class="pilot-menu">${menuSidebar()}
      <section class="pilot-menu-content" aria-labelledby="pilot-menu-heading"></section>
    </div>`
    if (offline) sheet.querySelector('.pilot-menu-tools').append(offline)
    const search = sheet.querySelector('.pilot-subject-search')
    search.addEventListener('input', () => {
      menuQuery = search.value
      menuSearch()
    })
    renderMenuContent()
    menuSearch()
    const sidebar = sheet.querySelector('.pilot-menu-sidebar')
    if (sidebarScroll === undefined) showSelectedSubject({showRegion: true})
    else sidebar.scrollTop = sidebarScroll
    const returnButton = shelfStudy
      ? [...sheet.querySelectorAll('[data-pilot-card]')].find(button => button.dataset.pilotCard === shelfStudy)
      : shelfReturn && sheet.querySelector(shelfReturn)
    if (returnButton) {
      returnButton.focus({preventScroll: true})
      returnButton.scrollIntoView({block: 'nearest'})
    } else sheet.querySelector('#pilot-menu-heading').focus({preventScroll: true})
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
    const {done, total} = completion(study)
    const {current, repaint} = studyProgress(study)
    const previous = findSegment(study, current)
    const first = firstUnfinished(study)
    sheet.innerHTML = `<div class="pilot-page pilot-intro">
      <figure><button type="button" class="pilot-card-art" data-pilot-intro-image="target" aria-label="Enlarge ${esc(caption.toLowerCase())}">${studyPreview(study, alt)}</button><figcaption>${esc(caption)}</figcaption></figure>
      <div><p class="pilot-kicker">${esc(study.light)}</p><h2 tabindex="-1">${esc(study.title)}</h2>
      <p>${esc(study.intro)}</p>
      <p>${done} of ${total} painting segments complete</p>
      ${study.checkpoint ? '<p>Your painting carries forward through each step.</p>' : ''}
      <div class="pilot-row">
      ${lightView ? '<button type="button" class="pilot-button" data-pilot-intro-image="light">Light direction</button>' : ''}
      </div><div class="pilot-row">
      <button type="button" class="pilot-button pilot-primary" data-pilot-start="guided">Begin painting <span aria-hidden="true">→</span></button>
      ${done === total ? '<button type="button" class="pilot-button" data-pilot-start="practice">Practice</button>' : ''}
      ${previous && (study.checkpoint || repaint) ? `<button type="button" class="pilot-button" data-pilot-start="${study.checkpoint ? 'checkpoint-outline' : 'repaint'}">Start from outline</button>` : ''}
      </div>
      ${previous ? `<button type="button" class="pilot-list-link" data-pilot-resume-study="${esc(study.key)}"><strong>Continue${repaint ? ' repaint' : ''}</strong><span>${esc(stageName(previous))} <span aria-hidden="true">→</span></span></button>` : ''}
      ${first && done ? `<button type="button" class="pilot-list-link" data-pilot-jump="${esc(first.id)}"><strong>First unfinished</strong><span>${esc(stageName(first))} <span aria-hidden="true">→</span></span></button>` : ''}
      </div></div>`
    sheet.querySelector('[data-pilot-intro-image="light"]')?.addEventListener('click', () => enlarge(lightView.image, lightView.label))
    prepareStudyPreviews()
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
    if (nav.screen === 'menu') {
      if ('pilotSearch' in dataset) {
        searchOpen = !searchOpen
        const search = sheet.querySelector('.pilot-subject-search')
        button.setAttribute('aria-expanded', searchOpen)
        search.hidden = !searchOpen
        if (searchOpen) search.focus()
        else {
          menuQuery = search.value = ''
          menuSearch()
          showSelectedSubject()
        }
        return
      }
      if ('pilotSubject' in dataset) {
        chooseMenuSubject(dataset.pilotSubject)
        return
      }
      if ('pilotGender' in dataset) {
        menuGenders.set(menuSubjectName, dataset.pilotGender)
        menuScroll.delete(menuSubjectName)
        renderMenuContent()
        sheet.querySelector(`[data-pilot-gender="${dataset.pilotGender}"]`).focus({preventScroll: true})
        return
      }
      if ('pilotHairLength' in dataset) {
        menuHairLength = dataset.pilotHairLength
        menuScroll.delete(menuSubjectName)
        renderMenuContent()
        sheet.querySelector(`[data-pilot-hair-length="${menuHairLength}"]`).focus({preventScroll: true})
        return
      }
      if ('pilotCard' in dataset || 'pilotStart' in dataset || 'pilotResume' in dataset ||
          'pilotResumeStudy' in dataset || 'pilotSaved' in dataset) {
        shelfStudy = dataset.pilotCard
        const attribute = [...button.attributes].find(item => ['data-pilot-start', 'data-pilot-resume',
          'data-pilot-resume-study', 'data-pilot-saved'].includes(item.name))
        shelfReturn = attribute ? `[${attribute.name}="${CSS.escape(attribute.value)}"]` : undefined
      }
    }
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
