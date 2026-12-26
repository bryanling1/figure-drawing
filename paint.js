import {chapters, renderStudy} from './paint-course.js'
import {createStudio} from './paint-engine.js'

const get = id => document.getElementById(id)
const course = chapters.flatMap((ch, chapterIndex) => ch.lessons.map(lesson => ({...lesson, chapterIndex})))
const lessons = new Map(course.map(lesson => [lesson.id, lesson]))
const searchable = course.map(lesson => ({
  lesson, text:[chapters[lesson.chapterIndex].title, lesson.topic, lesson.phase, lesson.title].join(' ').toLowerCase()
}))
const empty = () => ({done:{}, visits:{}, stars:{}, theme:'light', last:null})
function parseProgress(text) {
  const value = JSON.parse(text)
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('Invalid progress')
  const next = empty()
  for (const [id, done] of Object.entries(value.done || {})) {
    if (lessons.has(id) && done === true) next.done[id] = true
  }
  for (const [id, visit] of Object.entries(value.visits || {})) {
    const lesson = lessons.get(id)
    if (!lesson || !visit || typeof visit !== 'object') continue
    const limit = 3 * lesson.examples.length + Number(lesson.examples.length > 1) + Number(lesson.chapterIndex > 0)
    const clamp = n => Math.min(limit - 1, Math.max(0, Number.isInteger(n) ? n : 0))
    const unlocked = clamp(visit.unlocked)
    const grades = {}
    for (const [i, grade] of Object.entries(visit.grades || {})) {
      if (/^\d+$/.test(i) && +i < limit && Number.isFinite(grade)) grades[i] = Math.round(Math.max(0, Math.min(grade, 100)))
    }
    const prior = lessons.get(visit.recall?.id)
    next.visits[id] = {step:Math.min(clamp(visit.step), unlocked), unlocked, grades}
    if (prior && prior.chapterIndex < lesson.chapterIndex && Number.isInteger(visit.recall.example) && prior.examples[visit.recall.example]) {
      next.visits[id].recall = {id:prior.id, example:visit.recall.example}
    }
  }
  for (const [key, starred] of Object.entries(value.stars || {})) {
    const split = key.lastIndexOf('/')
    if (starred === true && /^\d+$/.test(key.slice(split + 1)) && lessons.get(key.slice(0, split))?.examples[+key.slice(split + 1)]) next.stars[key] = true
  }
  if (lessons.has(value.last)) next.last = value.last
  if (value.theme === 'dark') next.theme = 'dark'
  return next
}

let progress
try { progress = parseProgress(localStorage.getItem('paintV1') || '{}') }
catch { progress = empty() }

function saveProgress() {
  try { localStorage.setItem('paintV1', JSON.stringify(progress)); return true }
  catch { return false }
}

let active, engine, animation = 0, paintToken = 0, draftTimer, draftDirty, draftKey, completedScreen, draftDb
const pendingDrafts = new Map()

