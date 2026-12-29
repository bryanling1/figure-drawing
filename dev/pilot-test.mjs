import {once} from 'node:events'
import {readFile} from 'node:fs/promises'
import {createServer} from 'node:http'
import {paintingAssets} from '../assets.mjs'
import {anatomy, anatomyKeys} from './anatomy.mjs'
import {labFingerprint, labGesture, labStroke} from './scenes.mjs'

const progressKey = 'dev:paint-nose:progress'
const masterPath = '/dev/nose-reference.webp'
const moduleDirectory = new URL('./', import.meta.url).href
const previewImagePath = path => path.startsWith(moduleDirectory)
  ? '/dev/' + path.slice(moduleDirectory.length) : path
const screen = page => page.locator('[data-pilot-screen]')
const press = (page, selector) => page.locator(selector).filter({visible: true}).first().click()
const nextButton = page => page.locator('[data-pilot-next]').filter({visible: true})
const start = (page, mode) => press(page, `[data-pilot-start="${mode}"]`)
const next = page => press(page, '[data-pilot-next]')
const timeline = (page, id) => page.locator(`[data-segment="${id}"]`)
const selected = (page, id) => timeline(page, id).click()
const canvas = page => page.locator('#paint-canvas')
const pixels = page => labFingerprint(canvas(page))
const readProgress = page => page.evaluate(key => JSON.parse(localStorage.getItem(key)), progressKey)
const writeProgress = (page, record) => page.evaluate(({key, record}) =>
  localStorage.setItem(key, JSON.stringify(record)), {key: progressKey, record})
const targetImage = page => page.locator('[data-pilot-target] img')
const finishedImage = page => page.locator('[data-pilot-intro-image="target"] img')
const lineArtButton = page => page.locator('.rail').getByRole('button', {name: 'Line art', exact: true})
const lineArt = page => page.locator('#paint-surface .pilot-line-art')
const retiredQuestion = 'light-question'
const recallId = 'earlier-blend'
const blendSource = {study: 'foundation', segment: 'foundation'}
const newCheckpoints = ['combined-torso', 'combined-arm', 'combined-leg']
const newAssignments = ['lighting-assignment', 'materials-assignment', 'portrait-assignment']
const angledLights = {
  sun: 'Sunlight', rim: 'Golden rim light', neon: 'Cyan and pink neon',
}

function hasUniformPaint(drawing, region = null) {
  return drawing.evaluate((canvas, region) => {
    const data = canvas.getContext('2d').getImageData(...(region ?? [0, 0, canvas.width, canvas.height])).data
    return data.every((value, index) => value === data[index % 4])
  }, region)
}

async function expectMaster(image, expect, name, path = masterPath) {
  await expect(image).toBeVisible()
  if (await image.getAttribute('loading') === 'lazy') await image.scrollIntoViewIfNeeded()
  const usesMaster = await image.evaluate(async (image, path) => {
    await image.decode()
    return image.currentSrc === new URL(path, location.href).href
  }, previewImagePath(path))
  expect(usesMaster, `${name} uses ${path}`).toBe(true)
}

async function expectInstructorRaster(page, expect, path = masterPath) {
  const instructor = page.locator('[data-pilot-instructor]')
  await instructor.click()
  await expect(instructor).toBeEnabled()
  await expectCanvasImage(page, expect, path, 'instructor replacement paints the master at document size')
}

async function expectCanvasImage(page, expect, path, message) {
  const matchesMaster = await canvas(page).evaluate(async (drawing, path) => {
    const master = new Image()
    master.src = path
    await master.decode()
    const {width, height} = drawing
    const raster = document.createElement('canvas')
    raster.width = width
    raster.height = height
    const context = raster.getContext('2d', {willReadFrequently: true})
    context.imageSmoothingQuality = 'high'
    context.drawImage(master, 0, 0, width, height)
    const expected = context.getImageData(0, 0, width, height).data
    const actual = drawing.getContext('2d').getImageData(0, 0, width, height).data
    return actual.every((channel, index) => channel === expected[index])
  }, previewImagePath(path))
  expect(matchesMaster, message).toBe(true)
}

async function expectLessonArt(page, expect, file = 'nose', {exportName = file, drill = false, independent = false} = {}) {
  const errors = await page.evaluate(async ({file, exportName, drill, independent}) => {
    const study = (await import(`/dev/${file}.mjs`))[exportName]
    const errors = []
    const art = new Map()
    function checkImage(src, name) {
      if (!src) errors.push(`${name} has no image`)
      else if (!art.has(src)) art.set(src, name)
    }
    study.segments.forEach((stage, index) => {
      if (stage.start === stage.target) errors.push(`${stage.id} target repeats its start`)
      const previous = study.segments[index - 1]
      if (previous && independent && stage.start === previous.target) {
        errors.push(`${stage.id} repeats the preceding example`)
      } else if (previous && !independent) {
        if (stage.start !== previous.target) errors.push(`${stage.id} start differs from the preceding target`)
        if (stage.startSurface !== previous.targetSurface) {
          errors.push(`${stage.id} paint surface differs from the preceding target surface`)
        }
      }
      checkImage(stage.start, `${stage.id} start`)
      checkImage(stage.target, `${stage.id} target`)
      checkImage(drill ? stage.startSurface ?? stage.start : stage.startSurface, `${stage.id} paint start`)
      checkImage(drill ? stage.targetSurface ?? stage.target : stage.targetSurface, `${stage.id} paint target`)
      if (stage.prediction) checkImage(stage.prediction.image, `${stage.id} prediction brief`)
      for (const action of stage.actions) {
        if (action.image) checkImage(action.image, `${stage.id} stroke path`)
        if (action.halfway) checkImage(action.halfway.image, `${stage.id} halfway example`)
      }
      for (const view of stage.analysis ?? []) checkImage(view.image, `${stage.id} ${view.label}`)
      for (const repair of stage.repairs ?? []) if (repair.image) checkImage(repair.image, `${stage.id} ${repair.title}`)
    })
    if (!drill) checkImage(study.lineArt, 'line art')
    for (const [src, name] of art) {
      const image = new Image()
      image.src = src
      try {
        await image.decode()
      } catch {
        errors.push(`${name} failed to decode`)
      }
    }
    return errors
  }, {file, exportName, drill, independent})
  expect(errors, 'lesson image continuity and offline decoding').toEqual([])
}

async function checkLineArt(page, expect) {
  const button = lineArtButton(page)
  const outline = lineArt(page)
  const drawing = canvas(page)
  const undo = page.locator('#undo')
  const redo = page.locator('#redo')
  const stage = page.locator('#paint-stage')
  await expect(button).toHaveAttribute('aria-pressed', 'true')
  await expect(outline).toBeVisible()
  await outline.evaluate(image => image.decode())
  expect(await hasUniformPaint(drawing), 'the original outline is separate from the first stage paint').toBe(true)

  const clean = await pixels(page)
  await button.focus()
  await page.keyboard.press('Space')
  await expect(button).toHaveAttribute('aria-pressed', 'false')
  await expect(button).toBeFocused()
  await expect(outline).toBeHidden()
  await expect(undo).toBeDisabled()
  expect(await pixels(page), 'hiding line art preserves the blank raster').toBe(clean)

  const fitted = await drawing.boundingBox()
  await press(page, '[data-tool="pen"]')
  await press(page, '.rail [data-size="large"]')
  // Cross the bridge line at (356, 254) with a fully opaque brush.
  await labStroke(page, [[315, 254], [356, 254], [397, 254]], 1)
  const painted = await pixels(page)
  expect(painted).not.toBe(clean)
  const patchIsOpaque = await drawing.evaluate(canvas => {
    const patch = canvas.getContext('2d').getImageData(347, 245, 18, 18).data
    return patch.every((value, index) => index % 4 !== 3 || value === 255)
  })
  expect(patchIsOpaque, 'the mark is opaque in the bridge patch').toBe(true)
  const clip = {
    x: Math.round(fitted.x + 356 / 960 * fitted.width) - 3,
    y: Math.round(fitted.y + 254 / 640 * fitted.height) - 3,
    width: 6,
    height: 6,
  }
  const withoutOutline = await page.screenshot({clip})
  await button.tap()
  await expect(button).toHaveAttribute('aria-pressed', 'true')
  await expect(outline).toBeVisible()
  expect((await page.screenshot({clip})).equals(withoutOutline),
    'the bridge line shows above the opaque brush mark').toBe(false)
  expect(await pixels(page), 'showing line art preserves the painted raster').toBe(painted)

  await undo.click()
  expect(await pixels(page), 'one Undo removes the brush mark').toBe(clean)
  await expect(undo).toBeDisabled()
  await expect(outline).toBeVisible()
  await button.tap()
  await expect(redo).toBeEnabled()
  await redo.click()
  expect(await pixels(page), 'Redo restores the brush mark with line art hidden').toBe(painted)
  await expect(outline).toBeHidden()
  await undo.click()
  await button.tap()
  await expect(outline).toBeVisible()

  await labGesture(page, await stage.boundingBox(), [[.4, .46], [.6, .46]], [[.33, .46], [.67, .46]], 48)
  const zoomed = await drawing.boundingBox()
  expect(zoomed.width, 'the paint surface has zoomed').toBeGreaterThan(fitted.width)
  expect(await outline.boundingBox(), 'line art follows the paint surface when zoomed').toEqual(zoomed)
  expect(await pixels(page), 'view gestures preserve the blank raster').toBe(clean)
  await press(page, '#fit')
}

