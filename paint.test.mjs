import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
const root = process.env.STUDIO_URL || 'http://127.0.0.1:4173/'
const browser = await chromium.launch({channel:'chrome'})
const fixture = `
  const examples = ['Circle','Square','Oval'].map(title => ({
    title, why:'Use a hard edge.', instruction:'Tap with the purple swatch.',
    prompt:'Fill the shape you practiced.', tool:'fill', color:'#8f51b3',
    blend:'source-over', palette:['#8f51b3','#eba8c4']
  }))
  export const chapters = [
    {title:'Foundation',lessons:[{id:'first',title:'Flat color',phase:'Flats',examples}]},
    {title:'Faces',lessons:[{id:'second',title:'Nose shadows',phase:'Shadow',examples}]}
  ]
  export function renderStudy() {
    const [base,target,mask,lines] = Array.from({length:4}, () => {
      const c = document.createElement('canvas')
      c.width = 600
      c.height = 720
      return c
    })
    mask.getContext('2d').fillRect(150,180,300,360)
    const ink = target.getContext('2d')
    ink.fillStyle = '#8f51b3'
    ink.fillRect(150,180,300,360)
    lines.getContext('2d').strokeRect(150,180,300,360)
    return {base,target,mask,lines}
  }
`

try {
  const mock = process.env.PAINT_REAL !== '1'
  const context = await browser.newContext({viewport:{width:1024,height:768}, hasTouch:true, serviceWorkers:'block'})
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const press = name => page.getByRole('button', {name, exact:true}).tap()
  const progress = () => page.evaluate(() => JSON.parse(localStorage.paintV1))
  if (mock) await context.route('**/paint-course.js', route => route.fulfill({contentType:'text/javascript',body:fixture}))
  await page.goto(root + 'paint.html')
  await press('Start course →')
  assert(await page.getByRole('button', {name:'Previous section'}).isDisabled())
  assert(await page.getByRole('button', {name:'Next section'}).isDisabled())
  await press('Before pass')
  await press('After pass')
  await press('Try it →')
  assert(await page.getByRole('button', {name:'Check my painting'}).isDisabled())
  await page.locator('.reference-preview').tap()
  assert(await page.getByRole('dialog', {name:'Painted reference'}).isVisible())
  await press('Close')
  if (mock) {
    const canvas = page.locator('.pnt-display')
    await canvas.waitFor()
    const box = await canvas.boundingBox()
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    await press('Check my painting')
    const score = Number((await page.locator('.grade-result b').innerText()).split('%')[0])
    assert(score >= 80, 'Filled study should receive a high match')
    await press('Compare on canvas')
    await press('Show my painting')
    await page.waitForFunction(async () => {
      const db = await new Promise(resolve => {
        const request = indexedDB.open('learn-everything-paint', 1)
        request.onsuccess = () => resolve(request.result)
      })
      return new Promise(resolve => {
        const request = db.transaction('drafts').objectStore('drafts').get('first/1//0')
        request.onsuccess = () => { db.close(); resolve(String(request.result).startsWith('data:image/png')) }
      })
    })
    await page.reload()
    await page.locator('.grade-result').waitFor()
    assert.equal((await progress()).visits.first.grades[1], score)
    await press('Continue →')
    assert.equal(await page.locator('.reference-preview').count(), 0)
    assert(await page.getByRole('button', {name:'Check my painting'}).isDisabled())
    await press('Hint')
    await page.getByRole('dialog', {name:'Painted reference'}).waitFor()
    await press('Close')
    await press('Previous section')
    await page.locator('.grade-result').waitFor()
    await page.evaluate(() => {
      const state = JSON.parse(localStorage.paintV1)
      state.done.first = true
      state.visits.second = {step:10, unlocked:10, grades:{}, recall:{id:'first',example:0}}
      localStorage.paintV1 = JSON.stringify(state)
    })
    await page.goto('about:blank')
    await page.goto(root + 'paint.html#second')
    await press('☆ Star for review')
    assert.equal((await progress()).stars['first/0'], true)
    await page.reload()
    await press('★ Starred')
    assert.equal((await progress()).stars['first/0'], undefined)
    await press('Sections')
    assert(await page.getByRole('button', {name:/Delayed recall/}).isEnabled())
    await press('Close')
  }

  await press('← Course')
  await page.getByRole('searchbox').fill('zzzno-such-lesson')
  assert(await page.getByText('No lessons match your search.').isVisible())
  await page.getByRole('searchbox').fill('')
  await press('Settings')
  await page.getByLabel('Dark appearance').check()
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
  await press('Copy progress')
  assert(JSON.parse(await page.getByRole('textbox', {name:'Painting progress backup'}).inputValue()).done)
  assert.deepEqual(errors, [])
  console.log('Painting lesson navigation, references, draft restore, recall, stars, search and settings passed.')
} finally { await browser.close() }
