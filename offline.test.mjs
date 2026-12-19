import {chromium} from '@playwright/test'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
let updated=false
const server=createServer((req,res)=>{
 const file=req.url.split('/').at(-1)||'index.html'
 if(!/^[\w.-]+\.(html|png|js|css|webmanifest)$/.test(file))return res.writeHead(404).end()
 const type={html:'text/html',css:'text/css',js:'text/javascript',png:'image/png',webmanifest:'application/manifest+json'}
 res.setHeader('Content-Type',type[file.split('.').pop()])
 const raw=readFileSync(file)
 res.end(updated&&file==='sw.js'?raw.toString().replace("const release=","const release='updated'+"):raw)
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const browser=await chromium.launch({channel:'chrome'})
try{
 const url='http://localhost:'+server.address().port+'/figure-drawing/'
 const context=await browser.newContext({viewport:{width:1024,height:768},hasTouch:true})
 // Keep test transfers off the user's system clipboard.
 let copied=''
 await context.exposeFunction('writeCode',text=>{copied=text})
 await context.exposeFunction('readCode',()=>copied)
 await context.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:window.writeCode,readText:window.readCode}}))
 let page=await context.newPage()
 const ready=()=>page.getByText('Ready offline',{exact:true}).waitFor({timeout:12000})
 await page.goto(url)
 await ready()
 await page.getByRole('button',{name:'Settings'}).tap()
 await page.locator('#night').tap()
 await page.reload()
 await ready()
 assert(await page.evaluate(()=>darkMode()))
 await page.locator('.hero button').first().click()
 await page.locator('#try').click()
 await page.mouse.move(401,305)
 await page.mouse.down()
 await page.mouse.move(498,430,{steps:12})
 await page.mouse.up()
 assert.equal(await page.locator('#work').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(0, 0, 0)')
 assert(await page.evaluate(()=>ctx.getImageData(0,0,canvas.width,canvas.height).data.some((v,i,a)=>i%4===3&&v>0&&a[i-3]===255&&a[i-2]===255&&a[i-1]===255)))
 await page.locator('#back').click()
 await page.locator('#manageDevice').click()
 await page.evaluate(()=>{
  data.lessons[1]={complete:true,index:sets[1].length-1,phase:'done',history:[{i:0,value:97,date:Date.now()}],queue:[]}
  saveBrush()
 })
 await page.locator('#copyProgress').tap()
 await page.getByText(/Progress copied/).waitFor()
 const destination=await context.newPage()
 await destination.goto(url.replace('localhost','127.0.0.1'))
 await destination.locator('#manageDevice').tap()
 await destination.locator('#pasteProgress').tap()
 await destination.locator('#loadProgress:enabled').waitFor()
 destination.once('dialog',d=>d.accept())
 await Promise.all([destination.waitForEvent('load',{timeout:8000}),destination.locator('#loadProgress').tap()])
 await destination.locator('.hero').waitFor()
 assert.equal(await destination.evaluate(()=>data.lessons[0].draft.lines.length),1)
 assert(await destination.evaluate(()=>isDone(1)&&data.lessons[1].history[0].value===97))
 assert.equal(await destination.evaluate(()=>localStorage.pencilSettings),await page.evaluate(()=>localStorage.pencilSettings))
 assert.equal(await destination.evaluate(()=>darkMode()),false)
 await destination.evaluate(()=>{
  Object.defineProperty(navigator,'clipboard',{value:undefined})
  document.execCommand=()=>false
 })
 await destination.locator('#manageDevice').tap()
 await destination.locator('#copyProgress').tap()
 assert.equal(JSON.parse(await destination.locator('#progressCode').inputValue()).data.lessons[1].complete,true)
 await destination.locator('#pasteProgress').tap()
 await destination.locator('#progressCode').fill(copied)
 assert(await destination.locator('#loadProgress').isEnabled())
 await destination.close()
 console.log('Dark mode, white ink and cross-origin clipboard transfer passed')
 const download=page.waitForEvent('download')
 await page.locator('#exportProgress').click()
 const path=await (await download).path()
 assert.ok(JSON.parse(readFileSync(path)).data.lessons[0].draft.lines.length)
 await page.close()
 await context.setOffline(true)
 page=await context.newPage()
 await page.goto(url)
 await ready()
 assert.equal(await page.locator('.item').count(),268)
 assert(await page.evaluate(()=>by('underlay').naturalWidth>0))
 await page.locator('.hero button').first().click()
 assert.equal(await page.evaluate(()=>lines.length),1)
 await page.locator('#back').click()
 await page.locator('#manageDevice').click()
 page.once('dialog',d=>d.accept())
 const reload=page.waitForEvent('load',{timeout:8000})
 await page.locator('#backupFile').setInputFiles(path)
 await reload
 await ready()
 assert.equal(await page.evaluate(()=>data.lessons[0].draft.lines.length),1)
 updated=true
 await context.setOffline(false)
 await page.locator('#applyRelease').waitFor({timeout:12000})
 const applied=page.waitForEvent('load',{timeout:8000})
 await page.locator('#applyRelease').click()
 await applied
 await ready()
 assert.equal(await page.evaluate(()=>data.lessons[0].draft.lines.length),1)
 console.log('Offline launch, course, pose, draft, backup restore and update passed')
}finally{await browser.close();server.close()}
