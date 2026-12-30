function element({document}, selector) {
  const match = document.querySelector(selector)
  if (match) return Promise.resolve(match)
  return new Promise((resolve, reject) => {
    const observer = new document.defaultView.MutationObserver(() => {
      const match = document.querySelector(selector)
      if (!match) return
      observer.disconnect()
      clearTimeout(timeout)
      resolve(match)
    })
    const timeout = setTimeout(() => {
      observer.disconnect()
      reject(new Error(`The app did not render ${selector}`))
    }, 4000)
    observer.observe(document.body, {childList: true, subtree: true, attributeFilter: ['data-ready']})
  })
}

async function click(window, selector) {
  (await element(window, selector)).click()
}

async function drawStroke(page) {
  const sheet = await page.locator('#work .sheet').boundingBox()
  const start = {x: sheet.x + sheet.width * 0.45, y: sheet.y + sheet.height * 0.28}
  await page.mouse.move(start.x, start.y)
  await page.mouse.down()
  await page.mouse.move(start.x + sheet.width * 0.21, start.y + sheet.height * 0.33, {steps: 8})
  await page.mouse.up()
}

const musicButton = (page, command) => page.locator(`:visible[data-c="${command}"]`).first()

async function addMiddleC(page) {
  const row = page.locator('[data-pitch="60"]')
  await row.scrollIntoViewIfNeeded()
  const {width, height} = await row.boundingBox()
  await row.click({position: {x: width / 32, y: height / 2}})
}

async function labInput(page, pointers) {
  await page.locator('#paint-stage').evaluate((stage, pointers) => {
    const canvas = stage.querySelector('#paint-canvas')
    const bounds = canvas.getBoundingClientRect()
    for (const [action, pointerType, pointerId, x, y, pressure = 0.5, width = 1] of pointers) {
      stage.dispatchEvent(new PointerEvent('pointer' + action, {
        bubbles: true, cancelable: true, pointerType, pointerId,
        isPrimary: pointerId !== 12,
        clientX: bounds.left + x * bounds.width / canvas.width,
        clientY: bounds.top + y * bounds.height / canvas.height,
        button: action === 'move' ? -1 : 0,
        buttons: action === 'down' || action === 'move' ? 1 : 0,
        pressure, width, height: width,
      }))
    }
  }, pointers)
}

export function labStroke(page, points, pressure, end = 'up') {
  return labInput(page, [
    ...points.map(([x, y], i) => [i ? 'move' : 'down', 'pen', 21, x, y, pressure]),
    [end, 'pen', 21, ...points.at(-1), 0],
  ])
}

export async function labGesture(page, bounds, first, second, width) {
  const cdp = await page.context().newCDPSession(page)
  const touches = points => points.map(([x, y], id) => ({
    id, x: bounds.x + x * bounds.width, y: bounds.y + y * bounds.height,
    radiusX: width / 2, radiusY: width / 2, force: 0.5,
  }))
  try {
    await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: touches(first.slice(0, 1))})
    await cdp.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: touches(first)})
    await cdp.send('Input.dispatchTouchEvent', {type: 'touchMove', touchPoints: touches(second)})
  } finally {
    await cdp.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []})
    await cdp.detach()
  }
}

export async function labFingerprint(canvas) {
  return canvas.evaluate(async canvas => {
    const pixels = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data
    const digest = await crypto.subtle.digest('SHA-256', pixels)
    return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
  })
}

async function labCheckHeader(page, expect) {
  const header = page.getByRole('banner')
  await expect(header).toBeVisible()
  await expect.poll(() => header.evaluate(header => Math.abs(
    header.getBoundingClientRect().top - (window.visualViewport?.offsetTop ?? 0),
  )), {message: 'the toolbar starts at the visible viewport edge'}).toBeLessThanOrEqual(1)
}

