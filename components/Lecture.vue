<script setup lang="ts">
import {computed} from 'vue'
import {useNav} from '@slidev/client'
import {prompts} from '../data/prompts.mjs'
import {pages} from '../data/course.mjs'
import UsefulSkill from './UsefulSkill.vue'
import ReframeDemo from './ReframeDemo.vue'
import GettingStarted from './GettingStarted.vue'
import Ownership from './Ownership.vue'
import StackArt from './StackArt.vue'
const props=defineProps<{num:number;step:number}>()
const nav=useNav()
const p=pages[props.num-1]
const k=p.kind
const beats=p.beats as string[][]
const s=computed(()=>Math.max(0,Math.min(Number(props.step)||0,beats.length-1)))
const beat=computed(()=>beats[s.value])
const dark=['chat','evidence','receipt','guard','verify','end','brief'].includes(k)
const skill=prompts.some(([,name])=>name===p.source)
const pad=(x:number)=>String(x).padStart(2,'0')
function releasePointerFocus(e:MouseEvent){
 if(e.detail>0)(e.target as Element).closest<HTMLElement>('button,a')?.blur()
}
function full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}
function notes(){window.open(location.href.replace(/#\/(?:presenter\/)?\d+/,'#/presenter/'+props.num),'lecture-presenter')}
const logs=[
 '基线　A 在线　B 在线\n待写样本　#42',
 '设备 A　断开 → 恢复\n观察窗口　3 个采集周期',
 'A 活跃任务　1 个　 ✓\nB 采集序号　7 8 9　✓\n样本 #42　 0 次写入 ✕',
 'A 活跃任务　1 个　 ✓\nB 采集序号　7 8 9　✓\n样本 #42　 1 次写入 ✓'
]
</script>
<template>
<article class="lecture" @click.capture="releasePointerFocus" :class="[k, {night:dark}]" :data-page="num" :data-step="s">
 <header>
  <div class="signature"><img src="/mark.svg" alt="">AI Coding Skills</div>
  <span v-if="num===1" class="edition">开发者技术分享</span>
  <span v-else class="edition">{{pad(p.ch+1)}}　{{p.chapter}}</span>
 </header>
 <template v-if="k==='cover'">
  <div class="hero"><h1>AI 辅助<br>软件工程</h1><div>{{beat[0]}}</div></div>
  <StackArt class="art"/>
 </template>
 <template v-else-if="k==='end'">
  <div class="finale"><h1>{{p.title}}</h1><div>{{beat[1]}}</div>
  <div class="endlinks"><button @click="nav.go(pages.length-2)">工作流 ↗</button><a href="./guide.html" target="_blank">课后手册 ↗</a></div></div>
 </template>
 <template v-else>
  <h2>{{p.title}}</h2>
  <section class="scene">
   <template v-if="['chat','file','index','install'].includes(k)">
    <div class="rows">
     <template v-for="([label,body],i) in beats" :key="i">
      <div v-if="i<=s" class="row enter" :class="{focus:i===s,human:label.includes('开发者')}">
       <b><svg v-if="k==='chat'" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2"><path v-if="label.includes('开发者')" d="M7 8l8 8-8 8M17 24h9"/><path v-else d="M16 2L30 10 16 18 2 10Z M2 16L16 24 30 16M2 22L16 30 30 22"/></svg>{{label}}</b><div>{{body}}</div>
      </div>
     </template>
    </div>
   </template>
   <GettingStarted v-else-if="['terminal','invoke'].includes(k)" :kind="k" :step="s" :beats="beats"/>
   <Ownership v-else-if="k==='trace'||k==='design'" :design="k==='design'" :step="s" :beats="beats"/>
   <ReframeDemo v-else-if="k==='terms'" :step="s" :beats="beats"/>
   <template v-else-if="k==='verify'">
    <div class="rail"><div v-for="(a,i) in beats" :key="i" :class="{lit:i===s,done:i<s}"><em>{{i<s?'✓':pad(i+1)}}</em>{{a[0]}}</div></div>
    <div :key="s" class="explain"><strong>{{beat[1]}}</strong>
     <div class="log"><div v-for="line in logs[s].split('\n')" :key="line" :class="{fail:line.endsWith('✕'),pass:line.endsWith('✓')}">{{line}}</div></div>
    </div>
   </template>
   <UsefulSkill v-else :kind="k" :source="p.source" :step="s" :beats="beats"/>
  </section>
  <aside>
   <a v-if="skill" class="skillname" :href="'./guide.html#1/'+p.source" target="_blank" title="查看并复制调用示例">{{p.source}} ↗</a>
   <a v-else-if="['terminal','invoke'].includes(k)" href="./guide.html#2" target="_blank">安装指南 ↗</a>
   <span v-if="['trace','design','chat','verify','history','meaning','regression','duplicate','missing','bypass','invoke','receipt','evidence','terminal','review','guard','custom'].includes(k)">教学模拟</span>
   <span v-if="k==='terms'">教学模拟 · 术语节选</span>
   <div class="ticks"><button v-for="(_,i) in beats" :key="i" :aria-label="'步骤 '+(i+1)" :class="{on:i<=s}" @click="nav.go(num,i)"></button></div>
  </aside>
 </template>
 <footer>
  <div class="counter"><b>{{pad(num)}}</b> / {{pages.length}}</div>
  <div class="meter"><i :style="{width:((num/pages.length)*100)+'%'}"/></div>
  <nav>
   <a title="资料与手册 (H)" href="./guide.html" target="_blank"><svg viewBox="0 0 24 24"><path d="M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20"/></svg></a>
   <button title="讲师视图 (P)" @click="notes"><svg viewBox="0 0 24 24"><path d="M2 4H22M4 4V16H20V4M12 16V21M8 21H16M8 12L11 9 14 11 17 8"/></svg></button>
   <button title="全屏 (F)" @click="full"><svg viewBox="0 0 24 24"><path d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15"/></svg></button>
   <button title="上一步 (←)" :disabled="num===1" @click="nav.prev()"><svg viewBox="0 0 24 24"><path d="M20 12H4L11 5M4 12L11 19"/></svg></button>
   <button class="forward" :disabled="num===pages.length" title="下一步 (→)" @click="nav.next()"><svg viewBox="0 0 24 24"><path d="M4 12H20L13 5M20 12L13 19"/></svg></button>
  </nav>
 </footer>
</article>
</template>
