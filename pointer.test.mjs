import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({hasTouch:true,viewport:{width:1024,height:768}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e))
 await page.goto((process.env.STUDIO_URL||'http://127.0.0.1:4173/')+'draw.html')
 await page.locator('.hero button').click()
 await page.locator('#try').click()
 // A quick tap may finish before the browser delivers a capture change.
 await page.evaluate(()=>window.addEventListener('lostpointercapture',e=>e.stopImmediatePropagation(),true))
 await page.touchscreen.tap(440,340)
 await page.mouse.move(450,360)
 await page.mouse.down()
 await page.mouse.move(570,410,{steps:8})
 await page.mouse.up()
 assert.deepEqual(await page.evaluate(()=>lines.map(l=>l.pts.length>1)),[false,true],'tap followed by a stroke')
 await page.evaluate(()=>{
  canvas.setPointerCapture=()=>{throw new DOMException('No active pointer','NotFoundError')}
  window.send=(type,id,kind,x=410,primary=true,target=canvas)=>target.dispatchEvent(new PointerEvent(type,{
   bubbles:true,pointerId:id,pointerType:kind,button:0,buttons:1,pressure:0.5,isPrimary:primary,clientX:x,clientY:290
  }))
  send('pointerdown',7,'pen')
  send('pointercancel',7,'pen')
  send('pointerdown',8,'pen')
  send('pointermove',8,'pen',470,true,document.body)
  send('pointerup',8,'pen',470,true,document.body)
 })
 assert(await page.evaluate(()=>active==null&&lines.at(-1).pts.length>=2))
 await page.evaluate(()=>{
  send('pointerdown',10,'touch')
  send('pointerdown',11,'touch',440,false)
  send('pointerdown',12,'pen')
  send('pointerup',10,'touch')
  send('pointermove',12,'pen',500)
  send('pointerup',12,'pen',500)
 })
 assert(await page.evaluate(()=>active==null&&lines.length===5&&lines.at(-1).pts.length>=2))
 await page.evaluate(()=>{
  send('pointerdown',13,'pen')
  send('pointerdown',14,'pen')
  send('pointermove',14,'pen',555)
  window.dispatchEvent(new Event('blur'))
 })
 assert(await page.evaluate(()=>active==null&&lines.at(-1).pts.length>=2))
 await page.locator('#undo').click()
 await page.locator('#redo').click()
 await page.reload()
 await page.locator('.hero button').click()
 assert(await page.evaluate(()=>lines.length===7&&active==null))
 assert.deepEqual(errors,[])
 console.log('Tap, interrupted input, capture failure, palm rejection, undo and saved strokes passed.')
}finally{await browser.close()}
