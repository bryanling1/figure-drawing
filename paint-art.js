
const cheek=[
 'M55 125Q199 10 345 125L331 350Q289 454 200 465Q110 453 69 352Z',
 'M58 125Q197 2 345 112L354 328Q321 424 234 447 142 458 67 352Z',
 'M51 123Q152 9 306 100L317 192 355 248 321 270 321 297 330 338Q314 411 240 443 128 449 54 346Z',
]
function closeup(kind,i,id) {
 const skin=part('surrounding cheek planes','skin',cheek[i],[52,43,302,414],[
  'M87 152q35 -17 69 -1m88 -2q36 -17 68 0m-156 198q46 -15 90 0','M108 153q33 -20 63 -8m81 -3q36 -14 64 4m-131 200q40 -14 86 1','M224 144q33 -19 58 -7m-13 171q24 -9 49 0'][i])
 if(kind==='nose'){
  const d=[
   'M177 134L225 134Q221 188 247 249Q264 272 251 292Q239 310 219 298Q204 320 184 298Q152 311 151 287Q142 269 161 244Q182 183 177 134Z',
   'M196 119Q219 111 238 126Q229 189 268 242Q285 273 271 292Q259 308 239 295Q215 320 195 299Q166 307 166 279Q167 264 189 238Q207 171 196 119Z',
   'M267 125Q291 128 309 152L317 192 355 248Q355 263 321 270 307 288 283 281Q267 274 273 249L291 206Q272 168 267 125Z'][i]
  const b=[[145,129,121,178],[165,116,111,192],[267,121,90,164]][i]
  return [skin,part('nose cartilage and planes','skin',d,b,[
   'M185 154Q180 210 167 247m68 -1Q220 212 219 158M160 282q16 -12 28 4m26 0q16 -19 32 -6m-54 2q10 13 23 1',
   'M209 137Q218 187 194 233m48 -18l27 33M175 281q21 -15 31 5m19 2q12 -18 34 -12m-48 10q8 11 18 1',
   'M289 172l12 39 37 39m-57 19q13 -21 35 -5m9 -8l20 -5'][i],{
    form:[
     'M210 131L229 129 267 280Q256 305 237 306 221 314 203 300Q229 276 215 249Z',
     'M192 114L211 121 221 211Q213 279 179 310L159 276 184 238Z',
     'M306 150L321 186 358 248 323 291 269 281 280 257 314 248Q306 220 300 202Z'][i],
    cast:[
     'M146 282Q165 266 185 288Q205 298 216 285Q238 267 258 282L253 310 146 320Z',
     'M165 282Q188 268 208 289Q228 299 241 284Q260 268 280 282L268 311 163 319Z',
     'M274 268Q308 254 317 266Q339 257 358 250L351 275 287 295Z'][i],
   })]
 }
 if(kind==='eye'){
  const x=98+i*13,y=234+i*3,w=206-i*27,rx=x+w*(id===92?.74:id===93?.44:.56),r=33-i*3
  const upper='M'+(x-5)+' '+(y+3)+'Q'+(x+w*.4)+' '+(y-57)+' '+(x+w+7)+' '+(y-4)+'Q'+(x+w*.46)+' '+(y-31)+' '+(x-5)+' '+(y+3)+'Z'
  const lower='M'+x+' '+y+'Q'+(x+w*.5)+' '+(y+32)+' '+(x+w)+' '+(y-4)+'Q'+(x+w*.52)+' '+(y+43)+' '+x+' '+y+'Z'
  const crop=part('skin crop around one eye','skin','M51 150Q186 92 346 152L361 308Q240 359 73 319Z',[51,122,310,225],
   ['M92 188Q165 137 290 167','M108 177Q203 128 308 163','M126 197Q180 149 306 172'][i])
  return [
   crop,part('sclera','white',eye(x,y,w),[x,y-24,w,50]),
   part('iris','eye',ellipse(rx,y-4,r,23),[rx-r,y-27,2*r,46],ellipse(rx,y-4,11,18),{
    cast:'M'+(rx-r)+' '+(y-27)+'q'+r+' 7 '+r*2+' 0v15q'+(-r)+' 9 '+(-r*2)+' 1Z',
   }),
   part('upper lid and lash line','dark',upper,[x-5,y-33,w+13,35],'M'+(x+5)+' '+(y-6)+'l-17 -12m22 9l-13 -20'),
   part('lower lid rim','lip',lower,[x,y-4,w,37]),
  ]
 }
 if(kind==='ear'){
  const shape=[
   'M140 259Q125 198 137 126Q157 61 214 83Q275 96 282 162Q286 219 245 256Q230 269 226 305Q224 363 179 356Q140 349 153 302Z',
   'M166 275Q137 217 142 140Q147 78 206 71Q260 63 274 123Q294 188 263 236Q238 274 239 309Q223 364 185 349Q155 337 166 275Z',
   'M161 260Q139 205 143 128Q150 76 208 69Q255 83 250 140Q248 188 228 236Q224 257 232 293Q241 349 197 351Q155 344 167 297Z'][i]
  const crop=part('side of the head','skin',
   'M62 153Q53 70 121 36Q187 14 242 52Q293 87 304 158L311 235Q314 278 348 340L333 401 222 424 136 390Q72 351 59 290Q47 220 62 153Z',[50,27,300,397],
   'M82 224Q84 162 93 136M269 274Q272 324 312 365')
  const swept=part('hair swept behind ear','hair','M63 233Q41 159 64 104Q86 34 166 29Q229 18 260 75Q224 54 196 69Q152 84 125 119Q92 167 95 265Q71 273 63 233Z',[48,28,217,242],'M68 217Q80 91 200 55M79 158Q125 72 215 48')
  return [crop,swept,part('helix and lobe','skin',shape,[130,71,155,286],[
   'M158 247Q120 124 190 104Q250 101 260 160Q268 205 227 246M175 284Q205 303 221 268M183 254Q225 240 217 213L249 165M217 213L188 153M171 232Q175 205 196 223L191 248',
   'M171 248Q125 116 190 92Q243 74 253 135Q266 188 229 230M179 292Q211 303 223 261M188 251Q219 231 213 208L245 151M213 208L184 149M173 234Q180 210 199 229',
   'M171 235Q141 108 191 95Q230 84 231 134Q234 176 201 214M182 293Q210 303 219 264M191 236Q215 214 199 194L222 150M199 194L182 147'][i],{
    cast:'M164 223Q177 207 195 217L206 205 186 152Q221 175 214 207L245 154Q263 179 240 224L212 264Q190 281 170 261Z',
    light:'M141 223Q116 111 184 79Q238 68 265 130Q247 107 204 107 144 114 150 211Z',
   }),earring(189+i*7,321)]
 }
 const b=i*9
 const seam='M'+(112+b)+' 247Q'+(160+b)+' '+(244-i*5)+' '+(187+b)+' 248Q'+(225+b)+' '+(242-i*6)+' '+(283+b)+' 243'
 const bow='M'+(112+b)+' 247Q'+(160+b)+' 221 '+(180+b)+' 219Q'+(195+b)+' 233 '+(208+b)+' 218Q'+(228+b)+' 222 '+(283+b)+' 243Q'+(222+b)+' 273 '+(194+b)+' 266Q'+(155+b)+' 279 '+(112+b)+' 247Z'
 const lip='M'+(112+b)+' 247Q'+(177+b)+' 261 '+(199+b)+' 250Q'+(224+b)+' 259 '+(283+b)+' 243Q'+(250+b)+' 292 '+(209+b)+' 295Q'+(158+b)+' 300 '+(112+b)+' 247Z'
 const crop=part('lower face and chin','skin',
  ['M63 149Q189 115 335 148L314 307Q287 407 197 429Q102 405 77 313Z','M68 146Q204 112 335 147L345 282Q299 396 235 424Q123 411 78 316Z','M72 151Q218 97 323 143L358 198 326 218 331 282Q320 368 242 416Q133 405 78 316Z'][i],
  [63,122,295,307],'M160 177q34 16 70 0M172 332q34 10 73 -4')
 return [crop,part('upper lip','lip',bow,[112+b,214,171,67],seam),
  part('lower lip','lip',lip,[112+b,243,171,57],seam,{shine:'M'+(164+b)+' 273q30 5 63 -3q-15 12 -50 10Z'}),
  ...([103,229].includes(id)?[part('teeth as one block','white','M'+(130+b)+' 247q60 10 132 -3q-16 17 -72 17q-40 0 -60 -14Z',[130+b,244,132,17])]:[])]
}


