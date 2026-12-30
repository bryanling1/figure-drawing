import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
const p=await browser.newPage({viewport:{width:1024,height:768},hasTouch:true})
p.setDefaultTimeout(6000)
const errors=[]
const baseURL=process.env.STUDIO_URL||'http://127.0.0.1:4173/'
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,160))})
await p.goto(baseURL+'draw.html')
const click=id=>p.locator('#'+id).click()
await p.waitForSelector('.hero')
assert.equal(await p.locator('.item').count(),229)
assert.equal(await p.locator('.item').filter({hasText:/Memory review|Chapter project/}).count(),0)
assert(await p.evaluate(()=>{
 data.last=268
 data.lessons[268]={complete:true,index:1,phase:'done',history:[],queue:[]}
 home()
 return by('home').querySelector('.hero [data-id]').dataset.id==='0'&&
  by('home').innerText.includes('0 of 229 lessons complete')&&data.lessons[268].complete
}))
assert(await p.evaluate(()=>new Set(sequence).size===229&&sequence.every(i=>sets[i]?.length&&!(i>=projectStart&&i<255))&&
 order.slice(-3).every(j=>chapterIds(j).length===4&&chapterIds(j).every(i=>course[i].views.length===2))))
assert.equal(await p.locator('#timer,#pause').count(),0)
await p.evaluate(()=>openLesson(advancedStart,true))
assert.equal(await p.locator('.projectPreview .present').innerText(),'Turn right')
await p.locator('.projectPreview').tap()
assert.equal(await p.locator('.projectGallery svg').count(),2)
await p.screenshot({path:'chapter-views.png'})
await p.getByRole('button',{name:'Close',exact:true}).click()
await p.screenshot({path:'chapter-project.png'})
await click('back')
await p.locator('#search').fill('antihelix')
await p.locator('.item:visible').first().click()
await click('try')
await click('ref');await p.getByRole('button',{name:'Close',exact:true}).click()
await p.mouse.move(430,200);await p.mouse.down();await p.mouse.move(650,385,{steps:12});await p.mouse.up()
await click('back');await p.reload();await p.locator('.hero button').click()
assert.equal(await p.evaluate(()=>lines.length),1)
await click('undo');await click('redo');await click('clear')
const report=await p.evaluate(()=>{
 const report={total:0,paths:0,bad:[]}
 const seen=new Set()
 const path=document.createElementNS('http://www.w3.org/2000/svg','path')
 for(const i of sequence){
  const list=sets[i].filter(t=>!t[2].independent)
  if((!course[i].cumulative&&list.length<16)||list.at(-1)[4]!=='memory'||list.filter(t=>t[2].delayed).length<3||new Set(list.map(t=>t[3].join())).size<4)report.bad.push(i)
  for(const [label,prompt,s,ds,mode] of list){
   report.total++
   const validPrompt=mode==='memory'?prompt===''&&s.strokeNames?.some(Boolean):!!prompt
   if(!label||!validPrompt||!s.base||!ds?.length||!['trace','copy','memory'].includes(mode))report.bad.push(i)
   for(const d of [...s.base,...ds]){
    if(seen.has(d))continue
    seen.add(d)
    path.setAttribute('d',d)
    if(!path.getTotalLength()||d.includes('NaN'))report.bad.push([i,d])
   }
  }
 }
 report.paths=seen.size
 return report
})
console.log(report)
assert.deepEqual(report.bad,[])
assert(await p.evaluate(()=>sets[151].filter(t=>t[2].teach).length===10))
await p.evaluate(()=>{
 const i=advancedStart+11
 openLesson(i,true)
 state.index=tasks.length-1
 state.phase='draw'
 render()
})
await click('check')
assert(await p.locator('#result').getByText('Draw your character first.').isVisible())
await p.mouse.move(425,230);await p.mouse.down();await p.mouse.move(510,360,{steps:12});await p.mouse.up()
await click('check')
const finish=p.getByRole('button',{name:'Save finished character'})
assert(await finish.isDisabled())
for(const check of await p.locator('.characterChecklist input').all())await check.check()
await finish.click()
assert(await p.evaluate(()=>state.project.lines.length===1&&state.complete&&state.history.at(-1).self))
for(const i of [77,0,8,35,86,151,165,203,255,256,260,267,319,326]){
 await p.evaluate(i=>openLesson(i,true),i)
 const count=await p.evaluate(()=>tasks.length)
 for(let k=0;k<count;k++){
  if(i===151&&k===0){await p.waitForTimeout(1700);await p.screenshot({path:'running.png'})}
  const result=await p.evaluate(()=>{
   if(state.phase==='teach')by('try').click()
   if(task[4]==='memory'){
    if(!by('ref').hidden||by('guide').children.length||by('check').innerText.includes('Hide'))throw Error('Memory leaked')
    if(by('recallSteps').hidden||![...by('recallSteps').querySelectorAll('li')].some(li=>li.textContent.trim()))throw Error('Missing recall steps')
   }
   const expected=[...task[2].context,...task[2].guides].map(([,path])=>path)
   const actual=[...by('scaffold').querySelectorAll('.givenLines path,.priorLines path')].map(p=>p.getAttribute('d'))
   if(expected.join()!==actual.join())throw Error('Underlay')
   if(lines.length||score()!==null)throw Error('Prefill counted as ink')
   const anchored=expected.length>0||!!task[2].photo
   const free=task[4]!=='trace'&&!anchored
   lines=task[3].map(d=>{
    const path=document.createElementNS('http://www.w3.org/2000/svg','path')
    path.setAttribute('d',d)
    const len=path.getTotalLength()
    return {size:4,flow:1,pts:Array.from({length:90},(_,i)=>{
     const a=path.getPointAtLength(i*len/89)
     return free?[a.x*.65+52,a.y*.65+112,1]:[a.x,a.y,1]
    })}
   })
   if(anchored&&task[4]!=='trace'){
    const original=lines
    lines=original.map(l=>({...l,pts:l.pts.map(([x,y])=>[x*.4+40,y*.4+32,1])}))
    paint()
    if(score().value>=85||by('guide').style.transform)throw Error('Misplaced strokes fitted to starter artwork')
    lines=original
   }
   paint();by('check').click()
   if(Boolean(by('guide').style.transform)!==free)throw Error('Unexpected feedback placement')
   const result=state.history.at(-1)
   if(!graded||by('ref').hidden||result.sec!==undefined||result.i!==state.index)throw Error('Grading')
   by('check').click()
   return result.value
  })
  assert(result>=85,[i,k,result].join(' '))
 }
 assert(await p.locator('#review').isVisible())
 console.log(i,count,'completed')
}
await click('review')
assert(await p.evaluate(()=>state.review&&state.queue.length===2))
await click('back');await p.reload();await p.waitForSelector('.hero')
assert.equal(await p.evaluate(()=>sequence.filter(isDone).length),15)

