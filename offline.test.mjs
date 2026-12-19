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
 let page=await context.newPage()
 const ready=()=>page.getByText('Ready offline',{exact:true}).waitFor({timeout:12000})
 await page.goto(url)
 await ready()
 await page.locator('.hero button').first().click()
 await page.locator('#try').click()
 await page.mouse.move(401,305)
 await page.mouse.down()
 await page.mouse.move(498,430,{steps:12})
 await page.mouse.up()
 await page.locator('#back').click()
 await page.locator('#manageDevice').click()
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
