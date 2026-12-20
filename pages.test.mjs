import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'

const browser=await chromium.launch({channel:'chrome'})
try{
 const context=await browser.newContext({viewport:{width:1024,height:768},hasTouch:true})
 context.setDefaultTimeout(10000)
 for(const offline of [false,true]){
  await context.setOffline(offline)
  const page=await context.newPage()
  await page.goto('https://bryanling1.github.io/figure-drawing/')
  await page.getByText('Ready offline',{exact:true}).waitFor()
  await page.locator('a[href="music.html"]').tap()
  await page.waitForSelector('#search')
  assert.equal(await page.locator('details .item').count(),357)
  await page.locator('[data-c="lesson:0-0"]').first().tap()
  await page.locator('#play').tap()
  await page.waitForSelector('#cursor')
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
  console.log(offline?'Offline resume and drawing passed':'Online drawing passed')
 }
}finally{await browser.close()}
