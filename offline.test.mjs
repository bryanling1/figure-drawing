import {chromium} from '@playwright/test'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {assets} from './assets.mjs'
import {paintingProgress,paintingProgressKey,paintingStudySegments,sanitizePaintingProgress} from './dev/pilot.mjs'
import {normalizePaintingBackup} from './dev/paint-transfer.mjs'

const subdirectory='/figure-drawing/'
const retiredNose='nose-male-front-daylight'
const sharedCheckpoint='nose-female-checkpoint'
const retiredCheckpoint='nose-male-checkpoint'
const oldNoseSave={
 completed:[],activeStudy:retiredNose,
 otherStudies:{
  'front-nose':{completed:['nose-bridge'],current:'nose-tip-wings'},
  [retiredNose]:{completed:[retiredNose+'-bridge',retiredNose+'-tip'],current:retiredNose+'-shadow',repaint:true},
  [sharedCheckpoint]:{completed:[sharedCheckpoint+'-bridge'],current:sharedCheckpoint+'-tip'},
  [retiredCheckpoint]:{completed:[retiredCheckpoint+'-shadow'],current:retiredCheckpoint+'-details'},
  'eye-profile-daylight':{completed:[],current:'earlier-blend',recallSource:{study:retiredNose,segment:retiredNose+'-tip'}},
 },
 stars:[
  {study:'front-nose',segment:'nose-bridge'},
  {study:retiredNose,segment:retiredNose+'-bridge'},
  {study:retiredCheckpoint,segment:retiredCheckpoint+'-shadow'},
 ],
 practiceHistory:{
  'front-nose/nose-bridge':20,
  [retiredNose+'/'+retiredNose+'-bridge']:40,
 },
}
const transferredNose=normalizePaintingBackup(oldNoseSave,sanitizePaintingProgress)
assert.equal(transferredNose.activeStudy,'front-nose')
assert.deepEqual(transferredNose.otherStudies['front-nose'],{
 completed:['nose-bridge','nose-tip-wings'],current:'nose-underside',repaint:true,
})
assert.deepEqual(transferredNose.otherStudies[sharedCheckpoint],{
 completed:[sharedCheckpoint+'-bridge',sharedCheckpoint+'-shadow'],current:sharedCheckpoint+'-tip',repaint:false,
})
assert.deepEqual(transferredNose.otherStudies['eye-profile-daylight'].recallSource,{study:'front-nose',segment:'nose-tip-wings'})
assert.deepEqual(transferredNose.stars,[
 {study:'front-nose',segment:'nose-bridge'},
 {study:sharedCheckpoint,segment:sharedCheckpoint+'-shadow'},
])
assert.deepEqual(transferredNose.practiceHistory,{'front-nose/nose-bridge':40})
assert.equal(normalizePaintingBackup({...oldNoseSave,activeStudy:retiredCheckpoint},sanitizePaintingProgress)
 .otherStudies[sharedCheckpoint].current,sharedCheckpoint+'-details')
assert.equal(normalizePaintingBackup({...oldNoseSave,activeStudy:'front-nose'},sanitizePaintingProgress)
 .otherStudies['front-nose'].current,'nose-tip-wings')