async function guidedAttempt(page, expect, segments) {
  const [first, second, third] = segments
  const undo = page.locator('#undo')
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'menu')
  await expectMaster(page.locator('[data-pilot-card="nose"] img'), expect, 'shelf artwork')
  await start(page, 'foundation')
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'painting')
  await expect(lineArtButton(page)).toHaveCount(0)
  await expect(lineArt(page)).toBeHidden()
  await press(page, '[data-pilot-action="1"]')
  await expect(page.locator('[data-tool="blend"]')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.rail [data-size="small"]')).toHaveAttribute('aria-pressed', 'true')
  await next(page)
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'intro')
  await expectMaster(finishedImage(page), expect, 'finished study artwork')
  await expect(screen(page).getByText('Whole face', {exact: true})).toHaveCount(0)
  expect((await readProgress(page)).completed, 'an untouched drill can be completed').toContain('foundation')
  await start(page, 'guided')
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('.guide').getByText('Whole face', {exact: true})).toHaveCount(0)
  await expect(undo).toBeDisabled()
  await checkLineArt(page, expect)

  const clean = await pixels(page)
  await press(page, '[data-tool="pen"]')
  await labStroke(page, [[420, 215], [510, 242], [580, 280]], .84)
  const attempted = await pixels(page)
  expect(attempted).not.toBe(clean)

  const stage = page.locator('#paint-stage')
  await labGesture(page, await stage.boundingBox(), [[.16, .37], [.16, .59]], [[.84, .37], [.84, .59]], 56)
  await labStroke(page, [[-320, 300], [-260, 302], [-210, 305]], .84)
  const outsideTiles = page.locator('#paint-surface canvas[data-x]')
  await expect(outsideTiles.first()).toBeAttached()
  const outsidePaint = await outsideTiles.evaluateAll(tiles => tiles.map(tile => tile.toDataURL()))
  await press(page, '[data-pilot-instructor]')
  await expect(outsideTiles).toHaveCount(0)
  expect(await pixels(page)).not.toBe(attempted)
  await undo.click()
  expect(await pixels(page), 'one Undo restores the exact raster').toBe(attempted)
  expect(await outsideTiles.evaluateAll(tiles => tiles.map(tile => tile.toDataURL())),
    'one Undo restores all the margin marks').toEqual(outsidePaint)
  await press(page, '#fit')

  const view = await canvas(page).boundingBox()
  const openCompare = page.locator('[data-pilot-compare]')
  await openCompare.click()
  const compare = page.locator('.pilot-dialog')
  await expect(compare).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(compare).toBeHidden()
  await expect(openCompare).toBeFocused()
  expect(await canvas(page).boundingBox(), 'comparison preserves the viewport').toEqual(view)
  expect(await pixels(page)).toBe(attempted)

  await lineArtButton(page).tap()
  await selected(page, second.id)
  await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
  await expect(lineArtButton(page)).toHaveAttribute('aria-pressed', 'false')
  await expect(lineArt(page)).toBeHidden()
  // The nostril line crosses this otherwise flat part of the prepared base.
  expect(await hasUniformPaint(canvas(page), [377, 457, 26, 22]),
    'the prepared base has no baked-in nostril line').toBe(true)
  await selected(page, third.id)
  await expect(timeline(page, third.id)).toHaveAttribute('aria-current', 'step')
  await expect(timeline(page, second.id)).toHaveAttribute('data-completed', 'false')
  expect(await pixels(page), 'a jump uses the destination’s prepared start').not.toBe(attempted)
  await expect(undo).toBeDisabled()
  await selected(page, first.id)
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  expect(await pixels(page), 'returning restores the earlier attempt').toBe(attempted)
  await expect(undo).toBeEnabled()
}

async function checkCastShadowTransition(page, expect, [, , study, beforeShadow, castShadow]) {
  await expect(timeline(page, retiredQuestion)).toHaveCount(0)
  await selected(page, beforeShadow)
  await expect(timeline(page, beforeShadow)).toHaveAttribute('aria-current', 'step')
  await expect(nextButton(page)).toBeEnabled()
  await nextButton(page).tap()
  if (study.segments[3].id === beforeShadow) {
    await expect(page.locator('.pilot-compare-dialog')).toBeVisible()
    await press(page, '[data-pilot-compare-next]')
  }
  await expect(timeline(page, castShadow)).toHaveAttribute('aria-current', 'step')
  await expect(timeline(page, beforeShadow)).toHaveAttribute('data-completed', 'true')
  await expect(timeline(page, castShadow)).toHaveAttribute('data-completed', 'false')
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'painting')
  await expect(page.locator('.rail')).toBeVisible()
  await expect(page.locator('#exercise')).toBeFocused()
  await expect(nextButton(page)).toBeEnabled()
  await expect(page.locator('.pilot-quiz, [data-pilot-choice], [data-pilot-quiz-reveal]')).toHaveCount(0)
}

async function recallAndResume(page, expect) {
  await selected(page, 'earlier-blend')
  await expect(timeline(page, 'earlier-blend')).toHaveAttribute('aria-current', 'step')
  await expect(lineArtButton(page)).toHaveCount(0)
  await expect(lineArt(page)).toBeHidden()
  await expect(page.locator('[data-pilot-target]')).toHaveCount(0)
  await press(page, '[data-pilot-star]')
  await expect(page.locator('.guide [data-pilot-star]')).toHaveAttribute('aria-pressed', 'true')
  const clean = await pixels(page)
  await labStroke(page, [[440, 260], [475, 260], [525, 260]], .84)
  expect(await pixels(page)).not.toBe(clean)
  await press(page, '[data-pilot-reveal]')
  await expect(page.locator('[data-pilot-target]')).toBeVisible()
  const saved = await readProgress(page)
  expect(saved).toMatchObject({current: recallId, starred: true, recall: 'foundation', recallSource: blendSource, stars: [blendSource]})
  await page.reload()
  await expect(timeline(page, 'earlier-blend')).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('.guide [data-pilot-star]')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#undo')).toBeDisabled()
  expect(await pixels(page), 'reopened recall has a clean start and no paint persisted').toBe(clean)
}

async function continuousAttempt(page, expect, segments) {
  const last = segments.at(-1)
  await selected(page, last.id)
  await expect(timeline(page, last.id)).toHaveAttribute('aria-current', 'step')
  await expectMaster(targetImage(page), expect, 'final target')
  await press(page, '[data-pilot-target]')
  await expectMaster(page.locator('.pilot-image-dialog img'), expect, 'enlarged final target')
  await page.keyboard.press('Escape')
  const prepared = await pixels(page)
  await expectInstructorRaster(page, expect)
  expect(await pixels(page), 'instructor replacement changes the prepared start').not.toBe(prepared)
  const undo = page.locator('#undo')
  await undo.click()
  expect(await pixels(page), 'undo restores the final stage’s prepared start').toBe(prepared)
  await next(page)
  await expectMaster(page.locator('.pilot-compare-picture img[alt="Instructor target"]'), expect, 'comparison target')
  await press(page, '[data-pilot-compare-next]')
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'finish')
  await expectMaster(screen(page).locator('.pilot-intro figure img'), expect, 'finish artwork')
  await start(page, 'repaint')
  await expect(timeline(page, segments[0].id)).toHaveAttribute('aria-current', 'step')
  const clean = await pixels(page)
  await press(page, '[data-tool="pen"]')
  await labStroke(page, [[375, 215], [480, 242], [570, 305]], .84)
  const attempt = await pixels(page)
  expect(attempt).not.toBe(clean)
  const stage = page.locator('#paint-stage')
  await labGesture(page, await stage.boundingBox(), [[.4, .46], [.6, .46]], [[.33, .46], [.67, .46]], 48)
  const view = await canvas(page).boundingBox()
  await selected(page, last.id)
  await expect(timeline(page, last.id)).toHaveAttribute('aria-current', 'step')
  expect(await pixels(page), 'repaint jumps carry the same painting forward').toBe(attempt)
  expect(await canvas(page).boundingBox(), 'repaint jumps preserve zoom').toEqual(view)
  await undo.click()
  expect(await pixels(page), 'repaint jumps share undo history').toBe(clean)
  await press(page, '#redo')
  await press(page, '[data-pilot-clean-start]')
  await expect.poll(() => pixels(page)).not.toBe(attempt)
  await undo.click()
  expect(await pixels(page), 'undo clean start restores the exact repaint').toBe(attempt)
  await press(page, '#theme')
  expect(await pixels(page), 'theme changes preserve pixels').toBe(attempt)
  await press(page, '.pilot-lessons')
  await expect(page.locator('.pilot-leave-dialog')).toBeVisible()
  await press(page, '[data-pilot-leave-confirm]')
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'menu')
  await press(page, '[data-pilot-resume]')
  await expect(timeline(page, last.id)).toHaveAttribute('aria-current', 'step')
  await expect(undo).toBeDisabled()
  expect(await pixels(page), 'reopening starts from the destination setup').not.toBe(attempt)
}

async function returnToShelf(page, expect) {
  if (await screen(page).getAttribute('data-pilot-screen') === 'menu') return
  await press(page, '.pilot-lessons')
  const confirm = page.locator('[data-pilot-leave-confirm]')
  if (await confirm.isVisible()) await confirm.click()
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'menu')
}

