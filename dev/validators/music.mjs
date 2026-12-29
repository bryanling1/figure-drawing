import { createContext, runInContext } from 'node:vm'

function evaluateLesson({ p, i, kind, param, target }, specs) {
  if (!p.tracks[i]) return 'unknown instrument'
  if (kind === 'notes') {
    if (!target.length || target.some(({ s, p: pitch, d, v }) =>
      !Number.isInteger(s) || s < 0 ||
      !Number.isInteger(d) || d < 1 || s + d > 16 * (p.bars || 1) ||
      !Number.isInteger(pitch) || pitch < 24 || pitch > 84 ||
      !Number.isInteger(v) || v < 1 || v > 127)) return 'invalid target notes'
    return
  }
  if (kind === 'song') {
    if (!target.length || target.some((pattern) => !p.patterns[pattern])) return 'unknown arrangement pattern'
    return
  }
  if (kind === 'tempo') {
    if (!Number.isFinite(target) || target <= 0) return 'invalid target tempo'
    return
  }
  if (kind === 'fx') {
    if (!specs[param]) return `unknown mixer control ${param}`
    const [, min, max, step] = specs[param]
    const steps = (target - min) / step
    if (!Number.isFinite(target) || target < min || target > max || Math.abs(steps - Math.round(steps)) > 0.001) {
      return `invalid value for mixer control ${param}`
    }
    return
  }
  return `unknown lesson type ${kind}`
}

export function validateMusic(readText, fail) {
  const context = createContext()
  context.window = context
  for (const filename of ['audio.js', 'lessons.js']) {
    runInContext(readText(filename), context, { filename, timeout: 5000 })
  }
  const { chapters, make, sequence, review } = context.MusicCourse
  const lessonIds = new Set()
  let reviewTasks = 0
  if (!chapters.length) fail('Music: the course has no chapters')

  for (const [j, chapter] of chapters.entries()) {
    const location = `Music chapter ${j + 1} (${chapter.title})`
    if (!chapter.title || !chapter.fl || !chapter.brief || !Number.isFinite(chapter.bpm) || chapter.bpm <= 0) {
      fail(`${location}: missing title, transfer instructions, brief, or valid tempo`)
    }
    if (chapter.lessons.length !== 6) fail(`${location}: expected six lessons, found ${chapter.lessons.length}`)
    for (const lesson of chapter.lessons) {
      if (!lesson.id || lessonIds.has(lesson.id)) fail(`${location}: missing or duplicate lesson ID ${lesson.id}`)
      lessonIds.add(lesson.id)
      if (!lesson.name || !lesson.code || !lesson.why) fail(`${location}, lesson ${lesson.id}: missing name, target or explanation`)
      try {
        const problem = evaluateLesson(make(lesson), context.Sound.specs)
        if (problem) fail(`${location}, lesson ${lesson.id}: ${problem}`)
      } catch (error) {
        fail(`${location}, lesson ${lesson.id}: could not load target (${error.message})`)
      }
    }
    try {
      const ids = new Set()
      const tasks = review(j)
      reviewTasks += tasks.length
      if (!tasks.length) fail(`${location}: missing review tasks`)
      for (const task of tasks) {
        if (!task.id || ids.has(task.id)) fail(`${location}: missing or duplicate review task ID ${task.id}`)
        ids.add(task.id)
      }
    } catch (error) {
      fail(`${location}: could not load review tasks (${error.message})`)
    }
  }

  const ids = new Set()
  const checkpointIds = new Set()
  let checkCount = 0
  for (const item of sequence) {
    if (!item.id || ids.has(item.id)) fail(`Music: missing or duplicate course sequence ID ${item.id}`)
    ids.add(item.id)
    if (!item.review) {
      if (!lessonIds.has(item.id)) fail(`Music: course sequence references unknown lesson ${item.id}`)
      continue
    }
    checkCount += 1
    if (!item.tasks.length) fail(`Music checkpoint ${item.id}: missing recall tasks`)
    for (const task of item.tasks) {
      if (!task.id || checkpointIds.has(task.id)) fail(`Music checkpoint ${item.id}: missing or duplicate task ID ${task.id}`)
      checkpointIds.add(task.id)
      if (!lessonIds.has(task.sourceId) || task.j !== item.j) {
        fail(`Music checkpoint ${item.id}, task ${task.id}: invalid source lesson ${task.sourceId}`)
      }
    }
  }
  if (checkCount !== chapters.length * 2) fail(`Music: expected two checkpoints per chapter, found ${checkCount} total`)
  for (const id of lessonIds) {
    if (!ids.has(id)) fail(`Music: lesson ${id} is absent from the course sequence`)
  }
  return {
    summary: `Music: ${chapters.length} chapters, ${lessonIds.size} lessons, ${checkCount} checkpoints, ${reviewTasks} review tasks`,
    progress: {
      path: 'music.html',
      key: 'productionV1',
      total: ids.size,
      data: { done: Object.fromEntries([...ids].map(id => [id, true])) },
    },
  }
}