// Use synthetic records and manual transfer fields, independent of the computer's clipboard.
const key='learn-everything:painting:v1'
const paintFixture={completed:['foundation'],starred:true,dark:true,swapped:true,paint:'discard this'}
const musicFixture=JSON.stringify({done:{'0-0':true},saved:{name:'Preserve test music'}})
await p.context().addInitScript(()=>{
 Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined})
 document.execCommand=()=>false
})
await p.evaluate(value=>localStorage.setItem('productionV1',value),musicFixture)
const drawingBefore=await p.evaluate(()=>localStorage.getItem('drawingCourse'))
await p.goto(baseURL+'paint.html')
await p.getByRole('button',{name:'Transfer progress',exact:true}).tap()
const paperCode=p.getByRole('textbox',{name:'Painting progress code'})
const transfer=p.getByRole('dialog',{name:'Transfer painting progress'})
await transfer.getByRole('button',{name:'Paste code',exact:true}).tap()
const paperBackup={format:'painting-studio-1',data:paintFixture}
for(const invalid of [{otherStudies:[]},{stars:[true]},{practiceHistory:{'foundation/foundation':'yesterday'}}]){
 await paperCode.fill(JSON.stringify({...paperBackup,data:{...paintFixture,...invalid}}))
 await transfer.getByRole('button',{name:'Load progress',exact:true}).tap()
 await transfer.getByRole('status').filter({hasText:'Could not load progress'}).waitFor()
 assert.equal(await p.evaluate(key=>localStorage.getItem(key),key),null)
}
await paperCode.fill(JSON.stringify(paperBackup))
p.once('dialog',d=>d.accept())
await Promise.all([p.waitForEvent('load'),transfer.getByRole('button',{name:'Load progress',exact:true}).tap()])
await p.locator('[data-pilot-subject="Saved practice"]').tap()
await p.locator('[data-pilot-saved="foundation/foundation"]').waitFor()
assert.equal(await p.locator('html').getAttribute('data-theme'),'dark')
assert.equal(await p.locator('.workspace').getAttribute('data-swapped'),'true')
assert.equal(await p.evaluate(()=>localStorage.getItem('drawingCourse')),drawingBefore)
assert.equal(await p.evaluate(()=>localStorage.getItem('productionV1')),musicFixture)
await p.getByRole('button',{name:'Transfer progress',exact:true}).tap()
await transfer.getByRole('button',{name:'Copy progress',exact:true}).tap()
const copiedPainting=JSON.parse(await paperCode.inputValue()).data
assert.deepEqual(copiedPainting.completed,['foundation'])
assert.deepEqual(copiedPainting.stars,[{study:'foundation',segment:'foundation'}])
assert.equal(Object.hasOwn(copiedPainting,'paint'),false)