async function checkValueAndEdges(page, expect, study) {
  const [first, second, final] = study.segments
  const card = page.locator('[data-pilot-study="edges"]')
  const practice = card.locator('[data-pilot-start="practice"]')
  const undo = page.locator('#undo')
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'menu')
  const units = [...new Set(anatomy.map(({options}) => options.unit))]
  const groupedAnatomy = units.flatMap(unit =>
    anatomy.filter(({options}) => options.unit === unit).map(({key}) => key))
  expect(await page.locator('[data-pilot-card]').evaluateAll(cards => cards.map(card => card.dataset.pilotCard)))
    .toEqual(['brush-control', 'foundation', 'edges', 'color-judgment', 'lighting-3d', 'light-interaction',
      'shape-finish', 'foundation-challenge', 'nose', 'eye', 'lips', ...groupedAnatomy])
  await expect(card).toContainText('0 of 3 painting segments complete')
  await expect(practice).toHaveCount(0)
  await expectMaster(card.locator('img'), expect, 'Value and edges shelf artwork', final.target)
  await page.locator('[data-pilot-card="edges"]').tap()
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'intro')
  await expect(page.locator('.pilot-sheet h2')).toHaveText('Value and edges')
  await expect(page.locator('.pilot-sheet h2')).toBeFocused()
  await expectMaster(finishedImage(page), expect, 'Value and edges introduction', final.target)
  await start(page, 'guided')
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('.pilot-timeline button')).toHaveCount(3)
  await expect(lineArtButton(page)).toHaveCount(0)
  await expect(page.locator('#exercise')).toBeFocused()
  await expectCanvasImage(page, expect, first.startSurface ?? first.start, 'Value and edges opens on the first prepared start')
  await press(page, '[data-pilot-before]')
  await expectMaster(targetImage(page), expect, 'first prepared start in the guide', first.start)
  await press(page, '[data-pilot-before]')
  await expectMaster(targetImage(page), expect, 'first target in the guide', first.target)

  const clean = await pixels(page)
  await press(page, '[data-tool="pen"]')
  await labStroke(page, [[400, 270], [475, 310], [560, 325]], .84)
  const attempted = await pixels(page)
  expect(attempted).not.toBe(clean)
  await selected(page, final.id)
  await expect(timeline(page, final.id)).toHaveAttribute('aria-current', 'step')
  await expect(timeline(page, first.id)).toHaveAttribute('data-completed', 'false')
  await expect(undo).toBeDisabled()
  await expectCanvasImage(page, expect, final.startSurface ?? final.start, 'skipping uses the destination’s prepared start')
  await press(page, '[data-pilot-back]')
  await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
  await expectCanvasImage(page, expect, second.startSurface ?? second.start, 'Back uses the preceding prepared start')
  await selected(page, first.id)
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  await expect(undo).toBeEnabled()
  expect(await pixels(page), 'returning to a Value and edges segment restores its session paint').toBe(attempted)

  await nextButton(page).tap()
  await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
  await expect(timeline(page, first.id)).toHaveAttribute('data-completed', 'true')
  await page.locator('.guide-scroll').evaluate(element => { element.scrollTop = element.scrollHeight })
  await next(page)
  await expect(timeline(page, final.id)).toHaveAttribute('aria-current', 'step')
  await expect(timeline(page, second.id)).toHaveAttribute('data-completed', 'true')
  expect(await page.locator('.guide-scroll').evaluate(element => element.scrollTop), 'advancing resets the guide scroll').toBe(0)
  await expect(page.locator('#exercise')).toBeFocused()

  const compareButton = page.locator('[data-pilot-compare]')
  await compareButton.click()
  const compare = page.locator('.pilot-compare-dialog')
  await expect(compare).toBeVisible()
  await expectMaster(compare.getByAltText('Instructor target'), expect, 'Value and edges Compare target', final.targetSurface ?? final.target)
  const thumbnail = compare.locator('[data-pilot-compare-option="thumbnail"]')
  await thumbnail.tap()
  await expect(thumbnail).toHaveAttribute('aria-pressed', 'true')
  await expect(compare.locator('.pilot-compare-frame')).toHaveClass(/\bis-thumbnail\b/)
  await press(page, '[data-pilot-compare-option="before"]')
  await expectMaster(compare.getByAltText('Your painting'), expect, 'Value and edges Compare prepared start', final.startSurface ?? final.start)
  await page.keyboard.press('Escape')
  await expect(compare).toBeHidden()
  await expect(compareButton).toBeFocused()
  await expect(timeline(page, final.id)).toHaveAttribute('data-completed', 'false')
  await next(page)
  await expect(compare).toBeVisible()
  await press(page, '[data-pilot-compare-next]')
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'finish')
  await expectMaster(finishedImage(page), expect, 'Value and edges finish artwork', final.target)
  await expect(page.locator('[data-pilot-start="repaint"]')).toHaveCount(0)
  const progress = await readProgress(page)
  expect(progress).toMatchObject({current: null, completed: [], recall: null, activeStudy: 'edges'})
  expect(progress.otherStudies[study.id]).toMatchObject({
    current: final.id, completed: [first.id, second.id, final.id], repaint: false,
  })
  await returnToShelf(page, expect)
  await expect(card).toContainText('3 of 3 painting segments complete')
  await expect(practice).toBeVisible()
  await practice.click()
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  await expectCanvasImage(page, expect, first.startSurface ?? first.start, 'Value and edges practice has a fresh prepared start')
  await returnToShelf(page, expect)
}

async function checkColorJudgment(page, expect, {key, title, lesson}) {
  const segments = lesson.segments
  const card = page.locator(`[data-pilot-study="${key}"]`)
  const practice = card.locator('[data-pilot-start="practice"]')
  expect(segments.map(segment => segment.id)).toEqual(['swatch-match', 'temperature-shift', 'limited-palette'])
  await expect(card).toContainText('0 of 3 painting segments complete')
  await expect(practice).toHaveCount(0)
  const final = segments.at(-1)
  await expectMaster(card.locator('img'), expect, `${title} shelf artwork`, final.target)
  await page.locator(`[data-pilot-card="${key}"]`).tap()
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'intro')
  await expect(page.locator('.pilot-sheet h2')).toHaveText(title)
  await expectMaster(finishedImage(page), expect, `${title} introduction`, final.target)
  await start(page, 'guided')
  await expect(page.locator('.pilot-timeline button')).toHaveCount(3)
  await expect(lineArtButton(page)).toHaveCount(0)

  const compareButton = page.locator('[data-pilot-compare]')
  const compare = page.locator('.pilot-compare-dialog')

  for (const segment of segments) {
    await expect(timeline(page, segment.id)).toHaveAttribute('aria-current', 'step')
    await expect(page.locator('#exercise')).toBeFocused()
    await expect(canvas(page)).toHaveAttribute('aria-label', segment.canvasLabel)
    await expectCanvasImage(page, expect, segment.startSurface ?? segment.start, `${segment.title} uses its prepared start`)
    await expectMaster(targetImage(page), expect, `${segment.title} target`, segment.target)
    for (const [index, action] of segment.actions.entries()) {
      const actionButton = page.locator(`[data-pilot-action="${index}"]`)
      await actionButton.tap()
      await expect(actionButton).toHaveAttribute('aria-pressed', 'true')
      await expect(page.locator(`.rail [data-tool="${action.tool}"]`)).toHaveAttribute('aria-pressed', 'true')
      await expect(page.locator(`.rail [data-size="${action.size}"]`)).toHaveAttribute('aria-pressed', 'true')
      if (action.color) {
        await expect(page.locator(`.rail [data-color="${action.color}"]`)).toHaveAttribute('aria-pressed', 'true')
      }
    }
    if (segment.id === 'temperature-shift') {
      await compareButton.click()
      const grayscale = compare.getByRole('button', {name: 'Grayscale'})
      await grayscale.tap()
      await expect(grayscale).toHaveAttribute('aria-pressed', 'true')
      await expect(compare.getByAltText('Instructor target')).toHaveCSS('filter', 'grayscale(1)')
      await page.keyboard.press('Escape')
    }
    if (segment !== final) await next(page)
  }

  const prepared = await pixels(page)
  await labStroke(page, [[570, 388], [598, 388], [615, 388]], 1)
  const attempt = await pixels(page)
  expect(attempt, 'the final brush preset can paint the study').not.toBe(prepared)
  const paintColor = await canvas(page).evaluate(drawing => {
    const rgb = drawing.getContext('2d').getImageData(598, 388, 1, 1).data.slice(0, 3)
    return '#' + Array.from(rgb, channel => channel.toString(16).padStart(2, '0')).join('')
  })
  expect(paintColor, 'the final brush action paints with its selected color').toBe(final.actions.at(-1).color)
  await compareButton.click()
  await expect(compare).toBeVisible()
  await expectMaster(compare.getByAltText('Instructor target'), expect, `${title} Compare target`, final.targetSurface ?? final.target)
  const thumbnail = compare.getByRole('button', {name: 'Thumbnail'})
  await thumbnail.tap()
  await expect(thumbnail).toHaveAttribute('aria-pressed', 'true')
  await expect(compare.locator('.pilot-compare-frame')).toHaveClass(/\bis-thumbnail\b/)
  await press(page, '[data-pilot-compare-option="before"]')
  await expectMaster(compare.getByAltText('Your painting'), expect, `${title} Compare prepared start`, final.startSurface ?? final.start)
  await page.keyboard.press('Escape')
  await expect(compareButton).toBeFocused()
  expect(await pixels(page), 'Compare preserves the learner’s painting').toBe(attempt)
  await expect(timeline(page, final.id)).toHaveAttribute('data-completed', 'false')
  await next(page)
  await expect(compare).toBeVisible()
  await press(page, '[data-pilot-compare-next]')
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'finish')
  await expectMaster(finishedImage(page), expect, `${title} finish artwork`, final.target)
  await expect(page.locator('[data-pilot-start="repaint"]')).toHaveCount(0)
  expect(await readProgress(page)).toMatchObject({
    activeStudy: key,
    otherStudies: {[lesson.id]: {current: final.id, completed: segments.map(segment => segment.id), repaint: false}},
  })
  await returnToShelf(page, expect)
  await expect(card).toContainText('3 of 3 painting segments complete')
  await expect(practice).toBeVisible()
}

