import {chromium} from '@playwright/test'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({viewport:{width:1024,height:768},hasTouch:true})
const errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
p.setDefaultTimeout(4000)
const cmd=c=>p.locator('[data-c="'+c+'"]').first()
const tap=c=>cmd(c).tap()
const tab=name=>p.locator('[data-tab="'+name+'"]').tap()
await p.goto(process.env.STUDIO_URL||'http://127.0.0.1:4173/')
await p.locator('a[href="music.html"]').tap()
await p.waitForSelector('#search')
const audit=await p.evaluate(()=>{
 const {chapters,make,review,sequence}=MusicCourse
 const bad=[]
 for(const [j,ch] of chapters.entries()){
  if(ch.lessons.length!==6||ch.lessons.some(l=>!review(j).some(t=>t.j===j&&t.k===l.k))||chapters.slice(0,j).some((_,k)=>!review(j).some(t=>t.j===k)))bad.push(ch.title)
  let build,p
  for(const [k,l] of review(j).entries()){
   if(build!==l.build){build=l.build;p=MusicCourse.startBuild(j,l)}
   const a=p.patterns[l.pattern]
   if(l.kind==='notes'){
    if(l.target.some(n=>n.s+n.d>16*(p.bars||1)))bad.push(l.name)
    a[l.i]=l.target
   }
   if(l.kind==='song')p.seq=l.target
   if(l.kind==='tempo')p.bpm=l.target
   if(l.kind==='fx'){
    if(!a[l.i].length||p.tracks[l.i].fx[l.param]===l.target)bad.push(l.name)
    p.tracks[l.i].fx[l.param]=l.target
   }
   MusicCourse.syncBuild(p,j,l,k)
   if(!a.flat().length||l.kind!=='song'&&!p.seq.includes(l.pattern))bad.push(l.name)
  }
  for(const l of ch.lessons){
   const e=make(l),{p,target,param,i,kind}=e
   if(!l.why||!l.name||!ch.fl||!ch.brief||!p.tracks[i])bad.push(l.name)
   if(kind==='fx'){
    const [name,min,max,step]=Sound.specs[param]
    if(target<min||target>max||Math.abs((target-min)/step-Math.round((target-min)/step))>.001||p.tracks[i].fx[param]===target||!p.patterns[0][i].length)bad.push(l.code)
   }
   if(kind==='notes')p.patterns[0][i]=target
   for(const pattern of p.patterns)for(const line of pattern)for(const n of line){
    if(n.s<0||n.s+n.d>16*(p.bars||1)||!(n.p>=24&&n.p<=84)||!n.v||line.some(m=>m!==n&&m.p===n.p&&m.s<n.s+n.d&&m.s+m.d>n.s))bad.push([l.code,n])
   }
  }
 }
 return {count:sequence.length,bad}
})
console.log(audit)
assert.equal(audit.count,408);assert.deepEqual(audit.bad,[])
await tap('lesson:0-0')
await tap('play');await p.locator('#cursor').waitFor()
await tap('play')
await tap('stage')
assert(await cmd('later').isDisabled())
async function note(n,s){
 const row=p.locator('[data-pitch="'+n+'"]')
 await row.scrollIntoViewIfNeeded()
 const r=await row.boundingBox()
 await p.touchscreen.tap(r.x+(s+.5)*r.width/16,r.y+12)
}
const cdp=await p.context().newCDPSession(p)
async function drag(edge,steps,touch=false,index=0){
 const box=await p.locator('.grip.'+edge).nth(index).boundingBox()
 const step=(await p.locator('#lanes').boundingBox()).width/16
 const x=box.x+box.width/2,y=box.y+box.height/2
 if(touch){
  const send=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]})
  await send('touchStart',x)
  // Send a continuous drag, not a single-frame browser fling.
  for(let k=1;k<=10;k++){
   await send('touchMove',x+steps*step*k/10)
   await p.waitForTimeout(25)
  }
  await p.waitForTimeout(80)
  await send('touchEnd',x)
 }else{
  await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+steps*step,y,{steps:5});await p.mouse.up()
 }
}
await note(60,0);await drag('right',2,true)
assert.equal(await p.inputValue('#duration'),'4')
await tap('earlier');assert(await cmd('earlier').isDisabled());await tap('later')
assert.equal(await p.locator('.grip.right').count(),1)
await tap('check')
assert.match(await p.locator('#feedback').innerText(),/100%/)
await tap('stage');assert.equal(await p.locator('.note').count(),0)
await tap('hint');assert.equal(await p.locator('.note').count(),1);await tap('hint')
await p.selectOption('#duration','4');await note(60,0)
await p.selectOption('#sections','0');await p.reload()
await tap('lesson:0-0');await p.selectOption('#sections','2')
assert.equal(await p.locator('.grip.right').count(),1)
await p.reload()
await tap('lesson:0-0')
assert.equal(await cmd('starRecall').getAttribute('aria-pressed'),'false')
await tap('check')
await tap('starRecall')
assert.equal(await cmd('starRecall').getAttribute('aria-pressed'),'true')
await tap('stage')
await tap('close')
assert.equal(await p.evaluate(()=>JSON.parse(localStorage.productionV1).done['0-0'].score),100)
await tap('lesson:0-c1')
assert.equal(await p.locator('.note').count(),0)
assert.equal(await cmd('starRecall').getAttribute('aria-pressed'),'true')
await p.selectOption('#duration','4');await note(60,0)
await advanceReview()
assert.equal(await p.locator('.note').count(),0)
await tap('earlier');assert.equal(await p.locator('.movable').count(),1)
await tap('later')
for(const s of [0,4,8,12])await note(60,s)
await advanceReview();await tap('close')
// Legacy recap completion stays saved without inflating active course progress.
assert.equal(await p.locator('[data-c="lesson:0-r"]').count(),0)
await p.evaluate(()=>{
 const db=JSON.parse(localStorage.productionV1)
 db.done['0-1']={score:100}
 db.done['0-r']={score:100}
 localStorage.productionV1=JSON.stringify(db)
})
await p.reload()
assert.equal(await p.locator('#course progress').getAttribute('value'),'3')
await tap('starred')
await tap('practice:0-0')
assert.equal(await p.locator('.note').count(),0)
assert.equal(await cmd('starRecall').getAttribute('aria-pressed'),'true')
await tap('check')
assert.match(await p.locator('#feedback').innerText(),/0%/)
assert.equal(await cmd('starRecall').getAttribute('aria-pressed'),'true')
await tap('starRecall')
assert.equal(await cmd('starRecall').getAttribute('aria-pressed'),'false')
assert.equal(await p.evaluate(()=>JSON.parse(localStorage.productionV1).stars['0-0']),undefined)
await tap('starRecall')
await tap('exit')
await tap('starred')
assert.equal(await cmd('practice:0-0').count(),1)
await tap('close')
// With the same draw and two candidates, the weight selects the starred lesson.
await p.evaluate(()=>{Math.random=()=>.65;document.querySelector('[data-c="lesson:1-c1"]').click()})
assert.equal(await p.evaluate(()=>JSON.parse(localStorage.productionV1).runs['1-c1'].bonusId),'0-0')
assert.equal(await p.locator('#sections option').count(),3)
await p.reload()
await p.evaluate(()=>document.querySelector('[data-c="lesson:1-c1"]').click())
assert.equal(await p.evaluate(()=>JSON.parse(localStorage.productionV1).runs['1-c1'].bonusId),'0-0')
await tap('exit')
async function advanceReview(){
 await tap('check')
 assert.match(await p.locator('#feedback').innerText(),/100%/)
 await tap('stage')
}
console.log('Touch editing, recall grading, saved stars, weighted recall and legacy progress passed')
await tap('free')
await note(60,0);await drag('right',4)
assert.equal(await p.inputValue('#duration'),'6')
await p.evaluate(()=>{
 const original=Sound.preview
 window.snaps=[]
 Sound.preview=(p,i,n)=>{snaps.push([n.s,n.p]);original(p,i,n)}
})
const box=await p.locator('.movable').boundingBox()
const stepWidth=(await p.locator('#lanes').boundingBox()).width/16
const finger=(type,dx=0,dy=0)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:box.x+box.width/2+dx*stepWidth,y:box.y+box.height/2-dy*29}]})
await finger('touchStart')
for(let i=1;i<=3;i++){await finger('touchMove',i);await p.waitForTimeout(50)}
await finger('touchMove',3,1);await p.waitForTimeout(100);await finger('touchEnd')
await p.waitForFunction(()=>JSON.parse(localStorage.productionV1).saved.project.patterns[0][4][0].p===61)
assert.deepEqual(await p.evaluate(()=>snaps),[[0,60],[1,60],[2,60],[3,60],[3,61]])
const currentKeys=()=>p.evaluate(()=>JSON.parse(localStorage.productionV1).saved.project.patterns[0][4])
await tap('undo')
assert.deepEqual(await currentKeys(),[{p:60,s:0,d:6,v:90}])
await note(64,4)
const saved=()=>p.evaluate(()=>JSON.parse(localStorage.productionV1).saved.project.patterns[0][4].map(n=>[n.s,n.d]))
assert.deepEqual(await saved(),[[0,6],[4,6]])
await drag('left',2,true,1)
assert.deepEqual(await saved(),[[0,6],[6,4]])
await drag('right',-3)
assert.equal(await p.inputValue('#duration'),'3')
await note(60,6);await drag('right',6)
assert.deepEqual(await saved(),[[0,6],[6,4],[6,3]])
await tap('undo');await tap('undo')
assert.deepEqual(await saved(),[[0,3],[6,4]])
await tap('all');await tap('delete');assert.equal(await p.locator('.note').count(),0)
await tap('undo');assert.equal(await p.locator('.note').count(),2)
await tab('Rack');await tap('step:0:0');await tab('Mixer');await tap('panel:EQ')
await p.locator('[data-fx="mid"]').fill('4')
await tab('Playlist');await tap('clone');await tap('empty');await tap('add:0');await tap('add:4')
await tap('export');await tap('midi');assert(await p.locator('a[download$=".mid"]').isVisible());await tap('close')
await tap('export');await tap('wav');await p.waitForSelector('a[download$=".wav"]',{timeout:12000});await tap('close')
await tap('exit')
for(const [id,key,v] of [['12-0','wave',0],['34-2','freq',500]]){
 await p.evaluate(id=>document.querySelector('[data-c="lesson:'+id+'"]').click(),id)
 await tap('stage')
 await p.locator('[data-fx="'+key+'"]').fill(String(v));await tap('check')
 assert.match(await p.locator('#feedback').innerText(),/100%/);await tap('exit')
}
await p.evaluate(()=>document.querySelector('[data-c="lesson:21-0"]').click())
await tap('stage');await tap('add:0');await tap('add:0');await tap('check')
assert.match(await p.locator('#feedback').innerText(),/100%/)
await tap('exit')
console.log('Piano editing, arrangement, exports and FX passed')
const peaks=await p.evaluate(async()=>{
 const peaks=[]
 for(let i=0;i<10;i++){
  const p=Sound.project()
  p.seq=[0];p.bpm=180;p.patterns[0][i]=[{s:0,d:2,p:60,v:90}]
  const audio=new Int16Array(await (await Sound.bounce(p)).arrayBuffer(),44)
  peaks.push(audio.reduce((a,v)=>Math.max(a,Math.abs(v)),0))
 }
 return peaks
})
console.log('Stereo render peaks',peaks)
assert(peaks.every(n=>n>100))
const unchanged=await p.evaluate(async()=>{
 const same=[]
 for(const l of MusicCourse.sequence.filter(l=>l.code?.includes('.'))){
  const {kind,i,param,p,target}=MusicCourse.make(l)
  if(kind!=='fx')continue
  p.seq=[0]
  const baseline=new Int16Array(await (await Sound.bounce(p)).arrayBuffer())
  p.tracks[i].fx[param]=target
  const edited=new Int16Array(await (await Sound.bounce(p)).arrayBuffer())
  if(!baseline.some((n,k)=>Math.abs(n-edited[k])>4))same.push(l.name)
 }
 return same
})
assert.deepEqual(unchanged,[])
console.log('All mixer and synthesis drills change rendered audio')
assert.equal(await cmd('songbook').count(),0)
assert.equal(await p.evaluate(()=>JSON.parse(localStorage.productionV1).saved.project.seq.join()),'0,4')
await p.setViewportSize({width:768,height:1024})
await tap('free')
await p.selectOption('#bars','4')
await tap('pan:1')
assert(await p.evaluate(()=>document.querySelector('#surface').scrollLeft>0))
assert.equal(await p.locator('.ruler span').count(),64)
await p.evaluate(()=>{document.querySelector('#surface').scrollLeft=9999})
const late=await p.locator('[data-pitch="60"]').boundingBox()
await p.touchscreen.tap(late.x+60.5*late.width/64,late.y+12)
assert(await p.evaluate(()=>JSON.parse(localStorage.productionV1).saved.project.patterns.flat(2).some(n=>n.s===60)))
await p.selectOption('#bars','1')
assert.equal(await p.inputValue('#bars'),'4')
await tap('play')
await p.waitForFunction(()=>document.querySelector('#cursor').style.left.replace('%','')>27,{},{timeout:6000})
await tap('play')
await tap('export');await tap('wav')
const wav=p.locator('a[download$=".wav"]')
await wav.waitFor({timeout:12000})
assert(await wav.evaluate(async a=>{
 const {project,song}=JSON.parse(localStorage.productionV1).saved
 const data=await (await fetch(a.href)).arrayBuffer()
 return data.byteLength===44+4*Math.ceil(44100*((song?project.seq.length:1)*4*240/project.bpm+4))
}))
await tap('close')
assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
await tap('exit')
await p.locator('a[href="./"]').tap()
await p.locator('a[href="draw.html"]').tap()
await p.waitForSelector('.hero')
assert.deepEqual(errors,[])
}finally{await b.close()}