async function labCheckFullscreen(page, expect, canvas, paint) {
  const fullscreen = page.locator('#fullscreen')
  const zoom = page.locator('#zoom')
  const landscape = page.viewportSize()
  expect(await fullscreen.evaluate(button => button.previousElementSibling?.id)).toBe('theme')
  await expect(fullscreen).toHaveAccessibleName('Enter full screen')
  await labCheckHeader(page, expect)

  await labGesture(page, await canvas.boundingBox(), [[0.4, 0.46], [0.6, 0.46]], [[0.36, 0.46], [0.64, 0.46]], 48)
  const zoomed = await zoom.textContent()
  expect(zoomed, 'fullscreen is tested with zoom already applied').not.toBe('100%')

  await fullscreen.tap()
  await expect(fullscreen).toHaveAccessibleName('Exit full screen')
  await expect(fullscreen.locator('svg:visible use')).toHaveAttribute('href', '#icon-exit-fullscreen')
  expect(await page.evaluate(() => Boolean(document.fullscreenElement))).toBe(true)
  await labCheckHeader(page, expect)
  await expect(zoom).toHaveText(zoomed)
  expect(await labFingerprint(canvas), 'entering fullscreen preserves paint').toBe(paint)

  await fullscreen.tap()
  await expect(fullscreen).toHaveAccessibleName('Enter full screen')
  expect(await page.evaluate(() => Boolean(document.fullscreenElement))).toBe(false)
  await fullscreen.tap()
  await expect(fullscreen).toHaveAccessibleName('Exit full screen')
  await page.evaluate(() => document.exitFullscreen())
  await expect(fullscreen).toHaveAccessibleName('Enter full screen')
  await expect(fullscreen).toHaveAttribute('data-active', 'false')
  await expect(fullscreen.locator('svg:visible use')).toHaveAttribute('href', '#icon-enter-fullscreen')

  await page.setViewportSize({width: landscape.width - 120, height: landscape.height - 80})
  await labCheckHeader(page, expect)
  await expect(zoom).toHaveText(zoomed)
  expect(await labFingerprint(canvas), 'exiting fullscreen and resizing preserves paint').toBe(paint)
  await page.locator('#fit').click()
  await labStroke(page, [[560, 490]], 0.82)
  expect(await canvas.evaluate(canvas => canvas.getContext('2d').getImageData(560, 490, 1, 1).data[3]),
    'Pencil input still maps to the expected pixel after the viewport changes').toBeGreaterThan(0)
  await page.locator('#undo').click()
  expect(await labFingerprint(canvas)).toBe(paint)
  await page.setViewportSize(landscape)
  await labCheckHeader(page, expect)
}

async function labCheckFullscreenUnavailable(page, expect) {
  const fallback = await page.context().newPage()
  try {
    await fallback.addInitScript(() => {
      const userAgent = 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'
      Object.defineProperty(navigator, 'userAgent', {value: userAgent})
      for (const key of ['fullscreenEnabled', 'webkitFullscreenEnabled']) {
        Object.defineProperty(document, key, {value: false})
      }
      for (const key of ['requestFullscreen', 'webkitRequestFullscreen', 'webkitRequestFullScreen']) {
        Object.defineProperty(Element.prototype, key, {value: undefined})
      }
    })
    await fallback.goto(page.url())
    const stage = fallback.locator('#paint-stage')
    const fullscreen = fallback.locator('#fullscreen')
    const help = fallback.locator('#fullscreen-help')
    await expect(stage).toHaveAttribute('data-ready', 'true')
    await fullscreen.tap()
    await expect(help).toBeVisible()
    await expect(help).toContainText('Full screen unavailable')
    await expect(help).toContainText('Hide Toolbar')
    await expect(fullscreen).toHaveAttribute('data-active', 'false')
    await help.getByRole('button', {name: 'OK'}).click()
    await expect(help).toBeHidden()
    await expect(fullscreen).toBeFocused()
    await labCheckHeader(fallback, expect)
  } finally {
    await fallback.close()
  }
}

