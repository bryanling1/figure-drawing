import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const files={'/':'index.html'}
for(const file of ['index.html','app.js','style.css','pose.png','icons.js','sw.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'])files['/'+file]=file
createServer(async(req,res)=>{
 const file=files[req.url.split('?')[0]]
 if(typeof file!=='string')return res.writeHead(404).end()
 try{
 const data=await readFile(file)
 res.setHeader('Content-Type',{'html':'text/html; charset=utf-8','css':'text/css','js':'text/javascript','png':'image/png','webmanifest':'application/manifest+json'}[file.split('.').pop()])
 res.end(data)
 }catch{res.writeHead(500).end()}
}).listen(4173,'0.0.0.0')
