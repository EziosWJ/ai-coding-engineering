import {writeFileSync as write} from 'node:fs'
import {pages} from '../data/course.mjs'

const matt='https://github.com/mattpocock/skills/tree/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf'
const lauren='https://github.com/cursor/plugins/tree/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack'
const sources={overview:matt,spec:'https://agentskills.io/specification',platform:'https://github.com/vercel-labs/skills'}
for(const p of pages){
 const key=p.source
 const repo=['domain-modeling','grill-with-docs','implement','tdd','diagnosing-bugs','code-review','improve-codebase-architecture'].includes(key)?matt+'/skills/engineering':lauren+'/skills'
 sources[key]??=repo.replace('/tree/','/blob/')+'/'+key+'/SKILL.md'
}
const config=`theme: default
title: AI 辅助软件工程
titleTemplate: '%s'
author: Engineering Workshop
favicon: /mark.svg
routerMode: hash
presenter: true
download: false
drawings:
  enabled: false
fonts:
  provider: none
  local: sans,mono
  sans: sans-serif
  mono: monospace
canvasWidth: 1120
aspectRatio: 16/9
colorSchema: light
transition: none
selectable: true
record: false
wakeLock: false
lang: zh-CN
exportFilename: ai-coding-engineering
defaults:
  layout: none
`
let script='# 讲师手册 · AI 辅助软件工程\n\n共 27 页，40 分钟。所有运行数据均为教学模拟。方向键推进或回退。每页按出场顺序读对应提示，简讲时只保留最后一句结论。\n'
const slides=pages.map((p,i)=>{
 const next=pages[i+1]
 const name=p.title.replace('\n','')
 const duration=Math.floor(p.seconds/60)+':'+String(p.seconds%60).padStart(2,'0')
 const notes=[`**${p.chapter} · ${duration}**　目标 / 简讲　${p.point}`,
 ...p.beats.map(([label,,note],j)=>(j?'[click] ':'')+'**'+(j?'推进 '+j:'入场')+'　'+label+'**　'+note),
 next?'过渡　接下来，'+next.title.replace('\n',''):'标准课结束，按 H 查看资料。',
 `[依据 · ${p.source}](${sources[p.source]})`].join('\n\n')
 script+='\n## '+p.n+'　'+name+'\n\n'+notes.replaceAll('[click] ','')+'\n'
 return '---\n'+(i?'title: '+JSON.stringify(name)+'\n':config)+'clicks: '+(p.beats.length-1)+'\n---\n\n<Lecture :num="'+p.n+'" :step="$clicks" />\n\n<!--\n'+notes+'\n-->\n'
})
write('slides.md',slides.join('\n'))
write('handbooks/讲师手册.md',script)
write('references/来源清单.md','# 资料基线 · 2026-12-14\n\n[Matt Pocock]('+matt+') · [Lauren Tan，pstack 0.15.51]('+lauren+')\n\n'+Object.entries(sources).map(([k,u])=>'- ['+k+']('+u+') · '+pages.filter(p=>p.source===k).map(p=>p.n).join('、')+' 页').join('\n')+`\n
## 补充一手资料

- [第 20 页 · 对抗式审查](${lauren}/skills/interrogate) · [第 25 页 · 规格](${matt}/skills/engineering/to-spec) · [任务](${matt}/skills/engineering/to-tickets)
- [Matt 安装](${matt}) · [pstack 安装](${lauren}) · [TDD 规则](${matt}/skills/engineering/tdd)

- [第 7 页 · AWS Architecture Blog · Exponential Backoff and Jitter](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/) — 解释重试成簇及随机化的影响。课件中的三个设备与时间点是自拟示意。

- [原版复述技能](${lauren.replace('/tree/','/blob/')}/skills/in-your-own-words/SKILL.md)
- [grill-me 组合入口](${matt}/skills/productivity/grill-me)
- [grilling 访谈流程](${matt}/skills/productivity/grilling)
- [Matt 的使用讲解](https://www.aihero.dev/grill-with-docs) · [作者视频目录](https://www.aihero.dev/videos)
- [pstack 原版指南](${lauren}/docs/guide) · [Claude Code 适配说明](${lauren}/docs/harness/claude-code.md)
- [Claude Code](https://code.claude.com/docs/en/skills) · [OpenCode](https://opencode.ai/docs/skills/) · [npx 工具支持](https://skills.sh/agent) · [Codex](https://developers.openai.com/codex/skills/)
- [Slidev 演示](https://sli.dev/guide/ui) · [步骤](https://sli.dev/guide/animations) · [构建](https://sli.dev/guide/hosting)
- 作者访谈 [Lauren Tan](https://www.youtube.com/watch?v=MN9dGgmLyso) 及公开文章 [The Complete Guide to pstack](https://x.com/poteto/status/2094457600259842065)、[Loops You Can Trust](https://x.com/poteto/status/2069824386283319343) 仅作延伸阅读，未核对全文或逐字稿，不用于支持具体流程。

平台文档为当日在线版本。课堂的流程组合、设备案例、终端与指标由课程设计，均非作者原话或运行记录。\n`)
function durationLabel(t){return Math.floor(t/60)+' 分 '+String(t%60).padStart(2,'0')+' 秒'}
write('specifications/Curriculum.md',`# 课程规格 · AI 辅助软件工程

适用于已经使用 AI 编程工具的研发人员。讲师演示，无现场实操。单线 40 分钟。目标是让学员按任务选择方法、独立安装和调用技能、用可复验的证据检查结果并沉淀团队约束。

## 教学结构

- 深讲 grill-with-docs、tdd、diagnosing-bugs、create-verification-skill、correct。
- 串讲 reframe、how、architect、code-review、improve-codebase-architecture。
- 轻量技巧 in-your-own-words。用意图复述暴露“别影响其他设备”的歧义，串联认知、设计、反馈、验收与治理。
- 每项技能以工作中的差异、调用实例和可检查的产出为主。示例及速查表与逐页讲稿配套。模拟需求只覆盖网络故障期间已接收样本的保留，不承诺历史补采或进程崩溃后的恢复。

## 时间预算

`+[...new Set(pages.map(p=>p.chapter))].map(c=>'- '+c+' · '+durationLabel(pages.filter(p=>p.chapter===c).reduce((t,p)=>t+p.seconds,0))).join('\n')+`

## 逐页教学目标

|页|主题|秒|简讲要点|
|---|---|---|---|
`+pages.map(p=>'|'+p.n+'|'+p.title.replace('\n','')+'|'+p.seconds+'|'+p.point+'|').join('\n')+`

## 课后自检

1. 哪些业务承诺必须先问清？举出一条仓库能回答的事实和一项必须由人决定的取舍。
2. 只有两条重复写入记录时，哪项观测可以区分“重复采集”和“重试入库”？
3. 从自己的项目选一个反复提醒 Agent 的问题，写出一种自动化约束和一个应当失败的反例。

能给出适用技能、操作输入、可观察输出和证据缺口，即达到本课目标。\n`)
