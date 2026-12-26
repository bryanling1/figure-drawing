import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import { anatomy } from './paint-data.js'
import { chapters } from './paint-course.js'

const all=chapters.flatMap(c=>c.lessons)
assert.equal(new Set(all.map(l=>l.id)).size,all.length)
for(const [, , topics] of anatomy)for(const [drawingId] of topics){
 const phases=all.filter(l=>l.examples[0].topicId===drawingId).map(l=>l.phase)
 assert.deepEqual(phases.slice(0,7),['flats','form','cast','bounce','light','shine','detail'])
}
for(const l of all){
 assert.equal(l.examples.length,3)
 assert.equal(new Set(l.examples.map(e=>e.lighting)).size,3)
 for(const e of l.examples){
  assert.ok(e.prompt&&e.why&&e.instruction&&e.tip)
  assert.ok(e.palette.includes(e.color))
  assert.ok(e.palette.every(color=>/^#[a-f0-9]{6}$/i.test(color)))
 }
}
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage()
 const root=process.env.STUDIO_URL||'http://127.0.0.1:4173/'
 if(process.env.PAINT_AUDIT_ROUTE==='1'){
  await page.route('**/*',async route=>{
   const name=new URL(route.request().url()).pathname.split('/').at(-1)
   if(!name)return route.fulfill({contentType:'text/html',body:'<!doctype html><title>Painting illustrations</title>'})
   const url=new URL('./'+name,import.meta.url)
   if(!/^paint-[a-z-]+\.js$/.test(name))return route.abort()
   return route.fulfill({contentType:'text/javascript',body:await readFile(url,'utf8')})
  })
 }
 await page.goto(root)
 const exhaustive=process.env.PAINT_AUDIT_ALL==='1'
 const issues=await page.evaluate(async exhaustive=>{
  const {chapters,renderStudy}=await import('./paint-course.js')
  const {renderLayers}=await import('./paint-art.js')
  const visited=new Set(),failures=[]
  const count=canvas=>{
   let n=0,pixels=canvas.getContext('2d').getImageData(0,0,600,720).data
   for(let j=3;j<pixels.length;j+=4)if(pixels[j]>6)n++
   return n
  }
  for(const c of chapters)for(const l of c.lessons)for(const e of l.examples){
   const key=[e.kind,e.phase,e.variant,e.phase==='bloom'||e.topicId<0?e.topicId:0].join('/')
   if(!exhaustive&&visited.has(key))continue
   visited.add(key)
   const {base,target,mask,lines}=(exhaustive?renderLayers:renderStudy)(e)
   if([base,target,mask,lines].some(c=>c.width!==600||c.height!==720)||count(target)<8||count(mask)<50||count(lines)<20){
    failures.push(key+' · '+l.title+' ('+count(target)+' target pixels)')
   }
  }
  return failures
 },exhaustive)
 assert.deepEqual(issues,[])
 console.log(chapters.length+' chapters, '+all.length+' single-pass lessons, and '+(exhaustive?all.reduce((n,l)=>n+l.examples.length,0)+' rendered examples':'representative renders for each tool, view, and pass'))
}finally{await browser.close()}
