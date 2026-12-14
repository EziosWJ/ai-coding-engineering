import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname,resolve,sep} from 'node:path'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../dist/',import.meta.url))
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.md':'text/plain; charset=utf-8'}
const port=Number(process.env.PORT||4317)
const host=process.env.HOST||'127.0.0.1'
createServer(async(req,res)=>{
 try{
  let path=decodeURIComponent(new URL(req.url,'http://local').pathname)
  const file=resolve(root,'.'+(path==='/'?'/index.html':path))
  if(!file.startsWith(root)||file.endsWith(sep))throw Error()
  const content=await readFile(file)
  res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-cache'})
  res.end(content)
 }catch{res.writeHead(404);res.end('Not found')}
}).listen(port,host,()=>console.log('AI Coding Skills   http://'+host+':'+port+'/'))