async function labCheck(page, expect) {
  const stage = page.locator('#paint-stage')
  const canvas = page.locator('#paint-canvas')
  const undo = page.locator('#undo')
  const redo = page.locator('#redo')
  const tool = name => page.locator(`[data-tool="${name}"]`)
  await expect(stage).toHaveAttribute('data-ready', 'true')
  await labCheckHeader(page, expect)
  expect(await page.evaluate(() => window.__previewDiagnostics().scene)).toBe('brush-lab')
  expect(await stage.evaluate(stage => getComputedStyle(stage).touchAction)).toBe('none')
  await page.keyboard.press('Tab')
  await expect(page.locator('#guide-toggle:focus-visible')).toBeFocused()
  const diagnostics = page.locator('[data-preview-tools] #preview-tools')
  const stageBounds = await stage.boundingBox()
  await diagnostics.locator('summary').click()
  await expect(diagnostics.getByRole('link', {name: 'All scenes'})).toBeVisible()
  expect(await stage.boundingBox(), 'diagnostics stay within the guide').toEqual(stageBounds)
  await diagnostics.locator('summary').click()
  await expect(undo).toBeDisabled()
  const clean = await labFingerprint(canvas)
  const initialView = await canvas.boundingBox()

  await labGesture(page, initialView, [[0.38, 0.44], [0.59, 0.44]], [[0.37, 0.5], [0.72, 0.5]], 58)
  const zoomed = await canvas.boundingBox()
  expect(zoomed.width, 'two fingers pinch zoom').toBeGreaterThan(initialView.width * 1.25)
  expect(zoomed.y + zoomed.height / 2, 'gesture midpoint also pans the viewport')
    .toBeGreaterThan(initialView.y + initialView.height / 2 + 12)
  expect(await labFingerprint(canvas), 'navigation never alters paint').toBe(clean)
  await page.locator('#fit').click()
  expect(await canvas.boundingBox(), 'fit recovers the starting view').toEqual(initialView)
  const rotation = page.locator('#rotation')
  const viewAngle = () => page.locator('#paint-surface').evaluate(surface =>
    new DOMMatrixReadOnly(getComputedStyle(surface).transform).b)
  const twistStart = [[0.4, 0.5], [0.6, 0.5]]
  const twistEnd = [[0.4, 0.44], [0.6, 0.56]]
  await labGesture(page, initialView, twistStart, twistEnd, 48)
  expect(await viewAngle(), 'rotation starts locked').toBe(0)
  await page.locator('#fit').click()
  await rotation.click()
  await labGesture(page, initialView, twistStart, twistEnd, 48)
  expect(Math.abs(await viewAngle()), 'unlock allows a two-finger twist').toBeGreaterThan(0.1)
  await page.locator('#fit').click()
  expect(await viewAngle(), 'fit clears the canvas rotation').toBe(0)
  await rotation.click()

  // A palm lands before Pencil contact and moves while one usable pointer paints.
  await tool('pen').click()
  await page.locator('[data-size="large"]').click()
  await labInput(page, [['down', 'touch', 11, 175, 490, 0.5, 38], ['move', 'touch', 11, 225, 505, 0.5, 38]])
  expect(await labFingerprint(canvas), 'one touch leaves the document alone').toBe(clean)
  expect(await canvas.boundingBox(), 'one touch leaves the view alone').toEqual(initialView)
  await labStroke(page, [[335, 105], [450, 105], [565, 105]], 0.18)
  await labStroke(page, [[335, 165], [450, 165], [565, 165]], 0.92)
  await labInput(page, [['up', 'touch', 11, 225, 505, 0]])
  const [light, heavy] = await canvas.evaluate(canvas => {
    const ctx = canvas.getContext('2d')
    const column = ctx.getImageData(470, 65, 1, 135).data
    return [105, 165].map(center => {
      let changed = 0
      for (let y = center - 29; y <= center + 29; y++) {
        const index = (y - 65) * 4
        if (column[index + 3] > 20) changed++
      }
      return changed
    })
  })
  expect(light, 'light Pencil stroke paints despite palm-first contact').toBeGreaterThan(0)
  expect(heavy, 'pressure broadens a stroke at the same preset size').toBeGreaterThan(light + 3)
  const marked = await labFingerprint(canvas)
  await undo.click()
  const lightOnly = await labFingerprint(canvas)
  expect(lightOnly).not.toBe(marked)
  await redo.click()
  expect(await labFingerprint(canvas), 'redo restores exact paint').toBe(marked)

  const blendPath = [[429, 310], [459, 310], [477, 310], [500, 310], [526, 310]]
  const sampleEdge = () => canvas.evaluate(canvas => {
    const row = canvas.getContext('2d').getImageData(448, 310, 64, 1).data
    return Array.from({length: 64}, (_, i) => Array.from(row.subarray(i * 4, i * 4 + 3)))
  })
  const cleanEdge = await sampleEdge()
  const setBlend = async color => {
    await page.locator(`[data-color="${color}"]`).click()
    await tool('blend').click()
    await page.locator('[data-size="medium"]').click()
    await labStroke(page, blendPath, 0.75)
  }
  await setBlend('#eba58b')
  const mixed = await labFingerprint(canvas)
  expect(mixed, 'blend changes the canvas').not.toBe(marked)
  const softEdge = await sampleEdge()
  const [peach, mauve] = [cleanEdge[0], cleanEdge.at(-1)]
  const intermediate = softEdge.filter((pixel, index) => {
    return pixel.some((channel, i) => channel !== cleanEdge[index][i]) &&
      pixel.every((channel, i) => channel >= Math.min(peach[i], mauve[i]) && channel <= Math.max(peach[i], mauve[i])) &&
      pixel.some((channel, i) => channel > Math.min(peach[i], mauve[i]) && channel < Math.max(peach[i], mauve[i]))
  })
  expect(intermediate.length, 'blend produces intermediate colors from adjacent pigment').toBeGreaterThan(3)
  await undo.click()
  expect(await labFingerprint(canvas), 'one undo restores the hard seam and other paint').toBe(marked)
  await setBlend('#674964')
  expect(await labFingerprint(canvas), 'the selected pigment does not leak into the blend').toBe(mixed)

  await tool('erase').click()
  await page.locator('[data-size="large"]').click()
  await labStroke(page, [[435, 165], [470, 165], [505, 165]], 0.9)
  expect(await labFingerprint(canvas), 'eraser changes painted marks').not.toBe(mixed)
  const erasedPixel = await canvas.evaluate(canvas => Array.from(canvas.getContext('2d').getImageData(470, 165, 1, 1).data))
  expect(erasedPixel, 'eraser clears the mark over the workspace').toEqual([0, 0, 0, 0])
  await undo.click()
  expect(await labFingerprint(canvas)).toBe(mixed)
  await page.locator('#reset').click()
  expect(await labFingerprint(canvas), 'reset restores the prepared start').toBe(clean)
  await undo.click()
  expect(await labFingerprint(canvas), 'undo reset recovers every prior pixel').toBe(mixed)

  await tool('pen').click()
  await labStroke(page, [[350, 487], [435, 490], [540, 494]], 0.86, 'cancel')
  const interrupted = await labFingerprint(canvas)
  expect(interrupted, 'cancellation preserves the marks made before interruption').not.toBe(mixed)
  await labStroke(page, [[350, 550], [435, 550], [540, 550]], 0.86)
  const recovered = await labFingerprint(canvas)
  expect(recovered, 'a new Pencil stroke succeeds after cancellation').not.toBe(interrupted)
  await undo.click()
  expect(await labFingerprint(canvas), 'post-cancellation stroke is one undo step').toBe(interrupted)
  await undo.click()
  expect(await labFingerprint(canvas), 'interrupted stroke is also one undo step').toBe(mixed)

  const penView = await canvas.boundingBox()
  await page.mouse.move(penView.x + penView.width * 0.3, penView.y + penView.height * 0.83)
  await page.mouse.down()
  await page.mouse.move(penView.x + penView.width * 0.55, penView.y + penView.height * 0.83, {steps: 6})
  await page.mouse.up()
  expect(await labFingerprint(canvas), 'mouse input paints through the canvas').not.toBe(mixed)
  await undo.click()
  expect(await labFingerprint(canvas)).toBe(mixed)

  // Pan fully past the prepared swatch and paint in the exposed workspace.
  const stageBox = await stage.boundingBox()
  await labGesture(page, stageBox, [[0.16, 0.37], [0.16, 0.59]], [[0.84, 0.37], [0.84, 0.59]], 56)
  const outsideView = await canvas.boundingBox()
  expect(outsideView.x, 'pan exposes paintable space beyond the prepared swatch').toBeGreaterThan(stageBox.x + stageBox.width * 0.58)
  await labStroke(page, [[-320, 300], [-260, 302], [-210, 305]], 0.84)
  const outsideTiles = page.locator('#paint-surface canvas[data-x]')
  await expect(outsideTiles.first()).toBeVisible()
  expect(await outsideTiles.evaluateAll(tiles => tiles.some(tile => Number(tile.dataset.x) < 0 &&
    tile.getContext('2d').getImageData(0, 0, tile.width, tile.height).data.some((value, index) => index % 4 === 3 && value > 0))),
  'the stroke creates real paint beyond the original raster').toBe(true)
  const outsidePaint = await outsideTiles.first().evaluate(tile => tile.toDataURL())
  expect(await labFingerprint(canvas)).toBe(mixed)
  await undo.click()
  await expect(outsideTiles).toHaveCount(0)
  await redo.click()
  expect(await outsideTiles.first().evaluate(tile => tile.toDataURL()), 'redo restores paint beyond the original raster').toBe(outsidePaint)
  await undo.click()
  await page.locator('#fit').click()
  expect(await canvas.boundingBox(), 'fit returns from the extended workspace').toEqual(initialView)

  await page.locator('#theme').click()
  await expect(page.locator('#theme')).toHaveAttribute('aria-pressed', 'true')
  expect(await labFingerprint(canvas), 'theme does not change artwork pixels').toBe(mixed)
  const swatch = page.locator('#custom-color')
  await page.locator('#eyedropper').click()
  await labStroke(page, [[601, 310]], 0.8)
  await expect(swatch).toHaveAttribute('aria-pressed', 'true')
  expect(await swatch.evaluate(swatch => swatch.style.getPropertyValue('--color'))).toBe('#986f89')
  await page.locator('[data-color="#eba58b"]').click()
  await swatch.click()
  await expect(swatch).toHaveAttribute('aria-pressed', 'true')
  expect(await labFingerprint(canvas), 'the eyedropper samples without painting').toBe(mixed)

  const swap = page.locator('#swap')
  const rail = page.getByRole('complementary', {name: 'Paint tools'})
  await swap.click()
  await expect(swap).toHaveAttribute('aria-pressed', 'true')
  expect((await rail.boundingBox()).x).toBeLessThan((await stage.boundingBox()).x)
  await swap.click()
  expect(await labFingerprint(canvas), 'swapping control sides preserves paint').toBe(mixed)
  await labCheckFullscreen(page, expect, canvas, mixed)
  await labCheckFullscreenUnavailable(page, expect)
  const landscape = page.viewportSize()
  await page.setViewportSize({width: landscape.height, height: landscape.width})
  await expect(page.getByRole('heading', {name: 'Rotate to landscape'})).toBeVisible()
  await page.setViewportSize(landscape)
  await expect(stage).toBeVisible()
  await labCheckHeader(page, expect)
  expect(await labFingerprint(canvas), 'rotating back preserves the attempt').toBe(mixed)
  await page.reload()
  await expect(stage).toHaveAttribute('data-ready', 'true')
  expect(await labFingerprint(canvas), 'reload starts with fresh paint').toBe(clean)
  await expect(undo).toBeDisabled()
}

