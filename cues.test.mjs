import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:1024,height:768},hasTouch:true})
 p.setDefaultTimeout(5000)
 const errors=[]
 p.on('pageerror',e=>{console.error(e.stack);errors.push(e.message)})
 await p.goto((process.env.STUDIO_URL||'http://127.0.0.1:4173/')+'draw.html')
 await p.waitForSelector('.hero')
 const result=await p.evaluate(()=>{
  const root=by('teach')
  const missing=[],failed=[]
  let count=0
  const seen=new Set(),reasons=new Map()
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  const checkedPaths=new Set()
  // Style targets for the comparison studies, measured on the actual curves.
  const sample=d=>{
   path.setAttribute('d',d)
   const length=path.getTotalLength()
   return Array.from({length:201},(_,k)=>path.getPointAtLength(length*k/200))
  }
  for(const view of course[260].views){
   const [,back,front]=view.paths
   const elbow=sample(view.base[1]).find(p=>p.y>=347)
   const length=elbow.y-sample(view.base[1])[0].y
   for(const y of [210,240,270]){
    const width=(sample(front).find(p=>p.y>=y).x-sample(back).find(p=>p.y>=y).x)/length
    if(width<.18||width>.34)failed.push([view.label,'arm width',y,width])
   }
   const whole=sets[260].find(t=>t[2].label===view.label)[2]
   for(const [k,d] of [back,front].entries()){
    const edge=whole.context.find(([name])=>name===(k?'Front':'Back')+' forearm edge')[1]
    const end=sample(d).at(-1),start=sample(edge)[0]
    if(Math.hypot(end.x-start.x,end.y-start.y)>1)failed.push([view.label,'elbow gap'])
   }
  }
  for(const view of course[255].views){
   const width=d=>sample(d).map(p=>p.x)
   const head=width(view.base[0])
   const span=(Math.max(...width(view.paths[1]))-Math.min(...width(view.paths[0])))/(Math.max(...head)-Math.min(...head))
   if(span<2.2||span>3.15)failed.push([view.label,'shoulder span',span])
  }
  for(id=0;id<reviewStart;id++){
   c=course[id];tasks=sets[id]
   const previous=new Map()
   let floor=0
   const svg=document.createElementNS(path.namespaceURI,'svg')
   for(const [label,,s,paths] of tasks){
    const scaffold=s.base.flatMap(parseLines)
    if(scaffold.length!==s.guides.length||s.guides.some(([name,d],k)=>!name||d!==scaffold[k]))failed.push([id,label,'starter line labels'])
    if(s.context.some(([name,d])=>!name||!d.startsWith('M')||/NaN|undefined/.test(d)||scaffold.includes(d)||paths.includes(d)))failed.push([id,label,'context'])
    const template=[...s.guides,...s.context].map(([,d])=>d.trim())
    // Compare independent examples, excluding intermediate steps and
    // combined sheets. In the raised-arm study one given arm becomes ink.
    if(s.teach&&(s.parts||s.original===0||s.frame!==undefined||applications[id].some(a=>a.label===label))){
     const count=template.length+Number(id===216&&s.view==='One arm raised')
     if(count<floor)failed.push([id,label,'fewer construction lines',floor,count])
     floor=count
    }
    svg.innerHTML=studyUnderlay(s)
    const rendered=new Set([...svg.querySelectorAll('path')].map(p=>p.getAttribute('d').trim()))
    if(template.some(d=>!rendered.has(d)))failed.push([id,label,'missing rendered guide'])
    if(id===259||id===217){
     const names=s.context.map(([name])=>name.toLowerCase())
     const required=['rib cage','shoulder blade','upper back muscle','waist','spine groove','back dimple']
     if(id===259)required.push('hip joint','sacrum','thigh bone','broad back muscle')
     for(const key of required)if(!names.some(n=>n.includes(key)))failed.push([id,label,key])
     if(template.length<15)failed.push([id,label,'incomplete back'])
    }
    if(s.view||s.original!==undefined||label===c.name){
     const key=s.view||c.name
     const visible=new Set([...template,...paths.map(d=>d.trim())])
     if(!s.delayed){
      for(const d of previous.get(key)||[])if(!visible.has(d))failed.push([id,label,'lost earlier line',d])
      previous.set(key,visible)
     }
    }
    // Every layered chapter keeps a scaffold even when an alternate pose
    // replaces the original paths or changes their scale.
    if([39,41,42,43,45,47,51,53,54,55,57,58,61,62,63,77,78,79,90,91,98,101,103,118,119,139,170,171].includes(id)
      &&applications[id].some(a=>a.label===label)&&!s.context.length)failed.push([id,label,'missing variant context'])
    for(const d of template){
     if(checkedPaths.has(d))continue
     checkedPaths.add(d)
     path.setAttribute('d',d)
     if(!(path.getTotalLength()>0))failed.push([id,label,'empty guide',d])
    }
    if(s.label==='Compare both'){
     const expected=applications[id].flatMap((a,j)=>{
      const original=tasks.find(t=>t[0]===a.label)[2]
      return [...original.guides,...original.context].map(([,d])=>comparisonPath(d,j).trim())
     })
     if(expected.some(d=>!template.includes(d)))failed.push([id,label,'comparison lost a guide'])
    }
    if(id===54&&label!=='Compare both'){
     for(const prior of [40,41,42,52,53])for(const d of pathsOf(course[prior])){
      if(!template.includes(d.trim()))failed.push([id,label,'lost back layer',prior])
     }
     if(label==='Low belt'&&!pathsOf(course[54]).every(d=>template.includes(d.trim())))failed.push([id,label,'missing hip crests'])
    }
    if(!s.viewpoint||s.strokeNames.length!==paths.length||new Set(s.strokeNames).size!==paths.length||s.strokeNames.some(n=>!n.trim())||paths.some(d=>d.split(/(?=M)/).length!==1))failed.push([id,label,s.strokeNames,paths.length])
   }
   for(const t of tasks.filter(t=>t[2].teach)){
    task=t
    const s=t[2];step=s.original??0
    const why=reasonFor(s)
    if(!why||reasons.has(why))failed.push([id,s.label,reasons.get(why)])
    reasons.set(why,[id,s.label])
    root.innerHTML='<div class="stage"><div class="figure"><svg><g class="ink">'+art(s.paths)+'</g>'+s.paths.map(()=>'<g class="badge"></g>').join('')+'</svg></div></div><div class="notes"><h2></h2><p>'+(s.demoText||s.text)+'</p><p>'+why+'</p><div class="row"></div></div>'
    strokeControls(root);connectText(s);count++
    for(const [specs] of guideSets(s))for(const spec of specs){
     if([...root.querySelectorAll('.measure')].some(g=>g.getAttribute('aria-label')===spec[0]))seen.add(spec)
    }
    // The hip cue must span both leg origins, independent of stroke numbering.
    if(id===12 && ['Larger head','Longer legs'].includes(s.label)){
     const hip=[...root.querySelectorAll('.cue')].find(btn=>/^hip/i.test(btn.lastChild.textContent))
     const lines=[...root.querySelectorAll('.ink path')]
     const line=lines[Number(hip?.dataset.start)-1]
     const ends=[line.getPointAtLength(0),line.getPointAtLength(line.getTotalLength())]
     lines.slice(-2).forEach((leg,i)=>{
      const start=leg.getPointAtLength(0)
      if(start.x!==ends[i].x||start.y!==ends[i].y)failed.push([s.label,'hip alignment'])
     })
    }
    if(!root.querySelector('.cue[data-start]'))failed.push(id)
    if(cuePlan(s))for(const pair of cuePlan(s).split('|')){
     if(![...root.querySelectorAll('.cue')].some(btn=>btn.lastChild.textContent.toLowerCase()===pair.split(':')[0].toLowerCase()))missing.push([id,s.label,pair])
    }
   }
  }
  for(const [key,items] of Object.entries({...measures,...projectMeasures})){
   for(const spec of items)if(!seen.has(spec))missing.push([key,spec[0]])
  }
  return {count,failed,missing,measurements:seen.size}
 })
 console.log(result)
 assert.deepEqual(result.failed,[])
 assert.deepEqual(result.missing,[])
 await p.evaluate(()=>{openLesson(54,true);state.index=3;state.phase='teach';render()})
 assert.equal(await p.locator('.notes h2').innerText(),'Low belt')
 const lowBelt=await p.locator('.stage .priorLines path').evaluateAll(paths=>paths.map(p=>p.getAttribute('d')))
 assert(lowBelt.length>=13)
 await p.locator('#try').tap()
 assert.deepEqual(await p.locator('#scaffold .priorLines path').evaluateAll(paths=>paths.map(p=>p.getAttribute('d'))),lowBelt)
 assert(await p.evaluate(()=>score()===null))
 await p.evaluate(()=>openLesson(216,true))
 const demoGuides=await p.locator('.stage .priorLines path').evaluateAll(paths=>paths.map(p=>p.getAttribute('d')))
 const sides=await p.evaluate(()=>{
  const samples=i=>sets[i].filter(t=>t[2].teach&&t[0]!=='Compare both').map(t=>t[2])
  const hips=samples(61)
  return [hips.map(s=>s.side),hips[0].context.find(([name])=>name.startsWith('Hip socket'))[1],samples(216).find(s=>s.view==='One arm raised').strokeNames]
 })
 assert.deepEqual(sides[0],['Left hip','Right hip','Left hip'])
 assert.match(sides[1],/^M190 /)
 assert(sides[2].includes('Raised left arm'))
 const chest=await p.evaluate(()=>sets[216].filter(t=>t[2].teach).map(t=>t[2].context.filter(([name])=>name.includes('chest muscle')).map(([,d])=>d)))
 assert(chest.every(pair=>pair.length===2&&pair.every(d=>/^M.*L.*Q.*L.*Q/.test(d))))
 assert.equal(chest[0][0],chest[3][0])
 assert.notEqual(chest[0][1],chest[3][1])
 await p.getByRole('button',{name:'collarbones',exact:true}).tap()
 assert.deepEqual(await p.locator('.keyRows [aria-pressed=true]').evaluateAll(nodes=>nodes.map(n=>n.lastChild.textContent)),['Right collarbone','Left collarbone'])
 await p.getByRole('button',{name:'Close',exact:true}).tap()
 await p.locator('#labels').tap()
 assert.match(await p.locator('.keyRows').innerText(),/Rib cage oval/)
 assert.equal(await p.locator('.keyRows button').count(),await p.locator('.keyDrawing path').count())
 await p.getByRole('button',{name:'Close',exact:true}).tap()
 await p.evaluate(()=>{state.index=tasks.findIndex(t=>t[2].delayed);state.phase='draw';render()})
 const currentPrompt=p.locator('#recallSteps li')
 assert(await currentPrompt.first().isVisible())
 assert.equal(await currentPrompt.count(),2)
 for(const item of await currentPrompt.all())assert.match(await item.innerText(),/breast|attachment/i)
 assert.equal(await p.locator('#scaffold .givenLines path').count(),1)
 assert.deepEqual(await p.locator('#scaffold .priorLines path').evaluateAll(paths=>paths.map(p=>p.getAttribute('d'))),demoGuides)
 assert(await p.evaluate(()=>score()===null))
 await p.locator('#recallList').tap()
 assert.match(await p.locator('.recallList').innerText(),/Left collarbone/)
 assert.equal(await p.locator('dialog svg').count(),0)
 await p.getByRole('button',{name:'Close',exact:true}).tap()
 await p.evaluate(()=>openLesson(41,true))
 assert.equal(await p.locator('.stage .viewLabel').innerText(),'Their left · Back view · Their right')
 await p.locator('.stage .badge[data-number="2"] text').tap()
 assert.match(await p.locator('.strokeText').innerText(),/^2 \/ 2 · Right blade/)
 await p.locator('.notes').getByText(/flat, roughly triangular bone/).waitFor()
 await p.locator('.bodyGuide').tap()
 await p.getByRole('button',{name:'Close',exact:true}).tap()
 for(const [n,label] of ['rest','reach','compare'].entries()){
  await p.evaluate(n=>{
   state.index=tasks.indexOf(tasks.filter(t=>t[2].teach)[n+1])
   state.phase='teach'
   render()
  },n)
  assert.equal(await p.locator('.measure').count(),n===2?2:1)
  await p.screenshot({path:'shoulder-'+label+'.png'})
 }
 await p.evaluate(()=>openLesson(21,true))
 await p.locator('.cue').filter({hasText:'one eye width'}).tap()
 assert.equal(await p.locator('.measure.selected').textContent(),'1 eye')
 await p.locator('#replay').click()
 await p.screenshot({path:'measurements.png'})
 await p.locator('#try').click()
 assert.equal(await p.locator('#work .measure').count(),0)
 const pairs=await p.evaluate(()=>[course[13].steps[1],...applications[13],course[3].steps[0]].map(s=>s.paths.slice(-4)))
 assert.deepEqual(pairs[0],['M127 335L278 355','M144 410L253 423','M127 335L144 410','M278 355L253 423'])
 for(const edges of pairs){
  const [top,bottom,left,right]=edges.map(d=>d.match(/\d+/g).map(Number))
  assert.deepEqual(left,[...top.slice(0,2),...bottom.slice(0,2)])
  assert.deepEqual(right,[...top.slice(2),...bottom.slice(2)])
 }
 await p.evaluate(()=>openLesson(13,true))
 await p.getByRole('button',{name:'Locate on the body · Rib cage'}).tap()
 await p.locator('dialog .bodyMap').waitFor()
 await p.screenshot({path:'body-detail.png'})
 await p.getByRole('button',{name:'Close',exact:true}).tap()
 await p.screenshot({path:'body-guide.png'})
 await p.evaluate(()=>openLesson(151,true))
 await p.waitForTimeout(950)
 await p.screenshot({path:'linked.png'})
 await p.locator('.cue').filter({hasText:'opposite arm'}).tap()
 await p.locator('.cue').filter({hasText:'near leg'}).tap()
 assert(await p.evaluate(()=>document.querySelector('.ink path').style.opacity==='1'))
 await p.locator('#replay').click()
 assert.equal(await p.locator('.cue[aria-pressed=true]').count(),0)
 await p.evaluate(()=>openLesson(0,true))
 await p.waitForTimeout(1600)
 await p.screenshot({path:'first.png'})
 await p.evaluate(()=>openLesson(86,true))
 await p.locator('.cue').filter({hasText:'ridge'}).click()
 assert.equal(await p.locator('.strokeList .currentStroke').count(),2)
 await p.evaluate(()=>{
  openLesson(41,true)
  state.index=tasks.findIndex(t=>t[4]==='memory'&&t[2].label==='Compare both')
  state.phase='draw';render()
 })
 assert.match(await p.locator('#title').innerText(),/back view.*shoulder blade.*two studies/i)
 assert.deepEqual(await p.locator('#recallSteps .recallPanelLabel').allTextContents(),
  ['Top · Arms resting at the sides','Bottom · Reaching forward to push'])
 const comparison=p.locator('#recallSteps ul')
 assert.match(await comparison.nth(0).innerText(),/left lower tip at rest.*right lower tip at matching height/is)
 assert.match(await comparison.nth(1).innerText(),/left lower tip sliding outward.*right lower tip sliding outward/is)
 const key=await p.evaluate(()=>{
  openLesson(82,true)
  const k=tasks.findIndex(t=>t[2].delayed)
  if(k<0||!tasks[k+1][2].pending)throw Error('Missing interleaved recall')
  const chosen=sets[41].find(t=>t[4]==='memory'&&t[2].strokeNames[0].startsWith('Left blade'))[2].starKey
  state.phase='draw';state.index=k+1
  state.picks[state.index]=chosen
  tasks[state.index]=revisit(chosen)
  render()
  return chosen
 })
 assert.equal(await p.locator('#mode').innerText(),'Earlier lesson')
 assert.match(await p.locator('#title').innerText(),/back view/i)
 assert.match(await p.locator('#title').innerText(),/shoulder blade/i)
 const instructions=await p.locator('#recallSteps li').allTextContents()
 assert.equal(instructions.length,2)
 assert.match(instructions[0],/left (?:shoulder )?blade.*bottom tip/i)
 assert.match(instructions[1],/right (?:shoulder )?blade.*spine/i)
 assert(instructions.every(text=>/^Draw\b/i.test(text)&&!/\b\d+ strokes?\b/i.test(text)))
 assert.equal(await p.locator('#recallSteps :is(b,strong)').count(),0)
 assert.equal(await p.locator('#recallSteps li').first().evaluate(item=>getComputedStyle(item).fontWeight),'400')
 await p.locator('#starRecall').tap()
 await p.locator('#memoryHint').tap()
 assert(await p.locator('dialog .ink path').count())
 await p.getByRole('button',{name:'Close',exact:true}).tap()
 await p.reload();await p.waitForSelector('.hero');await p.evaluate(()=>openLesson(82))
 assert(await p.evaluate(key=>task[2].starKey===key&&data.stars[key]&&sequence.indexOf(task[2].source)<sequence.indexOf(id),key))
 await p.mouse.move(425,240)
 await p.mouse.down()
 await p.mouse.move(499,391,{steps:10})
 await p.mouse.up()
 await p.locator('#check').tap()
 assert.equal(await p.locator('#ref .strokeCount').count(),0)
 assert.equal(await p.locator('#mode').innerText(),'Earlier lesson')
 assert.deepEqual(await p.locator('#recallSteps li').allTextContents(),instructions)
 await p.locator('#starAfterCheck').tap()
 assert(await p.evaluate(key=>!data.stars[key],key))
 const originalKey=await p.evaluate(()=>{
  openLesson(319,true)
  state.index=tasks.findIndex(t=>t[4]==='memory'&&!t[2].delayed)
  state.phase='draw'
  render()
  return task[2].starKey
 })
 assert(await p.locator('#starRecall').isVisible())
 await p.mouse.move(425,240)
 await p.mouse.down()
 await p.mouse.move(499,391,{steps:10})
 await p.mouse.up()
 await p.locator('#check').tap()
 assert(await p.locator('#starAfterCheck').isVisible())
 await p.locator('#starAfterCheck').tap()
 assert(await p.evaluate(key=>graded&&data.stars[key],originalKey))
 await p.reload();await p.waitForSelector('.hero')
 assert(await p.evaluate(key=>data.stars[key],originalKey))
 assert.deepEqual(errors,[])
}finally{await b.close()}
