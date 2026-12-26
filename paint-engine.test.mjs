import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'

const browser = await chromium.launch({channel:'chrome'})
try {
  const context = await browser.newContext({viewport:{width:900,height:680}, hasTouch:true})
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error))
  await page.route('**/paint-engine-fixture', route => route.fulfill({
    contentType:'text/html',
    body:'<!doctype html><html><head><script src="icons.js"></script></head><body></body></html>'
  }))
  await page.goto(new URL('paint-engine-fixture', process.env.STUDIO_URL || 'http://127.0.0.1:4173/').href)
  await page.evaluate(async () => {
    const {createStudio} = await import('./paint-engine.js')
    const style = document.createElement('link')
    style.rel = 'stylesheet'
    style.href = './paint-engine.css'
    document.head.append(style)
    document.body.innerHTML = '<div id="host" style="width:780px;height:580px"></div>'
    const host = document.querySelector('#host')
    const make = (color, x, y, w, h) => {
      const canvas = document.createElement('canvas')
      canvas.width = 600
      canvas.height = 720
      if (color) {
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = color
        ctx.fillRect(x,y,w,h)
      }
      return canvas
    }
    const base = make('#b0b0b0',100,150,400,400)
    const mask = make('#ffffff',100,150,400,400)
    const lines = make('#000000',300,150,4,400)
    const target = make('#c05040',100,150,200,400)
    const seed = make('#c05040',100,150,400,400)
    window.changes = 0
    window.fixture = {base,target,mask,lines,palette:['#c05040','#0a7ac8'],tool:'fill',onChange:()=>window.changes++}
    window.make = make
    window.mount = options => {
      window.studio?.destroy()
      window.studio = createStudio(host, {...window.fixture,...options})
    }
    window.mount()
    window.pixel = async (x, y) => {
      const canvas = make()
      const image = new Image()
      image.src = studio.snapshot()
      await image.decode()
      const ctx = canvas.getContext('2d')
      ctx.drawImage(image,0,0)
      return Array.from(ctx.getImageData(x,y,1,1).data)
    }
  })
  const canvas = page.getByLabel('Painting canvas').locator('canvas')
  await canvas.waitFor()
  const getScore = () => page.evaluate(() => studio.score())
  const clickAt = async (x,y) => {
    const bounds = await canvas.boundingBox()
    await page.mouse.click(bounds.x + bounds.width * x / 600, bounds.y + bounds.height * y / 720)
  }
  assert.equal(await getScore(), 0)
  assert.equal(await page.evaluate(() => studio.hasWork()), false)
  await clickAt(225,220)
  assert.equal(await page.evaluate(() => studio.hasWork()), true)
  assert.equal(await getScore(), 100)
  assert.deepEqual(await page.evaluate(() => pixel(490,200)), [0,0,0,0])
  assert.deepEqual(await page.evaluate(() => pixel(70,200)), [0,0,0,0])
  const ink = await page.evaluate(() => studio.snapshot())
  await page.getByRole('button',{name:'Undo',exact:true}).click()
  assert.equal(await getScore(), 0)
  await page.getByRole('button',{name:'Redo',exact:true}).click()
  assert.equal(await getScore(), 100)
  await page.evaluate(draft => mount({draft}), ink)
  await page.waitForFunction(() => studio.score() === 100)
  await page.evaluate(() => mount({color:'#0a7ac8'}))
  await clickAt(225,220)
  assert.ok(await getScore() < 90)
  await page.evaluate(() => mount({requireColor:true, color:'#c05040'}))
  assert.equal(await page.locator('.pnt-swatch[aria-pressed="true"]').count(), 0)
  await clickAt(225,220)
  assert.equal(await getScore(), 0)
  assert.equal(await page.locator('.pnt-color-prompt').textContent(), 'Select a color')
  await page.getByRole('button',{name:'#c05040',exact:true}).click()
  await clickAt(225,220)
  assert.equal(await getScore(), 100)
  assert.equal(await page.locator('.pnt-color-prompt').textContent(), '')
  await page.evaluate(draft => mount({requireColor:true, draft, tool:'eraser'}), ink)
  await page.waitForFunction(() => studio.score() === 100)
  await clickAt(225,220)
  assert.ok(await getScore() < 100)
  await page.getByRole('button',{name:'Undo',exact:true}).click()
  assert.equal(await getScore(), 100)
  await page.evaluate(() => mount({seed: make('#c05040',100,150,400,400), tool:'eraser'}))
  assert.equal(await getScore(), 0)
  await clickAt(407,390)
  assert.ok(await getScore() > 0)
  await page.evaluate(() => studio.clear())
  assert.equal(await getScore(), 0)

  await page.evaluate(() => mount({blend:'multiply'}))
  await clickAt(225,220)
  await page.waitForFunction(() => {
    const r = document.querySelector('.pnt-display').getContext('2d').getImageData(225,220,1,1).data[0]
    return r > 126 && r < 136
  })
  assert.equal(await getScore(), 100)
  await page.getByLabel('Brush and layer settings').click()
  await page.getByLabel('Paint layer',{exact:true}).uncheck()
  await page.evaluate(() => studio.reveal(true))
  await page.waitForFunction(() => document.querySelector('.pnt-display').getContext('2d').getImageData(225,220,1,1).data[0] === 176)
  await page.getByLabel('Paint layer',{exact:true}).check()
  await page.waitForFunction(() => document.querySelector('.pnt-display').getContext('2d').getImageData(225,220,1,1).data[0] < 145)
  await page.evaluate(() => mount({tool:'brush'}))
  await clickAt(105,200)
  assert.ok((await page.evaluate(() => pixel(106,200)))[3] > 200)
  assert.equal((await page.evaluate(() => pixel(98,200)))[3], 0)
  await page.evaluate(() => mount({tool:'glow'}))
  await clickAt(105,200)
  assert.ok((await page.evaluate(() => pixel(98,200)))[3] > 10)

  await page.evaluate(() => {
    const target = make('#c05040',150,231,100,3)
    mount({target,draft:make('#c05040',150,235,100,3).toDataURL(),tool:'pen'})
  })
  await page.waitForFunction(() => studio.score() > 0)
  assert.ok(await getScore() > 45)
  await page.evaluate(() => {
    const target = make('#c05040',150,231,100,3)
    mount({target,draft:make('#c05040',150,250,100,3).toDataURL(),tool:'pen'})
  })
  assert.equal(await getScore(),0)
  await page.evaluate(() => mount({tool:'eyedropper'}))
  await clickAt(270,210)
  assert.equal(await page.getByLabel('Custom paint color').inputValue(),'#b0b0b0')
  await page.getByRole('button',{name:'Freehand selection'}).click()
  const board = await canvas.boundingBox()
  const move = (x,y) => page.mouse.move(board.x + x * board.width / 600, board.y + y * board.height / 720)
  await move(140,190)
  await page.mouse.down()
  await move(260,190)
  await move(260,310)
  await move(140,310)
  await move(140,190)
  await page.mouse.up()
  assert.ok(await page.getByRole('button',{name:'Deselect'}).isVisible())
  await page.getByRole('button',{name:'Fill',exact:true}).click()
  await clickAt(200,230)
  assert.equal((await page.evaluate(() => pixel(200,230)))[3],255)
  assert.equal((await page.evaluate(() => pixel(200,340)))[3],0)
  await page.evaluate(() => mount({tool:'brush'}))
  const beforeGesture = await page.evaluate(() => studio.snapshot())
  const box = await canvas.boundingBox()
  const x = box.x + box.width / 2, y = box.y + box.height / 2
  const devtools = await context.newCDPSession(page)
  const touch = (type, points) => devtools.send('Input.dispatchTouchEvent',{
    type, touchPoints:points.map(([id, x, y]) => ({id,x,y,radiusX:3,radiusY:3}))
  })
  await touch('touchStart',[[1,x-30,y],[2,x+30,y]])
  await touch('touchMove',[[1,x-60,y],[2,x+60,y]])
  await touch('touchEnd',[])
  assert.equal(await page.evaluate(() => studio.snapshot()), beforeGesture)
  assert.equal(await page.getByRole('button',{name:'Fit canvas'}).textContent(), '200%')
  await page.getByRole('button',{name:'Fit canvas'}).click()
  assert.equal(await page.getByRole('button',{name:'Fit canvas'}).textContent(), '100%')
  await page.getByLabel('Brush and layer settings').click()
  await page.getByLabel('Size',{exact:true}).fill('61')
  await page.evaluate(() => mount({tool:'brush'}))
  await page.getByLabel('Brush and layer settings').click()
  assert.equal(await page.getByLabel('Size',{exact:true}).inputValue(), '61')
  assert.deepEqual(errors, [])
  console.log('Paint engine passed fill boundaries, clipping, opacity, color scoring, seeded correction, Multiply, layer visibility, undo/redo, drafts, settings, and two-finger zoom.')
} finally {
  await browser.close()
}