async function checkLighting(page, expect, {key, title, lesson}) {
  const segments = lesson.segments
  const ids = segments.map(segment => segment.id)
  const final = segments.at(-1)
  const card = page.locator(`[data-pilot-study="${key}"]`)
  const practice = card.locator('[data-pilot-start="practice"]')
  const prediction = page.locator('[data-pilot-prediction]')
  const previous = await readProgress(page)
  expect(ids).toEqual(['box-light', 'cylinder-light', 'sphere-light', 'joined-shadow'])
  await expect(card).toContainText('Foundations')
  await expect(card).toContainText('0 of 4 painting segments complete')
  await expect(practice).toHaveCount(0)
  await expectMaster(card.locator('img'), expect, `${title} shelf artwork`, segments[0].target)
  await card.locator('[data-pilot-card]').tap()
  await expect(page.locator('.pilot-sheet h2')).toHaveText(title)
  await expect(page.locator('.pilot-sheet h2')).toBeFocused()
  await start(page, 'guided')
  await expect(page.locator('.pilot-timeline button')).toHaveCount(4)
  await expect(lineArtButton(page)).toHaveCount(0)

  for (const segment of segments) {
    await expect(timeline(page, segment.id)).toHaveAttribute('aria-current', 'step')
    await expect(page.locator('#exercise')).toBeFocused()
    await expectCanvasImage(page, expect, segment.startSurface ?? segment.start, `${segment.title} uses its own prepared start`)
    if (segment === final) {
      await expect(prediction).toBeVisible()
      await expect(targetImage(page)).toBeHidden()
      await expect(page.locator('[data-pilot-instructor]')).toHaveCount(0)
      await page.locator('[data-pilot-reveal]').tap()
      await expect(timeline(page, final.id)).toHaveAttribute('data-completed', 'false')
    }
    await expectMaster(targetImage(page), expect, `${segment.title} target`, segment.target)
    const beforeViews = await pixels(page)
    const labels = ['Light direction', segment === segments[0] || segment === segments[1] ? 'Light from right' : 'Lower light']
    if (segment === final) labels.push('Brow and socket')
    for (const label of labels) {
      const view = segment.analysis.find(item => item.label === label)
      expect(view?.image, `${segment.title} includes ${label}`).toBeTruthy()
      const button = page.getByRole('button', {name: label, exact: true})
      await button.tap()
      await expect(button).toHaveAttribute('aria-pressed', 'true')
      await expectMaster(targetImage(page), expect, `${segment.title} ${label}`, view.image)
    }
    await page.getByRole('button', {name: labels.at(-1), exact: true}).tap()
    await expectMaster(targetImage(page), expect, `${segment.title} restores its target`, segment.target)
    expect(await pixels(page), 'changing lighting views leaves the raster alone').toBe(beforeViews)

    for (const [index, action] of segment.actions.entries()) {
      const button = page.locator(`[data-pilot-action="${index}"]`)
      await button.tap()
      await expect(button).toHaveAttribute('aria-pressed', 'true')
      await expect(page.locator(`.rail [data-tool="${action.tool}"]`)).toHaveAttribute('aria-pressed', 'true')
      await expect(page.locator(`.rail [data-size="${action.size}"]`)).toHaveAttribute('aria-pressed', 'true')
      if (action.color) {
        await expect(page.locator(`.rail [data-color="${action.color}"]`)).toHaveAttribute('aria-pressed', 'true')
      }
    }
    if (segment !== final) await next(page)
  }

  const prepared = await pixels(page)
  await labStroke(page, [[400, 270], [475, 310], [560, 325]], .84)
  const attempt = await pixels(page)
  expect(attempt, 'a lighting preset paints on the prepared start').not.toBe(prepared)
  const compareButton = page.locator('[data-pilot-compare]')
  const compare = page.locator('.pilot-compare-dialog')
  await compareButton.click()
  await expectMaster(compare.getByAltText('Instructor target'), expect, `${title} Compare target`, final.targetSurface ?? final.target)
  await compare.getByRole('button', {name: 'Prepared start'}).tap()
  await expectMaster(compare.getByAltText('Your painting'), expect, `${title} Compare prepared start`, final.startSurface ?? final.start)
  await page.keyboard.press('Escape')
  await expect(compareButton).toBeFocused()
  expect(await pixels(page), 'Compare preserves the learner’s painting').toBe(attempt)
  await next(page)
  await expect(compare).toBeVisible()
  await press(page, '[data-pilot-compare-next]')
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'finish')
  await expectMaster(finishedImage(page), expect, `${title} finish artwork`, final.target)
  await expect(page.locator('[data-pilot-start="repaint"]')).toHaveCount(0)
  expect(await readProgress(page)).toMatchObject({
    activeStudy: key, completed: previous.completed, current: previous.current,
    otherStudies: {...previous.otherStudies, [lesson.id]: {current: final.id, completed: ids, repaint: false}},
  })
  await returnToShelf(page, expect)
  await expect(card).toContainText('4 of 4 painting segments complete')
  await practice.tap()
  await expect(timeline(page, ids[0])).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('.pilot-instructions')).toHaveJSProperty('open', false)
  await expectMaster(targetImage(page), expect, `${title} Practice target`, segments[0].target)
  await expectCanvasImage(page, expect, segments[0].startSurface ?? segments[0].start, `${title} Practice starts clean`)
  await returnToShelf(page, expect)
}

async function checkFoundationLesson(page, expect, {key, title, lesson, assignment, pressureDrill}) {
  const {segments} = lesson
  const final = segments.at(-1)
  const card = page.locator(`[data-pilot-study="${key}"]`)
  const compare = page.locator('.pilot-compare-dialog')
  const practice = card.locator('[data-pilot-start="practice"]')
  const shelfImage = card.locator('img')
  await expect(card).toContainText(`0 of ${segments.length} painting segments complete`)
  await expect(practice).toHaveCount(0)
  if (assignment) {
    await expectMaster(shelfImage, expect, `${title} shelf brief`, final.prediction.image)
  } else {
    await expectMaster(shelfImage, expect, `${title} shelf artwork`, final.target)
  }
  await card.locator('[data-pilot-card]').tap()
  await expect(page.locator('.pilot-sheet h2')).toHaveText(title)
  if (assignment) await expectMaster(finishedImage(page), expect, `${title} introduction brief`, final.prediction.image)
  await start(page, 'guided')
  await expect(page.locator('.pilot-timeline button')).toHaveCount(segments.length)

  for (const [index, segment] of segments.entries()) {
    await expect(timeline(page, segment.id)).toHaveAttribute('aria-current', 'step')
    await expect(page.locator('#exercise')).toBeFocused()
    await expectCanvasImage(page, expect, segment.startSurface ?? segment.start, `${segment.title} prepared start`)
    if (assignment) {
      await expect(page.locator('[data-pilot-prediction]')).toBeVisible()
      await expect(targetImage(page)).toBeHidden()
      await page.locator('[data-pilot-compare]').tap()
      await expectMaster(compare.getByAltText('Instructor target'), expect, `${title} Compare target`, segment.targetSurface ?? segment.target)
      await page.keyboard.press('Escape')
      await expect(timeline(page, segment.id)).toHaveAttribute('data-completed', 'false')
    }
    await expectMaster(targetImage(page), expect, `${segment.title} target`, segment.target)
    const preset = segment.actions[0]
    await page.locator('[data-pilot-action="0"]').tap()
    await expect(page.locator(`.rail [data-tool="${preset.tool}"]`)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator(`.rail [data-size="${preset.size}"]`)).toHaveAttribute('aria-pressed', 'true')
    if (pressureDrill && index < 2) {
      const points = [[380, 300], [440, 300], [520, 300]]
      await labStroke(page, points, index === 0 ? .06 : .01)
      await labStroke(page, points.map(([x, y]) => [x, y + 70]), index === 0 ? .83 : .53)
      const widths = await canvas(page).evaluate((drawing, color) => {
        const brush = color.match(/[\da-f]{2}/g).map(channel => Number.parseInt(channel, 16))
        const context = drawing.getContext('2d')
        return [300, 370].map(y => {
          const strip = context.getImageData(440, y - 30, 1, 60).data
          let paint = 0
          for (let offset = 0; offset < strip.length; offset += 4) {
            if (brush.every((channel, index) => Math.abs(channel - strip[offset + index]) < 22)) paint++
          }
          return paint
        })
      }, preset.color)
      const expected = index === 0 ? [22, 52] : [14, 38]
      for (const [i, width] of widths.entries()) {
        expect(Math.abs(width - expected[i]), `${segment.title} target width is achievable at ${i ? 'firm' : 'light'} pressure`).toBeLessThanOrEqual(4)
      }
    }
    await next(page)
    if (index === 3 || segment === final) {
      await expect(compare).toBeVisible()
      await press(page, '[data-pilot-compare-next]')
    }
  }
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'finish')
  await expectMaster(finishedImage(page), expect, `${title} finish artwork`, final.target)
  const progress = await readProgress(page)
  expect(progress.otherStudies[lesson.id]).toMatchObject({
    current: final.id, completed: segments.map(segment => segment.id), repaint: false,
  })
  await returnToShelf(page, expect)
  await expect(card).toContainText(`${segments.length} of ${segments.length} painting segments complete`)
  await expect(practice).toBeVisible()
  if (assignment) {
    await practice.tap()
    await expect(targetImage(page)).toBeHidden()
    await page.locator('[data-pilot-reveal]').tap()
    await expectMaster(targetImage(page), expect, `${title} on-request Practice target`, final.target)
    await returnToShelf(page, expect)
  }
}

async function checkAdditionalStudies(page, expect, studies) {
  const original = await readProgress(page)
  await returnToShelf(page, expect)

  for (const studySpec of studies) {
    const [key, title, study] = studySpec
    const card = page.locator(`[data-pilot-study="${key}"]`)
    const first = study.segments[0]
    const final = study.segments.at(-1)
    const master = `/dev/${key}-reference.webp`
    await expectMaster(card.locator('img'), expect, `${title} card`, master)
    await press(page, `[data-pilot-card="${key}"]`)
    await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'intro')
    await expect(page.locator('.pilot-sheet h2')).toHaveText(title)
    await expectMaster(finishedImage(page), expect, `${title} introduction`, master)
    await start(page, 'guided')
    await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
    await expect(timeline(page, first.id)).toHaveAttribute('data-completed', 'false')
    await expect(lineArtButton(page)).toHaveAttribute('aria-pressed', 'true')
    await expect(lineArt(page)).toBeVisible()
    expect(await lineArt(page).evaluate(async (image, src) => {
      await image.decode()
      return image.getAttribute('src') === src
    }, study.lineArt), `${title} uses its own outline`).toBe(true)
    const initial = await pixels(page)
    await lineArtButton(page).tap()
    await expect(lineArt(page)).toBeHidden()
    expect(await pixels(page), 'switching an outline does not edit the paint').toBe(initial)
    await next(page)
    await expect(timeline(page, first.id)).toHaveAttribute('data-completed', 'true')
    await expect(timeline(page, 'earlier-blend')).toHaveAttribute('data-completed', 'false')

    await checkCastShadowTransition(page, expect, studySpec)
    await selected(page, 'earlier-blend')
    await expect(timeline(page, 'earlier-blend')).toHaveAttribute('aria-current', 'step')
    await expect(lineArtButton(page)).toHaveCount(0)
    await next(page)
    await expect(timeline(page, 'earlier-blend')).toHaveAttribute('data-completed', 'true')

    await selected(page, final.id)
    await expect(timeline(page, final.id)).toHaveAttribute('aria-current', 'step')
    await expectMaster(targetImage(page), expect, `${title} final target`, master)
    const prepared = await pixels(page)
    await expectInstructorRaster(page, expect, master)
    await press(page, '#undo')
    expect(await pixels(page), 'undo restores this study’s prepared start').toBe(prepared)
    await next(page)
    await expectMaster(page.locator('.pilot-compare-picture img[alt="Instructor target"]'), expect, `${title} compare target`, master)
    await press(page, '[data-pilot-compare-next]')
    await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'finish')
    await expectMaster(finishedImage(page), expect, `${title} finish`, master)
    await returnToShelf(page, expect)
    await expect(card).toContainText(`3 of ${study.segments.length} painting segments complete`)
  }

  const progress = await readProgress(page)
  expect(progress).toMatchObject({completed: original.completed, current: original.current, repaint: original.repaint})
  expect(progress.activeStudy).toBe(studies.at(-1)[0])
  for (const [key, , study, beforeShadow] of studies) {
    expect(progress.otherStudies[study.id]).toMatchObject({
      current: study.segments.at(-1).id,
      completed: [study.segments[0].id, beforeShadow, 'earlier-blend', study.segments.at(-1).id],
    })
    if (key !== progress.activeStudy) await expect(page.locator(`[data-pilot-resume-study="${key}"]`)).toBeVisible()
  }
  await press(page, '[data-pilot-resume-study="eye"]')
  await expect(page.locator('h1')).toHaveText('Eye in profile')
  await page.reload()
  await expect(page.locator('h1')).toHaveText('Eye in profile')
  await expect(timeline(page, studies[0][2].segments.at(-1).id)).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('#undo')).toBeDisabled()
}

