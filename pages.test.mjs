import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'

const browser=await chromium.launch({channel:'chrome'})
async function paintingJourney(page,expectedDraft){
 await page.locator('a[href="paint.html"]').tap()
 await page.getByText('Ready offline',{exact:true}).waitFor()
 await page.locator('#resume-course').tap()
 if(!expectedDraft){
  await page.locator('.art-panel canvas').waitFor()
  await page.getByRole('button',{name:'Try it →'}).tap()
 }
 const canvas=page.locator('.pnt-display')
 const check=page.getByRole('button',{name:'Check my painting'})
 await canvas.waitFor()
 await page.locator('.reference-preview canvas').waitFor()
 const pixels=()=>canvas.evaluate(el=>el.toDataURL())
 if(expectedDraft){
  await page.waitForFunction(image=>document.querySelector('.pnt-display')?.toDataURL()===image,expectedDraft)
  assert(await check.isEnabled())
 }else{
  const before=await pixels()
  const box=await canvas.boundingBox()
  await page.mouse.click(box.x+box.width*.5,box.y+box.height*.56)
  await page.waitForFunction(image=>document.querySelector('.pnt-display')?.toDataURL()!==image,before)
  await check.tap()
  await page.locator('.grade-result').waitFor()
  const image=await pixels()
  await page.reload()
  await page.waitForFunction(expected=>document.querySelector('.pnt-display')?.toDataURL()===expected,image)
  expectedDraft=image
 }
 await page.getByRole('button',{name:'← Course'}).tap()
 await page.getByRole('link',{name:/All courses/}).tap()
 return expectedDraft
}
try{
 const context=await browser.newContext({viewport:{width:1024,height:768},hasTouch:true})
 context.setDefaultTimeout(10000)
 let paintDraft
 for(const offline of [false,true]){
  await context.setOffline(offline)
  const page=await context.newPage()
  await page.goto('https://bryanling1.github.io/figure-drawing/')
  await page.getByText('Ready offline',{exact:true}).waitFor()
  paintDraft=await paintingJourney(page,paintDraft)
  await page.locator('a[href="music.html"]').tap()
  await page.waitForSelector('#search')
  assert.equal(await page.locator('details .item').count(),459)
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
  assert(await page.locator('.item').count()>=268)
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
  console.log(offline?'Offline paint draft, music and drawing passed':'Online painting, music and drawing passed')
 }
}finally{await browser.close()}
