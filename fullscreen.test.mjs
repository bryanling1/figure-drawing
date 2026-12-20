import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
 for(const mode of ['desktop','ipad','denied','standalone']){
 const p=await b.newPage({viewport:{width:1024,height:768},hasTouch:true,...(['ipad','standalone'].includes(mode)?{userAgent:'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) Safari/604.1'}:{})})
 p.setDefaultTimeout(4000)
 await p.addInitScript(mode=>{
  if(mode==='denied')Element.prototype.requestFullscreen=()=>Promise.reject(new Error('denied'))
  if(mode==='standalone')Object.defineProperty(navigator,'standalone',{value:true})
 },mode)
 await p.goto((process.env.STUDIO_URL||'http://127.0.0.1:4173/')+'draw.html')
 await p.locator('.hero button').click()
 await p.locator('#full').tap()
 assert.equal(await p.locator('dialog[open]').count(),0)
 await p.waitForSelector('html.immersive')
 assert.equal(await p.evaluate(()=>!!document.fullscreenElement),mode==='desktop')
 assert(await p.locator('#back').isHidden())
 await p.locator('#try').click()
 const h=await p.locator('canvas').evaluate(el=>el.clientHeight)
 await p.locator('#full').tap()
 await p.waitForSelector('html:not(.immersive)')
 assert(await p.locator('#back').isVisible())
 assert(h>await p.locator('canvas').evaluate(el=>el.clientHeight))
 await p.locator('#full').tap()
 await p.waitForSelector('html.immersive')
 if(mode==='desktop')await p.evaluate(()=>document.exitFullscreen())
 else await p.locator('#full').tap()
 await p.waitForSelector('html:not(.immersive)')
 console.log(mode,'passed')
 await p.close()
 }
}finally{await b.close()}
