// Shared signal path for the transport, single-key previews and offline bounces.
window.Sound=(()=>{
const channels=['Kick','Snare','Hat','Bass','Keys','Lead','Guitar','Voice','Pad','Slices']
const hues=['#ffae7a','#ffcf8b','#ebdd80','#9bd9f4','#91e6b5','#dbb2ff','#ff99ae','#92daf2','#a9b7ff','#efaa84']
const waves=['Sine','Triangle','Saw','Square']
const panels={
 Mixer:{level:['Volume',0,100,5,75,'%'],pan:['Pan',-100,100,10,0,'%'],duck:['Kick duck',0,100,10,0,'%'],drive:['Drive',0,100,10,0,'%']},
 Oscillator:{wave:['Wave',0,3,1,1,''],attack:['Attack',0,300,10,0,' ms'],release:['Release',0,800,20,100,' ms'],detune:['Detune',0,40,2,0,' ct'],cutoff:['Cutoff',200,12000,200,10000,' Hz'],res:['Resonance',0,12,1,0,''],sweep:['Filter rise',0,100,10,0,'%']},
 EQ:{hp:['High pass',20,1020,50,20,' Hz'],low:['Low shelf',-12,12,1,0,' dB'],mid:['Mid gain',-12,12,1,0,' dB'],freq:['Mid center',200,6000,100,1200,' Hz'],q:['Bandwidth Q',.5,6,.5,1,''],high:['High shelf',-12,12,1,0,' dB']},
 Compressor:{threshold:['Threshold',-48,0,2,0,' dB'],ratio:['Ratio',1,12,1,4,' : 1'],compA:['Attack',0,100,5,15,' ms'],compR:['Release',20,500,20,160,' ms'],makeup:['Makeup',0,10,1,0,' dB']},
 Space:{wet:['Reverb',0,80,5,0,'%'],decay:['Decay',.2,4,.2,1.2,' s'],pre:['Pre-delay',0,120,10,0,' ms'],echo:['Delay',0,80,5,0,'%'],time:['Delay steps',1,8,1,3,''],feedback:['Feedback',0,80,5,25,'%']},
 Groove:{swing:['Swing',0,60,5,0,'%'],shift:['Shift',-40,40,5,0,' ms'],tune:['Pitch',-12,12,1,0,' st']},
 Sampler:{slice:['Start slice',1,4,1,1,''],reverse:['Reverse',0,1,1,0,''],stretch:['Length',50,200,10,100,'%']}
}
const specs=Object.assign({},...Object.values(panels))
const panel=k=>Object.keys(panels).find(p=>k in panels[p])
function defaults(i){
 const f=Object.fromEntries(Object.entries(specs).map(([k,v])=>[k,v[4]]))
 f.wave=[0,0,0,1,1,2,2,2,2,1][i]
 if(i===8)Object.assign(f,{attack:120,release:480,cutoff:2000,detune:8})
 if(i===3)f.cutoff=1000
 if(i===5)f.cutoff=3200
 return f
}
const blank=()=>channels.map(()=>[])
const project=()=>({bpm:112,tracks:channels.map((name,i)=>({name,fx:defaults(i),mute:false})),patterns:Array.from({length:4},blank),seq:[0,1,2,3]})
const hz=n=>440*2**((n-69)/12)
const pitch=n=>['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'][n%12]+Math.floor(n/12)
const cache=new WeakMap()
function buffer(c,key,seconds,fn){
 if(!cache.has(c))cache.set(c,new Map())
 const bank=cache.get(c)
 if(!bank.has(key)){
  const b=c.createBuffer(1,Math.round(c.sampleRate*seconds),c.sampleRate),a=b.getChannelData(0)
  let seed=27
  for(let i=0;i<a.length;i++)a[i]=fn(i/c.sampleRate,(seed=seed*16807%2147483647)/1073741824-1)
  bank.set(key,b)
 }
 return bank.get(key)
}
function gain(c,value,out){
 const g=c.createGain();g.gain.value=value;g.connect(out);return g
}
function filter(c,type,f,q,db,out){
 const b=c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;b.gain.value=db;b.connect(out);return b
}
function voice(c,out,i,n,f,t,step,sources){
 const drum=i<3,seconds=n.d*step
 const attack=drum?.002:.004+f.attack/1000
 const duration=drum?[.22,.16,.045+seconds*.12][i]:seconds
 const release=drum?.025:.01+f.release/1000
 const volume=[.64,.31,.18,.29,.18,.13,.12,.105,.08,.35][i]*n.v/100
 const end=t+duration+release
 const env=gain(c,0,out),peak=t+Math.min(attack,duration*.9)
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(volume,peak)
 env.gain.exponentialRampToValueAtTime(volume*(drum?.015:[4,6].includes(i)?.18:.82),t+duration)
 env.gain.exponentialRampToValueAtTime(.0001,end)
 function start(src,dest=env,offset=0){
  src.connect(dest);src.start(t,offset);src.stop(end+.02);sources.add(src)
  src.onended=()=>sources.delete(src)
 }
 const freq=hz(n.p+f.tune),tune=2**(f.tune/12)
 if(i===1||i===2){
  const src=c.createBufferSource()
  src.buffer=buffer(c,'noise',1,(_,v)=>v);src.loop=true
  start(src,filter(c,'highpass',(i===1?950:6500)*tune,.4,0,env))
  if(i===2)return
 }
 if(i===9){
  // Four generated, decaying plucks. No commercial audio or network fetch.
  const src=c.createBufferSource()
  let b=buffer(c,'pluck',2,(x)=>{const u=x%.5,a=hz([60,67,63,70][Math.floor(x*2)])*u*2*Math.PI
   return Math.exp(-u*7)*(.7*Math.sin(a)+.25*Math.sin(a*2)+.15*Math.sin(a*4))})
  if(f.reverse){const original=b.getChannelData(0);b=buffer(c,'reverse',2,x=>original[original.length-1-Math.round(x*c.sampleRate)])}
  src.buffer=b;src.playbackRate.value=2**((n.p-60+f.tune)/12)*100/f.stretch
  start(src,env,(f.reverse?4-f.slice:f.slice-1)*.5);return
 }
 let dest=env
 if(i===7){
  dest=gain(c,.5,env)
  for(const center of [730,1090,2440])dest.connect(filter(c,'bandpass',center,6,0,gain(c,2,env)))
 }
 function tone(mult,amount,cents){
  const osc=c.createOscillator()
  osc.type=drum?'sine':['sine','triangle','sawtooth','square'][f.wave]
  osc.frequency.value=i===0?150*tune:i===1?186*tune:freq*mult
  if(!i){osc.frequency.setValueAtTime(155*tune,t);osc.frequency.exponentialRampToValueAtTime(47*tune,t+.075)}
  osc.detune.value=cents;start(osc,gain(c,amount,dest))
 }
 tone(1,i===1?.48:1,0)
 if(!drum&&f.detune)tone(1,.62,f.detune)
 if(i===4)tone(2,.18,1)
 if(i===6)tone(2,.32,4)
}
function bus(c,out,f,step){
 const final=gain(c,f.level/100*10**(f.makeup/20),out)
 const pan=c.createStereoPanner();pan.pan.value=f.pan/100;pan.connect(final)
 const duck=gain(c,1,pan)
 const comp=c.createDynamicsCompressor()
 Object.assign(comp.threshold,{value:f.threshold});comp.ratio.value=f.ratio;comp.knee.value=0;comp.attack.value=f.compA/1000;comp.release.value=f.compR/1000
 comp.connect(duck)
 if(f.wet){
  const reverb=c.createConvolver(),delay=c.createDelay()
  delay.delayTime.value=f.pre/1000
  reverb.buffer=buffer(c,'room'+f.decay,f.decay,(x,r)=>r*(1-x/f.decay)**3)
  comp.connect(delay);delay.connect(reverb);reverb.connect(gain(c,f.wet/68,duck))
 }
 if(f.echo){
  const delay=c.createDelay(4);delay.delayTime.value=step*f.time
  comp.connect(delay);delay.connect(gain(c,f.feedback/100,delay));delay.connect(gain(c,f.echo/100,duck))
 }
 let node=comp
 if(f.drive){
  const s=c.createWaveShaper()
  s.curve=Float32Array.from({length:1025},(_,j)=>Math.tanh((j/512-1)*(1+f.drive/9)))
  s.connect(node);node=s
 }
 const high=filter(c,'highshelf',4800,.7,f.high,node)
 const mid=filter(c,'peaking',f.freq,f.q,f.mid,high)
 const low=filter(c,'lowshelf',210,.7,f.low,mid)
 const cut=filter(c,'lowpass',f.cutoff,f.res,0,filter(c,'highpass',f.hp,.7,0,low))
 return {cut,duck}
}
function engine(c,p){
 const output=gain(c,.58,c.destination),limiter=c.createDynamicsCompressor()
 limiter.threshold.value=-4;limiter.knee.value=1;limiter.ratio.value=15;limiter.attack.value=.003;limiter.release.value=.1;limiter.connect(output)
 const step=15/p.bpm,sources=new Set(),buses=[]
 function bar(index,time){
  const pattern=p.patterns[index]
  pattern.forEach((notes,i)=>{
   const {fx:f,mute}=p.tracks[i]
   if(mute||!notes.length)return
   const {cut,duck}=buses[i]??=bus(c,limiter,f,step)
   if(f.sweep){
    cut.frequency.setValueAtTime(f.cutoff,time)
    cut.frequency.exponentialRampToValueAtTime(Math.min(18000,f.cutoff*2**(f.sweep/25)),time+step*(16*(p.bars||1)-.1))
   }
   if(f.duck&&!p.tracks[0].mute)for(const k of pattern[0].slice().sort((a,b)=>a.s-b.s)){
    const at=time+k.s*step
    duck.gain.setValueAtTime(1-f.duck/105,at);duck.gain.setTargetAtTime(1,at+.012,step*.68)
   }
   for(const n of notes)voice(c,cut,i,n,f,Math.max(c.currentTime,time+(n.s+(n.s%2)*f.swing/100)*step+f.shift/1000),step,sources)
  })
 }
 return {bar,step,stop(){output.gain.setTargetAtTime(0,c.currentTime,.005);for(const s of sources)try{s.stop(c.currentTime+.04)}catch{};setTimeout(()=>output.disconnect(),80)}}
}
let ctx,run,tail
function unlock(){
 ctx??=new (window.AudioContext||window.webkitAudioContext)()
 if(ctx.state!=='running')ctx.resume()
 return ctx
}
function stop(){
 if(tail){clearTimeout(tail.timeout);tail.engine.stop();tail=null}
 if(run){cancelAnimationFrame(run.frame);run.engine.stop();run=null}
}
function play(p,seq,loop,onTick,onEnd){
 stop()
 const c=unlock(),e=engine(c,p),start=c.currentTime+.08,bar=e.step*16*(p.bars||1)
 run={engine:e};let next=0
 function frame(){
  const now=c.currentTime-start
  while(next*bar<now+.22&&(loop||next<seq.length)){
   e.bar(seq[next%seq.length],start+next*bar);next++
  }
  if(now>=bar*seq.length&&!loop){run=null;tail={engine:e,timeout:setTimeout(()=>{e.stop();tail=null},4000)};onEnd();return}
  if(now>=0)onTick(Math.floor(now/bar)%seq.length,now%bar/e.step)
  run.frame=requestAnimationFrame(frame)
 }
 frame()
}
function preview(p,i,n){
 if(run)return
 const c=unlock(),e=engine(c,p),tmp=p.patterns.length,a=blank()
 a[i]=[{...n,s:0,d:Math.min(n.d,2)}];p.patterns.push(a);e.bar(tmp,c.currentTime+.01);p.patterns.pop()
 setTimeout(e.stop,1000)
}
async function bounce(p){
 const rate=44100,frames=Math.ceil((p.seq.length*240*(p.bars||1)/p.bpm+4)*rate)
 const c=new OfflineAudioContext(2,frames,rate),e=engine(c,p)
 p.seq.forEach((n,i)=>e.bar(n,i*240*(p.bars||1)/p.bpm))
 const rendered=await c.startRendering(),buf=new ArrayBuffer(44+frames*4),v=new DataView(buf)
 const str=(i,s)=>[...s].forEach((a,k)=>v.setUint8(i+k,a.charCodeAt(0)))
 str(0,'RIFF');v.setUint32(4,36+frames*4,true);str(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true)
 v.setUint32(24,rate,true);v.setUint32(28,rate*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,frames*4,true)
 for(let k=0;k<2;k++){
  const a=rendered.getChannelData(k)
  for(let j=0;j<frames;j++)v.setInt16(44+j*4,Math.max(-1,Math.min(1,a[j]))*32767,true)
 }
 return new Blob([buf],{type:'audio/wav'})
}
return {channels,hues,waves,panels,specs,panel,project,blank,pitch,play,stop,preview,bounce}
})()
