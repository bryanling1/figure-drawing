const format = 'painting-studio-1'

const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value)
const isId = value => typeof value === 'string' && value.length > 0
const isSource = value => isRecord(value) && isId(value.study) && isId(value.segment)
const optional = (value, accepts) => value === undefined || value === null || accepts(value)

function isStudyProgress(record) {
  return isRecord(record) && Array.isArray(record.completed) && record.completed.every(isId) &&
    optional(record.current, isId) && optional(record.repaint, value => typeof value === 'boolean') &&
    optional(record.recallSource, isSource)
}

export function normalizePaintingBackup(record, sanitizePaintingProgress) {
  const isBoolean = value => typeof value === 'boolean'
  if (!isStudyProgress(record) ||
      !optional(record.activeStudy, isId) || !optional(record.recall, isId) ||
      !optional(record.dark, isBoolean) || !optional(record.swapped, isBoolean) || !optional(record.starred, isBoolean) ||
      !optional(record.otherStudies, studies => isRecord(studies) && Object.values(studies).every(isStudyProgress)) ||
      !optional(record.stars, stars => Array.isArray(stars) && stars.every(isSource)) ||
      !optional(record.practiceHistory, history => isRecord(history) && Object.entries(history)
        .every(([id, timestamp]) => isId(id) && Number.isFinite(timestamp) && timestamp > 0))) {
    throw new Error('Invalid painting progress')
  }
  return sanitizePaintingProgress(record)
}

export function mountPaintingTransfer(container, {progressKey, sanitizePaintingProgress}) {
  container.innerHTML = `
    <p>Move your painting progress, saved practice and settings to another installation.</p>
    <div class="pilot-transfer-actions">
      <button class="pilot-button" type="button" data-transfer-copy>Copy progress</button>
      <button class="pilot-button" type="button" data-transfer-paste>Paste code</button>
    </div>
    <textarea hidden aria-label="Painting progress code" autocorrect="off" autocapitalize="off" spellcheck="false" rows="5"></textarea>
    <button class="pilot-button" type="button" data-transfer-load hidden disabled>Load progress</button>
    <p role="status"></p>`
  const copy = container.querySelector('[data-transfer-copy]')
  const paste = container.querySelector('[data-transfer-paste]')
  const load = container.querySelector('[data-transfer-load]')
  const field = container.querySelector('textarea')
  const status = container.querySelector('[role="status"]')
  const normalize = record => normalizePaintingBackup(record, sanitizePaintingProgress)

  copy.onclick = async () => {
    field.hidden = load.hidden = true
    status.textContent = ''
    let code
    try {
      const data = JSON.parse(localStorage.getItem(progressKey)) ?? {completed: []}
      code = JSON.stringify({format, data: normalize(data)})
    } catch {
      status.textContent = 'Painting progress could not be read.'
      return
    }
    try {
      await navigator.clipboard.writeText(code)
      status.textContent = 'Progress copied. Paste it in Digital painting on the other installation.'
    } catch {
      field.hidden = false
      field.readOnly = true
      field.value = code
      field.focus()
      field.select()
      status.textContent = 'Select all the text above and use Copy.'
    }
  }

  paste.onclick = async () => {
    field.hidden = load.hidden = field.readOnly = false
    field.value = ''
    load.disabled = true
    status.textContent = 'Paste your code above, then choose Load progress.'
    field.focus()
    try {
      const value = await navigator.clipboard.readText()
      if (field.readOnly || field.hidden || field.value || !value.trim()) return
      if (JSON.parse(value)?.format !== format) return
      field.value = value
      field.oninput()
    } catch {
      // The textarea supports native paste on LAN preview origins.
    }
  }

  field.oninput = () => {
    load.disabled = !field.value.trim()
    status.textContent = load.disabled ? '' : 'Only load a code you copied yourself.'
  }

  load.onclick = () => {
    try {
      const backup = JSON.parse(field.value.trim())
      if (backup?.format !== format) throw new Error('Invalid painting backup format')
      const record = normalize(backup.data)
      if (!confirm('Replace the painting progress, saved practice and settings on this installation?')) return
      localStorage.setItem(progressKey, JSON.stringify(record))
      location.reload()
    } catch {
      status.textContent = 'Could not load progress. Check the code and available storage.'
    }
  }
}