export const scenes = [
  {
    id: 'hub', app: 'hub', label: 'Home', path: '/index.html',
    seed(window) {
      window.localStorage.setItem('learn-everything:painting:v1', JSON.stringify({
        completed: ['foundation', 'foundation', 'earlier-blend', 'retired-segment'],
      }))
    },
    async setup(window) { await element(window, 'a[href="paint.html"] footer small:not(:empty)') },
    async check(page, expect) {
      const drawing = page.locator('main a[href="draw.html"]')
      const music = page.locator('main a[href="music.html"]')
      const painting = page.locator('main a[href="paint.html"]')
      await expect(drawing.getByRole('heading')).toHaveText('Figure drawing')
      await expect(music.getByRole('heading')).toHaveText('Music production')
      await expect(painting.getByRole('heading')).toHaveText('Digital painting')
      await expect(drawing.locator('progress')).toHaveAttribute('max', '229')
      await expect(music.locator('progress')).toHaveAttribute('max', '408')
      await expect(painting.locator('progress')).toHaveAttribute('value', '1')
      const {paintingStudySegments} = await import('./pilot.mjs')
      const paintingTotal = Object.values(paintingStudySegments).reduce((total, segments) => total + segments.length, 0)
      await expect(painting.locator('progress')).toHaveAttribute('max', String(paintingTotal))
      await expect(painting.locator('footer small')).toHaveText(`1 of ${paintingTotal} segments completed`)
      const drawingCover = await drawing.locator('.cover').boundingBox()
      const paintingCover = await painting.locator('.cover').boundingBox()
      expect(paintingCover.height).toBeCloseTo(drawingCover.height)
      expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(page.viewportSize().height)
      await page.keyboard.press('Tab')
      await expect(drawing).toBeFocused()
      expect(await drawing.evaluate(card => getComputedStyle(card).outlineWidth)).toBe('3px')
      await page.emulateMedia({colorScheme: 'dark'})
      expect(await painting.evaluate(card => getComputedStyle(card).backgroundColor)).toBe('rgb(32, 45, 65)')
      await page.emulateMedia({colorScheme: 'light'})
      await drawing.click()
      await expect(page.getByRole('heading', {name: 'Figure drawing', exact: true})).toBeVisible()
      await page.goBack()
      await music.click()
      await expect(page.getByRole('heading', {name: 'Music production', exact: true})).toBeVisible()
      await page.goBack()
      await painting.tap()
      await expect(page.getByRole('heading', {name: 'Body parts', exact: true})).toBeVisible()
    },
  },
  {
    id: 'draw-menu', app: 'draw', label: 'Course menu', path: '/draw.html',
    async setup(window) { await element(window, '#home .hero') },
    async check(page, expect) {
      const search = page.getByRole('searchbox', {name: 'Find a lesson'})
      await expect(page.locator('#home .hero')).toBeVisible()
      await search.fill('zzzxq no matching lesson')
      await expect(page.locator('#noMatch')).toBeVisible()
      await search.fill('antihelix')
      await expect(page.locator('#noMatch')).toBeHidden()
      await page.locator('#home .item:visible').first().click()
      await expect(page.locator('#studio')).toBeVisible()
      await expect(page.locator('#home')).toBeHidden()
    },
  },
  {
    id: 'draw-lesson', app: 'draw', label: 'Lesson demonstration', path: '/draw.html',
    async setup(window) { await click(window, '#home .hero button[data-id]') },
    async check(page, expect) {
      await expect(page.locator('#teach .stage')).toBeVisible()
      await page.getByRole('button', {name: 'Line labels', exact: true}).first().click()
      await expect(page.locator('dialog')).toBeVisible()
      await page.getByRole('button', {name: 'Close', exact: true}).click()
      await page.locator('#try').click()
      await expect(page.locator('#work canvas')).toBeVisible()
      await page.locator('#prevSection').click()
      await expect(page.locator('#teach .stage')).toBeVisible()
    },
  },
  {
    id: 'draw-canvas', app: 'draw', label: 'Drawing workspace', path: '/draw.html',
    async setup(window) {
      await click(window, '#home .hero button[data-id]')
      await click(window, '#try')
    },
    async check(page, expect) {
      const canvas = page.locator('#work canvas')
      await expect(canvas).toBeVisible()
      const pixels = () => canvas.evaluate(element => element.toDataURL())
      const blank = await pixels()
      await drawStroke(page)
      const ink = await pixels()
      expect(ink !== blank, 'stroke changed the canvas').toBe(true)
      await page.locator('#undo').click()
      expect(await pixels() === blank, 'undo restored the blank canvas').toBe(true)
      await page.locator('#redo').click()
      expect(await pixels() === ink, 'redo restored the stroke').toBe(true)
      await page.locator('#settings').click()
      await expect(page.locator('#brush')).toBeVisible()
    },
  },
  {
    id: 'draw-recall', app: 'draw', label: 'Daily recall', path: '/draw.html',
    seed(window) {
      // A completed first lesson makes its memory exercise due immediately.
      window.localStorage.setItem('drawingCourse', JSON.stringify({
        last: 0, lessons: {0: {complete: true, phase: 'done', index: 0, history: []}},
      }))
    },
    async setup(window) { await click(window, '#home .daily') },
    async check(page, expect) {
      await expect(page.locator('#progress')).toContainText('Daily recall')
      await expect(page.locator('#recallSteps')).toBeVisible()
      await expect(page.locator('#ref')).toBeHidden()
      await expect(page.locator('#guide > *')).toHaveCount(0)
      await drawStroke(page)
      await page.locator('#check').click()
      await expect(page.locator('#result')).toContainText('%')
      await page.locator('#check').click()
      await expect(page.locator('#home .hero')).toBeVisible()
    },
  },
  {
    id: 'music-menu', app: 'music', label: 'Course menu', path: '/music.html',
    async check(page, expect) {
      const course = page.locator('#course')
      await expect(course.getByRole('heading', {name: 'Music production'})).toBeVisible()
      await expect(course.locator('progress')).toHaveAttribute('max', '408')
      const search = course.getByRole('searchbox', {name: 'Find a topic'})
      await search.fill('zzzxq no matching topic')
      await expect(course.locator('details:visible')).toHaveCount(0)
      await search.fill('the first beat')
      await expect(course.locator('details[open]:visible').first()).toBeVisible()
      await musicButton(page, 'starred').click()
      await expect(page.getByRole('dialog')).toContainText('Starred recall')
      await musicButton(page, 'close').click()
      await expect(page.getByRole('dialog')).toBeHidden()
    },
  },
  {
    id: 'music-lesson', app: 'music', label: 'Lesson demonstration', path: '/music.html',
    async setup(window) { await click(window, '#course .hero button') },
    async check(page, expect) {
      await expect(page.locator('#sections')).toHaveValue('0')
      await expect(page.locator('#feedback')).toContainText('Listening view')
      await musicButton(page, 'stage').click()
      await expect(page.locator('#sections')).toHaveValue('1')
      await page.locator('#duration').selectOption('4')
      await addMiddleC(page)
      await musicButton(page, 'check').click()
      await expect(page.locator('#feedback')).toContainText('100%')
      await musicButton(page, 'stage').click()
      await expect(page.locator('#sections')).toHaveValue('2')
    },
  },
  {
    id: 'music-recall', app: 'music', label: 'Recall break', path: '/music.html',
    async setup(window) { await click(window, '[data-c="lesson:0-c1"]') },
    async check(page, expect) {
      await expect(page.locator('#coach')).toContainText('Recreate from memory')
      await expect(page.locator('.note:not(.ghost)')).toHaveCount(0)
      const star = musicButton(page, 'starRecall')
      await expect(star).toHaveAttribute('aria-pressed', 'false')
      await star.click()
      await expect(star).toHaveAttribute('aria-pressed', 'true')
      await musicButton(page, 'hint').click()
      await expect(page.locator('.note:not(.ghost)').first()).toBeVisible()
      await musicButton(page, 'hint').click()
      await expect(page.locator('.note:not(.ghost)')).toHaveCount(0)
    },
  },
  {
    id: 'music-studio', app: 'music', label: 'Free studio', path: '/music.html',
    async setup(window) { await click(window, '[data-c="free"]') },
    async check(page, expect) {
      await expect(page.locator('#activity')).toHaveText('Free studio')
      await addMiddleC(page)
      await expect(page.locator('.note.movable')).toHaveCount(1)
      await musicButton(page, 'undo').click()
      await expect(page.locator('.note.movable')).toHaveCount(0)
      await page.getByRole('button', {name: 'Playlist', exact: true}).click()
      const patterns = page.locator('#pattern option')
      const before = await patterns.count()
      await musicButton(page, 'clone').click()
      await expect(patterns).toHaveCount(before + 1)
    },
  },
  {
    id: 'brush-lab', app: 'painting', appLabel: 'Digital painting', label: 'Brush lab',
    path: '/dev/lab.html', default: true, check: labCheck,
  },
  {
    id: 'paint-course', app: 'painting', appLabel: 'Digital painting', label: 'Painting lesson browser',
    path: '/paint.html',
    async setup(window) { await click(window, '[data-pilot-subject="Upper back"]') },
    async check(page, expect) {
      const {checkPaintingMenu} = await import('./pilot-test.mjs')
      await checkPaintingMenu(page, expect)
      await page.locator('[data-pilot-subject="Foundations"]').tap()
      const control = page.locator('[data-pilot-card="brush-control"]')
      await expect(control).toHaveAttribute('aria-description', '0 of 4 painting segments complete')
      await control.focus()
      await page.keyboard.press('Enter')
      await page.getByRole('button', {name: /Begin painting/}).tap()
      await expect(page.locator('#paint-stage')).toHaveAttribute('data-ready', 'true')
      const first = await page.locator('[aria-current="step"]').getAttribute('data-segment')
      await page.locator('[data-pilot-next]').tap()
      const current = await page.locator('[aria-current="step"]').getAttribute('data-segment')
      expect(current).not.toBe(first)
      const lastStep = page.locator('.pilot-timeline [data-segment]').last()
      const last = await lastStep.getAttribute('data-segment')
      await lastStep.tap()
      await expect(page.locator('.pilot-timeline [data-completed="true"]')).toHaveCount(1)
      await expect(lastStep).toHaveAttribute('data-completed', 'false')
      await page.getByRole('button', {name: 'Lessons', exact: true}).tap()
      await expect(control).toBeFocused()
      await expect(control).toHaveAttribute('aria-description', '1 of 4 painting segments complete')
      const resume = page.locator('[data-pilot-resume]')
      await expect(resume).toHaveCount(1)
      await resume.tap()
      await expect(page.locator(`[data-segment="${last}"]`)).toHaveAttribute('aria-current', 'step')
      await page.getByRole('button', {name: 'Lessons', exact: true}).tap()
      await control.tap()
      await page.getByRole('button', {name: /First unfinished/}).tap()
      await expect(page.locator(`[data-segment="${current}"]`)).toHaveAttribute('aria-current', 'step')
    },
  },
  {
    id: 'paint-nose', app: 'painting', appLabel: 'Digital painting', label: 'Painting · Profile studies',
    path: '/dev/lab.html',
    async setup(window) { await element(window, '#paint-stage[data-ready="true"]') },
    async check(page, expect) {
      const {checkPilot} = await import('./pilot-test.mjs')
      await checkPilot(page, expect)
    },
  },
]