async function checkAnatomy(page, expect) {
  const {key, content, options} = anatomy[0]
  const master = `/dev/${key}-reference.webp`
  const [first, second, third] = content.segments
  const final = content.segments.at(-1)
  await returnToShelf(page, expect)
  await expectMaster(page.locator(`[data-pilot-card="${key}"] img`), expect, 'anatomy shelf artwork', master)
  await start(page, key)
  await expect(page.locator('.pilot-sheet h2')).toHaveText(options.title)
  await expectMaster(finishedImage(page), expect, 'anatomy introduction', master)
  await start(page, 'guided')
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  await expect(lineArt(page)).toBeVisible()
  const initial = await pixels(page)
  await lineArtButton(page).tap()
  await expect(lineArt(page)).toBeHidden()
  expect(await pixels(page), 'the line guide leaves paint intact').toBe(initial)
  await lineArtButton(page).tap()

  const images = await page.locator('.guide').evaluate(async guide => {
    const target = guide.querySelector('[data-pilot-target] img')
    const midway = guide.querySelector('[data-pilot-halfway] img')
    await Promise.all([target.decode(), midway.decode()])
    const raster = document.createElement('canvas')
    raster.width = 160
    raster.height = 106
    const ctx = raster.getContext('2d')
    return [target, midway].map(image => {
      ctx.drawImage(image, 0, 0, raster.width, raster.height)
      return raster.toDataURL()
    })
  })
  expect(images[0], 'the halfway example shows only part of the action').not.toBe(images[1])
  await expect(page.locator('[data-pilot-action="0"] svg use')).toHaveAttribute('href', `#icon-${first.actions[0].tool}`)
  await next(page)
  await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
  expect(await pixels(page), 'the next prepared start includes the preceding work').not.toBe(initial)
  await selected(page, 'earlier-blend')
  await expect(timeline(page, 'earlier-blend')).toHaveAttribute('aria-current', 'step')
  await expect(lineArt(page)).toBeHidden()
  await next(page)
  await expect(timeline(page, third.id)).toHaveAttribute('aria-current', 'step')
  await selected(page, final.id)
  await expect(timeline(page, final.id)).toHaveAttribute('aria-current', 'step')
  await expectMaster(targetImage(page), expect, 'anatomy final target', master)
  await expectInstructorRaster(page, expect, master)
  await next(page)
  await expectMaster(page.locator('.pilot-compare-picture img[alt="Instructor target"]'), expect, 'anatomy comparison', master)
  await press(page, '[data-pilot-compare-next]')
  await expectMaster(finishedImage(page), expect, 'anatomy finish artwork', master)
  await start(page, 'repaint')
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  expect(await pixels(page), 'repaint begins from the outline').toBe(initial)
  await press(page, '[data-tool="pen"]')
  await labStroke(page, [[435, 310], [498, 357], [566, 392]], .85)
  const attempt = await pixels(page)
  expect(attempt).not.toBe(initial)
  await selected(page, final.id)
  await expect(timeline(page, final.id)).toHaveAttribute('aria-current', 'step')
  expect(await pixels(page), 'anatomy repaint keeps paint across stage jumps').toBe(attempt)
  await page.reload()
  await expect(timeline(page, final.id)).toHaveAttribute('aria-current', 'step')
  expect(await pixels(page), 'reloading restores the prepared stage without session paint').not.toBe(attempt)
  expect((await readProgress(page)).otherStudies[key]).toMatchObject({
    completed: [first.id, 'earlier-blend', final.id], current: final.id, repaint: true,
  })
}

async function checkAngledAnatomy(page, expect) {
  const newKeys = Object.keys(angledLights).flatMap(light =>
    ['eye', 'nose', 'lips'].map(part => `quarter-${part}-${light}`))
  const firstAngled = anatomyKeys.indexOf(newKeys[0])
  expect(anatomyKeys.slice(firstAngled, firstAngled + newKeys.length),
    'three features per lighting setup in shelf order').toEqual(newKeys)
  const {key, content} = anatomy.find(({key}) => key === 'quarter-eye-neon')
  const [first, , third] = content.segments
  const stage = page.locator('.stage')
  const palette = page.getByRole('group', {name: 'Paint colors'})
  const theme = page.locator('#theme')
  const neonLabels = ['Cyan', 'Pink']
  const cssBackground = color => 'rgb(' + color.slice(1).match(/../g).map(channel => Number.parseInt(channel, 16)).join(', ') + ')'

  await returnToShelf(page, expect)
  for (const study of newKeys) {
    const card = page.locator(`[data-pilot-study="${study}"]`)
    const [, feature, lighting] = study.split('-')
    await expect(card.locator('h3')).toHaveText(`Three-quarter ${feature}`)
    await expect(card.locator('.pilot-kicker')).toHaveText(angledLights[lighting])
  }
  await start(page, key)
  await press(page, '[data-pilot-intro-image="light"]')
  const lights = await page.locator('.pilot-dialog img').evaluate(async image => {
    await image.decode()
    const diagram = new DOMParser().parseFromString(decodeURIComponent(image.src.split(',')[1]), 'image/svg+xml')
    return Array.from(diagram.querySelectorAll('text'), label => label.textContent)
  })
  expect(lights, 'the diagram identifies both neon sources').toEqual(neonLabels)
  await page.keyboard.press('Escape')
  await start(page, 'guided')
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('#exercise')).toBeFocused()
  await expect(stage).toHaveCSS('background-color', cssBackground(content.background))
  await expect(lineArt(page)).toBeVisible()
  expect(await palette.locator('button').evaluateAll(buttons => buttons.map(button => ({
    color: button.dataset.color, label: button.getAttribute('aria-label'),
  })))).toEqual(content.palette.map(({color, label}) => ({color, label})))
  await expect(palette.locator('[aria-pressed="true"]')).toHaveAttribute('data-color', first.actions[0].color)
  const startPixels = await pixels(page)
  const fitted = await canvas(page).boundingBox()
  const bounds = await stage.boundingBox()
  await labGesture(page, bounds, [[.36, .43], [.57, .43]], [[.47, .56], [.68, .56]], 48)
  const panned = await canvas(page).boundingBox()
  expect(panned.x, 'two-finger pan moves the study').toBeGreaterThan(fitted.x)
  expect(await lineArt(page).boundingBox()).toEqual(panned)
  await expect(stage).toHaveCSS('background-color', cssBackground(content.background))
  const initialTheme = await theme.getAttribute('aria-pressed')
  await theme.tap()
  await expect(theme).toHaveAttribute('aria-pressed', String(initialTheme !== 'true'))
  await expect(stage).toHaveCSS('background-color', cssBackground(content.background))
  expect(await pixels(page), 'theme and pan preserve the neon study paint').toBe(startPixels)
  expect(await canvas(page).boundingBox(), 'theme preserves the panned viewport').toEqual(panned)
  await theme.tap()

  await selected(page, 'earlier-blend')
  await expect(timeline(page, 'earlier-blend')).toHaveAttribute('aria-current', 'step')
  await expect(stage).toHaveCSS('background-color', 'rgb(247, 247, 247)')
  await expect(lineArt(page)).toBeHidden()
  await expect(palette.getByRole('button', {name: 'Peach', exact: true})).toBeVisible()
  await next(page)
  await expect(timeline(page, third.id)).toHaveAttribute('aria-current', 'step')
  await expect(stage).toHaveCSS('background-color', cssBackground(content.background))
  await expect(lineArt(page)).toBeVisible()
  await selected(page, first.id)
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  expect(await pixels(page), 'the study restores its paint after recall').toBe(startPixels)
  const final = content.segments.at(-1)
  await selected(page, final.id)
  await expect(timeline(page, final.id)).toHaveAttribute('aria-current', 'step')
  await expectMaster(targetImage(page), expect, 'neon final target', `/dev/${key}-reference.webp`)
  await expectInstructorRaster(page, expect, `/dev/${key}-reference.webp`)
}

async function checkAnatomyFilters(page, expect) {
  await returnToShelf(page, expect)
  const controls = page.getByRole('group', {name: 'Filter lessons'})
  const subject = controls.getByRole('combobox', {name: 'Subject'})
  const view = controls.getByRole('combobox', {name: 'View'})
  const light = controls.getByRole('combobox', {name: 'Lighting'})
  const clear = controls.getByRole('button', {name: 'Clear filters'})
  const cards = page.locator('[data-pilot-card]')
  const originalOrder = await cards.evaluateAll(nodes => nodes.map(node => node.dataset.pilotCard))
  const continuation = page.locator('[data-pilot-resume]')
  const originalContinuation = await continuation.textContent()
  const theme = page.locator('#theme')
  const initialTheme = await theme.getAttribute('aria-pressed')

  await expect(clear).toBeDisabled()
  await view.selectOption('Back')
  await expect(cards.first()).toHaveAttribute('data-pilot-card', 'upper-back')
  await expect(page.locator('[data-pilot-card="hand"]')).toBeVisible()
  await expect(page.locator('[data-pilot-card="collarbone"]')).toHaveCount(0)
  await view.selectOption('Front')
  await subject.selectOption('Collarbone')
  await expect(cards.first()).toHaveAttribute('data-pilot-card', 'collarbone')
  await expect(controls.getByRole('status')).toHaveText('1 lesson')
  await clear.tap()
  await subject.selectOption('Collarbone')
  await expect(view.locator('option[value="Front"]')).toBeEnabled()
  await expect(view.locator('option[value="Profile"]')).toBeDisabled()
  await expect(light.locator('option[value="Cyan and pink neon"]')).toBeDisabled()
  await subject.selectOption('Nose')
  await view.selectOption('Three-quarter')
  await light.selectOption('Cyan and pink neon')
  await expect(controls.getByRole('status')).toHaveText('1 lesson')
  await expect(cards.first()).toHaveAttribute('data-pilot-card', 'quarter-nose-neon')
  await expect(page.locator('[data-pilot-card="quarter-eye-neon"]')).toHaveCount(0)
  await expect(page.locator('[data-pilot-card="foundation"]')).toBeVisible()
  await expect(continuation).toHaveText(originalContinuation)

  await theme.tap()
  await expect(theme).toHaveAttribute('aria-pressed', String(initialTheme !== 'true'))
  await cards.first().tap()
  await expect(page.locator('.pilot-sheet h2')).toHaveText('Three-quarter nose')
  await returnToShelf(page, expect)
  await expect(subject).toHaveValue('Nose')
  await expect(light).toHaveValue('Cyan and pink neon')
  await clear.tap()
  await expect(subject).toBeFocused()
  await expect(clear).toBeDisabled()
  expect(await cards.evaluateAll(nodes => nodes.map(node => node.dataset.pilotCard))).toEqual(originalOrder)
  await theme.tap()
}

