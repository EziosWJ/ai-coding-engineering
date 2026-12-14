import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {marked} from 'marked'
import {prompts} from '../data/prompts.mjs'
import {pages} from '../data/course.mjs'
const quick=`# 任务速查

先确定下一步要消除哪一项不确定性。全套流程无需逐项执行。原作者的同名技能需要通过来源区分。

| 遇到的问题 | 选择 | 期望产出 |
| --- | --- | --- |
`+prompts.map(([a,k,q,r])=>'|'+q+'|'+a+' · `'+k+'`|'+r+'|').join('\n')+`

## 三条常用路径

- 新功能。先复述意图，词汇不清时 reframe，关键决策交给 grill-with-docs。带上术语和验收条件，用 how 定位入口、architect 比较方案、tdd 逐个验证行为。
- 故障。diagnosing-bugs 建立最小复现。把可重复反例交给 tdd，回放原故障，再用 code-review 对照工单核查改动。
- 交付。已有验证技能就直接运行。缺少控制和观测入口时再用 create-verification-skill。重复问题交给 correct，跨模块耦合交给 improve-codebase-architecture 先调查。

## 谁来负责

人决定业务承诺、风险、外部操作和是否交付。Agent 调查代码、比较方案、实施已授权的改动、执行检查。仓库约束和 CI 负责可执行的质量门槛。模型声称“已完成”时，请它展示输入、实际结果、期望结果以及未覆盖项。
`
const examples=`# 可复制的调用示例

先通过菜单选定对应作者的技能，再粘贴任务正文。这样也适用于命名空间有差异的插件。只粘贴正文不会保证技能已加载。涉及写入、提交和工具调用的任务请在合适的练习环境执行。\n\n`+prompts.map(([a,k,q,r,text])=>'## '+k+' · '+a+'\n\n'+q+'。期望'+r+'。\n\n```text\n'+text+'\n```').join('\n\n')
write('handbooks/速查手册.md',quick)
write('handbooks/调用示例.md',examples)
const items=['速查手册','调用示例','安装与使用','讲师手册','来源清单']
const render=i=>marked.parse(read((i===4?'references/':'handbooks/')+items[i]+'.md','utf8'))
const index=pages.map(p=>'<a href="./#/'+p.n+'">'+String(p.n).padStart(2,'0')+'　'+p.title+'</a>').join('')
write('public/guide.html',`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AI Coding Skills · 课程资料</title>
<style>body{margin:0;background:#f8fafc;color:#132036;font:17px/1.8 system-ui,sans-serif}header,main{max-width:940px;margin:auto;padding:22px}header{border-bottom:1px solid #cad4e1}a{color:#2255d6;text-decoration:none}nav{display:flex;gap:16px;flex-wrap:wrap;margin-top:22px}nav a{color:#41506a}nav a.active{color:#1648e4;box-shadow:0 2px #1648e4}h1,h2{line-height:1.35;overflow-wrap:anywhere}h2{margin-top:2em;font-size:23px}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #cad4e1;padding:10px;text-align:left;overflow-wrap:anywhere}pre{padding:19px 80px 19px 20px;background:#101929;color:#eff6ff;white-space:pre-wrap;position:relative;overflow-wrap:anywhere}button{position:absolute;top:10px;right:10px;border:1px solid #6e91fe;background:none;color:#eef;padding:5px 9px;cursor:pointer}code{font-size:.92em}main{padding-bottom:120px}section:last-child a{display:block;padding:6px 0}a:hover{text-decoration:underline}@media(max-width:600px){body{font-size:15px}td,th{padding:5px}pre{padding:55px 15px 16px}}@media print{header,button{display:none}}</style>
<header><a href="./#/1">← 返回课件</a>　　 <b>AI Coding Skills</b><nav>${[...items,'逐页跳转'].map((n,i)=>'<a href="#'+i+'">'+n+'</a>').join('')}</nav></header>
<main>${items.map((_,i)=>'<section hidden>'+render(i)+'</section>').join('')}<section hidden><h1>逐页跳转</h1>${index}</section></main>
<script>
const all=s=>[...document.querySelectorAll(s)]
function show(){const [id,skill]=location.hash.slice(1).split('/');const n=/^[0-5]$/.test(id)?Number(id):0;all('section').forEach((el,i)=>el.hidden=i!==n);all('nav a').forEach((el,i)=>el.classList.toggle('active',i===n));scrollTo(0,0);if(n===1&&skill){const target=all('section')[1].querySelectorAll('h2');[...target].find(el=>el.textContent.split(' · ')[0]===skill)?.scrollIntoView()}}
onhashchange=show;show()
for(const pre of all('pre')){
 const btn=document.createElement('button');btn.textContent='复制'
 btn.onclick=async()=>{const code=pre.querySelector('code');try{await navigator.clipboard.writeText(code.textContent.trim());btn.textContent='已复制'}catch{const r=document.createRange();r.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(r);btn.textContent='请复制'}setTimeout(()=>btn.textContent='复制',1800)}
 pre.append(btn)
}</script></html>`)
