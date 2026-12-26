import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
const p=await browser.newPage({viewport:{width:1024,height:768},hasTouch:true})
p.setDefaultTimeout(6000)
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,160))})
await p.goto((process.env.STUDIO_URL||'http://127.0.0.1:4173/')+'draw.html')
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
   if(!label||!prompt||!s.base||!ds?.length||!['trace','copy','memory'].includes(mode))report.bad.push(i)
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
assert.deepEqual(errors,[])
}finally{await browser.close()}