async function checkCheckpoint(page, expect, {key, content, options}) {
  const [first, second] = content.segments
  const final = content.segments.at(-1)
  const master = `/dev/${key}-reference.webp`
  const card = page.locator(`[data-pilot-card="${key}"]`)
  const unit = page.getByRole('navigation', {name: 'Lesson units'}).getByRole('link', {name: options.unit, exact: true})
  await returnToShelf(page, expect)
  await unit.tap()
  await expect(page.getByRole('heading', {name: options.unit, exact: true})).toBeFocused()
  await expectMaster(card.locator('img'), expect, 'checkpoint shelf artwork', master)
  const scroll = await page.locator('.pilot-sheet').evaluate(sheet => sheet.scrollTop)
  expect(scroll, 'jumping to the checkpoint unit scrolls the shelf').toBeGreaterThan(0)
  await card.tap()
  await returnToShelf(page, expect)
  await expect(card).toBeFocused()
  expect(await page.locator('.pilot-sheet').evaluate(sheet => sheet.scrollTop)).toBeCloseTo(scroll, -1)
  await card.tap()
  await start(page, 'guided')
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  await expect(timeline(page, 'earlier-blend')).toHaveCount(0)
  const palette = page.getByRole('group', {name: 'Paint colors'})
  expect(await palette.locator('button').evaluateAll(buttons => buttons.map(button => ({
    color: button.dataset.color, label: button.getAttribute('aria-label'),
  })))).toEqual(content.palette.map(({color, label}) => ({color, label})))
  if (options.unit === 'Full characters') {
    const rail = page.locator('.rail')
    const swatches = await palette.locator('button').all()
    const lastClipped = await swatches.at(-1).evaluate(button =>
      button.getBoundingClientRect().bottom > button.closest('.rail').getBoundingClientRect().bottom)
    for (const swatch of swatches) {
      await swatch.tap()
      await expect(swatch).toHaveAttribute('aria-pressed', 'true')
    }
    if (lastClipped) {
      expect(await rail.evaluate(node => node.scrollTop), 'the rail can scroll to its lowest colors').toBeGreaterThan(0)
    }

    expect(first.actions, 'each blocking color has its own action').toHaveLength(5)
    for (const [index, action] of first.actions.entries()) {
      const row = page.locator(`[data-pilot-action="${index}"]`)
      await expect(row).toContainText(action.title)
      await row.tap()
      await expect(row).toHaveAttribute('aria-pressed', 'true')
      await expect(palette.locator(`[data-color="${action.color}"][aria-pressed="true"]`)).not.toHaveCount(0)
      await expect(page.locator(`.rail [data-tool="${action.tool}"]`)).toHaveAttribute('aria-pressed', 'true')
      await expect(page.locator(`.rail [data-size="${action.size}"]`)).toHaveAttribute('aria-pressed', 'true')
      const guideImage = await targetImage(page).getAttribute('src')
      await page.locator(`[data-pilot-technique="${index}"]`).tap()
      await expect(page.getByRole('dialog', {name: action.title})).toBeVisible()
      await expectMaster(page.locator('.pilot-dialog img'), expect, `${action.title} stroke path`, guideImage)
      await page.getByRole('button', {name: 'Close', exact: true}).tap()
    }
  }
  const prepared = await pixels(page)
  expect(await hasUniformPaint(canvas(page)), 'the first checkpoint step opens on an unpainted canvas').toBe(true)
  await expect(lineArt(page)).toBeVisible()
  await next(page)
  if (await page.locator('[data-pilot-compare-next]').isVisible()) await press(page, '[data-pilot-compare-next]')
  await expect(timeline(page, first.id)).toHaveAttribute('data-completed', 'true')
  await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
  expect(await pixels(page), 'Next advances a blank attempt on the same outline').toBe(prepared)
  await expect(lineArt(page)).toBeVisible()
  await lineArtButton(page).tap()
  await expect(lineArt(page)).toBeHidden()

  await press(page, '[data-tool="pen"]')
  await labStroke(page, [[425, 305], [497, 344], [571, 393]], .88)
  const attempt = await pixels(page)
  expect(attempt, 'the learner’s checkpoint paint changes').not.toBe(prepared)
  await selected(page, final.id)
  await expect(timeline(page, final.id)).toHaveAttribute('aria-current', 'step')
  await expect(lineArt(page)).toBeHidden()
  expect(await pixels(page), 'jumping to the final step carries paint forward').toBe(attempt)
  await expectMaster(targetImage(page), expect, 'checkpoint final target', master)
  await expectInstructorRaster(page, expect, master)
  await press(page, '#undo')
  expect(await pixels(page), 'undo restores paint after the instructor replacement').toBe(attempt)
  const cleanStart = page.locator('[data-pilot-clean-start]')
  await cleanStart.tap()
  await expect(cleanStart).toBeEnabled()
  const finalStart = await pixels(page)
  expect(finalStart, 'the destination prepared start changes the painting').not.toBe(attempt)
  await press(page, '#undo')
  expect(await pixels(page), 'undo restores paint after the prepared start').toBe(attempt)
  await selected(page, first.id)
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  expect(await pixels(page), 'jumping back carries paint and undo history').toBe(attempt)
  await press(page, '#undo')
  expect(await pixels(page), 'undo can still reach the unpainted outline').toBe(prepared)
  await press(page, '#redo')
  expect(await pixels(page), 'redo can still reach the original learner marks').toBe(attempt)
  await selected(page, final.id)
  await expect(timeline(page, final.id)).toHaveAttribute('aria-current', 'step')
  await next(page)
  await press(page, '[data-pilot-compare-next]')
  await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'finish')
  await expectMaster(finishedImage(page), expect, 'completed checkpoint artwork', master)
  await page.getByRole('button', {name: 'Back to painting', exact: true}).tap()
  await expect(timeline(page, final.id)).toHaveAttribute('aria-current', 'step')
  expect(await pixels(page), 'the finish screen keeps the active painting available').toBe(attempt)
  await page.reload()
  await expect(timeline(page, final.id)).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('#undo')).toBeDisabled()
  expect(await pixels(page), 'reloading opens the prepared start of the saved step').toBe(finalStart)
  await returnToShelf(page, expect)
  await start(page, 'checkpoint-outline')
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  await expect(lineArt(page)).toBeVisible()
  expect(await pixels(page), 'the shelf can reopen the checkpoint straight from the outline').toBe(prepared)
}

async function expectHiddenAssignment(page, expect, target) {
  const painting = await screen(page).getAttribute('data-pilot-screen') === 'painting'
  const panel = page.locator(painting ? '.guide' : '.pilot-sheet')
  await expect(panel.locator('[data-pilot-target] img')).toHaveCount(0)
  await expect(panel.locator('[data-pilot-instructor], [data-pilot-technique], [data-pilot-halfway]')).toHaveCount(0)
  expect(await panel.locator('img').evaluateAll((images, target) => images.some(image =>
    image.getAttribute('src') === target || image.currentSrc === new URL(target, location.href).href), previewImagePath(target)),
  'the instructor answer is absent from the assignment screen').toBe(false)
}

async function checkAssignments(page, expect, assignments) {
  const previous = await readProgress(page)
  for (const {key, content, options} of assignments) {
    const [step] = content.segments
    expect(options.independent).toBe(true)
    expect(content.segments).toHaveLength(1)
    await returnToShelf(page, expect)
    const card = page.locator(`[data-pilot-study="${key}"]`)
    const practice = card.locator('[data-pilot-start="practice"]')
    await expect(card).toContainText('0 of 1 painting segments complete')
    await expect(practice).toHaveCount(0)
    await expectMaster(card.locator('img'), expect, `${options.title} shelf brief`, step.prediction.image)
    await start(page, key)
    await expectMaster(finishedImage(page), expect, `${options.title} introduction brief`, step.prediction.image)
    await expectHiddenAssignment(page, expect, step.target)
    await start(page, 'guided')
    await expect(timeline(page, step.id)).toHaveAttribute('aria-current', 'step')
    await expect(timeline(page, recallId)).toHaveCount(0)
    await expectHiddenAssignment(page, expect, step.target)
    await expectCanvasImage(page, expect, step.startSurface ?? step.start, `${options.title} prepared canvas`)
    await press(page, '[data-pilot-compare]')
    await expectMaster(page.locator('.pilot-compare-picture img[alt="Instructor target"]'), expect,
      `${options.title} comparison`, step.targetSurface ?? step.target)
    await page.keyboard.press('Escape')
    await expect(timeline(page, step.id)).toHaveAttribute('data-completed', 'false')
    await next(page)
    await press(page, '[data-pilot-compare-next]')
    await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'finish')
    await returnToShelf(page, expect)
    await expect(card).toContainText('1 of 1 painting segments complete')
    await practice.tap()
    await expectHiddenAssignment(page, expect, step.target)
    await press(page, '[data-pilot-reveal]')
    await expectMaster(targetImage(page), expect, `${options.title} Practice answer on request`, step.target)
  }
  const progress = await readProgress(page)
  for (const {key, content: {segments: [step]}} of assignments) {
    expect(progress.otherStudies[key]).toMatchObject({completed: [step.id], current: step.id, repaint: false})
  }
  const assignmentKeys = assignments.map(({key}) => key)
  for (const [key, record] of Object.entries(previous.otherStudies)) {
    if (!assignmentKeys.includes(key)) expect(progress.otherStudies[key], `${key} progress stays independent`).toEqual(record)
  }
  expect(progress.completed).toEqual(previous.completed)
}

async function verifyIsolation(page, expect) {
  const url = new URL(page.url())
  const pilotURL = url.href
  const progress = await readProgress(page)
  await page.evaluate(() => localStorage.setItem('drawingCourse', 'unsaved preview fixture'))
  await page.goto(new URL('/', url).href)
  expect(await page.evaluate(() => localStorage.getItem('drawingCourse')),
    'pilot cannot write unrelated native local storage keys').toBeNull()
  await page.evaluate(() => localStorage.setItem('drawingCourse', 'synthetic preexisting progress'))
  url.searchParams.set('scene', 'brush-lab')
  await page.goto(url.href)
  await expect(page.locator('#paint-stage')).toHaveAttribute('data-ready', 'true')
  expect(await readProgress(page), 'other preview scenes cannot read pilot progress').toBeNull()
  await page.evaluate(key => localStorage.setItem(key, 'other scene scratch fixture'), progressKey)
  await page.goto(pilotURL)
  await expect(page.locator('#paint-stage')).toHaveAttribute('data-ready', 'true')
  expect(await readProgress(page), 'other scenes cannot change saved pilot progress').toEqual(progress)
  expect(await page.evaluate(() => localStorage.getItem('drawingCourse')),
    'pilot cannot read unrelated native local storage keys').toBeNull()
}

