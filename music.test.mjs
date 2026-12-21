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
  if(ch.lessons.length!==6||review(j).length!==j+1||review(j).some((l,k)=>l.j!==k))bad.push(ch.title)
  for(const l of ch.lessons){
   const e=make(l),{p,target,param,i,kind}=e
   if(!l.why||!l.name||!ch.fl||!ch.brief||!p.tracks[i])bad.push(l.name)
   if(kind==='fx'){
    const [name,min,max,step]=Sound.specs[param]
    if(target<min||target>max||Math.abs((target-min)/step-Math.round((target-min)/step))>.001||p.tracks[i].fx[param]===target||!p.patterns[0][i].length)bad.push(l.code)
   }
   if(kind==='notes')p.patterns[0][i]=target
   for(const pattern of p.patterns)for(const line of pattern)for(const n of line){
    if(n.s<0||n.s+n.d>16||!(n.p>=24&&n.p<=84)||!n.v||line.some(m=>m!==n&&m.p===n.p&&m.s<n.s+n.d&&m.s+m.d>n.s))bad.push([l.code,n])
   }
  }
 }
 return {count:sequence.length,bad}
})
console.log(audit)
assert.equal(audit.count,357);assert.deepEqual(audit.bad,[])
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
await tap('lesson:0-0');await tap('check');await tap('stage')
await tap('close')
assert.equal(await p.evaluate(()=>JSON.parse(localStorage.productionV1).done['0-0'].score),100)
await tap('lesson:0-r');await tap('hint');await tap('hint');await tap('exit')
await p.evaluate(()=>document.querySelector('[data-c="lesson:1-r"]').click())
assert(await cmd('later').isDisabled())
for(const [s,pitch] of [[0,60],[4,64],[8,67],[12,64]])await note(pitch,s)
await tap('check');await tap('later')
assert.equal(await p.inputValue('#sections'),'1')
await tap('step:0:0')
await tap('earlier')
assert.equal(await p.locator('.grip.right').count(),4)
await tap('later')
assert.equal(await p.evaluate(()=>JSON.parse(localStorage.productionV1).runs['1-r'].scores.length),1)
assert.equal(await p.evaluate(()=>JSON.parse(localStorage.productionV1).runs['1-r'].project.patterns[0][0].length),1)
for(const s of [4,8,12])await tap('step:0:'+s)
await tap('check');await tap('stage');await tap('close')
assert.deepEqual(await p.evaluate(()=>{const tracks=JSON.parse(localStorage.productionV1).mixes['1-r'].patterns[0];return [tracks[0].length,tracks[4].length]}),[4,4])
console.log('Touch build, hidden recall, grading, review and resume passed')
await tap('free')
await note(60,0);await drag('right',4)
assert.equal(await p.inputValue('#duration'),'6')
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
for(let i=0;i<5;i++){
 await tap('songbook');await tap('study:'+i);await tap('close')
 await tap('play');await p.waitForTimeout(160);await tap('exit')
}
assert.equal(await p.evaluate(()=>JSON.parse(localStorage.productionV1).saved.project.seq.join()),'0,4')
await p.setViewportSize({width:768,height:1024})
await tap('free')
assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
await tap('exit')
await p.locator('a[href="./"]').tap()
await p.locator('a[href="draw.html"]').tap()
await p.waitForSelector('.hero')
assert.deepEqual(errors,[])
}finally{await b.close()}
