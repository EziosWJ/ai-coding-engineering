import {chromium} from 'playwright'
import {pages} from '../data/course.mjs'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {mkdtemp} from 'node:fs/promises'
import {tmpdir} from 'node:os'
const dir=await mkdtemp(tmpdir()+'/deck-')
console.log(dir)
const server=spawn(process.execPath,['scripts/serve.mjs'],{env:{...process.env,HOST:'127.0.0.1',PORT:'14317'},stdio:['ignore','pipe','inherit']})
const base='http://127.0.0.1:14317/'
const errors=[]
assert.equal(pages.length,27)
assert.equal(pages.reduce((t,p)=>t+p.seconds,0),2400)

let browser
try {
 await once(server.stdout,'data')
 browser=await chromium.launch({executablePath:process.env.CHROME})
 const ctx=await browser.newContext({reducedMotion:'reduce'})
 await ctx.route('**/*',route=>{
  const url=route.request().url()
  if(url.startsWith(base))return route.continue()
  errors.push(url);return route.abort()
 })
 ctx.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
 ctx.on('page',page=>page.on('pageerror',e=>errors.push(String(e))))
 const pg=await ctx.newPage()
 pg.setDefaultTimeout(4000)
 const see=(n,i)=>pg.locator('.lecture[data-page="'+n+'"][data-step="'+i+'"]:visible').first().waitFor()
 await pg.goto(base)
 await see(1,0)
 await pg.keyboard.press('ArrowRight')
 await see(2,0)
 await pg.keyboard.press('ArrowRight')
 await see(2,1)
 await pg.keyboard.press('ArrowLeft')
 await see(2,0)
 await pg.keyboard.press('f')
 await pg.waitForFunction(()=>!!document.fullscreenElement)
 await pg.evaluate(()=>document.exitFullscreen())
 for(const [width,height] of [[1280,720],[1920,1080]]){
  await pg.setViewportSize({width,height})
  for(const p of pages){
   if(p.n%12===1)await pg.goto(base+'?batch='+width+'-'+p.n+'#/'+p.n)
   for(let step=0;step<p.beats.length;step++){
    await pg.evaluate(hash=>location.hash=hash,'#/'+p.n+'?clicks='+step)
    await see(p.n,step);await pg.waitForTimeout(35)
    const overflow=await pg.locator('.lecture[data-page="'+p.n+'"]:visible').first().evaluate(async el=>{
     await document.fonts.ready
     const scene=el.querySelector('.scene')
     const page=Number(el.dataset.page)
     if(el.querySelector('.counter').innerText.trim()!==String(page).padStart(2,'0')+' / 27')return ['counter']
     if(Math.abs(el.querySelector('.meter i').offsetWidth/el.querySelector('.meter').offsetWidth-page/27)>.01)return ['progress']
     if(!scene)return el.querySelector('.hero,.finale')?[]:['empty']
     if(!scene.innerText.trim()||!scene.children.length)return ['empty scene']
     const {left,right,top,bottom}=scene.getBoundingClientRect()
     return [...scene.children].filter(x=>{
      const b=x.getBoundingClientRect()
      return b.left<left-4||b.right>right+4||b.top<top-17||b.bottom>bottom+10||x.scrollWidth>x.clientWidth+5
     }).map(x=>[x.className.baseVal??x.className,x.offsetHeight,x.scrollWidth,x.clientWidth])
    })
    if(overflow.length)errors.push([p.n,step,width,overflow])
    if(width===1280&&step===p.beats.length-1)await pg.screenshot({path:dir+'/'+p.n+'.png'})
   }
  }
  console.log(width,'passed through all steps',JSON.stringify(errors).slice(0,1200))
 }
 await see(27,0)
 await pg.getByRole('button',{name:'工作流 ↗'}).click()
 await see(25,0)
 await pg.waitForTimeout(300);await pg.keyboard.press('ArrowRight');await see(25,1)
 await pg.reload();await see(25,1)
 await pg.keyboard.press('r');await see(25,0)
 const win=ctx.waitForEvent('page',{timeout:4500})
 await pg.keyboard.press('p')
 const pr=await win
 await pr.getByText(/标出按需选择/).first().waitFor({timeout:5000})
 await pr.waitForTimeout(300);await pr.keyboard.press('ArrowRight');await see(25,1)
 await pr.close()
 console.log('presenter synced')
 await pg.goto(base+'#/13?clicks=2')
 await see(13,2)
 const link=pg.locator('.lecture:visible .skillname')
 assert.equal(await link.getAttribute('href'),'./guide.html#1/tdd')
 await pg.goto(base+'guide.html#1/tdd')
 await pg.getByRole('heading',{name:'tdd · Matt',exact:true}).waitFor()
 assert.ok(await pg.getByRole('heading',{name:'tdd · Matt',exact:true}).evaluate(el=>Math.abs(el.getBoundingClientRect().top)<3))
 await pg.goto(base+'guide.html')
 assert.ok((await pg.locator('body').textContent()).includes('in-your-own-words'))
 await pg.getByRole('link',{name:'调用示例'}).click()
 await pg.locator("section:visible pre button").first().waitFor()
 assert.equal(await pg.locator('section:visible pre button').count(),11)
 await pg.getByRole('link',{name:'逐页跳转'}).click()
 await pg.locator('section:visible a[href="./#/1"]').click()
 await see(1,0)
 await pg.locator('.lecture:visible .forward').click()
 await see(2,0)
 await pg.keyboard.press('ArrowRight')
 await see(2,1)
 assert.deepEqual(errors,[])
}finally{server.kill();await browser?.close()}