async function checkLegacyProgress(page, expect, studies, drills) {
  const preferences = {starred: true, dark: false, swapped: false, recall: 'foundation'}
  const legacy = {...preferences, otherStudies: {}}
  const migrated = {...preferences, stars: [blendSource], otherStudies: Object.fromEntries([...drills.map(({lesson}) => lesson.id), ...anatomyKeys]
    .map(id => [id, {completed: [], current: null, repaint: false}]))}
  for (const [key, , study, beforeShadow, castShadow] of studies) {
    const completed = key === 'nose' ? ['foundation'] : []
    completed.push(study.segments[0].id, beforeShadow, 'earlier-blend')
    const old = {completed: [...completed, retiredQuestion], current: retiredQuestion, repaint: false}
    const updated = {completed, current: castShadow, repaint: false}
    if (key === 'nose') {
      Object.assign(legacy, old)
      Object.assign(migrated, updated)
    } else {
      legacy.otherStudies[study.id] = old
      migrated.otherStudies[study.id] = updated
    }
  }

  for (const [key, title, , beforeShadow, castShadow] of studies) {
    await page.evaluate(({storageKey, record}) => localStorage.setItem(storageKey, JSON.stringify(record)), {
      storageKey: progressKey, record: {...legacy, activeStudy: key},
    })
    await page.reload()
    await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'painting')
    await expect(page.locator('h1')).toHaveText(title)
    await expect(timeline(page, castShadow)).toHaveAttribute('aria-current', 'step')
    await expect(timeline(page, castShadow)).toHaveAttribute('data-completed', 'false')
    await expect(timeline(page, beforeShadow)).toHaveAttribute('data-completed', 'true')
    await expect(timeline(page, 'earlier-blend')).toHaveAttribute('data-completed', 'true')
    await expect(timeline(page, retiredQuestion)).toHaveCount(0)
    expect(await readProgress(page), `${title} migrates saved progress`).toEqual({...migrated, activeStudy: key})
    await page.reload()
    await expect(timeline(page, castShadow)).toHaveAttribute('aria-current', 'step')
    expect(await readProgress(page), `${title} keeps migrated progress`).toEqual({...migrated, activeStudy: key})
  }

  await writeProgress(page, {...legacy, current: recallId, activeStudy: 'nose'})
  await page.reload()
  await expect(timeline(page, recallId)).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('.guide [data-pilot-star]')).toHaveAttribute('aria-pressed', 'true')
  expect(await readProgress(page)).toMatchObject({stars: [blendSource], recallSource: blendSource})
}

async function checkRecallSelection(page, expect) {
  const host = anatomy.find(({key}) => key === 'brow')
  const neon = anatomy.find(({key}) => key === 'quarter-eye-neon')
  const future = anatomy.find(({key}) => key === 'lashes')
  const [first, second, third] = host.content.segments
  const [sourceStep] = neon.content.segments
  const source = {study: neon.key, segment: sourceStep.id}
  const sourceKey = `${source.study}/${source.segment}`
  const hostSource = {study: host.key, segment: first.id}
  const stage = page.locator('.stage')
  const palette = page.getByRole('group', {name: 'Paint colors'})
  const guide = page.locator('.guide')
  const star = guide.locator(`[data-pilot-star="${sourceKey}"]`)
  const compare = page.locator('.pilot-compare-dialog')
  const background = color => 'rgb(' + color.slice(1).match(/../g).map(channel => Number.parseInt(channel, 16)).join(', ') + ')'

  const base = {
    completed: [], activeStudy: host.key, dark: true,
    otherStudies: {
      [host.key]: {current: second.id, completed: [third.id]},
      [future.key]: {completed: [future.content.segments[0].id]},
    },
  }
  await writeProgress(page, base)
  await page.reload()
  await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
  await expect(timeline(page, recallId), 'with only future work completed, the recall slot is absent').toHaveCount(0)
  await selected(page, first.id)
  await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
  await next(page)
  await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
  await selected(page, recallId)
  await expect(timeline(page, recallId)).toHaveAttribute('aria-current', 'step')
  expect((await readProgress(page)).otherStudies[host.key].recallSource,
    'a completed earlier step from the current lesson can be recalled').toEqual(hostSource)

  const pool = {
    ...base, completed: ['foundation'],
    otherStudies: {...base.otherStudies, [neon.key]: {completed: [sourceStep.id, recallId]}},
  }
  async function draw(record, sample, expected) {
    await writeProgress(page, record)
    await page.reload()
    await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
    await page.evaluate(sample => { Math.random = () => sample }, sample)
    await selected(page, recallId)
    await expect(timeline(page, recallId)).toHaveAttribute('aria-current', 'step')
    expect((await readProgress(page)).otherStudies[host.key].recallSource).toEqual(expected)
  }
  await draw({...pool, stars: [source]}, 0, blendSource)
  await draw({...pool, stars: [source]}, .35, source)
  await draw(pool, .35, blendSource)
  await draw({...pool, practiceHistory: {'foundation/foundation': Date.now()}}, .35, source)

  const hidden = guide.locator('[data-pilot-target], [data-pilot-halfway], [data-pilot-technique], [data-pilot-view], [data-pilot-instructor]')
  await expect(guide.getByText('Earlier lesson', {exact: true})).toBeVisible()
  await expect(guide).toContainText('Three-quarter')
  await expect(guide).toContainText('Cyan and pink neon')
  await expect(hidden).toHaveCount(0)
  await expect(stage).toHaveCSS('background-color', background(neon.content.background))
  expect(await palette.locator('button').evaluateAll(nodes => nodes.map(node => node.dataset.color)))
    .toEqual(neon.content.palette.map(({color}) => color))
  await expect(palette.locator('[aria-pressed="true"]')).toHaveAttribute('data-color', sourceStep.actions[0].color)
  await expect(page.locator(`.rail [data-tool="${sourceStep.actions[0].tool}"]`)).toHaveAttribute('aria-pressed', 'true')
  const clean = await pixels(page)
  await press(page, '[data-pilot-recall-hint]')
  await expect(guide.locator('.pilot-hint')).toBeVisible()
  await expect(hidden).toHaveCount(0)
  await star.tap()
  await expect(star).toHaveAttribute('aria-pressed', 'true')
  await press(page, '[data-tool="pen"]')
  await labStroke(page, [[435, 298], [489, 315], [567, 355]], .87)
  expect(await pixels(page)).not.toBe(clean)
  await press(page, '[data-pilot-reveal]')
  await expect(targetImage(page)).toBeVisible()
  await press(page, '[data-pilot-compare]')
  await expect(compare.getByAltText('Instructor target')).toBeVisible()
  const compareStar = compare.locator(`[data-pilot-star="${sourceKey}"]`)
  await expect(compareStar).toHaveAttribute('aria-pressed', 'true')
  await compareStar.tap()
  await expect(compareStar).toHaveAttribute('aria-pressed', 'false')
  await press(page, '.pilot-compare-dialog [data-pilot-retry]')
  await expect(compare).toBeHidden()
  await expect.poll(() => pixels(page)).toBe(clean)
  await expect(star).toHaveAttribute('aria-pressed', 'false')
  await star.tap()
  await selected(page, second.id)
  await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
  await selected(page, recallId)
  await expect(timeline(page, recallId)).toHaveAttribute('aria-current', 'step')
  expect((await readProgress(page)).otherStudies[host.key].recallSource).toEqual(source)
  await page.reload()
  await expect(timeline(page, recallId)).toHaveAttribute('aria-current', 'step')
  await expect(star).toHaveAttribute('aria-pressed', 'true')
  await expect(hidden).toHaveCount(0)
  await expect(page.locator('#undo')).toBeDisabled()
  expect(await pixels(page)).toBe(clean)
  await next(page)
  await expect(timeline(page, third.id)).toHaveAttribute('aria-current', 'step')
  await expect(timeline(page, recallId)).toHaveAttribute('data-completed', 'true')
  await selected(page, recallId)
  await expect(timeline(page, recallId)).toHaveAttribute('aria-current', 'step')
  await star.tap()
  await expect(star).toHaveAttribute('aria-pressed', 'false')
  await star.tap()
  await expect(star).toHaveAttribute('aria-pressed', 'true')
  await selected(page, third.id)
  await expect(timeline(page, third.id)).toHaveAttribute('aria-current', 'step')
  const completed = await readProgress(page)
  expect(completed.practiceHistory[sourceKey]).toBeGreaterThan(0)
  await returnToShelf(page, expect)
  const saved = page.locator(`[data-pilot-saved="${sourceKey}"]`)
  await saved.tap()
  await expect(star).toHaveAttribute('aria-pressed', 'true')
  await expect(hidden).toHaveCount(0)
  expect(await pixels(page)).toBe(clean)
  await star.tap()
  await expect(star).toHaveAttribute('aria-pressed', 'false')
  await returnToShelf(page, expect)
  await expect(saved).toHaveCount(0)
  const after = await readProgress(page)
  expect(after.stars ?? []).toEqual([])
  expect(after.otherStudies[host.key]).toEqual(completed.otherStudies[host.key])
  expect(after.otherStudies[neon.key]).toEqual(completed.otherStudies[neon.key])
}

