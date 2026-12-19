const scope=self.registration.scope
const prefix='figure-drawing:'+scope+':'
const version=prefix+release
const urls=assets.map(file=>new URL(file,scope).href)
async function download(){
 const cache=await caches.open(version)
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))
}
self.addEventListener('install',event=>event.waitUntil(download()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
})()))
self.addEventListener('message',event=>{
 if(event.data==='apply')event.waitUntil(self.skipWaiting())
 if(event.data==='verify')event.waitUntil((async()=>{
  try{
   const cache=await caches.open(version)
   const keys=new Set((await cache.keys()).map(r=>r.url))
   if(!urls.every(url=>keys.has(url)))await download()
   event.ports[0].postMessage(true)
  }catch{event.ports[0].postMessage(false)}
 })())
})
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=new URL(event.request.url)
 url.search=''
 const key=url.href===scope?urls[0]:url.href
 if(!urls.includes(key))return
 event.respondWith(caches.open(version).then(cache=>cache.match(key)).then(hit=>hit||fetch(event.request)))
})
