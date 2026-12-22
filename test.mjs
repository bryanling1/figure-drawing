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
assert.equal(await p.locator('.item').count(),319)
assert.equal(await p.locator('details .item:last-child').filter({hasText:'Memory review'}).count(),51)
assert(await p.evaluate(()=>new Set(sequence).size===course.length&&sequence.length===course.length&&order.every(j=>{
 const ids=chapterIds(j),project=course[ids.at(-2)]
 const drills=sets[ids.at(-1)]
 if(!course[ids.at(-1)].cumulative||drills.some(t=>t[4]!=='memory'||t[2].teach||!t[1]))return false
 if(drills.some(([,,s,paths])=>s.guides.length||s.context.length||!s.groups.length||
    s.groups.reduce((n,g)=>n+g.count,0)!==paths.length||s.strokeNames.length!==paths.length))return false
 if(order.indexOf(j)>=order.indexOf(5)&&new Set(drills.map(t=>t[2].area)).size!==4)return false
 if(!['Front','Back','Side','Three-quarter'].every(angle=>drills.some(t=>t[2].viewpoint===angle+' view')))return false
 if(order.indexOf(j)>=order.indexOf(19)){
  const faces=drills.filter(t=>t[2].source===77)
  if(faces.length!==3||faces[0][2].strokeNames.indexOf('Eye level')>faces[0][2].strokeNames.findIndex(n=>/socket/i.test(n)))return false
 }
 return ids.every((i,n)=>sequence[sequence.indexOf(ids[0])+n]===i)&&project.views.length>=2&&
  project.views.every(v=>v.parts[1].base.join()===v.base.concat(v.parts[0].paths).join()&&
   v.paths.join()===v.parts.flatMap(s=>s.paths).join())
})))
assert.equal(await p.locator('#timer,#pause').count(),0)
await p.evaluate(()=>openLesson(207,true))
assert.equal(await p.locator('.projectPreview .present').innerText(),'Front view')
await p.locator('.projectPreview').tap()
assert.equal(await p.locator('.projectGallery svg').count(),3)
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
 for(const [i,list] of sets.entries()){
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
await p.evaluate(()=>openLesson(reviewStart,true))
await click('memoryHint')
assert(await p.evaluate(()=>modal.querySelectorAll('svg path').length===task[3].length&&!graded&&by('nextSection').disabled))
await p.locator('.poseSteps summary').first().click()
await p.locator('[data-line="0"]').click()
assert(await p.locator('[data-line="0"]').evaluate(el=>el.classList.contains('marked')))
await p.getByRole('button',{name:'Back to drawing',exact:true}).click()
await p.mouse.move(425,230);await p.mouse.down();await p.mouse.move(510,360,{steps:12});await p.mouse.up()
await click('back');await p.reload();await p.locator('.hero button').first().click()
assert(await p.evaluate(()=>c.cumulative&&lines.length===1&&by('ref').hidden&&state.phase==='draw'))
for(const i of [268,77,0,8,35,86,151,165,203,207,215,216,241,254,...Array.from({length:13},(_,i)=>255+i)]){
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
assert.equal(await p.evaluate(()=>course.filter((_,i)=>isDone(i)).length),27)
assert.deepEqual(errors,[])
}finally{await browser.close()}
