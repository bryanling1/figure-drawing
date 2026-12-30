import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'

const url=process.env.STUDIO_URL||'https://bryanling1.github.io/figure-drawing/'
const browser=await chromium.launch({channel:'chrome'})
try{
 const context=await browser.newContext({viewport:{width:1024,height:768},hasTouch:true})
 context.setDefaultTimeout(10000)
 for(const [file,mime] of [['dev/pilot.mjs',/^(text|application)\/javascript\b/],['dev/nose-reference.webp',/^image\/webp\b/]]){
  const response=await context.request.head(new URL(file,url).href)
  assert(response.ok(),`${file} is available on Pages`)
  assert.match(response.headers()['content-type']??'',mime,`${file} has a browser-compatible content type`)
 }
 for(const offline of [false,true]){
  await context.setOffline(offline)
  const page=await context.newPage()
  await page.goto(url)
  await page.getByText('Ready offline',{exact:true}).waitFor()
  await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller))
  if(offline){
   await page.setViewportSize({width:1194,height:834})
   await page.locator('a[href="paint.html"]').tap()
   await page.locator('[data-pilot-screen="menu"]').waitFor()
   await page.locator('[data-pilot-subject="Foundations"]').tap()
   await page.locator('[data-pilot-card="foundation"]').tap()
   await page.locator('[data-pilot-screen="painting"]').waitFor()
   await page.locator('[data-pilot-next]').tap()
   const image=page.locator('[data-pilot-intro-image="target"] img')
   await image.waitFor()
   assert.equal(await image.evaluate(async img=>{
    await img.decode()
    return img.currentSrc
   }),new URL('dev/nose-reference.webp',url).href)
   await page.goto(url)
   await page.setViewportSize({width:1024,height:768})
  }
  await page.locator('a[href="music.html"]').tap()
  await page.waitForSelector('#search')
  assert.equal(await page.locator('details .item').count(),408)
  await page.locator('[data-c="lesson:0-0"]').first().tap()
  await page.locator('#play').tap()
  await page.waitForSelector('#cursor')
  await page.locator('[data-c="exit"]').tap()
  await page.locator('[data-c="free"]').first().tap()
  if(!offline)await page.selectOption('#bars','4')
  assert.equal(await page.locator('.ruler span').count(),64)
  await page.locator('[data-c="exit"]').tap()
  await page.locator('a[href="./"]').tap()
  await page.locator('a[href="draw.html"]').tap()
  await page.getByText('Ready offline',{exact:true}).waitFor()
  assert(await page.locator('.item').count()===229)
  assert(await page.locator('#underlay').evaluate(el=>el.naturalWidth>0))
  await page.locator('.hero button').first().tap()
  if(!offline)await page.locator('#try').tap()
  await page.locator('canvas').waitFor()
  await page.mouse.move(400,314)
  await page.mouse.down()
  await page.mouse.move(585,380,{steps:18})
  await page.mouse.up()
  assert.equal(await page.evaluate(()=>lines.length),offline?2:1)
  await page.locator('#back').tap()
  await page.close()
  console.log(offline?'First offline painting launch, music and drawing passed':'Online music and drawing passed')
 }
}finally{await browser.close()}