await p.goto(baseURL+'draw.html')
await p.locator('#manageDevice').tap()
await p.locator('#copyProgress').tap()
await p.locator('#progressCode').waitFor()
const combined=JSON.parse(await p.locator('#progressCode').inputValue())
assert.deepEqual(combined.painting,copiedPainting)
const legacy={format:combined.format,data:combined.data,preferences:combined.preferences}
const otherPainting={completed:[],dark:false,swapped:false}
const setOtherPainting=()=>p.evaluate(([key,value])=>localStorage.setItem(key,JSON.stringify(value)),[key,otherPainting])
const restore=async record=>{
 await p.locator('#pasteProgress').tap()
 await p.locator('#progressCode').fill(JSON.stringify(record))
 p.once('dialog',d=>d.accept())
 await Promise.all([p.waitForEvent('load'),p.locator('#loadProgress').tap()])
 await p.locator('.hero').waitFor()
 return p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key)
}
await setOtherPainting()
assert.deepEqual(await restore(combined),copiedPainting)
assert.equal(await p.evaluate(()=>localStorage.getItem('productionV1')),musicFixture)
await setOtherPainting()
await p.locator('#manageDevice').tap()
const drawingKeys=()=>p.evaluate(()=>new Promise((resolve,reject)=>{
 const request=db.transaction('drawings').objectStore('drawings').getAllKeys()
 request.onsuccess=()=>resolve(request.result)
 request.onerror=reject
}))
const savedDrawings=await drawingKeys()
assert.ok(savedDrawings.length>0)
await p.evaluate(()=>{
 const put=IDBObjectStore.prototype.put
 IDBObjectStore.prototype.put=function(...args){
  if(this.name==='drawings')throw new DOMException('Test restore failure','DataError')
  return put.apply(this,args)
 }
 window.restorePut=()=>{IDBObjectStore.prototype.put=put}
})
await p.locator('#pasteProgress').tap()
await p.locator('#progressCode').fill(JSON.stringify(combined))
p.once('dialog',d=>d.accept())
const failed=p.waitForEvent('dialog',{predicate:d=>d.type()==='alert'})
await Promise.all([failed.then(async d=>{assert.match(d.message(),/Could not import/);await d.accept()}),p.locator('#loadProgress').tap()])
assert.deepEqual(await drawingKeys(),savedDrawings)
assert.deepEqual(await p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key),otherPainting)
await p.evaluate(()=>window.restorePut())
assert.deepEqual(await restore(legacy),otherPainting)
assert.equal(await p.evaluate(()=>localStorage.getItem('productionV1')),musicFixture)
assert.equal(await p.evaluate(()=>sequence.filter(isDone).length),15)
console.log('Standalone, combined and legacy progress transfers passed')
assert.deepEqual(errors,[])
}finally{await browser.close()}
