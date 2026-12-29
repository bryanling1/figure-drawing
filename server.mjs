import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {assets} from './assets.mjs'
const files={'/':'index.html'}
for(const file of [...assets,'sw.js'])files['/'+file]=file
createServer(async(req,res)=>{
 const file=files[req.url.split('?')[0]]
 if(typeof file!=='string')return res.writeHead(404).end()
 try{
 const data=await readFile(file)
 res.setHeader('Content-Type',{'html':'text/html; charset=utf-8','css':'text/css','js':'text/javascript','mjs':'text/javascript','png':'image/png','webp':'image/webp','webmanifest':'application/manifest+json'}[file.split('.').pop()])
 res.end(data)
 }catch{res.writeHead(500).end()}
}).listen(Number(process.env.PORT||4173),process.env.STUDIO_HOST||'0.0.0.0')