assert.equal(transferredNose.otherStudies[retiredNose],undefined)
assert.equal(transferredNose.otherStudies[retiredCheckpoint],undefined)
assert.deepEqual(sanitizePaintingProgress(transferredNose),transferredNose)
assert.deepEqual(paintingProgress(oldNoseSave),paintingProgress(transferredNose))
assert.equal(paintingProgress(oldNoseSave).completed,4)
assert(!assets.some(file=>file.startsWith('dev/nose-male-')))
const files=new Map(assets.map(file=>[file,readFileSync(new URL(file,import.meta.url))]))
files.set('sw.js',readFileSync(new URL('sw.js',import.meta.url),'utf8'))
const type={html:'text/html',css:'text/css',js:'text/javascript',mjs:'text/javascript',png:'image/png',webp:'image/webp',webmanifest:'application/manifest+json'}
let updated=false
let interrupted=false
const server=createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(!path.startsWith(subdirectory))return res.writeHead(404).end()
 const file=path.slice(subdirectory.length)||'index.html'
 if(!files.has(file))return res.writeHead(404).end()
 if(interrupted&&file==='dev/nose-reference.webp')return res.writeHead(503).end()
 res.setHeader('Content-Type',type[file.split('.').pop()])
 res.setHeader('Cache-Control','no-store')
 const raw=files.get(file)
 res.end(updated&&file==='sw.js'?raw.replace("const release=","const release='updated'+"):raw)
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const browser=await chromium.launch({channel:'chrome'})
try{
 const url='http://localhost:'+server.address().port+subdirectory+'draw.html'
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
 await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller))
 const releaseCaches=()=>page.evaluate(async()=>{
  const registration=await navigator.serviceWorker.ready
  return (await caches.keys()).filter(key=>key.startsWith('figure-drawing:'+registration.scope+':'))
 })
 const [originalCache]=await releaseCaches()
 assert(originalCache,'the clean install creates the real release cache')
 const cachedFiles=await page.evaluate(async cache=>{
  const keys=await (await caches.open(cache)).keys()
  const scope=(await navigator.serviceWorker.ready).scope
  return keys.map(key=>key.url.slice(scope.length)).sort()
 },originalCache)
 assert.deepEqual(cachedFiles,[...assets].sort())
 for(const file of ['dev/preview.js','dev/lab.html','dev/pilot-test.mjs']) {
  assert.equal((await context.request.get(new URL(file,url).href)).status(),404)
 }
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
 await page.goto(new URL('./',url).href)
 await ready()
 await page.locator('a[href="music.html"]').tap()
 await ready()
 await page.locator('[data-c="lesson:0-0"]').first().tap()
 await page.locator('#play').tap()
 await page.waitForSelector('#cursor')
 await page.locator('[data-c="exit"]').tap()
 await page.locator('[data-c="free"]').first().tap()
 await page.selectOption('#bars','4')
 await page.locator('[data-c="exit"]').tap()
 await page.locator('a[href="./"]').tap()
 await page.setViewportSize({width:1194,height:834})
 await page.locator('a[href="paint.html"]').tap()
 await page.waitForURL('**/figure-drawing/paint.html')
 const screen=name=>page.locator(`[data-pilot-screen="${name}"]`).waitFor()
 await screen('menu')
 await ready()
 assert.equal(await page.evaluate(key=>localStorage.getItem(key),paintingProgressKey),null)
 await page.locator('[data-pilot-subject="Foundations"]').tap()
 await page.locator('[data-pilot-card="foundation"]').tap()
 await screen('painting')
 await page.locator('[data-pilot-next]').tap()
 await screen('intro')
 const master=await page.locator('[data-pilot-intro-image="target"] img').evaluate(async image=>{
  await image.decode()
  return new URL(image.currentSrc).pathname
 })
 assert.equal(master,subdirectory+'dev/nose-reference.webp')
 await page.locator('[data-pilot-start="guided"]').tap()
 await screen('painting')
 await page.locator('#paint-canvas').waitFor()
 const canvas=await page.locator('#paint-canvas').boundingBox()
 const x=canvas.x+canvas.width/2,y=canvas.y+canvas.height/2
 await page.locator('[data-tool="pen"]').tap()
 await page.mouse.move(x-20,y)
 await page.mouse.down()
 await page.mouse.move(x+20,y+20,{steps:8})
 await page.mouse.up()
 await page.locator('#undo:enabled').waitFor()
 const profileProgress=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),paintingProgressKey)
 assert(profileProgress.completed.includes('foundation'))
 await page.reload()
 await screen('painting')
 await page.locator('#undo:disabled').waitFor()
 assert.deepEqual(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),paintingProgressKey),profileProgress)
 for(const [activeStudy,current] of [
  [retiredNose,'nose-underside'],[retiredCheckpoint,sharedCheckpoint+'-details'],
 ]){
  await page.evaluate(({key,profile,legacy,activeStudy})=>{
   legacy.otherStudies[activeStudy].repaint=false
   localStorage.setItem(key,JSON.stringify({...profile,activeStudy,stars:legacy.stars,
    otherStudies:{...profile.otherStudies,...legacy.otherStudies}}))
  },{key:paintingProgressKey,profile:profileProgress,legacy:oldNoseSave,activeStudy})
  await page.reload()
  await screen('painting')
  await page.locator(`[data-segment="${current}"][aria-current="step"]`).waitFor()
 }
 await page.getByRole('button',{name:'Lessons',exact:true}).tap()
 await page.locator('[data-pilot-subject="Saved practice"]').tap()
 assert.equal(await page.locator('[data-pilot-saved="front-nose/nose-bridge"]').count(),1)
 assert.equal(await page.locator(`[data-pilot-saved="${sharedCheckpoint}/${sharedCheckpoint}-shadow"]`).count(),1)
 await page.evaluate(({key,profile})=>localStorage.setItem(key,JSON.stringify(profile)),
  {key:paintingProgressKey,profile:profileProgress})
 await page.reload()
 await screen('painting')
 const legacyAnatomy={
  lashes:{completed:['lashes-plane'],current:'lashes-fold',repaint:false},
  ear:{completed:['ear-bowl'],current:'ear-cast',repaint:false},
  'ear-rim':{completed:['ear-rim-bowl'],current:'ear-rim-rim',repaint:false},
  'front-nose':{completed:['nose-bridge'],current:'nose-tip-wings',repaint:false},
  'quarter-nose-sun':{completed:['quarter-nose-side'],current:'quarter-nose-tip',repaint:false},
  'front-lips':{completed:['lips-upper-plane'],current:'lips-lower-plane',repaint:false},
  'lips-profile-daylight':{completed:['lips-peach-base'],current:'lips-mouth-seam',repaint:false},
  'quarter-lips-sun':{completed:['quarter-lips-upper'],current:'quarter-lips-lower',repaint:false},
  chin:{completed:['chin-throat'],current:'chin-chin-light',repaint:false},
  jaw:{completed:['jaw-underplane'],current:'jaw-neck',repaint:false},
  'short-hair':{completed:['short-hair-crown'],current:'short-hair-fringe',repaint:false},
  'combined-face':{completed:['combined-face-planes'],current:'combined-face-sockets',repaint:false},
  'full-head':{completed:['full-head-masses'],current:'full-head-shadow',repaint:false},
  'front-eye':{completed:['eye-lid-socket'],current:'eye-white',repaint:false},
  brow:{completed:['brow-mass'],current:'brow-head',repaint:false},
  collarbone:{completed:['collar-neck-cylinder'],current:'collar-shoulder-planes',repaint:false},
  shoulder:{completed:['cap-turn'],current:'chest-plane',repaint:false},
  chest:{completed:['chest-undersides'],current:'chest-collarbones',repaint:false},
  forearm:{completed:['forearm-taper'],current:'forearm-wrist',repaint:false},
  hand:{completed:['hand-planes'],current:'finger-turns',repaint:false},
  knee:{completed:['thigh-turn'],current:'lower-cap-shadow',repaint:false},
  foot:{completed:['foot-side-plane'],current:'ankle-bone',repaint:false},
 }
 await page.evaluate(({key,legacy})=>{
  const record=JSON.parse(localStorage.getItem(key))
  Object.assign(record.otherStudies,legacy)
  localStorage.setItem(key,JSON.stringify(record))
 },{key:paintingProgressKey,legacy:legacyAnatomy})
 await page.reload()
 await screen('painting')
 const menu=async(subject,model)=>{
  await page.getByRole('button',{name:'Lessons',exact:true}).tap()
  await page.locator(`[data-pilot-subject="${subject}"]`).tap()
  if(model) {
   const selector=subject==='Hair'?'data-pilot-hair-length':'data-pilot-gender'
   await page.locator(`[${selector}="${model}"]`).tap()
  }
 }
 assert.deepEqual(paintingStudySegments.cheek,['cheek-shadow','cheek-blush','cheek-turn','cheek-accents'])
 for(const [model,key] of [['Female','cheek'],['Female','cheek-above-neon'],
  ['Male','cheek-male-below-neon'],['Male','cheek-male-side-daylight']]){
  await menu('Cheeks',model)
  await page.locator(`[data-pilot-card="${key}"]`).tap()
  const cheekPreview=page.locator('[data-pilot-intro-image="target"] img')
  await page.waitForFunction(()=>document.querySelector('[data-pilot-intro-image="target"] img')?.currentSrc.startsWith('blob:'))
  const cheekTarget=await cheekPreview.evaluate(async image=>{
   await image.decode()
   return image.currentSrc
  })
  await page.locator('[data-pilot-start="guided"]').tap()
  await screen('painting')
  if(key==='cheek-male-side-daylight'){
   const sharedBefore=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).otherStudies.cheek,paintingProgressKey)
   const [first,second]=paintingStudySegments[key]
   await page.locator(`[data-segment="${first}"][aria-current="step"]`).waitFor()
   await page.locator('[data-pilot-next]').tap()
   await page.locator(`[data-segment="${second}"][aria-current="step"]`).waitFor()
   const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),paintingProgressKey)
   assert.deepEqual(saved.otherStudies.cheek,sharedBefore)
   assert.deepEqual(saved.otherStudies[key].completed,[first])
  }
  for(const id of paintingStudySegments[key]){
   await page.locator(`[data-segment="${id}"]`).tap()
   await page.locator(`[data-segment="${id}"][aria-current="step"]`).waitFor()
   await page.locator('[data-pilot-target] img').evaluate(image=>image.decode())
  }
  assert.equal(await page.locator('[data-pilot-target] img').getAttribute('src'),cheekTarget)
  await page.locator('[data-pilot-compare]').tap()
  assert.equal(await page.getByAltText('Instructor target').getAttribute('src'),cheekTarget)
  await page.getByRole('button',{name:'Back to painting',exact:true}).tap()
 }
 await menu('Cheeks','Female')
 await page.locator('[data-pilot-resume]').tap()
 await page.locator('[data-segment="cheek-male-side-daylight-blend"][aria-current="step"]').waitFor()
 await menu('Lips',null)
 await page.locator('[data-pilot-card="lips"]').tap()
 const profileLips=page.locator('[data-pilot-intro-image="target"] img')
 assert.equal(await profileLips.evaluate(async image=>{
  await image.decode()
  return new URL(image.currentSrc).pathname
 }),subdirectory+'dev/lips-reference.webp')
 await page.locator('[data-pilot-resume-study="lips"]').tap()
 await page.locator('[data-segment="lips-mouth-seam"][aria-current="step"]').waitFor()
 const variants=[
  ['Lashes','Female','lashes-female-side-rim-light','lashes'],
  ['Lashes','Male','lashes-male-below-neon'],
  ['Ears','Female','ear-female-rear-daylight','ear'],
  ['Ears','Male','ear-male-quarter-rear-neon','ear-rim'],
  ['Nose',null,'nose-female-above-rim-light','front-nose'],
  ['Nose',null,'nose-female-below-neon','quarter-nose-sun'],
  ['Lips',null,'lips-quarter-daylight','front-lips'],
  ['Lips',null,'lips-above-neon','quarter-lips-sun'],
  ['Chin',null,'chin-below-rim-light','chin'],
  ['Jaw','Female','jaw-female-above-rim-light','jaw'],
  ['Jaw','Male','jaw-male-below-neon'],
  ['Hair','Short','hair-short-side-rim-light','short-hair'],
  ['Hair','Long','hair-long-back-neon'],
  ['Combined face','Female','face-female-side-neon','combined-face'],
  ['Combined face','Male','face-male-above-daylight','full-head'],
  ['Eyes','Female','eye-female-side-rim-light','front-eye'],
  ['Eyes','Male','eye-male-below-neon'],
  ['Brows','Female','brow-female-side-rim-light','brow'],
  ['Brows','Male','brow-male-below-neon'],
  ['Upper back','Male','upper-back-male-below-neon'],
  ['Neck','Female','neck-female-side-rim-light','collarbone'],
  ['Shoulders','Male','shoulder-male-below-neon','shoulder'],
  ['Chest','Male','chest-male-below-neon','chest'],
  ['Arms','Female','arm-female-reach-neon','forearm','Forearm'],
  ['Hands','Male','hand-male-pointing-neon','hand'],
  ['Knees','Male','knee-male-kneeling-neon','knee'],
  ['Feet','Female','foot-female-step-away-rim-light','foot'],
 ]
 for(const [subject,model,key,legacy,legacySubject] of variants){
  if(legacy) {
   await menu(legacySubject??subject,legacySubject?null:model)
   const card=page.locator(`[data-pilot-card="${legacy}"]`)
   assert.equal(await card.getAttribute('aria-description'),`1 of ${paintingStudySegments[legacy].length} painting segments complete`)
   await card.tap()
   if (legacy === 'jaw') {
    const target=page.locator('[data-pilot-intro-image="target"] img')
    assert.equal(await target.evaluate(async image=>{
     await image.decode()
     return new URL(image.currentSrc).pathname
    }),subdirectory+'dev/jaw-female-quarter-daylight-reference.webp')
   }
   if (legacy === 'short-hair') {
    const target=page.locator('[data-pilot-intro-image="target"] img')
    assert.equal(await target.evaluate(async image=>{
     await image.decode()
     return new URL(image.currentSrc).pathname
    }),subdirectory+'dev/short-hair-isolated-reference.webp')
   }
   await page.locator(`[data-pilot-resume-study="${legacy}"]`).tap()
   await screen('painting')
   const {current,completed:[first]}=legacyAnatomy[legacy]
   await page.locator(`[data-segment="${current}"][aria-current="step"]`).waitFor()
   assert.equal(await page.locator(`[data-segment="${first}"]`).getAttribute('data-completed'),'true')
  }
  await menu(subject,model)
  await page.locator(`[data-pilot-card="${key}"]`).tap()
  const reference=page.locator('[data-pilot-intro-image="target"] img')
  assert.equal(await reference.evaluate(async image=>{
   await image.decode()
   return new URL(image.currentSrc).pathname
  }),subdirectory+`dev/${key}-reference.webp`)
  await page.locator('[data-pilot-start="guided"]').tap()
  await screen('painting')
  await page.locator('[data-pilot-next]').tap()
  const nextStage=paintingStudySegments[key][1]
  await page.locator(`[data-segment="${nextStage}"][aria-current="step"]`).waitFor()
 }
 const paintingState=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),paintingProgressKey)
 assert.equal(paintingState.activeStudy,variants.at(-1)[2])
 for(const [,,key] of variants) assert(paintingState.otherStudies[key].completed.length>0)
 for(const [key,state] of Object.entries(legacyAnatomy)) assert.deepEqual(paintingState.otherStudies[key],state)
 assert.deepEqual(paintingState.completed,profileProgress.completed)
 await page.goto(new URL('./',url).href)
 await ready()
 await page.setViewportSize({width:1024,height:768})
 await page.locator('a[href="draw.html"]').tap()
 await ready()
 assert.equal(await page.locator('.item').count(),229)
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
 interrupted=true
 await context.setOffline(false)
 await page.getByText(/Download failed/).waitFor({timeout:12000})
 assert(await page.locator('#applyRelease').isHidden())
 assert((await releaseCaches()).includes(originalCache))
 await context.setOffline(true)
 await page.reload()
 await ready()
 assert.equal(await page.evaluate(()=>data.lessons[0].draft.lines.length),1)
 interrupted=false
 await context.setOffline(false)
 await page.locator('#applyRelease').waitFor({timeout:12000})
 const applied=page.waitForEvent('load',{timeout:8000})
 await page.locator('#applyRelease').click()
 await applied
 await ready()
 assert.equal(await page.evaluate(()=>data.lessons[0].draft.lines.length),1)
 assert.deepEqual(await releaseCaches(),[originalCache.replace(/:([^:]+)$/,':updated$1')])
 await context.setOffline(true)
 await page.goto(new URL('music.html',url).href)
 await page.locator('[data-c="free"]').first().tap()
 assert.equal(await page.locator('#bars').inputValue(),'4')
 await page.setViewportSize({width:1194,height:834})
 await page.goto(new URL('paint.html',url).href)
 await screen('painting')
 const resumedStage=paintingState.otherStudies[paintingState.activeStudy].current
 await page.locator(`[data-segment="${resumedStage}"][aria-current="step"]`).waitFor()
 await page.locator('#undo:disabled').waitFor()
 assert.deepEqual(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),paintingProgressKey),paintingState)
 console.log('First offline painting launch, session reset, backup restore, interrupted update and progress across releases passed')
}finally{await browser.close();server.close()}
