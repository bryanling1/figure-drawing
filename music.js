(()=>{
'use strict'
const $=id=>document.getElementById(id),S=Sound,{chapters,sequence,review,make,recallTask}=MusicCourse
const plan=l=>l.tasks||review(l.j)
const copy=object=>JSON.parse(JSON.stringify(object)),letter=i=>String.fromCharCode(65+i)
const db=JSON.parse(localStorage.productionV1||'null')||{done:{},runs:{},stats:{},saved:null,last:null}
const originals=new Map(chapters.flatMap(ch=>ch.lessons).map(l=>[l.id,l]))
db.stars??={}
// Old drill snapshots have no common clock, pattern or instrument map.
// Keep them in the device backup instead of merging incompatible parts.
for(const [id,r] of Object.entries(db.runs))if(id.endsWith('-r')&&!r.builds){
 (db.legacyDrills??={})[id]=r
 delete db.runs[id]
}
const btn=(cmd,label,cls='',attr='')=>'<button data-c="'+cmd+'" class="'+cls+'" '+attr+'>'+label+'</button>'
const opt=(v,name,active)=>'<option value="'+v+'" '+(v===active?'selected':'')+'>'+name+'</option>'
const choice=(id,items,current,label)=>'<select id="'+id+'" aria-label="'+label+'">'+items.map((v,i)=>opt(i,v,current)).join('')+'</select>'
const active=x=>x?'active':''
let item,lesson,exercise,run,project,pattern=0,channel=4,tab='Roll',panel='Mixer',tool='Draw',length=2,velocity=90,loop=false,song=false,playing=false,selected=new Set(),undos=[],hint=false,result=null,free=false,storedScroll=0
const groups=['The first beat','Harmony and hooks','Sound and instruments','Samples and structure','Genre studies','Vocals and mixing','Finish a song']
const starts=[0,4,12,19,25,31,40]
const group=j=>groups[starts.filter(x=>x<=j).length-1]
function persist(){
 try{localStorage.productionV1=JSON.stringify(db)}catch{$('feedback').textContent='Storage full. Export your work before leaving.'}
}
function save(){
 if(free)db.saved={project,pattern,channel,song}
 else if(item){
  if(item.review)MusicCourse.syncBuild(project,item.j,lesson,run.reached)
  Object.assign(run,{project,result,length,velocity,tab,panel})
  db.runs[item.id]=run
 }
 persist()
}
function dialog(title,content){
 const d=$('popup')
 d.innerHTML='<h2>'+title+'</h2>'+content+btn('close','Close','primary')
 if(!d.open)d.showModal()
}
function starredLessons(){
 return [...originals.values()].filter(l=>db.stars[l.id])
}
function starredPractice(){
 const lessons=starredLessons()
 const list=lessons.map(l=>'<div class="star-row">'+btn('practice:'+l.id,l.name+'<small>Chapter '+(l.j+1)+'</small>','item')+btn('unstar:'+l.id,'Unstar','','aria-label="Unstar '+l.name+'"')+'</div>').join('')
 dialog('Starred recall',list||'<p>Star an exercise during recall to practice it again here.</p>')
}
function savedSongTitle(id){
 const match=/^(\d+)-r$/.exec(id)
 return match&&chapters[Number(match[1])]?.title
}
function savedSongs(){
 const rows=Object.keys(db.mixes||{}).flatMap(id=>{
  const title=savedSongTitle(id)
  return title?[btn('listen:'+id,'▶ '+title,'item')]:[]
 })
 dialog('Saved songs',rows.join(''))
}
function bonusRecall(lesson){
 const fixed=new Set(lesson.tasks.map(t=>t.sourceId))
 const candidates=[...originals.values()].filter(l=>l.j<lesson.j&&(db.done[l.id]||db.stars[l.id])&&!fixed.has(l.id))
 const weight=l=>db.stars[l.id]?5:1
 let pick=Math.random()*candidates.reduce((sum,l)=>sum+weight(l),0)
 return candidates.find(l=>(pick-=weight(l))<0)?.id??null
}
function home(){
 item=null;free=false
 $('editor').hidden=true;$('course').hidden=false
 const count=sequence.filter(l=>db.done[l.id]).length
 const next=sequence.find(l=>l.id===db.last&&!db.done[l.id])||sequence.find(l=>!db.done[l.id])||sequence[0]
 $('course').innerHTML=`<div class="top"><a href="./">‹ &nbsp; Learn Everything</a><div class="wrap">${btn('starred','☆ Starred recall'+(starredLessons().length?' · '+starredLessons().length:''))}${btn('sources','Study guide')}${btn('free','Free studio ↗','primary')}</div></div>
 <h1>Music production</h1><p>FL Studio practice · 51 chapters · 306 lessons · 102 recall breaks</p>
 <progress value="${count}" max="${sequence.length}"></progress><div class="stat"><small>${count} of ${sequence.length} complete</small><small>${Math.round(count*100/sequence.length)}%</small></div>
 <div class="hero"><div><div class="eyebrow">Chapter ${next.j+1} &nbsp; / &nbsp; ${chapters[next.j].title}</div><h2>${next.name}</h2><p>${next.tasks?'Recreate earlier lessons from memory. Listen only if you need a reminder.':'Listen, rebuild, then recreate from memory.'}</p></div>${btn('lesson:'+next.id,db.runs[next.id]?'Resume →':'Start lesson →','primary')}</div>
 <div class="split"><h2>Course outline</h2><input id="search" type="search" placeholder="Find a topic" aria-label="Find a topic"></div>
 ${Object.keys(db.mixes||{}).length?btn('savedSongs','Saved songs'):''}
 ${chapters.map((ch,j)=>{
 const lessons=sequence.filter(l=>l.j===j),score=lessons.filter(l=>db.done[l.id]).length
 return (starts.includes(j)?'<h3>'+group(j)+'</h3>':'')+'<details '+(next.j===j?'open':'')+'><summary><small>'+score+' / '+lessons.length+'</small>'+String(j+1).padStart(2,'0')+' &nbsp; '+ch.title+'</summary>'+lessons.map(l=>{
 const r=db.runs[l.id],done=db.done[l.id]
 const status=done?'✓ '+done.score+'%':r?(l.review?(r.index+1)+' / '+(plan(l).length+Number(Boolean(r.bonusId))):['Listen','Build','Recall'][r.stage]):l.review?plan(l).length+' parts':''
 return btn('lesson:'+l.id,(l.review?'↻ &nbsp; ':l.k+1+' &nbsp; ')+l.name+'<small>'+status+'</small>','item'+(l.review?' end':''))+(db.mixes?.[l.id]?btn('listen:'+l.id,'▶ Listen to your song','savedMix'):'')
 }).join('')+'</details>'
 }).join('')}`
 $('search').oninput=e=>{
  const q=e.target.value.trim().toLowerCase()
  document.querySelectorAll('#course details').forEach((el,j)=>{
   const ch=chapters[j]
   el.hidden=![group(j),ch.title,ch.fl,...ch.lessons.map(l=>l.name+' '+l.why)].join(' ').toLowerCase().includes(q)
   el.open=q?!el.hidden:next.j===j
  })
  document.querySelectorAll('#course h3').forEach(h=>h.hidden=!!q)
 }
 window.scrollTo(0,storedScroll)
}
function enter(id,restart=false){
 halt()
 if(!$('course').hidden)storedScroll=scrollY
 const original=id.startsWith('star-')?originals.get(id.slice(5)):null
 const courseItem=sequence.find(l=>l.id===id)
 if(id!=='free'&&!original&&!courseItem)return
 free=id==='free'
 item=original?{id,j:original.j,review:true,practice:true,tasks:[recallTask(original,0,'Starred recall')]}:courseItem
 $('course').hidden=true;$('editor').hidden=false;window.scrollTo(0,0)
 if(free){
  const saved=db.saved
  project=saved?.project||S.project()
  pattern=saved?.pattern||0;channel=saved?.channel??4
  song=saved?.song??false;lesson=exercise=run=null
 }else{
  if(!item.practice)db.last=id
  const previous=restart?null:db.runs[id]
  run=previous||{stage:item.review?2:0,index:0,scores:[],used:false,builds:item.review?{}:null}
  if(item.tasks&&!item.practice){
   if(!previous)run.bonusId=bonusRecall(item)
   const bonus=originals.get(run.bonusId)
   if(bonus)item={...item,tasks:[...item.tasks,recallTask(bonus,item.tasks.length,'Earlier chapter recall')]}
  }
  run.stops??={}
  run.reached??=position()
 }
 setup()
}
function setup(){
 halt();result=null;hint=false;undos=[];selected.clear();tool='Draw';panel='Mixer';loop=false;tab='Roll'
 if(!free){
  lesson=item.review?plan(item)[run.index]:item
  exercise=item.review?lesson:make(lesson);channel=exercise.i;pattern=lesson.pattern??0
  project=run.project||(item.review?MusicCourse.startBuild(item.j,lesson):copy(exercise.p))
  // Keep earlier single-bar drafts editable after a lesson gains a response.
  if(!item.review&&exercise.p.bars===2&&!project.bars){
   project.bars=2
   project.patterns[0].forEach((_,i)=>{if(i!==channel)project.patterns[0][i]=copy(exercise.p.patterns[0][i])})
   run.result=null
  }
  song=exercise.kind==='song'
  if(song)tab='Playlist'
  if(exercise.kind==='fx'){tab='Mixer';panel=S.panel(exercise.param)}
  if(exercise.kind==='notes'&&channel<3&&exercise.target.every(n=>n.v===90&&n.d===1))tab='Rack'
 }
 length=run?.length??(channel<3?1:2);velocity=run?.velocity??90
 if(run){
  result=run.result??null
  tab=run.tab??tab;panel=run.panel??panel
 }
 save();render()
}
function position(){return item.review?run.index:run.stage}
function stops(){return item.review?plan(item).map(l=>(l.build+1)+letter(l.pattern)+' · '+l.name):['Listen','Rebuild','Recall']}
function available(){
 if(item.review){
  for(let i=0;i<run.reached;i++)if(!(i===run.index?result:run.stops[i]?.result)?.pass)return i
 }
 return Math.min(stops().length-1,Math.max(run.reached,position()+Number(isDemo()||!!result?.pass)))
}
function resetPart(){
 const {kind,i,param}=exercise
 if(kind==='notes')project.patterns[pattern][i]=[]
 if(kind==='fx')project.tracks[i].fx[param]=MusicCourse.startBuild(item.j,lesson).tracks[i].fx[param]
 if(kind==='song')project.seq=[]
 if(kind==='tempo')project.bpm=MusicCourse.startBuild(item.j,lesson).bpm
}
function navigate(to){
 if(free||to===position()||to<0||to>available())return
 const from=position()
 run.reached=Math.max(run.reached,to)
 run.stops[from]={result,length,velocity,tab,panel,first:run.first,used:run.used}
 if(item.review){
  if(result?.pass)run.scores[from]={score:run.first,help:run.used}
  run.index=to
 }else{
  run.stops[from].project=project
  run.stage=to
 }
 const saved=run.stops[to]||{}
 if(item.review){
  const target=plan(item)[to]
  if(target.build!==lesson.build){
   run.builds[lesson.build]=project
   project=run.builds[target.build]||MusicCourse.startBuild(item.j,target)
   delete run.builds[target.build]
  }
  saved.project=project
  if(!run.stops[to]){
   if(target.kind==='notes')project.patterns[target.pattern][target.i]=[]
   if(target.kind==='song')project.seq=[]
  }
 }
 delete run.stops[to]
 for(const key of ['project','result','length','velocity','tab','panel','first','used'])run[key]=saved[key]??null
 run.used=!!run.used
 setup()
}
const isDemo=()=>!free&&run.stage===0
const showing=()=>isDemo()||hint
function answer(){
 const p=copy(item.review?project:exercise.p),{i,target,kind,param}=exercise
 if(kind==='notes')p.patterns[pattern][i]=copy(target)
 if(kind==='fx')p.tracks[i].fx[param]=target
 if(kind==='song')p.seq=target.slice()
 if(kind==='tempo')p.bpm=target
 if(item.review)MusicCourse.syncBuild(p,item.j,lesson,run.reached)
 return p
}
const shown=()=>showing()?answer():project
const value=(key,v)=>key==='wave'?S.waves[v]:key==='reverse'?(v?'On':'Off'):v+S.specs[key][5]
const summary=e=>e.kind==='notes'?S.channels[e.i]+' · '+e.target.length+' notes':e.kind==='fx'?S.channels[e.i]+' · '+S.specs[e.param][0]:e.kind==='song'?'Playlist · '+e.target.length+' bars':'Tempo'
function instructions(){
 const {kind,i,target,param}=exercise
 if(kind==='tempo')return 'Set the clock to '+target+' BPM. Listen to how quickly beat one returns.'
 if(kind==='song')return 'Place one bar per tile. '+target.map(letter).join(' → ')+'. Tap a tile in the timeline to remove it.'
 if(kind==='fx')return 'On '+S.channels[i]+', open '+S.panel(param)+' and set <strong>'+S.specs[param][0]+'</strong> to '+value(param,target)+'.'
 const groups=new Map()
 for(const n of target){
  if(!groups.has(n.s))groups.set(n.s,[])
  groups.get(n.s).push(n)
 }
 if(i<3&&target.every(n=>n.v===90&&n.d===1))return 'Tap '+S.channels[i]+' on steps <strong>'+target.map(n=>n.s+1).join(', ')+'</strong>. Count the first column as 1.'
 return '<strong>'+S.channels[i]+'</strong> · Step → '+(i<3?'hit':'pitch')+' · length in steps'+(target.some(n=>n.v!==90)?' · velocity':'')+'<br>'+[...groups].map(([s,rows])=>'<b>'+(s+1)+'</b> → '+rows.map(n=>(i<3?'hit':S.pitch(n.p))+' ×'+n.d+(target.some(m=>m.v!==90)?' · '+n.v:'')).join(' + ')).join('<br>')
}
function coach(){
 $('coach').hidden=free
 if(free)return
 const ch=chapters[lesson.j],demo=isDemo(),recall=run.stage===2
 const starred=Boolean(db.stars[lesson.sourceId??lesson.id])
 const pos=position(),labels=stops(),limit=available()
 const help=exercise.kind==='notes'?(tab==='Rack'?'Tap a step to toggle it. For length or velocity, switch to Piano roll.':'Drag the middle to move a note. Each step sounds as it snaps. Drag an edge to resize. Tap to reuse its length.'):exercise.kind==='song'?'Tap + beside each pattern to append a bar.':'Press Play to hear your version. Change one control, then replay.'
 $('coach').innerHTML=`<div class="steps">
 ${btn('earlier','‹','','aria-label="Previous section" '+(pos?'':'disabled'))}
 <select id="sections" aria-label="Lesson sections">${labels.map((label,k)=>'<option value="'+k+'" '+(pos===k?'selected ':'')+(k>limit?'disabled':'')+'>'+(k+1)+' / '+labels.length+' · '+label+'</option>').join('')}</select>
 ${btn('later','›','','aria-label="Next section" '+(pos<limit?'':'disabled'))}
 </div><progress max="${labels.length}" value="${pos+1}"></progress>
 <small>${lesson.j+1} · ${ch.title}</small><h2>${lesson.name}</h2>
 ${item.tasks?'<p>Recall lesson '+(lesson.j+1)+'.'+(lesson.k+1)+' from memory.</p>'+btn('hearPart','Hear target'):item.review?'<small>'+('Build '+(lesson.build+1)+' / '+(plan(item).at(-1).build+1)+' · '+(song?'Song order':'Pattern '+letter(pattern)+(lesson.final?' · '+['Verse','Lift','Chorus','Bridge'][pattern]:'')))+'</small><p>'+lesson.why+'</p><div class="actions">'+btn('hearPart','Hear target')+btn('hearMix','Play song')+'</div>':''}
 ${result?'<div class="target" role="status"><strong>'+result.score+'%</strong> · '+result.message+'</div>':''}
 ${demo?btn('stage','Try it →','primary'):result?.pass?btn('stage',recall?(item.review&&run.index<labels.length-1?'Next part →':'Finish →'):'From memory →','primary'):btn('check','Check work','primary')}
 ${recall?btn('starRecall',starred?'★ Starred':'☆ Star recall','recall-star','aria-label="Star this recall exercise" aria-pressed="'+starred+'"'):''}
 <div class="actions">${demo?(['fx','tempo'].includes(exercise.kind)?btn('before','Hear original'):''):btn('hint',hint?'Hide hint':recall?'Hint':'Hear target',active(hint))+btn('retry','Reset')}</div>
 ${demo||hint||!recall?'<div class="target">'+instructions()+'</div>':'<div class="target">Recreate from memory<br><strong>'+summary(exercise)+'</strong><br>'+recallCue()+'</div>'}
 <p>${demo?({notes:'Tap Play. Follow the amber line and count the steps where each sound starts.',fx:'Tap Play to hear the highlighted setting. Compare with the original sound.',song:'Tap Play to follow the bars. Listen to each pattern separately with its own play button.',tempo:'Play the target and compare the original speed. Tap a steady beat along with each.'})[exercise.kind]:hint?'The target is showing. Hide it to keep working.':help}</p>
 ${item.review?'':'<h3>Why it matters</h3><p>'+lesson.why+'</p>'}
 <details ${demo?'open':''}><summary>In FL Studio</summary><p>${ch.fl}</p></details>
 <details><summary>Make it yours</summary><p>${ch.brief}</p></details>`
 $('coach').scrollTop=0
}
function recallCue(){
 const e=exercise
 if(e.kind==='song')return item.review?'Arrange the sections you built. Listen to the target for their order.':'Rebuild the section order. A is sparse, B rises, C is full and D breaks away.'
 if(e.kind==='fx')return 'Recall the setting in '+S.panel(e.param)+'. Use Hint for the exact value.'
 if(e.kind==='tempo')return 'Recall the target BPM.'
 const first=e.target[0]
 return (project.bars>1?'Two bars. Swipe left for steps 17–32. ':'')+'Begin on step '+(first.s+1)+(e.i<3?'':' with '+S.pitch(first.p))+'. Rebuild the rhythm and lengths.'
}
function render(){
 $('activity').textContent=free?'Free studio':item.review?lesson.title:'Lesson '+(lesson.j+1)+'.'+(lesson.k+1)
 $('export').hidden=!free&&!item.review
 $('mode').hidden=!free
 $('mode').textContent=song?'Song':'Pattern'
 $('tempo').value=shown().bpm
 $('tempo').disabled=showing()||!free&&exercise.kind!=='tempo'
 $('speed').className=exercise?.kind==='tempo'?'focus':''
 $('loop').className=active(loop)
 $('pattern').hidden=!free
 $('pattern').innerHTML=project.patterns.map((_,i)=>opt(i,'Pattern '+letter(i),pattern)).join('')
 document.querySelectorAll('[data-tab]').forEach(b=>{
  b.className=active(b.dataset.tab===tab)
  b.hidden=!free&&!(exercise.kind==='notes'?['Roll','Rack'].includes(b.dataset.tab):b.dataset.tab===tab)
 })
 coach();surface(true)
 $('feedback').textContent=free?'Saved on this device · Tap a key to audition it.':showing()?'Listening view · '+summary(exercise):run.stage===1?'Rebuild the example. Amber marks the target.':'Recall · Use Hint if you get stuck.'
}
const notes=()=>project.patterns[pattern][channel]
const editable=()=>!showing()&&(free||exercise.kind==='notes')
function snapshot(){
 halt()
 if(result){result=null;coach()}
 undos.push(JSON.stringify(project));if(undos.length>40)undos.shift()
}
function changed(redraw=true){
 save();if(redraw)surface()
 $('feedback').textContent=free?'Saved on this device':'Ready to check'
}
function switchChannel(i){
 halt();channel=i;selected.clear();length=i<3?1:2;velocity=90;tool='Draw'
 if(i!==9&&panel==='Sampler')panel='Mixer'
 if((i<3||i===9)&&panel==='Oscillator')panel='Mixer'
 surface(true)
}
const steps=()=>16*(project.bars||1)
function surface(center=false){
 const p=shown(),view=$('surface'),top=view.scrollTop,left=view.scrollLeft
 const picker=free?choice('channel',S.channels,channel,'Instrument'):'<strong style="color:'+S.hues[channel]+'">'+S.channels[channel]+'</strong>'
 const tools=$('tools')
 const bars=project.bars||1
 view.style.setProperty('--visible',view.clientWidth+'px')
 const timeline=(free?'<select aria-label="Bars per pattern" id="bars">'+Array.from({length:8},(_,i)=>opt(i+1,(i+1)+(i?' bars':' bar'),bars)).join('')+'</select>':'')+(bars>1?btn('pan:-1','‹','','aria-label="Previous bar"')+'<small id="barIndex">1 / '+bars+'</small>'+btn('pan:1','›','','aria-label="Next bar"'):'')
 view.style.setProperty('--steps',steps())
 view.onscroll=null
 if(center)view.scrollLeft=0
 tools.style.setProperty('--track',S.hues[channel])
 tools.innerHTML=''
 if(tab==='Roll'){
  tools.innerHTML=timeline+picker+(editable()?'<select id="duration" aria-label="Note length">'+Array.from({length:steps()},(_,k)=>opt(k+1,({1:'1 · 1/16',2:'2 · 1/8',4:'4 · 1/4',8:'8 · 1/2',16:'16 · bar'})[k+1]||k+1+' steps',length)).join('')+'</select>'+['Draw','Erase','Select'].map(x=>btn('tool:'+x,x,active(tool===x))).join('')+btn('all','All')+btn('delete','Delete')+btn('clear','Clear')+btn('undo','Undo'):'<small>Each column = one sixteenth note</small>')
  roll(p,center)
 }else if(tab==='Rack'){
  tools.innerHTML=timeline+'<small>Steps 1–'+steps()+' · '+(free?'Tap a name for its notes':'Edit the highlighted row')+'</small>'+(editable()?btn('undo','Undo')+btn('clear','Clear'):'')
  const pat=p.patterns[pattern]
  view.innerHTML='<div class="rack">'+pat.map((line,i)=>{
   if(!free&&!line.length&&i!==channel)return ''
   return '<div class="rackrow" style="--ch:'+S.hues[i]+'">'+btn('mute:'+i,p.tracks[i].mute?'×':'●',p.tracks[i].mute?'danger':'','aria-label="Toggle '+S.channels[i]+'"')+btn('channel:'+i,S.channels[i],active(i===channel))+Array.from({length:steps()},(_,s)=>{
    const match=line.some(n=>n.s===s),goal=!free&&run.stage===1&&i===channel&&exercise.target.some(n=>n.s===s)
    return btn('step:'+i+':'+s,s+1,'step '+(s%8>=4?'shade ':'')+(match?'on ':'')+(goal?'goal':''),'data-step="'+s+'" '+(!editable()||!free&&i!==channel?'disabled':''))
   }).join('')+'</div>'
  }).join('')+'</div>'
 }else if(tab==='Mixer'){
  tools.innerHTML=picker+btn('mute:'+channel,p.tracks[channel].mute?'Unmute':'Mute')+(free?btn('solo','Solo')+btn('resetFX','Reset FX')+btn('undo','Undo'):'')
  mixer(p)
 }else{
  tools.innerHTML=(free?btn('clone','Clone pattern')+btn('new','New pattern'):'')+(!showing()?btn('undo','Undo')+btn('empty','Clear order'):'')
  playlist(p)
 }
 if(bars>1&&['Roll','Rack'].includes(tab)){
  const grid=view.firstElementChild
  const gutter=tab==='Roll'?54:161
  grid.style.minWidth='calc('+gutter+'px + '+steps()+' * '+(tab==='Roll'?36:38)+'px)'
  const barWidth=()=>(grid.offsetWidth-gutter)/bars
  view.onscroll=()=>{if($('barIndex'))$('barIndex').textContent=(Math.round(view.scrollLeft/(view.scrollWidth-view.clientWidth||1)*(bars-1))+1)+' / '+bars}
  view.pan=dir=>{view.scrollLeft+=dir*Math.min(barWidth(),view.clientWidth-gutter);view.onscroll()}
 }
 if(!center){view.scrollTop=top;view.scrollLeft=left;view.onscroll?.()}
 else if(tab==='Mixer'&&exercise?.param){
  const focus=view.querySelector('.param.focus')
  if(focus&&focus.getBoundingClientRect().bottom>view.getBoundingClientRect().bottom)focus.scrollIntoView({block:'nearest'})
 }
}
const hi=84,lo=24
function editNotes(lanes){
 let drag=null
 lanes.onpointerdown=e=>{
  const node=e.target.closest('.movable'),grip=e.target.closest('.grip')
  if(!node||drag||e.button!==0||!editable())return
  const n=notes()[Number(node.dataset.note)]
  const others=notes().filter(t=>t!==n&&t.p===n.p)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,node,n,start:n.s,end:n.s+n.d,left:grip?.classList.contains('left'),
   move:!grip,p:n.p,row:lanes.firstElementChild.offsetHeight,rect:lanes.getBoundingClientRect(),
   step:lanes.getBoundingClientRect().width/steps(),low:Math.max(0,...others.filter(t=>t.s<n.s).map(t=>t.s+t.d)),
   high:Math.min(steps(),...others.filter(t=>t.s>n.s).map(t=>t.s)),s:n.s,d:n.d}
  halt()
  node.setPointerCapture(e.pointerId)
  if(!grip)S.preview(project,channel,n)
  node.classList.add('resizing')
 }
 lanes.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const a=drag,r=lanes.getBoundingClientRect()
  const delta=Math.round((e.clientX-a.x+a.rect.left-r.left)/a.step)
  if(a.move){
   const s=Math.min(steps()-a.d,Math.max(0,a.start+delta))
   const p=channel<3?a.p:Math.max(lo,Math.min(hi,a.n.p-Math.round((e.clientY-a.y+a.rect.top-r.top)/a.row)))
   if(s===a.s&&p===a.p)return
   a.s=s;a.p=p
   a.blocked=notes().some(n=>n!==a.n&&n.p===p&&s<n.s+n.d&&s+a.d>n.s)
   a.node.classList.toggle('blocked',a.blocked)
   a.node.style.left='calc('+s*100/steps()+'% + 1px)'
   if(channel>=3){
    a.node.style.top='calc(var(--row) * '+(hi-p)+' + 1px)'
    a.node.firstChild.nodeValue=S.pitch(p)
   }
   S.preview(project,channel,{...a.n,p,s})
   $('feedback').textContent=a.blocked?'Occupied · move to an open step':(channel<3?S.channels[channel]:S.pitch(p))+' · Step '+(s+1)
   return
  }
  const start=a.left?Math.max(a.low,Math.min(a.end-1,a.start+delta)):a.start
  const end=a.left?a.end:Math.min(a.high,Math.max(a.start+1,a.end+delta))
  a.s=start;a.d=end-start
  a.node.style.left='calc('+start*100/steps()+'% + 1px)'
  a.node.style.width='calc('+a.d*100/steps()+'% - 2px)'
  $('duration').value=a.d
  $('feedback').textContent='Step '+(start+1)+' · '+a.d+(a.d===1?' step':' steps')
 }
 function finish(e){
  if(!drag||drag.id!==e.pointerId)return
  const {n,s,d,node,p,blocked,move}=drag;drag=null
  node.classList.remove('resizing')
  if(e.type!=='pointerup'||blocked){
   surface();$('feedback').textContent=blocked?'Occupied · kept the original note':'Edit canceled';return
  }
  if(s!==n.s||d!==n.d||p!==n.p){snapshot();Object.assign(n,{s,d,p})}
  if(move)$('duration').value=d
  length=d;changed(false)
  $('feedback').textContent='Next note · '+d+(d===1?' step':' steps')
 }
 lanes.onpointerup=lanes.onpointercancel=lanes.onlostpointercapture=finish
}
function roll(p,center){
 const pat=p.patterns[pattern],line=pat[channel],drum=channel<3
 const rows=drum?[60]:Array.from({length:hi-lo+1},(_,j)=>hi-j)
 const key=n=>S.pitch(n).includes('♯')?'black':n%12===0?'home':''
 const blocks=(arr,cls)=>arr.map((n,k)=>{
  const x=rows.indexOf(n.p)
  if(x<0)return ''
  const grips=!cls&&editable()&&tool==='Draw'?'<i class="grip left" data-index="'+k+'"></i><i class="grip right" data-index="'+k+'"></i>':''
  return '<span data-note="'+k+'" class="note '+(grips?'movable ':'')+cls+(!cls&&selected.has(k)?' selected':'')+'" style="left:calc('+n.s*100/steps()+'% + 1px);width:calc('+n.d*100/steps()+'% - 2px);top:calc(var(--row) * '+x+' + 1px);'+(cls?'':'background:'+S.hues[channel]+';opacity:'+(0.52+n.v/210))+'">'+(cls==='ghost'?'':drum?n.v:S.pitch(n.p))+grips+'</span>'
 }).join('')
 const ghost=drum?'':pat.map((arr,i)=>i===channel||i<3?'':blocks(arr,'ghost')).join('')
 const goal=!free&&run.stage===1&&exercise.kind==='notes'&&!hint?blocks(exercise.target,'goal'):''
 $('surface').innerHTML=`<div class="roll" ${drum?'style="--row:62px"':''}><div class="corner">STEP</div><div class="ruler">${Array.from({length:steps()},(_,k)=>'<span data-step="'+k+'">'+(k+1)+'</span>').join('')}</div>
 <div class="keys">${rows.map(n=>btn('key:'+n,drum?S.channels[channel]:S.pitch(n),key(n))).join('')}</div>
 <div class="lanes" id="lanes">${rows.map(n=>'<div class="line '+key(n)+'" data-pitch="'+n+'"></div>').join('')}${ghost+goal+blocks(line,'')}<div id="cursor" hidden></div></div>
 <div class="velocity"><label for="velocity">Velocity</label><input id="velocity" type="range" min="10" max="100" step="10" value="${velocity}" ${editable()?'':'disabled'}><output id="vel">${velocity}</output><small>${selected.size?selected.size+' selected':'Next note'}</small></div></div>`
 if(center&&!drum){
  const pitches=(!free&&exercise.kind==='notes'?exercise.target:line).map(n=>n.p)
  const mid=pitches.length?(Math.min(...pitches)+Math.max(...pitches))/2:channel===3?39:64
  $('surface').scrollTop=Math.max(0,(hi-mid)*29-$('surface').clientHeight/2+54)
 }
 editNotes($('lanes'))
 $('lanes').onclick=e=>{
  if(!editable()||e.target.closest('.movable'))return
  const r=e.currentTarget.getBoundingClientRect()
  const s=Math.floor((e.clientX-r.left)*steps()/r.width),pitch=rows[Math.floor((e.clientY-r.top)*rows.length/r.height)]
  if(s<0||s>=steps()||pitch===undefined)return
  const a=notes(),k=a.findIndex(n=>n.p===pitch&&n.s<=s&&s<n.s+n.d)
  if(tool==='Select'){
   if(k<0)selected.clear()
   else if(selected.has(k))selected.delete(k)
   else{selected.add(k);velocity=a[k].v;length=a[k].d}
   surface();return
  }
  if(k<0&&tool==='Erase')return
  if(k>=0&&tool==='Draw'){
   length=a[k].d;$('duration').value=length
   S.preview(project,channel,a[k]);save()
   $('feedback').textContent='Next note · '+length+(length===1?' step':' steps')
   return
  }
  snapshot();selected.clear()
  if(k>=0)a.splice(k,1)
  else{
   const d=Math.min(length,steps()-s,...a.filter(n=>n.p===pitch&&n.s>s).map(n=>n.s-s))
   const n={p:pitch,s,d,v:velocity};a.push(n);S.preview(project,channel,n)
  }
  changed()
 }
}
function mixer(p){
 const f=p.tracks[channel].fx
 const tabs=Object.keys(S.panels).filter(x=>x==='Sampler'?channel===9:x==='Oscillator'?channel>=3&&channel!==9:true)
 $('surface').innerHTML='<div class="panel"><div class="wrap">'+tabs.map(x=>btn('panel:'+x,x,active(x===panel))).join('')+'</div><div id="plot"></div>'+Object.entries(S.panels[panel]).map(([key,[name,min,max,step]])=>{
 const lock=showing()||!free&&exercise.param!==key
 return '<label class="param '+(exercise?.param===key?'focus':'')+'">'+name+'<input data-fx="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+f[key]+'" '+(lock?'disabled':'')+'><output>'+value(key,f[key])+'</output></label>'
 }).join('')+'</div>'
 plot(f)
}
function plot(f){
 const fn=x=>{
  if(panel==='EQ'){
   const hz=20*1000**x
   return 50-2.1*(f.low/(1+(hz/210)**3)+f.high/(1+(4800/hz)**3)+f.mid*Math.exp(-((Math.log2(hz/f.freq)*f.q)**2))-Math.max(0,12*Math.log2(f.hp/hz)))
  }
  if(panel==='Compressor'){const db=x*48-48;return -2*(Math.min(db,f.threshold)+Math.max(0,db-f.threshold)/f.ratio+f.makeup)}
  if(panel==='Space')return 50-38*Math.cos(80*x)*Math.exp(-x*4/f.decay)*f.wet/60
  if(panel==='Oscillator'){const a=x*3%1;return 50-33*[Math.sin(a*2*Math.PI),1-4*Math.abs(a-.5),2*a-1,a<.5?1:-1][f.wave]}
  return 50-30*Math.sin(x*61)*Math.cos(13*x)*(f.level/80)
 }
 const d=Array.from({length:301},(_,k)=>(k?'L':'M')+k*2+' '+fn(k/300)).join('')
 $('plot').innerHTML='<svg class="plot" viewBox="0 0 600 100" preserveAspectRatio="none"><path stroke="#37434e" d="M0 50H600M150 0V100M300 0V100M450 0V100"/><path stroke="'+S.hues[channel]+'" stroke-width="2" fill="none" d="'+d+'"/></svg><small>'+({EQ:'20 Hz · Low → High · 20 kHz · approximate curve',Compressor:'Input → output · response sketch',Space:'Illustration of a room tail',Oscillator:'Oscillator shape'}[panel]||'Signal illustration · '+S.channels[channel])+'</small>'
}
function playlist(p){
 const names=item?.review?['Verse','Lift','Chorus','Bridge']:['Sparse','Build','Full','Break']
 $('surface').innerHTML='<div class="panel"><div class="fxTitle"><strong>Song order</strong><small>'+p.seq.length*(p.bars||1)+' bars · tap to remove</small></div><div class="sequence">'+(p.seq.length?p.seq.map((v,k)=>btn('remove:'+k,letter(v),'','data-bar="'+k+'"')).join(''):'Add a pattern below')+'</div>'+p.patterns.map((a,i)=>'<div class="tile"><b>'+letter(i)+'</b><small>'+(free?a.flat().length+' notes':names[i])+'</small><svg viewBox="0 0 '+steps()*10+' 50">'+a.map((ns,k)=>ns.map(n=>'<rect x="'+n.s*10+'" y="'+k*5+'" width="'+(n.d*10-1)+'" height="4" fill="'+S.hues[k]+'"/>').join('')).join('')+'</svg>'+btn('audition:'+i,'▶','','aria-label="Hear '+letter(i)+'"')+(showing()?'':btn('add:'+i,'+ '+letter(i)))+'</div>').join('')+'</div>'
}
function tick(bar,x){
 if(!item&&!free)return
 const current=playing.order[bar]
 if(free&&song&&current!==pattern&&['Roll','Rack'].includes(tab)){
  pattern=current;selected.clear();$('pattern').value=pattern;surface()
  playing.notes=project.patterns[pattern][channel]
 }
 if(playing&&['Roll','Rack'].includes(tab)&&steps()>16){
  const view=$('surface'),gutter=tab==='Roll'?54:161
  const cell=(view.firstElementChild.offsetWidth-gutter)/steps(),at=x*cell
  if(at<view.scrollLeft-1||at+cell>view.scrollLeft+view.clientWidth-gutter)view.scrollLeft=Math.max(0,at-cell)
 }
 if($('cursor')){$('cursor').hidden=false;$('cursor').style.left=x*100/steps()+'%'}
 document.querySelectorAll('.now').forEach(e=>e.classList.remove('now'))
 document.querySelectorAll('[data-step="'+Math.floor(x)+'"],[data-bar="'+bar+'"]').forEach(e=>e.classList.add('now'))
 document.querySelectorAll('.note:not(.ghost):not(.goal)').forEach((e,k)=>{
  const n=playing?.notes?.[k];e.style.filter=n&&x>=n.s&&x<n.s+n.d?'brightness(1.4)':''
 })
}
function stopped(){
 document.querySelectorAll('[data-c^="listen:"]').forEach(b=>b.textContent='▶ '+(savedSongTitle(b.dataset.c.slice(7))||'Hear finished song'))
 playing=false;$('play').textContent='▶ Play';$('play').className=''
 if($('cursor'))$('cursor').hidden=true
 document.querySelectorAll('.now').forEach(e=>e.classList.remove('now'))
 document.querySelectorAll('.note').forEach(e=>e.style.filter='')
}
function halt(){S.stop();stopped()}
function play(p=shown(),order=song?p.seq:[pattern]){
 halt()
 if(!order.length){$('feedback').textContent='Add a pattern to Song order or play a single pattern.';return}
 if(!order.some(i=>p.patterns[i].some((n,k)=>n.length&&!p.tracks[k].mute))){$('feedback').textContent='No audible notes yet. Add a note or unmute a channel.';return}
 playing={order,notes:p.patterns[order[0]][channel]};$('play').textContent='■ Stop';$('play').className='playing'
 S.play(p,order,loop,tick,stopped)
}
function grade(){
 if(!exercise||showing())return
 halt()
 const {kind,i,param,target}=exercise
 let score=0,message=''
 if(kind==='notes'){
  const a=notes(),missing=target.filter(t=>!a.some(n=>n.s===t.s&&n.p===t.p))
  let lengthErrors=0,dynamics=0
  for(const t of target){
   const n=a.find(x=>x.s===t.s&&x.p===t.p)
   if(!n)continue
   if(n.d!==t.d)lengthErrors++
   if(n.v!==t.v)dynamics++
  }
  const extra=a.length-target.length+missing.length
  score=Math.max(0,Math.round(100*(target.length-missing.length-.4*lengthErrors-.25*dynamics)/Math.max(a.length,target.length)))
  if(missing.length)message='Check step '+(missing[0].s+1)+' for '+(i<3?S.channels[i]:S.pitch(missing[0].p))+'. '+missing.length+' missing or misplaced.'
  else if(extra)message='Remove '+extra+' extra note'+(extra===1?'':'s')+'.'
  else if(lengthErrors||dynamics){
   const n=target.find(t=>!a.some(x=>x.s===t.s&&x.p===t.p&&x.d===t.d&&x.v===t.v))
   message='Step '+(n.s+1)+' needs length '+n.d+' and velocity '+n.v+'. Use Select to edit.'
  }
 }else if(kind==='song'){
  score=Math.round(100*target.filter((v,k)=>project.seq[k]===v).length/Math.max(target.length,project.seq.length))
  const k=target.findIndex((v,k)=>project.seq[k]!==v)
  if(k!==-1)message='Listen again to bar '+(k+1)+'. Try pattern '+letter(target[k])+'.'
  else if(project.seq.length>target.length)message='Remove the extra bars at the end.'
 }else{
  const n=kind==='tempo'?project.bpm:project.tracks[i].fx[param]
  const range=kind==='tempo'?100:S.specs[param][2]-S.specs[param][1]
  score=Math.round(100*Math.max(0,1-Math.abs(n-target)/range))
  if(Math.abs(n-target)>.001)message='Try a '+(n<target?'higher':'lower')+' setting. Compare with the example.'
 }
 if(message)score=Math.min(99,score)
 result={score,message:message||'Matched. '+(run.used?'Try it again without the hint.':'Listen once more to hear the result.'),pass:!message}
 const stats=db.stats[lesson.id]??={attempts:0,assisted:0,best:0}
 stats.attempts++;stats.assisted+=Number(run.used);stats.best=Math.max(stats.best,score);stats.last=score
 run.first??=score
 save();coach();$('feedback').textContent=score+'% · '+result.message
}
function next(){
 if(free||(!isDemo()&&!result?.pass))return
 halt()
 if(position()<stops().length-1)return navigate(position()+1)
 run.scores[run.index]={score:run.first,help:run.used}
 const score=Math.round(run.scores.reduce((a,b)=>a+b.score,0)/run.scores.length)
 const help=run.scores.filter(x=>x.help).length
 if(!item.practice)db.done[item.id]={score,help}
 if(item.review&&!item.tasks)(db.mixes??={})[item.id]=copy(project)
 delete db.runs[item.id]
 const after=item.practice?null:sequence[sequence.findIndex(l=>l.id===item.id)+1]
 if(!item.practice)db.last=after?.id||null
 persist()
 const chapter=chapters[item.j]
 const weak=item.review?plan(item).filter((l,k)=>run.scores[k].help||run.scores[k].score<100):[]
 const redo=item.practice?'practice:'+lesson.id:'lesson:'+item.id
 const body='<p>'+score+'% on first recall checks · '+help+' assisted. All targets matched.</p>'+(weak.length?'<p>Revisit '+weak.map(l=>l.name).join(', ')+'.</p>':'')+'<h3>Make it yours</h3><p>'+chapter.brief+'</p><div class="wrap">'+(after?btn('lesson:'+after.id,'Next →','primary'):'')+btn('free','Free studio')+btn(redo,'Redo')+'</div>'
 const title=item.tasks?'Recall complete':'Lesson complete'
 const listen=item.review&&!item.tasks?btn('listen:'+item.id,'▶ Hear finished song'):''
 home();dialog(title,listen+body)
}
function sources(){
 const links=[
 ['Image-Line · FL Studio workflow','https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/basics_workflow.htm'],
 ['Image-Line · Piano roll','https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/pianoroll.htm'],
 ['Image-Line · Channel Rack','https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/channelrack.htm'],
 ['Image-Line · Parametric EQ 2','https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/plugins/Fruity%20Parametric%20EQ%202.htm'],
 ['Image-Line · Fruity Reeverb 2','https://www.image-line.com/fl-studio-learning/fl-studio-online-manual/html/plugins/Fruity%20Reeverb%202.htm'],
 ['Ableton · Four-chord progressions','https://learningmusic.ableton.com/chords/1-5-6-4.html'],
 ['Ableton · Queen rhythm study','https://learningmusic.ableton.com/make-beats/we-will-rock-you.html'],
 ['Ableton · Daft Punk bass study','https://learningmusic.ableton.com/make-basslines/around-the-world.html'],
 ['Classic FM · Classical music in K-pop','https://www.classicfm.com/discover-music/k-pop-songs-based-on-classical-music/'],
 ['deadmau5 · Structuring songs','https://www.masterclass.com/classes/deadmau5-teaches-electronic-music-production/chapters/structuring-songs'],
 ['Ryan Tedder · Writing and production','https://studio.com/classes/ryan-tedder/art-of-hitmaking'],
 ['Appu Krishnan · K-pop song structure','https://edu.garnishmusicproduction.com/courses/k-pop-hit-songwriting-class/'],
 ['Chris Lord-Alge · Rock mixing workshop','https://mixwiththemasters.com/videos/chris-lord-alge-green-day-various']]
 dialog('Study guide','<p>Rebuild each example, then recall it from memory. Your first recall check is saved. Correct any misses to move on. Hear target and Hint count as help.</p><p>Recall breaks after lessons three and five bring earlier skills back without a demonstration. Star an exercise before or after checking it. Starred exercises from earlier chapters are more likely to appear. Open Starred recall from the course page to practice one directly.</p><p>Middle C is C5. Each bar has 16 steps. In Free studio choose up to eight bars per pattern. Swipe sideways or use the bar arrows to travel. The mixer is a simplified trainer. All instruments and examples are synthesized.</p><h3>Further study · online</h3>'+links.map(([name,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+name+' ↗</a>').join(''))
}
function midi(p){
 const int=(n,count)=>Array.from({length:count},(_,k)=>n>>>((count-k-1)*8)&255)
 const variable=n=>{const a=[n&127];while(n>>=7)a.unshift((n&127)|128);return a}
 const data=[77,84,104,100,0,0,0,6,0,1,0,11,1,224]
 function track(a){a.push(0,255,47,0);data.push(77,84,114,107,...int(a.length,4));for(const v of a)data.push(v)}
 track([0,255,81,3,...int(Math.round(60000000/p.bpm),3)])
 p.tracks.forEach(({name,mute,fx},i)=>{
  const ch=i<3?9:i-3,a=[0,255,3,name.length,...[...name].map(x=>x.charCodeAt(0))],events=[]
  if(i>=3)a.push(0,192+ch,[33,0,81,27,53,89,11][ch])
  if(!mute)p.seq.forEach((idx,k)=>p.patterns[idx][i].forEach(n=>{
   const t=Math.max(0,Math.round((k*16*(p.bars||1)+n.s+fx.swing*(n.s%2)/100)*120+fx.shift*p.bpm*.008))
   const note=i<3?[36,38,42][i]:n.p+fx.tune
   events.push([t,144+ch,note,Math.round(n.v*1.2)],[t+n.d*120,128+ch,note,0])
  }))
  let last=0
  for(const [t,...event] of events.sort((x,y)=>x[0]-y[0]||x[1]-y[1])){a.push(...variable(t-last),...event);last=t}
  track(a)
 })
 return new Blob([new Uint8Array(data)],{type:'audio/midi'})
}
async function download(wav){
 halt();const p=copy(project)
 if(!song&&!item?.review)p.seq=[pattern]
 if(!p.seq.some(idx=>p.patterns[idx].some((a,i)=>a.length&&!p.tracks[i].mute))){dialog('Nothing to export','<p>Add audible notes to the chosen pattern or song.</p>');return}
 dialog('Export','<p>Preparing '+(wav?'audio':'notes')+'…</p>')
 try{
  const url=URL.createObjectURL(wav?await S.bounce(p):midi(p))
  const ext=wav?'wav':'mid'
  dialog('Ready','<a download="Learn-Everything.'+ext+'" href="'+url+'">Save '+ext.toUpperCase()+' ↓</a><p>On iPad you can use Share → Save to Files.</p>')
  setTimeout(()=>URL.revokeObjectURL(url),180000)
 }catch{dialog('Export failed','<p>Try a shorter song or select Pattern mode.</p>')}
}
function arrange(fn){
 if(showing())return
 snapshot();fn();changed()
}
function onAction(cmd){
 const [action,arg,arg2]=cmd.split(':'),i=+arg
 if(action==='close'){halt();return $('popup').close()}
 if(action==='lesson'||action==='free'||action==='practice'){
  if($('popup').open)$('popup').close()
  enter(action==='free'?'free':action==='practice'?'star-'+arg:arg);return
 }
 if(action==='starred')return starredPractice()
 if(action==='savedSongs')return savedSongs()
 if(action==='unstar'&&originals.has(arg)){delete db.stars[arg];persist();home();return starredPractice()}
 if(action==='starRecall'&&item&&run.stage===2){
  const key=lesson.sourceId??lesson.id,starred=!db.stars[key]
  if(starred)db.stars[key]=true
  else delete db.stars[key]
  persist()
  const button=$('coach').querySelector('[data-c="starRecall"]')
  button?.setAttribute('aria-pressed',String(starred))
  if(button)button.textContent=starred?'★ Starred':'☆ Star recall'
  return
 }
 if(action==='sources')return sources()
 if(action==='listen'){
  if(playing)halt()
  else{const mix=db.mixes[arg];loop=false;play(mix,mix.seq);document.querySelectorAll('[data-c="listen:'+arg+'"]').forEach(b=>b.textContent='■ Stop song')}
  return
 }
 if(action==='hearPart'){run.used=true;save();play(answer());return}
 if(action==='hearMix'){play(project,project.seq);return}
 if(action==='pan')return $('surface').pan(i)
 if(action==='exit'){halt();save();home();return}
 if(action==='play')return playing?halt():play()
 if(action==='loop'){loop=!loop;$('loop').className=active(loop);if(playing)play();return}
 if(action==='before'){
  halt();play(exercise.p)
  $('feedback').textContent='Original · '+(exercise.kind==='tempo'?exercise.p.bpm+' BPM':value(exercise.param,exercise.p.tracks[channel].fx[exercise.param]))
  return
 }
 if(action==='stage')return next()
 if(action==='check')return grade()
 if(action==='hint'){
  halt();hint=!hint
  if(hint){run.used=true;save()}
  render();if(hint)play();return
 }
 if(action==='retry'){
  if(item.review)resetPart()
  else run.project=null
  run.result=null;setup();return
 }
 if(action==='earlier'||action==='later')return navigate(position()+(action==='earlier'?-1:1))
 if(action==='mode'){halt();song=!song;save();render();return}
 if(action==='full'){
  if(document.fullscreenElement)document.exitFullscreen()
  else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>dialog('Full screen','<p>Open Learn Everything from your Home Screen for an immersive view.</p>'))
  else dialog('Full screen','<p>In Safari choose Share → Add to Home Screen, then launch Learn Everything there.</p>')
  return
 }
 if(action==='channel'){if(free||channel===i){tab='Roll';switchChannel(i);render()}return}
 if(action==='mute'||action==='solo'){
  if(showing())return
  snapshot()
  if(action==='mute')project.tracks[i].mute=!project.tracks[i].mute
  else{const solo=project.tracks.every((t,k)=>t.mute===(k!==channel));project.tracks.forEach((t,k)=>t.mute=!solo&&k!==channel)}
  changed();return
 }
 if(action==='step'){
  if(!free&&i>=3){
   tab='Roll';render();$('feedback').textContent='Use the piano roll to set pitch and length for this channel.';return
  }
  const line=project.patterns[pattern][i],s=+arg2,index=line.findIndex(n=>n.s===s)
  snapshot()
  if(index>=0)line.splice(index,1)
  else{const n={s,p:i===3?36:60,v:90,d:1};line.push(n);S.preview(project,i,n)}
  changed();return
 }
 if(action==='panel'){panel=arg;surface(true);return}
 if(action==='resetFX'){snapshot();project.tracks[channel].fx=S.project().tracks[channel].fx;changed();return}
 if(action==='key'){S.preview(shown(),channel,{s:0,p:i,d:length,v:velocity});return}
 if(action==='tool'){tool=arg;selected.clear();surface();return}
 if(action==='all'){tool='Select';selected=new Set(notes().map((_,k)=>k));surface();return}
 if(action==='delete'||action==='clear'){
  if(action==='delete'&&!selected.size){$('feedback').textContent='Select notes first, or use Clear to remove the whole row.';return}
  snapshot();project.patterns[pattern][channel]=action==='clear'?[]:notes().filter((_,k)=>!selected.has(k));selected.clear();changed();return
 }
 if(action==='undo'){
  if(undos.length){halt();project=JSON.parse(undos.pop());pattern=Math.min(pattern,project.patterns.length-1);selected.clear();result=null;save();render()}return
 }
 if(action==='audition')return play(shown(),[i])
 if(action==='remove')return arrange(()=>project.seq.splice(i,1))
 if(action==='empty')return arrange(()=>project.seq=[])
 if(action==='add'){
  if((project.seq.length+1)*(project.bars||1)>64){$('feedback').textContent='Song limit · 64 bars';return}
  return arrange(()=>project.seq.push(i))
 }
 if(action==='new'||action==='clone'){
  if(project.patterns.length>=26){$('feedback').textContent='Pattern limit · 26';return}
  snapshot();project.patterns.push(action==='new'?S.blank():copy(project.patterns[pattern]));pattern=project.patterns.length-1;selected.clear();save();render();return
 }
 if(action==='export')return dialog('Export '+(song||item?.review?'song':'pattern '+letter(pattern)),'<p>WAV includes the instruments and mixer. MIDI exports notes, velocity and tempo for editing in FL Studio. Choose your own FL instruments after import.</p><div class="wrap">'+btn('wav','Render WAV')+btn('midi','MIDI file')+'</div>')
 if(action==='wav'||action==='midi')download(action==='wav')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.tab){
  halt();tab=b.dataset.tab;selected.clear()
  if(free){song=tab==='Playlist'||tab==='Mixer'&&song;save()}
  render()
 }
 if(b.dataset.c)onAction(b.dataset.c)
})
document.addEventListener('change',e=>{
 const el=e.target,v=Number(el.value)
 if(el.id==='bars'&&free){
  if(project.seq.length*v>64){
   el.value=project.bars||1
   $('feedback').textContent='Shorten the playlist first. The song limit is 64 bars.'
   return
  }
  if(project.patterns.some(a=>a.some(line=>line.some(n=>n.s+n.d>v*16)))){
   el.value=project.bars||1
   $('feedback').textContent='Move or remove notes past step '+v*16+' in all patterns before shortening.'
   return
  }
  snapshot();project.bars=v;length=Math.min(length,steps());changed();return
 }
 if(el.id==='sections')return navigate(v)
 if(el.id==='pattern'){halt();pattern=v;selected.clear();song=false;save();render()}
 if(el.id==='channel')switchChannel(v)
 if(el.id==='duration'){
  length=v
  if(selected.size){snapshot();const line=notes()
   for(const k of selected){const n=line[k];n.d=Math.min(v,steps()-n.s,...line.filter(t=>t.p===n.p&&t.s>n.s).map(t=>t.s-n.s))}
   changed()
  }
 }
 if(el.id==='tempo'){snapshot();project.bpm=Math.max(50,Math.min(200,Math.round(v)));el.value=project.bpm;changed(false)}
 if(el.id==='velocity'&&selected.size)surface()
 if(el.dataset.fx&&playing)play()
})
document.addEventListener('pointerdown',e=>{
 if(e.target.dataset.fx&&free){undos.push(JSON.stringify(project));if(undos.length>40)undos.shift()}
})
document.addEventListener('input',e=>{
 const el=e.target,v=Number(el.value)
 if(el.id==='velocity'){
  velocity=v;$('vel').textContent=v
  if(selected.size){snapshot();for(const k of selected)notes()[k].v=v;changed(false)}
 }
 if(el.dataset.fx){
  const key=el.dataset.fx,f=project.tracks[channel].fx
  if(result){result=null;coach()}
  f[key]=v;el.nextElementSibling.textContent=value(key,v);plot(f);save()
 }
})
window.addEventListener('pagehide',halt)
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()})
home()
})()
