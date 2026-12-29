function drawProgress(record) {
  const completed = Object.entries(record.lessons || {}).filter(([id, state]) =>
    state?.complete && (+id < 204 || (+id >= 255 && +id <= 267) || (+id >= 319 && +id <= 330))).length
  return {completed, total: 229}
}

function musicProgress(record) {
  const completed = Object.keys(record.done || {})
    .filter(id => /^(?:[0-9]|[1-4][0-9]|50)-(?:[0-5]|c[12])$/.test(id)).length
  return {completed, total: 408}
}

export async function updateStudioProgress(document, getItem) {
  const card = path => document.querySelector(`a[href="${path}"] article`)
  function read(key) {
    try { return JSON.parse(getItem(key)) ?? {} } catch { return {} }
  }
  function show(path, {completed, total}, unit = '') {
    const article = card(path)
    const bar = article.querySelector('progress')
    bar.hidden = false
    bar.max = total
    bar.value = completed
    bar.setAttribute('aria-label', `${article.querySelector('h2').textContent} completed`)
    article.querySelector('footer small').textContent = `${completed} of ${total}${unit} completed`
  }
  show('draw.html', drawProgress(read('drawingCourse')))
  show('music.html', musicProgress(read('productionV1')))
  try {
    const {paintingProgress, paintingProgressKey} = await import('./dev/pilot.mjs')
    show('paint.html', paintingProgress(read(paintingProgressKey)), ' segments')
  } catch {
    const article = card('paint.html')
    article.querySelector('progress').hidden = true
    article.querySelector('footer small').textContent = 'Progress unavailable'
  }
}

if (typeof window !== 'undefined') {
  const update = () => updateStudioProgress(document, key => localStorage.getItem(key))
  window.addEventListener('pageshow', update)
  window.addEventListener('storage', update)
}