async function offlineReentry(browser, expect, segments, studies, drills) {
  const types = {html: 'text/html', css: 'text/css', mjs: 'text/javascript', js: 'text/javascript', webp: 'image/webp'}
  const assets = ['lab.html', ...paintingAssets.map(file => file.slice('dev/'.length))]
  const files = new Map(await Promise.all(assets.map(async file => [
    '/dev/' + file, await readFile(new URL(file, import.meta.url)),
  ])))
  const template = await readFile(new URL('../worker.template.js', import.meta.url), 'utf8')
  files.set('/dev/sw.js', `const release="pilot-test";const assets=${JSON.stringify(assets)};\n${template}`)
  const server = createServer((request, response) => {
    const path = new URL(request.url, 'http://localhost').pathname
    const contents = files.get(path)
    response.writeHead(contents ? 200 : 404, {'Content-Type': types[path.split('.').at(-1)] || 'text/plain'})
    response.end(contents)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  let context
  try {
    context = await browser.newContext({viewport: {width: 1194, height: 834}, hasTouch: true})
    const page = await context.newPage()
    page.setDefaultTimeout(4000)
    await page.goto(`http://127.0.0.1:${server.address().port}/dev/lab.html?scene=paint-nose`)
    await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'menu')
    await page.evaluate(async () => {
      await navigator.serviceWorker.register('/dev/sw.js')
      await navigator.serviceWorker.ready
    })
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))
    await start(page, 'foundation')
    await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'painting')
    await next(page)
    await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'intro')
    await context.setOffline(true)
    await page.reload()
    await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'painting')
    await press(page, '.pilot-lessons')
    await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'menu')
    await expectMaster(page.locator('[data-pilot-card="nose"] img'), expect, 'offline shelf artwork')
    await start(page, 'nose')
    await expect(screen(page)).toHaveAttribute('data-pilot-screen', 'intro')
    await press(page, '[data-pilot-intro-image="target"]')
    await expectMaster(page.locator('.pilot-dialog img'), expect, 'offline enlarged finished study')
    await page.keyboard.press('Escape')
    await expectLessonArt(page, expect)
    await start(page, 'guided')
    await expect(timeline(page, segments[0].id)).toHaveAttribute('aria-current', 'step')
    await expect(lineArtButton(page)).toHaveAttribute('aria-pressed', 'true')
    await expect(lineArt(page)).toBeVisible()
    await selected(page, recallId)
    await expect(timeline(page, recallId)).toHaveAttribute('aria-current', 'step')
    await expect(targetImage(page)).toHaveCount(0)
    const recallStart = await pixels(page)
    await press(page, '[data-pilot-star="foundation/foundation"]')
    await page.reload()
    await expect(timeline(page, recallId)).toHaveAttribute('aria-current', 'step')
    await expect(page.locator('.guide [data-pilot-star="foundation/foundation"]')).toHaveAttribute('aria-pressed', 'true')
    await expect(targetImage(page)).toHaveCount(0)
    expect(await pixels(page), 'an offline reload preserves the selected recall and its clean canvas').toBe(recallStart)
    await press(page, '[data-pilot-reveal]')
    await expect(targetImage(page)).toBeVisible()
    await selected(page, segments.at(-1).id)
    await expect(timeline(page, segments.at(-1).id)).toHaveAttribute('aria-current', 'step')
    await expectMaster(targetImage(page), expect, 'offline final target')
    await expectInstructorRaster(page, expect)
    expect((await readProgress(page)).completed, 'offline re-entry retains progress').toContain('foundation')
    await returnToShelf(page, expect)
    for (const [key, title, study] of studies) {
      await expectMaster(page.locator(`[data-pilot-card="${key}"] img`), expect, `${title} offline shelf artwork`, `/dev/${key}-reference.webp`)
      await expectLessonArt(page, expect, key)
      await start(page, key)
      await start(page, 'guided')
      await expect(timeline(page, study.segments[0].id)).toHaveAttribute('aria-current', 'step')
      await returnToShelf(page, expect)
    }

    for (const {key, content, options} of anatomy) {
      const [first, second] = content.segments
      const master = options.independent ? first.prediction.image : content.segments.at(-1).target
      await expectMaster(page.locator(`[data-pilot-card="${key}"] img`), expect, `${options.title} offline shelf artwork`, master)
      await start(page, key)
      await start(page, 'guided')
      await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
      if (options.independent) {
        await expectHiddenAssignment(page, expect, first.target)
        const prepared = await pixels(page)
        await press(page, '[data-tool="pen"]')
        await labStroke(page, [[405, 282], [474, 330], [545, 344]], .86)
        expect(await pixels(page), `${options.title} can be painted offline`).not.toBe(prepared)
        await page.reload()
        await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
        await expectHiddenAssignment(page, expect, first.target)
        expect(await pixels(page), `${options.title} offline reload restores the brief canvas`).toBe(prepared)
        await press(page, '[data-pilot-reveal]')
        await expectMaster(targetImage(page), expect, `${options.title} answer is available offline`, first.target)
        await returnToShelf(page, expect)
        continue
      }
      await expect(lineArt(page)).toBeVisible()
      const size = await targetImage(page).evaluate(async image => {
        await image.decode()
        return [image.naturalWidth, image.naturalHeight]
      })
      expect(size, `${options.title} offline prepared art`).toEqual([960, 640])
      if (newCheckpoints.includes(key)) {
        expect(await hasUniformPaint(canvas(page))).toBe(true)
        await next(page)
        await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
        await page.reload()
        await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
        await expect(timeline(page, first.id)).toHaveAttribute('data-completed', 'true')
        await expect(page.locator('#undo')).toBeDisabled()
      }
      await returnToShelf(page, expect)
    }

    for (const {key, title, lesson, file, exportName, independent, assignment} of drills) {
      const [first, second] = lesson.segments
      await expectLessonArt(page, expect, file, {exportName, drill: true, independent})
      await start(page, key)
      await start(page, 'guided')
      await expect(timeline(page, first.id)).toHaveAttribute('aria-current', 'step')
      const resumed = second ?? first
      if (second) {
        await next(page)
        await expect(timeline(page, second.id)).toHaveAttribute('aria-current', 'step')
      }
      const prepared = await pixels(page)
      await press(page, '[data-tool="pen"]')
      await labStroke(page, [[400, 270], [475, 310], [560, 325]], .84)
      expect(await pixels(page), `${title} can be painted offline`).not.toBe(prepared)
      await page.reload()
      await expect(page.locator('h1')).toHaveText(title)
      await expect(timeline(page, resumed.id)).toHaveAttribute('aria-current', 'step')
      await expect(timeline(page, first.id)).toHaveAttribute('data-completed', second ? 'true' : 'false')
      await expect(page.locator('#undo')).toBeDisabled()
      expect(await pixels(page), `${title} offline re-entry restores its prepared start without session paint`).toBe(prepared)
      if (assignment) {
        await expect(targetImage(page)).toBeHidden()
        await page.locator('[data-pilot-reveal]').tap()
        await expectMaster(targetImage(page), expect, `${title} target is available offline`, first.target)
      }
      await returnToShelf(page, expect)
    }
  } finally {
    await context?.close()
    await new Promise(resolve => server.close(resolve))
  }
}

export async function checkPilot(page, expect) {
  // Retain the swatch in the older fixtures. Dedicated recall checks override the draw.
  await page.addInitScript(() => { Math.random = () => 0 })
  await page.evaluate(() => { Math.random = () => 0 })
  expect(new Set(anatomyKeys).size, 'study keys are unique').toBe(anatomyKeys.length)
  const [{nose}, {eye}, {lips}, {edges}, {colorJudgment}, {lighting3d}, {control}, {interaction}, {finish}, {challenge}] = await Promise.all([
    import('./nose.mjs'), import('./eye.mjs'), import('./lips.mjs'), import('./edges.mjs'), import('./color.mjs'),
    import('./lighting.mjs'), import('./control.mjs'), import('./interaction.mjs'), import('./finish.mjs'), import('./challenge.mjs'),
  ])
  const noseStudy = ['nose', 'Nose in profile', nose, 'soften', 'cast-shadow']
  const studies = [
    ['eye', 'Eye in profile', eye, 'eye-iris', 'eye-cast-shadow'],
    ['lips', 'Lips in profile', lips, 'lips-mouth-seam', 'lips-cast-shadow'],
  ]
  const allStudies = [noseStudy, ...studies]
  const colorDrill = {
    key: 'color-judgment', title: 'Color judgment', file: 'color', exportName: 'colorJudgment', lesson: colorJudgment, independent: true,
  }
  const lightingDrill = {
    key: 'lighting-3d', title: 'Lighting in 3D', file: 'lighting', exportName: 'lighting3d', lesson: lighting3d, independent: true,
  }
  const otherDrills = [
    {key: 'brush-control', title: 'Brush control', file: 'control', lesson: control, independent: true, pressureDrill: true},
    {key: 'light-interaction', title: 'Light interaction', file: 'interaction', lesson: interaction},
    {key: 'shape-finish', title: 'Shape and finish', file: 'finish', lesson: finish},
    {key: 'foundation-challenge', title: 'Foundation challenge', file: 'challenge', lesson: challenge, assignment: true, independent: true},
  ]
  const drills = [{key: 'edges', title: 'Value and edges', file: 'edges', lesson: edges}, colorDrill, lightingDrill, ...otherDrills]
  for (const [, , study] of allStudies) {
    expect(Object.hasOwn(study, 'quiz'), `${study.id} contains quiz data`).toBe(false)
  }
  await checkValueAndEdges(page, expect, edges)
  await checkColorJudgment(page, expect, colorDrill)
  await checkLighting(page, expect, lightingDrill)
  for (const drill of otherDrills) await checkFoundationLesson(page, expect, drill)
  await guidedAttempt(page, expect, nose.segments)
  await checkCastShadowTransition(page, expect, noseStudy)
  await recallAndResume(page, expect)
  await continuousAttempt(page, expect, nose.segments)
  await checkAdditionalStudies(page, expect, studies)
  await checkAnatomy(page, expect)
  await checkAngledAnatomy(page, expect)
  await checkAnatomyFilters(page, expect)
  const assignments = anatomy.filter(({key}) => newAssignments.includes(key))
  expect(assignments.map(({key}) => key)).toEqual(newAssignments)
  await checkAssignments(page, expect, assignments)
  await verifyIsolation(page, expect)
  await checkLegacyProgress(page, expect, allStudies, drills)
  await checkRecallSelection(page, expect)
  const checkpoints = anatomy.filter(({options}) => options.checkpoint)
  expect(checkpoints.filter(({key}) => !newCheckpoints.includes(key)).map(({key}) => key),
    'the existing checkpoints keep their course order').toEqual(['combined-face', 'full-head', 'daylight-walk', 'rim-light-suit', 'neon-runner'])
  expect(checkpoints.filter(({key}) => newCheckpoints.includes(key)).map(({key}) => key)).toEqual(newCheckpoints)
  for (const checkpoint of checkpoints.filter(({key}) =>
    key === 'combined-face' || key === 'neon-runner' || newCheckpoints.includes(key))) {
    await checkCheckpoint(page, expect, checkpoint)
  }
  await offlineReentry(page.context().browser(), expect, nose.segments, studies, drills)
}
