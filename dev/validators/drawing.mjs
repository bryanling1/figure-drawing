import { createContext, runInContext } from 'node:vm'

function readDrawingCourse(source) {
  const boundary = /^let id,state,c,tasks,step\s*$/m
  if (!boundary.test(source)) throw new Error('Update the content boundary in dev/validators/drawing.mjs')

  const stop = Symbol('Drawing content collected')
  const element = () => ({
    addEventListener() {},
    append() {},
    setAttribute() {},
    getContext: () => ({}),
    previousElementSibling: {},
    classList: { toggle() {} },
  })
  const context = createContext({
    document: {
      querySelector: element,
      querySelectorAll: (selector) => selector === 'input[type=range]' ? [element(), element()] : [],
      getElementById: element,
      createElement: element,
      addEventListener() {},
      documentElement: element(),
    },
    window: { addEventListener() {} },
    navigator: { userAgent: '', maxTouchPoints: 0 },
    ResizeObserver: class { observe() {} },
    localStorage: { getItem: () => null },
    stop,
  })
  // Build the actual data and stop before the lesson UI opens or restores progress.
  const script = source.replace(boundary, 'globalThis.auditDrawing = {course, sets, order, sequence, chapterOf}; throw stop;\n$&')
  try {
    runInContext(script, context, { filename: 'app.js', timeout: 5000 })
  } catch (error) {
    if (error !== stop) throw error
  }
  return context.auditDrawing
}

export function validateDrawing(readText, fail) {
  const { course, sets, order, sequence, chapterOf } = readDrawingCourse(readText('app.js'))
  const chapters = new Set(order)
  if (chapters.size !== order.length) fail('Drawing: duplicate chapter IDs in the course order')
  if (!sequence.length) fail('Drawing: the lesson sequence is empty')

  const ids = new Set()
  let exercises = 0
  for (const id of sequence) {
    if (ids.has(id)) fail(`Drawing: lesson ${id} appears twice in the course order`)
    ids.add(id)
    const lesson = course[id]
    const identifier = `Drawing lesson ${id}`
    if (!lesson) {
      fail(`${identifier}: course order references a missing lesson`)
      continue
    }
    if (!lesson.name?.trim()) fail(`${identifier}: missing lesson name`)
    const chapter = chapterOf(id)
    if (!chapters.has(chapter)) fail(`${identifier}: unknown chapter ${chapter}`)
    if (!sets[id]?.length) {
      fail(`${identifier}: missing exercises`)
      continue
    }
    for (const [index, task] of sets[id].entries()) {
      const [label, instruction, study, paths, kind] = task
      const location = `${identifier}, exercise ${index + 1} (${label})`
      exercises += 1
      const validPrompt = kind === 'memory' ? instruction === '' && study?.strokeNames?.some(Boolean) : Boolean(instruction)
      if (!label || !validPrompt || !Array.isArray(study?.base) || !['trace', 'copy', 'memory', 'project'].includes(kind)) {
        fail(`${location}: incomplete exercise`)
      }
      if (!Array.isArray(paths) || (!study?.independent && !paths.length) ||
          paths.some((path) => typeof path !== 'string' || !/^M/i.test(path.trim()) || /NaN|undefined/.test(path))) {
        fail(`${location}: invalid drawing paths`)
      }
    }
  }
  return {
    summary: `Drawing: ${chapters.size} chapters, ${ids.size} lessons, ${exercises} exercises`,
    progress: {
      path: 'draw.html',
      key: 'drawingCourse',
      total: ids.size,
      data: { lessons: Object.fromEntries([...ids].map(id => [id, { complete: true }])) },
    },
  }
}
