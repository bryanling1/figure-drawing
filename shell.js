(async()=>{
const label=document.getElementById('offline'),apply=document.getElementById('install')
if(!navigator.serviceWorker){label.textContent='Local session';return}
try{
 const reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
 let applying=false
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(applying)location.reload()})
 function show(){
  apply.hidden=!(reg.active&&reg.waiting)
  if(!apply.hidden)label.textContent='Update ready'
 }
 apply.onclick=()=>{applying=true;reg.waiting?.postMessage('apply')}
 function watch(){reg.installing?.addEventListener('statechange',show)}
 reg.onupdatefound=watch;watch()
 const ready=await navigator.serviceWorker.ready,channel=new MessageChannel()
 channel.port1.onmessage=e=>{label.textContent=e.data?'Ready offline':'Reconnect to finish download';show()}
 ready.active.postMessage('verify',[channel.port2])
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})})
}catch{label.textContent='Offline copy unavailable'}
})()
