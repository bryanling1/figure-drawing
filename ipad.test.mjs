import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({hasTouch:true,viewport:{width:1024,height:768},userAgent:'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e))
 p.setDefaultTimeout(3000)
 await p.goto((process.env.STUDIO_URL||'http://127.0.0.1:4173/')+'draw.html')
 await p.waitForSelector('.hero')
 await p.evaluate(()=>openLesson(165,true))
 await p.locator('#teach .strokeList button').nth(2).click()
 assert.match(await p.locator('#teach .strokeText').innerText(),/^3 \/ 8/)
 await p.screenshot({path:'steps.png'})
 await p.locator('#try').click()
 await p.locator('#full').tap()
 assert(await p.evaluate(()=>ipad&&only.checked&&document.documentElement.classList.contains('immersive')))
 await p.touchscreen.tap(480,330)
 await p.evaluate(()=>{
  window.send=(type,id,kind,x,y)=>canvas.dispatchEvent(new PointerEvent(type,{pointerId:id,pointerType:kind,isPrimary:true,clientX:x,clientY:y,bubbles:true,button:0,buttons:1,pressure:.5}))
  send('pointerdown',11,'touch',555,440)
  send('pointermove',11,'touch',567,449)
  for(let i=0;i<3;i++){
   send('pointerdown',15+i,'pen',480+i*50,210)
   send('pointermove',15+i,'pen',480+i*50,510)
   send('pointerup',15+i,'pen',480+i*50,510)
  }
 })
 assert(await p.evaluate(()=>lines.length===3&&active===null&&lines.every(l=>l.pts.length===2)))
 await p.locator('#ref').click()
 await p.locator('dialog .strokeList button').last().click()
 assert.match(await p.locator('dialog .strokeText').innerText(),/^8 \/ 8/)
 await p.getByRole('button',{name:'Close',exact:true}).click()
 await p.locator('#settings').click()
 await p.locator('#only').uncheck()
 await p.evaluate(()=>{
  send('pointerdown',21,'touch',510,370)
  send('pointermove',21,'touch',520,372)
  send('pointerdown',22,'pen',530,250)
  send('pointercancel',21,'touch',520,372)
  send('pointermove',22,'pen',530,450)
  send('pointerup',22,'pen',530,450)
 })
 assert(await p.evaluate(()=>lines.length===4&&active===null&&document.documentElement.classList.contains('immersive')))
 await p.locator('#full').click()
 assert(await p.evaluate(()=>!document.documentElement.classList.contains('immersive')))
 await p.reload();await p.locator('.hero button').click()
 assert(await p.evaluate(()=>!only.checked&&lines.length===4))
 assert(await p.evaluate(()=>{
  only.checked=true
  for(const type of ['touchstart','touchmove','touchend']){
   const event=new Event(type,{cancelable:true,bubbles:true})
   event.changedTouches=[{touchType:'stylus',identifier:93,clientX:440,clientY:type==='touchstart'?200:480,force:.6}]
   canvas.dispatchEvent(event)
   if(type==='touchmove'&&!event.defaultPrevented)return false
  }
  return lines.length===5&&lines.at(-1).pts.length===2&&active==null
 }))
 assert(await p.evaluate(()=>sets.every(tasks=>tasks.every(t=>{
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.innerHTML=badges(t[3],t[6])
  return svg.querySelectorAll('text').length===t[3].length&&!svg.innerHTML.includes('undefined')
 }))))
 assert.deepEqual(errors,[])
 console.log('All stroke labels, replay, iPad layout, palm-first drawing and saved input preference passed.')
}finally{await b.close()}