import { paintPlane } from './paint-planes.js'
import { model } from './paint-data-art.js'
const materials=[
 {skin:'#f0b59d',hair:'#534477',cloth:'#507c84',white:'#f7ecf6',metal:'#cfab78',lip:'#c9718d',eye:'#588178',dark:'#382939'},
 {skin:'#ad725f',hair:'#414963',cloth:'#328080',white:'#f4e5e0',metal:'#cfab78',lip:'#a24e69',eye:'#a98c51',dark:'#342738'},
 {skin:'#db9a89',hair:'#76405b',cloth:'#6961a0',white:'#f1e8fa',metal:'#8cbaaf',lip:'#b85e86',eye:'#5479a3',dark:'#42324b'},
]
export const lightNames=['Warm key from upper left','Soft key from upper right','Cool side key from screen left']
export const passNames={plan:'Value and color plan',ink:'Clean line art',flats:'Flat local colors',form:'Form shadows',cast:'Cast and contact shadows',bounce:'Reflected light',light:'Direct light and halftones',shine:'Specular accents',detail:'Finishing details',bloom:'Bloom and light spill',blend:'Blend a soft edge',selection:'Select and fill'}
const mix=(a,b,f)=>{
 a=parseInt(a.slice(1),16); b=parseInt(b.slice(1),16)
 return '#'+[16,8,0].map(s=>Math.round(((a>>s)&255)*(1-f)+((b>>s)&255)*f).toString(16).padStart(2,'0')).join('')
}
export function swatches(m,i){
 const flat=materials[i][m]||materials[i].skin, ink='#38273f', key=['#ffdcac','#ffd9bb','#cbc8ff'][i]
 return {
  plan:mix(flat,'#52445e',.45),ink,flats:flat,form:mix(flat,['#876584','#70415b','#65508d'][i],.57),
  cast:mix(flat,['#59384e','#4c2842','#483d6b'][i],.73),bounce:mix(flat,['#bf7292','#da918a','#9c75ba'][i],.5),
  light:mix(flat,key,.54),shine:mix(flat,'#fff4e4',.86),detail:mix(flat,ink,.69),bloom:['#ffd0a3','#ffd292','#cdc9ff'][i],
  blend:mix(flat,key,.54),selection:flat,
 }
}
const part=(name,material,shape,bounds,open='',planes={})=>({name,material,shape,bounds,open,planes})
const ellipse=(x,y,w,h)=>'M'+(x-w)+' '+y+'a'+w+' '+h+' 0 1 0 '+w*2+' 0a'+w+' '+h+' 0 1 0 '+(-w*2)+' 0Z'
const eye=(x,y,w)=>'M'+x+' '+y+'q'+w*.42+' -36 '+w+' -4q'+(-w*.50)+' 40 '+(-w)+' 4Z'
const earring=(x,y)=>part('earring','metal',ellipse(x,y,9,9),[x-9,y-9,18,18])
const gems={
 cube:['M82 180L211 112 326 174 324 323 198 389 84 319Z','M82 180L198 242 326 174M198 242V389','M198 242L326 174 324 323 198 389Z'],
 gem:['M207 91L271 160 259 265 196 346 130 266 127 163Z','M127 163L198 191 271 160M198 191L196 346M130 266L198 191 259 265','M198 191L271 160 259 265 196 346Z'],
 cylinder:['M103 161C103 93 298 93 298 161L298 345C298 413 103 413 103 345Z','M103 161C103 225 298 225 298 161'],
 glass:['M148 128Q201 100 252 128L240 351Q198 379 160 351Z','M148 128Q199 159 252 128'],
}
export function getScene(kind,i,id){
 const areaStudy=['nose','ear','eye','mouth'].includes(kind)
 if(areaStudy){
  const parts=closeup(kind,i,id)
  if(kind!=='nose'||![96,97,98,99].includes(id))return parts
  // Fit the named cartilage to the visible close-up so each lesson isolates a different painting decision.
  const anchors=[
   [[175,137,47,107],[169,231,65,61],[151,250,98,50],[180,277,50,25]],
   [[195,135,44,104],[201,231,59,65],[169,251,106,49],[202,275,49,28]],
   [[286,150,35,69],[304,231,49,34],[277,247,57,36],[302,259,33,23]],
  ]
  const names=['bridge plane','tip cartilage','nostril wings','septum']
  const [x,y,w,h]=anchors[i][id-96]
  const rx=w*.5,ry=h*.5,cx=x+rx,cy=y+ry
  const feature=part(names[id-96],'skin',ellipse(cx,cy,rx,ry),[x,y,w,h])
  feature.focus=true
  return [...parts,feature]
 }

 if(kind==='swatches')return ['skin','cloth','hair'].map((m,j)=>part('value chip',m,'M'+(74+j*84)+' 166h70v149h-70Z',[74+j*84,166,70,149]))
 if(gems[kind]){
  const [shape,line,form]=gems[kind]
  const object=part(kind,['cube','cylinder'].includes(kind)?'cloth':'metal',shape,[82,110,244,280],line,form?{form}:{})
  if(kind==='cylinder'&&id===-302){
   const shapes=[
    'M103 338Q157 307 217 334L363 368Q378 391 321 407L183 395Q111 377 103 338Z',
    'M291 334Q242 310 191 336L49 369Q25 388 72 406L203 397Q292 372 291 334Z',
    'M119 344Q190 311 259 338L391 355Q416 376 355 395L213 394Q136 380 119 344Z',
   ]
   const floor=part('ground beneath cylinder','white','M18 317H382V427H18Z',[18,317,364,110],'',{cast:shapes[i]})
   floor.focus=true
   return [floor,object]
  }
  return [object]
 }
 if(['ball','metal','material'].includes(kind))return [part(kind==='ball'?'matte sphere':'polished bead',kind==='ball'?'skin':'metal',ellipse(200,238,106,106),[94,132,212,212])]
 return model(kind,i,id,part,ellipse,eye)
}
const order=['flats','form','cast','bounce','light','shine','detail','bloom']
const canvas=()=>Object.assign(document.createElement('canvas'),{width:600,height:720})
const brush=c=>{
 const ctx=c.getContext('2d')
 ctx.setTransform(1.5,0,0,1.5,0,0)
 ctx.lineCap=ctx.lineJoin='round'
 return ctx
}
function visiblePath(part,geometry=part.shape){
 const path=new Path2D(geometry)
 if(!part.transform)return path
 const moved=new Path2D()
 moved.addPath(path,new DOMMatrix(part.transform))
 return moved
}
function mark(ctx,p,phase,i,id){
 const {shape,material,bounds,open,planes}=p
 const [x,y,w,h]=bounds, color=swatches(material,i)[phase], path=new Path2D(shape)
 const right=i===1, sx=x+w*(right?.42:.65), lx=x+w*(right?.72:.32)
 const band=y+h*(.33+(Math.abs(id)%5)*.07)
 ctx.save()
 if(p.transform)ctx.transform(...p.transform)
 ctx.fillStyle=ctx.strokeStyle=color
 if(['flats','plan','selection'].includes(phase))ctx.fill(path)
 else if(phase==='ink'){
  ctx.lineWidth=3.4
  ctx.stroke(path)
  if(open)ctx.stroke(new Path2D(open))
 }else{
  if(phase!=='bloom')ctx.clip(path)
  if(id===179&&!planes[phase]){ctx.translate(0,2*y+h);ctx.scale(1,-1)}
  if(planes[phase])ctx.fill(new Path2D(planes[phase]))
  else if(paintPlane(ctx,p,phase,i,id,color)){}
  else if(phase==='form'){
   ctx.beginPath()
   ctx.moveTo(sx,y-h*.12)
   ctx.quadraticCurveTo(sx+w*(right?-.38:.32),band,sx,y+h*1.1)
   const outside=x+w*(right?-.26:1.26)
   ctx.lineTo(outside,y+h*1.1);ctx.lineTo(outside,y-h*.12);ctx.fill()
  }else if(phase==='cast'){
   ctx.fill(new Path2D('M'+(x-w*.1)+' '+band+'q'+w*.4+' '+(-h*.13)+' '+w*1.2+' '+h*.09+'v'+h*.13+'q'+(-w*.7)+' '+(-h*.14)+' '+(-w*1.2)+' '+h*.01+'Z'))
  }else if(phase==='bounce'){
   ctx.beginPath()
   ctx.ellipse(x+w*(right?.12:.89),y+h*.73,w*.19,h*.2,right?.32:-.32,0,Math.PI*2)
   ctx.fill()
  }else if(['light','shine','bloom','blend'].includes(phase)){
   const radius=w*({light:.34,shine:.09,bloom:.32,blend:.45}[phase]),yy=y+h*.32
   if(phase==='shine'){
    ctx.beginPath()
    ctx.ellipse(lx,yy,radius,Math.max(2,radius*(material==='hair'?.18:.37)),right?-.28:.18,0,Math.PI*2)
    ctx.fill()
   }else{
    const grad=ctx.createRadialGradient(lx,yy,0,lx,yy,radius)
    grad.addColorStop(0,color+(phase==='bloom'?'db':'ff'))
    grad.addColorStop(.42,color+(phase==='bloom'?'76':'b5'))
    grad.addColorStop(1,color+'00')
    ctx.fillStyle=grad
    ctx.fillRect(lx-radius,yy-radius,radius*2,radius*2)
   }
  }else if(phase==='detail'){
   ctx.lineWidth=2.25
   ctx.beginPath()
   for(let j=0;j<3;j++){
    const px=lx+w*.055*j,py=y+h*.63+j
    ctx.moveTo(px,py);ctx.lineTo(px+w*.032,py-h*.027)
   }
   ctx.stroke()
  }
 }
 ctx.restore()
}
let probe
function coverage(layer) {
 if(!probe)probe=Object.assign(document.createElement('canvas'),{width:50,height:60})
 const q=probe.getContext('2d',{willReadFrequently:true})
 q.clearRect(0,0,50,60)
 q.drawImage(layer,0,0,50,60)
 return q.getImageData(0,0,50,60).data
}
function restoreOccludedMark(p,pass,parts,focus,phase,i){
 const pixels=coverage(pass)
 let mass=0
 for(let j=3;j<pixels.length;j+=4)mass+=pixels[j]/255
 const broad=['form','cast','bounce'].includes(phase)
 if(mass>=(broad?1.8:.30))return
 // Very narrow or foreshortened planes can hide a mark designed on the open form.
 // Locate the most interior visible point and place a smaller accent there.
 const silhouette=canvas(),sil=brush(silhouette)
 for(const [j,shape] of parts.entries()){
  sil.globalCompositeOperation=focus.includes(j)?'source-over':'destination-out'
  sil.fill(visiblePath(shape))
 }
 const data=coverage(silhouette)
 const visible=(x,y)=>x>=0&&x<50&&y>=0&&y<60&&data[4*(x+50*y)+3]>166
 let best=null,bestCount=-1
 for(let y=0;y<60;y++)for(let x=0;x<50;x++){
  if(!visible(x,y))continue
  let count=0
  for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(visible(x+dx,y+dy))count++
  if(count>bestCount){best=[(x+.5)*8,(y+.5)*8];bestCount=count}
 }
 if(!best)return
 const [x,y]=best, color=swatches(parts[focus[0]].material,i)[phase]
 p.fillStyle=color
 p.beginPath()
 p.ellipse(x,y,broad?28:12,broad?15:4,i===1?-.3:.3,0,Math.PI*2)
 p.fill()
 p.globalCompositeOperation='destination-in'
 p.drawImage(silhouette,0,0,400,480)
 p.globalCompositeOperation='source-over'
}
// Rendering is synchronous. Reuse the intermediate pass to keep tablet memory
// bounded even when rebuilding all the earlier layers for a detail study.
// Each lesson still owns its returned surfaces and can keep them for the demo.
let scratchPass
function apply(ctx,parts,focus,phase,i,id){
 if(!focus.length)return
 const pass=scratchPass??=canvas(),p=brush(pass)
 p.clearRect(0,0,400,480)
 parts.forEach((shape,j)=>{
  p.globalCompositeOperation='destination-out'
  p.fill(visiblePath(shape))
  p.globalCompositeOperation='source-over'
  if(focus.includes(j))mark(p,shape,phase,i,id)
 })
 if(focus.length&&!['flats','plan','selection','ink'].includes(phase))restoreOccludedMark(p,pass,parts,focus,phase,i)
 ctx.drawImage(pass,0,0,400,480)
}
export function focusParts(parts,kind,id){
 const select={nose:/nose/,eye:id===88||id===91?/upper lid/:id===89?/lower lid/:/iris/,ear:/helix/,mouth:id===103||id===229?/teeth/:id===101||id===100?/upper lip/:/lower lip/,hair:[130,131,236,266].includes(id)?/facial hair/:/hair mass/,face:id===83?/hair mass/:/face/}[kind]
 const focus=parts.map((p,i)=>p.focus||select?.test(p.name)?i:-1).filter(i=>i>=0)
 return focus.length?focus:parts.map((_,i)=>i)
}
export function renderLayers(example){
 const {kind,variant:i,topicId:id,phase}=example
 const parts=getScene(kind,i,id),focus=focusParts(parts,kind,id)
 const base=canvas(),target=canvas(),mask=canvas(),lines=canvas()
 const b=brush(base),t=brush(target),m=brush(mask),l=brush(lines)
 const seed=phase==='blend'?canvas():null
 const context=parts.map((_,j)=>j).filter(j=>!focus.includes(j))
 if(phase!=='ink')apply(b,parts,context,'flats',i,id)
 if(id===-302)apply(b,parts,context,'form',i,id)
 for(const earlier of id===-302?['flats']:phase==='blend'?['flats']:order.slice(0,Math.max(0,order.indexOf(phase))))apply(b,parts,focus,earlier,i,id)
 apply(m,parts,focus,'flats',i,id)
 if(seed){
  apply(brush(seed),parts,focus,'form',i,id)
  const intermediate=canvas()
  const weights=[.02,.11,.23,.28,.23,.11,.02]
  const soften=(src,ctx,horizontal)=>{
   ctx.globalCompositeOperation='lighter'
   weights.forEach((weight,j)=>{
    ctx.globalAlpha=weight
    const delta=(j-3)*4
    ctx.drawImage(src,horizontal?delta:0,horizontal?0:delta)
   })
   ctx.globalAlpha=1
   ctx.globalCompositeOperation='source-over'
  }
  soften(seed,intermediate.getContext('2d'),true)
  const softenTarget=target.getContext('2d')
  softenTarget.setTransform(1,0,0,1,0,0)
  soften(intermediate,softenTarget,false)
  softenTarget.globalCompositeOperation='destination-in'
  softenTarget.drawImage(mask,0,0)
  softenTarget.globalCompositeOperation='source-over'
 }else apply(t,parts,focus,phase,i,id)
 for(const [j,p] of parts.entries()){
  const guide=phase==='ink'&&focus.includes(j)
  l.globalCompositeOperation='destination-out';l.globalAlpha=1;l.fill(visiblePath(p))
  l.globalCompositeOperation='source-over';l.globalAlpha=guide?.25:.84;l.strokeStyle='#362a41'
  l.setLineDash(guide?[3,5]:[]); l.lineWidth=guide?1.2:2
  l.stroke(visiblePath(p));l.lineWidth=1.35
  if(p.open)l.stroke(visiblePath(p,p.open))
 }
 return {base,target,mask,lines,...(seed?{seed}:{})}
}