function openDraftDb() {
  draftDb ||= new Promise((resolve, reject) => {
    const request = indexedDB.open('learn-everything-paint', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('drafts')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
    request.onblocked = () => reject(Error('Draft storage blocked'))
  })
  return draftDb
}

async function readDraft(key) {
  if (pendingDrafts.has(key)) return pendingDrafts.get(key)
  try {
    const db = await openDraftDb()
    return await new Promise((resolve, reject) => {
      const request = db.transaction('drafts').objectStore('drafts').get(key)
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  } catch { return undefined }
}

async function writeDraft(key, image) {
  pendingDrafts.set(key, image)
  try {
    const db = await openDraftDb()
    await new Promise((resolve, reject) => {
      const transaction = db.transaction('drafts', 'readwrite')
      transaction.objectStore('drafts').put(image, key)
      transaction.oncomplete = resolve
      transaction.onerror = () => reject(transaction.error)
      transaction.onabort = () => reject(transaction.error)
    })
    if (pendingDrafts.get(key) === image) pendingDrafts.delete(key)
  } catch {
    if (draftKey === key && get('draft-status')) get('draft-status').textContent = 'Draft stays in this tab while storage is unavailable.'
  }
}

function flushDraft() {
  clearTimeout(draftTimer)
  if (!engine || !draftDirty) return
  draftDirty = false
  writeDraft(draftKey, engine.snapshot())
}

addEventListener('pagehide', flushDraft)
document.addEventListener('visibilitychange', () => { if (document.hidden) flushDraft() })

function node(tag, text, className) {
  const item = document.createElement(tag)
  if (text != null) item.textContent = text
  if (className) item.className = className
  return item
}

function button(text, action, className) {
  const item = node('button', text, className)
  item.type = 'button'
  item.onclick = action
  return item
}

function showDialog(title, ...children) {
  get('dialog-title').textContent = title
  get('dialog-content').replaceChildren(...children)
  if (!get('paint-dialog').open) get('paint-dialog').showModal()
}
get('close-dialog').onclick = () => get('paint-dialog').close()

function applyTheme() {
  document.documentElement.dataset.theme = progress.theme
  document.querySelector('meta[name="theme-color"]').content = progress.theme === 'dark' ? '#171321' : '#f6f2ed'
}

function mergeProgress(imported) {
  for (const [id, visit] of Object.entries(imported.visits)) {
    const existing = progress.visits[id]
    if (!existing) {
      progress.visits[id] = visit
      continue
    }
    if (visit.unlocked > existing.unlocked) existing.step = visit.step
    existing.unlocked = Math.max(visit.unlocked, existing.unlocked)
    for (const [index, grade] of Object.entries(visit.grades)) {
      existing.grades[index] = Math.max(existing.grades[index] || 0, grade)
    }
    existing.recall ||= visit.recall
  }
  Object.assign(progress.done, imported.done)
  Object.assign(progress.stars, imported.stars)
  progress.last ||= imported.last
}

get('settings').onclick = () => {
  const toggle = node('input')
  toggle.type = 'checkbox'
  toggle.checked = progress.theme === 'dark'
  const label = node('label', null, 'setting-row')
  label.append(toggle, 'Dark appearance')
  toggle.onchange = () => {
    progress.theme = toggle.checked ? 'dark' : 'light'
    applyTheme()
    saveProgress()
  }
  const field = node('textarea', null, 'dialog-input')
  field.setAttribute('aria-label', 'Painting progress backup')
  field.placeholder = 'Paste a progress backup'
  const status = node('p')
  status.setAttribute('role', 'status')
  const actions = node('div', null, 'exercise-buttons')
  actions.append(button('Copy progress', async () => {
    field.value = JSON.stringify(progress)
    try {
      await navigator.clipboard.writeText(field.value)
      status.textContent = 'Progress copied.'
    } catch {
      field.focus()
      field.select()
      status.textContent = 'Use Copy to save the selected progress.'
    }
  }), button('Restore progress', () => {
    try {
      const supplied = JSON.parse(field.value)
      if (!supplied?.done || !supplied?.visits || !supplied?.stars) throw Error('Invalid backup')
      mergeProgress(parseProgress(field.value))
      if (!saveProgress()) throw Error('Storage unavailable')
      showHome()
      status.textContent = 'Progress restored.'
    } catch { status.textContent = 'Enter a valid painting progress backup. Device storage must be available.' }
  }))
  const starred = node('details')
  const updateStars = () => {
    const keys = Object.keys(progress.stars)
    starred.replaceChildren(node('summary', 'Starred recalls (' + keys.length + ')'))
    for (const key of keys) {
      const split = key.lastIndexOf('/')
      const lesson = lessons.get(key.slice(0, split))
      const example = lesson?.examples[Number(key.slice(split + 1))]
      if (!example) continue
      starred.append(button('Unstar ' + lesson.title + ' · ' + (example.view || example.title), () => {
        delete progress.stars[key]
        saveProgress()
        updateStars()
      }, 'lesson-row'))
    }
  }
  updateStars()
  showDialog('Settings', label, starred, node('p', 'Backups contain completion, grades and starred drills. Canvas drafts stay on this device.'), field, actions, status)
}

function preview(study, example, canvas = node('canvas'), fraction = 1, sweep) {
  const {base, target, lines, seed} = study
  if (canvas.width !== base.width) canvas.width = base.width
  if (canvas.height !== base.height) canvas.height = base.height
  const context = canvas.getContext('2d')
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.drawImage(base, 0, 0)
  const reveal = sweep ? sweep.left + fraction * (sweep.right - sweep.left) : fraction * canvas.width
  function region(layer, x, width) {
    context.save()
    context.beginPath()
    context.rect(x, 0, width, canvas.height)
    context.clip()
    context.globalCompositeOperation = example.blend || 'source-over'
    context.drawImage(layer, 0, 0)
    context.restore()
  }
  if (seed && fraction < 1) {
    const boundary = fraction === 0 ? 0 : reveal
    region(seed, boundary, canvas.width - boundary)
  }
  if (fraction > 0) region(target, 0, fraction === 1 ? canvas.width : reveal)
  context.drawImage(lines, 0, 0)
  return canvas
}

function demoSweep(study) {
  const {target, seed} = study
  const {width, height} = target
  const context = target.getContext('2d')
  const pixels = context.getImageData(0, 0, width, height).data
  const before = seed?.getContext('2d').getImageData(0, 0, width, height).data
  const columns = []
  let left = width, right = 0
  for (let x = 0; x < width; x += 6) {
    let sum = 0, count = 0
    for (let y = 0; y < height; y += 5) {
      const i = (y * width + x) * 4
      const changed = before ? Math.abs(before[i + 3] - pixels[i + 3]) +
        Math.abs(before[i] - pixels[i]) + Math.abs(before[i + 1] - pixels[i + 1]) + Math.abs(before[i + 2] - pixels[i + 2]) : pixels[i + 3]
      if (changed < 24) continue
      sum += y
      ++count
    }
    if (count) {
      columns.push({x, y:sum / count})
      left = Math.min(left, x)
      right = Math.max(right, x)
    }
  }
  if (!columns.length) return {left:0, right:width, columns:[{x:width / 2, y:height / 2}]}
  return {left, right, columns}
}

function demoPoint(canvas, point, color, tool) {
  const context = canvas.getContext('2d')
  const radius = tool === 'airbrush' || tool === 'glow' || tool === 'blur' ? 21 : 10
  context.save()
  context.fillStyle = color || '#5d3494'
  context.lineWidth = 3
  context.strokeStyle = '#fff'
  context.shadowColor = '#24192b99'
  context.shadowBlur = 5
  context.beginPath()
  context.arc(point.x, point.y, radius, 0, 2 * Math.PI)
  context.fill()
  context.stroke()
  context.restore()
}

function openReference(study, example) {
  const reference = preview(study, example)
  reference.className = 'reference-modal'
  reference.setAttribute('role', 'img')
  reference.setAttribute('aria-label', example.title + ' painted reference')
  showDialog('Painted reference', reference, node('p', example.instruction))
}

const firstIncomplete = () => course.find(lesson => !progress.done[lesson.id])
function buildLibrary() {
  const terms = get('search-lessons').value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const match = terms.length
    ? new Set(searchable.filter(row => terms.every(term => row.text.includes(term))).map(row => row.lesson.id))
    : null
  const opened = new Set(Array.from(get('chapter-list').querySelectorAll('details.chapter[open]'), detail => +detail.dataset.chapter))
  const current = lessons.get(progress.last) || firstIncomplete() || course[0]
  const chaptersShown = chapters.map((chapter, i) => {
    const visible = match ? chapter.lessons.filter(lesson => match.has(lesson.id)) : chapter.lessons
    if (!visible.length) return null
    const outer = node('details', null, 'chapter')
    outer.dataset.chapter = i
    outer.open = Boolean(match) || opened.has(i) || i === current?.chapterIndex
    const summary = node('summary')
    const completed = chapter.lessons.filter(lesson => progress.done[lesson.id]).length
    summary.append(node('span', String(i + 1).padStart(2, '0'), 'chapter-number'),
      node('span', chapter.title), node('small', completed + ' / ' + chapter.lessons.length))
    const content = node('div', null, 'chapter-content')
    const makeRows = group => group.map(lesson => {
      const name = lesson.topic && lesson.phase && lesson.title === lesson.topic ? lesson.phase : lesson.title
      const row = button(name, () => navigate(lesson.id), 'lesson-row')
      row.dataset.lesson = lesson.id
      if (progress.done[lesson.id]) row.append(node('small', 'Completed', 'lesson-status'))
      else if (progress.visits[lesson.id]?.unlocked) row.append(node('small', 'In progress', 'lesson-status'))
      return row
    })
    const groups = new Map()
    for (const lesson of visible) {
      const topic = lesson.topic || ''
      if (!groups.has(topic)) groups.set(topic, [])
      groups.get(topic).push(lesson)
    }
    if (groups.size <= 1) content.append(...makeRows(visible))
    else for (const [title, group] of groups) {
      if (!title || group.length === 1) {
        content.append(...makeRows(group))
        continue
      }
      const topic = node('details', null, 'topic')
      topic.open = Boolean(match) || group.some(lesson => lesson.id === progress.last)
      const itemSummary = node('summary', title)
      itemSummary.append(node('small', group.filter(l => progress.done[l.id]).length + ' / ' + group.length))
      topic.append(itemSummary, ...makeRows(group))
      content.append(topic)
    }
    outer.append(summary, content)
    return outer
  }).filter(Boolean)
  get('chapter-list').replaceChildren(...(chaptersShown.length ? chaptersShown : [node('p', 'No lessons match your search.')]))
}

get('search-lessons').addEventListener('input', buildLibrary)

function stopStudio() {
  cancelAnimationFrame(animation)
  ++paintToken
  flushDraft()
  engine?.destroy()
  engine = null
}

function showHome() {
  stopStudio()
  active = null
  get('paint-home').hidden = false
  get('paint-lesson').hidden = true
  document.body.classList.remove('workspace-mode')
  updateFullscreen()
  get('lesson-content').replaceChildren()
  const count = Object.keys(progress.done).length
  get('course-progress').max = course.length
  get('course-progress').value = count
  get('progress-label').textContent = count + ' of ' + course.length + ' complete'
  const current = lessons.get(progress.last)
  const next = current && !progress.done[current.id] ? current : firstIncomplete() || current || course[0]
  get('resume-course').textContent = current ? count === course.length ? 'Practice again →' : 'Continue course →' : 'Start course →'
  get('resume-course').onclick = () => navigate(next.id)
  buildLibrary()
}

function getPrior(lesson) {
  const earlier = course.filter(item => item.chapterIndex < lesson.chapterIndex)
  const completed = earlier.filter(item => progress.done[item.id])
  const pool = completed.length ? completed : earlier
  const choices = pool.flatMap(item => item.examples.map((_, example) => ({
    id:item.id, example, weight:progress.stars[item.id + '/' + example] ? 5 : 1
  })))
  let pick = Math.random() * choices.reduce((sum, item) => sum + item.weight, 0)
  for (const {id, example, weight} of choices) {
    pick -= weight
    if (pick < 0) return {id, example}
  }
}

function makePlan(lesson, visit) {
  const steps = lesson.examples.flatMap((example, i) => ['demo', 'copy', 'memory'].map(type => ({type, example, i})))
  if (lesson.examples.length > 1) steps.push({type:'delayed', example:lesson.examples[0], i:0})
  const recall = visit.recall
  if (recall) steps.push({
    type:'recall', example:lessons.get(recall.id).examples[recall.example], i:recall.example, source:lessons.get(recall.id)
  })
  return steps
}

function navigate(id) {
  if (id) {
    const hash = '#' + encodeURIComponent(id)
    if (location.hash !== hash) history.pushState(null, '', hash)
    openLesson(id)
  } else {
    if (location.hash) history.pushState(null, '', location.pathname + location.search)
    showHome()
    window.scrollTo(0, 0)
  }
}

function openFromLocation() {
  let id
  try { id = decodeURIComponent(location.hash.slice(1)) } catch {}
  if (lessons.has(id)) openLesson(id)
  else showHome()
}
addEventListener('popstate', openFromLocation)

function openLesson(id) {
  const lesson = lessons.get(id)
  const visit = progress.visits[id] ||= {step:0, unlocked:0, grades:{}}
  if (!visit.recall && lesson.chapterIndex) visit.recall = getPrior(lesson)
  active = {lesson, visit, plan:makePlan(lesson, visit)}
  progress.last = id
  completedScreen = false
  saveProgress()
  get('paint-home').hidden = true
  get('paint-lesson').hidden = false
  renderStep()
}

const typeLabels = {demo:'Watch', copy:'Copy', memory:'Recall', delayed:'Delayed recall', recall:'Earlier chapter recall'}
const stepDescription = step => [typeLabels[step.type], step.source?.title, step.example.view || step.example.title].filter(Boolean).join(' · ')

function jump(index) {
  if (index < 0 || index > active.visit.unlocked || index >= active.plan.length) return
  active.visit.step = index
  completedScreen = false
  saveProgress()
  renderStep()
}

function continueStep() {
  const {visit, plan, lesson} = active
  const next = visit.step + 1
  if (next >= plan.length) {
    progress.done[lesson.id] = true
    completedScreen = true
    saveProgress()
    renderStep()
  } else {
    visit.unlocked = Math.max(visit.unlocked, next)
    jump(next)
  }
}

function updateNav() {
  const {lesson, plan, visit} = active
  get('lesson-label').textContent = lesson.title
  get('lesson-progress').max = plan.length
  get('lesson-progress').value = completedScreen ? plan.length : visit.step + 1
  get('section-count').textContent = completedScreen ? 'Complete' : (visit.step + 1) + ' / ' + plan.length
  get('previous-step').disabled = visit.step === 0 && !completedScreen
  get('next-step').disabled = completedScreen || visit.step + 1 > visit.unlocked || visit.step + 1 >= plan.length
}
get('back-to-course').onclick = () => navigate(null)
get('previous-step').onclick = () => jump(active.visit.step - (completedScreen ? 0 : 1))
get('next-step').onclick = () => jump(active.visit.step + 1)
get('step-list').onclick = () => {
  const list = node('div', null, 'section-list')
  active.plan.forEach((step, index) => {
    const row = button(stepDescription(step), () => {
      get('paint-dialog').close()
      jump(index)
    })
    row.disabled = index > active.visit.unlocked
    const score = active.visit.grades[index]
    if (Number.isFinite(score)) row.append(node('small', score + '%'))
    if (index === active.visit.step) row.setAttribute('aria-current', 'step')
    list.append(row)
  })
  showDialog('Lesson sections', list)
}

get('fullscreen').onclick = async () => {
  if (document.fullscreenElement) {
    await document.exitFullscreen()
    document.body.classList.remove('workspace-mode')
  } else if (document.body.classList.contains('workspace-mode')) {
    document.body.classList.remove('workspace-mode')
  } else {
    try {
      if (!document.documentElement.requestFullscreen) throw Error('Use workspace mode')
      await document.documentElement.requestFullscreen()
    } catch { document.body.classList.add('workspace-mode') }
  }
  updateFullscreen()
}

function updateFullscreen() {
  const expanded = document.fullscreenElement || document.body.classList.contains('workspace-mode')
  const label = expanded ? 'Exit full screen' : 'Full screen'
  get('fullscreen').setAttribute('aria-label', label)
  get('fullscreen').title = label
}
document.addEventListener('fullscreenchange', updateFullscreen)

function faceLocator(example) {
  const kind = example.kind
  if (!['eye','nose','mouth','ear'].includes(kind)) return null
  const view = example.variant || 0
  const paths = [
    {
      head:'M17 49C10 16 29 5 52 5C75 5 94 16 87 49L82 66Q76 81 59 94Q52 100 45 94Q28 81 22 66Z',
      eye:'M25 49Q36 42 46 49Q36 54 25 49ZM58 49Q68 42 79 49Q68 54 58 49Z',
      nose:'M51 53L45 65Q51 70 58 65', mouth:'M39 77Q52 72 66 77Q53 84 39 77Z',
      ear:'M17 47Q8 40 9 54L18 65M87 47Q96 40 95 54L86 65'
    },
    {
      head:'M15 50C7 21 25 5 50 5C75 5 90 26 89 49L96 59L88 72Q83 90 66 95Q40 91 31 77L18 65Z',
      eye:'M39 49Q51 41 63 48Q50 55 39 49ZM74 48Q81 44 87 48',
      nose:'M72 50L84 63Q78 69 69 64', mouth:'M59 76Q73 72 86 76Q74 82 59 76Z',
      ear:'M26 48Q16 40 14 53Q14 64 27 66'
    },
    {
      head:'M15 54C7 25 25 5 52 6Q85 6 83 43L86 51L97 62L85 66L83 72L85 79L81 88Q72 100 49 91Q28 82 16 64Z',
      eye:'M69 48Q76 43 83 47Q77 53 69 48Z',
      nose:'M83 47L86 51L97 62L85 66', mouth:'M72 75Q79 72 84 75L85 79Q78 81 72 75Z',
      ear:'M40 48Q25 40 24 55Q24 68 42 65'
    }
  ][view]
  if (!paths) return null
  const draw = (size, highlight) => {
    const canvas = node('canvas')
    canvas.width = canvas.height = size
    const context = canvas.getContext('2d')
    context.scale(size / 104, size / 104)
    context.lineJoin = context.lineCap = 'round'
    const head = new Path2D(paths.head)
    context.fillStyle = '#f5dccb'
    context.strokeStyle = '#684858'
    context.lineWidth = 2.2
    context.fill(head)
    context.stroke(head)
    for (const part of ['ear','eye','nose','mouth']) {
      const mark = new Path2D(paths[part])
      if (part === kind) {
        context.lineWidth = highlight ? 12 : 9
        context.strokeStyle = '#de9fe7'
        context.stroke(mark)
      }
      context.lineWidth = 2.2
      context.strokeStyle = '#684858'
      context.stroke(mark)
    }
    canvas.setAttribute('role', 'img')
    canvas.setAttribute('aria-label', 'Face diagram with ' + kind + ' highlighted')
    return canvas
  }
  const open = button('', () => {
    const diagram = draw(328, true)
    diagram.className = 'locator-modal'
    showDialog('Where the ' + kind + ' sits', diagram, node('p', example.view || 'Face placement'))
  }, 'face-locator')
  const miniature = draw(104, false)
  miniature.setAttribute('aria-hidden', 'true')
  open.append(miniature, node('span', 'Locate on face ↗'))
  return open
}

function makeCopy(step) {
  const {example} = step
  const aside = node('aside', null, 'exercise-copy')
  const lesson = step.source || active.lesson
  const title = lesson.topic || example.title
  const pass = lesson.title.startsWith(title + ' · ') ? lesson.title.slice(title.length + 3) : lesson.phase
  const mode = [typeLabels[step.type], pass].filter(Boolean).join(' · ')
  aside.append(node('p', mode, 'eyebrow'), node('h1', title))
  const details = [example.view, example.lighting].filter(value => value && value !== title).join(' · ')
  if (details) aside.append(node('p', details, 'study-meta'))
  const isCopy = step.type === 'copy' || step.type === 'demo'
  aside.append(node('p', isCopy ? example.instruction : example.prompt))
  const locator = faceLocator(example)
  if (locator) aside.append(locator)
  return aside
}

function showDemo(step, study) {
  const {example} = step
  const grid = node('article', null, 'lesson-grid demo')
  const panel = node('div', null, 'art-panel')
  const canvas = preview(study, example)
  canvas.setAttribute('role', 'img')
  canvas.setAttribute('aria-label', example.title + ' paint demonstration')
  panel.append(canvas)
  const aside = makeCopy(step)
  if (example.why) aside.append(node('p', example.why))
  if (example.tip) aside.append(node('p', example.tip, 'tip'))
  const legend = node('div', null, 'legend')
  legend.setAttribute('aria-label', 'Lesson palette')
  for (const color of example.palette || []) {
    const swatch = node('span')
    swatch.style.backgroundColor = color
    swatch.title = color
    if (color === example.color) swatch.classList.add('active-swatch')
    legend.append(swatch)
  }
  const controls = node('div', null, 'demo-controls')
  let sweep
  const toggle = button('Before pass', () => {
    cancelAnimationFrame(animation)
    const before = toggle.textContent === 'Before pass'
    toggle.textContent = before ? 'After pass' : 'Before pass'
    preview(study, example, canvas, before ? 0 : 1)
  })
  const replay = () => {
    cancelAnimationFrame(animation)
    toggle.textContent = 'Before pass'
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      preview(study, example, canvas)
      return
    }
    sweep ||= demoSweep(study)
    const fill = example.tool === 'fill'
    const start = performance.now()
    function frame(now) {
      const fraction = Math.min(1, Math.max(0, (now - start - 200) / 950))
      const boardFill = fill ? Number(fraction > .46) : fraction
      preview(study, example, canvas, boardFill, sweep)
      if (fraction < 1) {
        const i = fill ? Math.floor(sweep.columns.length / 2) : Math.round(fraction * (sweep.columns.length - 1))
        demoPoint(canvas, sweep.columns[i], example.color, example.tool)
      }
      if (fraction < 1) animation = requestAnimationFrame(frame)
    }
    animation = requestAnimationFrame(frame)
  }
  controls.append(button('Replay', replay), toggle, button('Try it →', continueStep, 'primary'))
  aside.append(legend, controls)
  grid.append(panel, aside)
  get('lesson-content').append(grid)
  replay()
}

function gradingNote(score) {
  if (score >= 85) return 'Strong match in placement and color.'
  if (score >= 60) return 'Check the edges and how much of the shape you covered.'
  return 'Compare the painted area, value and color with the reference, then try again.'
}

function showExercise(step, study, token) {
  const {example} = step
  const grid = node('article', null, 'lesson-grid exercise')
  const panel = node('div', null, 'painting-panel')
  const host = node('div')
  host.id = 'painting-studio'
  panel.append(host)
  const aside = makeCopy(step)
  if (step.type === 'copy') {
    const reference = button('', () => openReference(study, example), 'reference-preview')
    reference.append(preview(study, example), node('span', 'Enlarge reference ↗'))
    aside.append(reference)
  }
  const controls = node('div', null, 'exercise-buttons')
  if (step.type !== 'copy') controls.append(button('Hint', () => openReference(study, example)))
  if (step.type === 'recall') {
    const key = step.source.id + '/' + step.i
    const star = button('', () => {
      if (progress.stars[key]) delete progress.stars[key]
      else progress.stars[key] = true
      saveProgress()
      labelStar()
    })
    const labelStar = () => {
      const starred = Boolean(progress.stars[key])
      star.textContent = starred ? '★ Starred' : '☆ Star for review'
      star.setAttribute('aria-pressed', String(starred))
    }
    labelStar()
    controls.append(star)
  }
  const status = node('small', '', 'study-meta')
  status.id = 'draft-status'
  status.setAttribute('role', 'status')
  const result = node('div', null, 'grade-result')
  result.setAttribute('aria-live', 'polite')
  const gradeControls = node('div', null, 'grade-actions')
  let showingReference = false
  const check = button('Check my painting', () => {
    if (engine.hasWork && !engine.hasWork()) {
      status.textContent = 'Paint the assigned pass before checking.'
      return
    }
    renderGrade(engine.score())
  }, 'primary')
  check.disabled = true
  const compare = button('Compare on canvas', () => {
    showingReference = !showingReference
    engine.reveal(showingReference)
    compare.textContent = showingReference ? 'Show my painting' : 'Compare on canvas'
    check.disabled = showingReference
    retry.disabled = showingReference
  })
  const retry = button('Retry pass', () => {
    engine.clear()
    delete active.visit.grades[active.visit.step]
    saveProgress()
    result.hidden = true
    gradeControls.hidden = true
    check.disabled = true
  })
  gradeControls.append(compare, retry, button('Continue →', continueStep, 'primary'))
  function renderGrade(score, save = true) {
    if (save) {
      active.visit.grades[active.visit.step] = score
      saveProgress()
      flushDraft()
    }
    result.replaceChildren(node('b', score + '% match'), node('p', gradingNote(score)))
    result.hidden = false
    gradeControls.hidden = false
  }
  result.hidden = gradeControls.hidden = true
  controls.append(check)
  aside.append(controls, result, gradeControls, status)
  grid.append(panel, aside)
  get('lesson-content').append(grid)
  const key = active.lesson.id + '/' + active.visit.step + '/' + (step.source?.id || '') + '/' + step.i
  const grade = active.visit.grades[active.visit.step]
  readDraft(key).then(draft => {
    if (token !== paintToken) return
    draftKey = key
    engine = createStudio(host, {
      ...example, ...study, draft,
      requireColor:step.type !== 'copy' && example.tool !== 'blur' && !draft,
      onChange:() => {
        if (token !== paintToken) return
        check.disabled = engine?.hasWork ? !engine.hasWork() : false
        status.textContent = ''
        if (!result.hidden) {
          result.hidden = true
          gradeControls.hidden = true
          delete active.visit.grades[active.visit.step]
          saveProgress()
        }
        draftDirty = true
        clearTimeout(draftTimer)
        draftTimer = setTimeout(flushDraft, 300)
      }
    })
    check.disabled = !draft
    if (Number.isFinite(grade)) renderGrade(grade, false)
  }).catch(error => {
    status.textContent = 'The painting canvas could not open. Reload this lesson to try again.'
    console.error(error)
  })
}

function showCompletion() {
  const {lesson, visit} = active
  const next = course[course.findIndex(item => item.id === lesson.id) + 1]
  const box = node('section', null, 'complete-panel')
  box.append(node('p', 'Lesson complete', 'eyebrow'), node('h1', lesson.title))
  const grades = Object.values(visit.grades)
  if (grades.length) box.append(node('p', 'Average practice match ' + Math.round(grades.reduce((sum, value) => sum + value, 0) / grades.length) + '%.'))
  const controls = node('div', null, 'complete-actions')
  if (next) controls.append(button('Next lesson →', () => navigate(next.id), 'primary'))
  controls.append(button('Back to course', () => navigate(null)))
  box.append(controls)
  get('lesson-content').append(box)
}

function renderStep() {
  stopStudio()
  if (get('paint-dialog').open) get('paint-dialog').close()
  get('lesson-content').replaceChildren()
  updateNav()
  window.scrollTo(0, 0)
  if (completedScreen) {
    showCompletion()
    return
  }
  const step = active.plan[active.visit.step]
  const study = renderStudy(step.example)
  if (step.type === 'demo') showDemo(step, study)
  else showExercise(step, study, paintToken)
}

applyTheme()
const hero = lessons.get('82-detail')?.examples[1] || course[0]?.examples[0]
if (hero) get('hero-art').append(preview(renderStudy(hero), hero))
openFromLocation()
