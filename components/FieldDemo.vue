<script setup lang="ts">
import {computed} from 'vue'
const p=defineProps<{kind:string;step:number;beats:string[][]}>()
const diagrams=computed(()=>{
 const s=p.step
 return [
 ['设备 A','恢复连接','活跃任务','1 个 ✓'],
 ['样本 #42','等待写入','数据库',s>=2?'0 条 · 漏写':'未检查'],
 ['设备 B','持续采集','采集序号',s>=2?'7 → 8 → 9 ✓':'未检查']]
})
const captions:Record<string,string[]>={
 regression:['今天，两次断线通知都只启动了一个任务。','下周，同事删掉了防重复判断。','同一次改动，项目里的测试重新跑了一遍。','让 Agent 留下能抓住这次错误的测试。'],
 duplicate:['数据库里，样本 #17 出现了两次。','数据库干净了，采集端呢？','/diagnosing-bugs　追踪两条记录的来源。','两个不同任务在采同一条数据。'],
 missing:['重复通知测试通过了。','只看任务数，还有两项没查。','再看数据库和另一台设备。','/create-verification-skill　把这三项做成发版检查。'],
 bypass:['设备已停用，两个入口却都能让它上线。','只修一个按钮，换个入口又出错。','/correct　让所有入口都遵守停用规则。','现在两个入口都会拒绝启动。']
}
const tones=(v:string)=>/未收到|待写|漏写|意外|2 个任务|漏过|报错|断线|丢弃/.test(v)?'warn':/✓|任务 0|统一入口|自动测试|#42|#7|#8|#9/.test(v)?'accent':''
</script>
<template>
<div class="field-demo">
 <template v-if="kind==='history'||kind==='meaning'">
  <div class="lead">{{kind==='history'?'设备每秒测一次，只保留最新读数。':beats[0][1]}}</div>
 </template>
 <div v-else class="lead">{{captions[kind][step]}}</div>
  <svg viewBox="0 0 990 218" class="machine" role="img" :aria-label="beats[step][1]">
   <template v-if="kind==='history'">
    <rect v-if="step" x="495" y="1" width="315" height="216" fill="#fff0e6"/>
    <text v-for="(v,i) in ['设备测量','采集器收到','数据库写入']" :key="v" x="0" :y="58+i*70">{{v}}</text>
    <g v-for="(x,i) in [255,415,575,735,895]" :key="i" :transform="'translate('+x+',0)'" text-anchor="middle">
     <text y="22" class="stamp">{{i===2||i===3?step?'断网 · '+i+' 秒':i+' 秒':i+' 秒'}}</text>
     <g v-if="i<2||step>0&&i<4||step>1" class="enter">
      <text y="58" font-weight="650">#{{41+i}}</text>
      <g v-if="i===2||i===3" class="lost">
       <path d="M0 66v16m-8 0 16 16m-16 0 16-16" stroke-dasharray="4 2"/>
       <text y="128">没收到</text><text y="198">—</text>
      </g>
      <g v-else>
       <path d="M0 66v33m-7-7 7 7 7-7"/>
       <text y="128" :class="{blue:i===1}">#{{41+i}}</text>
       <g v-if="i!==1||step===3" class="enter">
        <path d="M0 136v33m-7-7 7 7 7-7"/>
        <text y="198" class="blue">{{i===1?'恢复后补写':'已写入'}}</text>
       </g>
       <text v-else y="198" class="lost">还在队列</text>
      </g>
     </g>
    </g>
   </template>
   <template v-else-if="kind==='meaning'">
    <rect x="480" width="355" height="218" fill="#fff0e6"/>
    <g v-for="(v,i) in ['A 的连接','B 的连接','B 每秒的读数']" :key="v" :transform="'translate(0,'+(48+64*i)+')'">
     <text y="7">{{v}}</text><path d="M195 0H956" stroke-dasharray="4 6"/>
     <g v-for="j in 5" :key="j" :transform="'translate('+(60+170*j)+',0)'">
      <template v-if="i<2">
       <circle r="9" :fill="!i&&j>2&&j<5?'#be4514':'#068454'"/>
       <text x="18" y="7">{{!i&&j>2&&j<5?'断线':'在线'}}</text>
      </template>
      <text v-else-if="j<3||step===2" y="7" class="blue enter">#{{j+4}}</text>
      <text v-else y="7" class="lost">{{step?'停采':'？'}}</text>
     </g>
    </g>
   </template>
   <template v-else-if="kind==='regression'">
    <text x="270" y="30" class="stamp">今天修好</text><text x="514" y="30" class="stamp">下周再改</text><text x="748" y="30" class="stamp">合并前</text>
    <g v-for="i in [0,1]" :key="i" :transform="'translate(0,'+(72+81*i)+')'">
     <text y="7">{{i?'用 /tdd':'只手测一次'}}</text>
     <path d="M168 0H690" stroke-dasharray="5 5"/>
     <g v-for="x in step?[259,510]:[259]" :key="x" class="enter">
      <rect :x="x" y="-17" width="110" height="34" fill="#2056ec"/>
      <text :x="x+55" y="6" text-anchor="middle" style="fill:white;font-size:18px">任务 1</text>
     </g>
     <g v-if="step" class="enter">
      <rect x="510" y="20" width="110" height="31" fill="#ba4318"/>
      <text x="565" y="42" text-anchor="middle" style="fill:white;font-size:18px">任务 2</text>
     </g>
     <text x="729" y="8" :class="{lost:step&&(!i||step>1)}">{{i?step>=2?'✕ 测试失败，预期 1 个':step?'等待复跑':'保留自动测试':step?'没有检查，漏过':'手测通过'}}</text>
    </g>
   </template>
   <template v-else-if="kind==='duplicate'||kind==='bypass'">
    <g v-for="i in [0,1]" :key="i" :transform="'translate(0,'+(61+96*i)+')'">
     <path v-if="kind==='duplicate'" :d="'M154 '+(i?-48:48)+' C252 '+(i?-48:48)+' 216 0 300 0 H890'"/>
     <path v-else-if="step>=2" :d="'M158 0 H246 Q294 0 350 '+(i?-48:48)+' H810'"/>
     <path v-else d="M158 0H810"/>
     <template v-if="kind==='duplicate'">
      <circle :cx="step===1&&i?694:864" r="10" :fill="step===1&&i?'#c64d12':'#2056ec'" style="transition:cx .45s"/>
      <text x="295" y="-15" class="blue">{{step<2?'哪个任务？':i?'任务 08':'任务 07'}}</text>
      <text x="514" y="-15">样本 #17</text>
      <text x="748" y="-15" :class="{lost:i&&step===1}">{{i&&step===1?'被去重拦下':'写入第 '+(i+1)+' 条'}}</text>
     </template>
     <template v-else>
      <text y="7">{{i?'批量重连':'立即重连'}}</text>
      <text v-if="step<2" x="366" y="-15">{{step&&!i?'按钮检查':'绕过检查'}}</text>
      <text v-if="step<2" x="824" y="7" :class="step&&!i?'blue':'lost'">{{step&&!i?'拒绝启动':'意外上线'}}</text>
     </template>
    </g>
    <text v-if="kind==='duplicate'" x="8" y="116">同一台设备 A</text>
    <g v-else-if="step>=2" class="enter"><text x="380" y="92" class="blue">管理器统一检查停用状态</text><text x="824" y="116" class="blue">拒绝启动</text></g>
   </template>
   <template v-else>
    <g v-for="(row,i) in diagrams" :key="i" :transform="'translate(0,'+(41+70*i)+')'">
     <text y="7">{{row[0]}}</text><text x="193" y="7">{{row[1]}}</text>
     <path d="M342 0H460m-8-8 8 8-8 8"/><text x="515" y="7">{{row[2]}}</text>
     <text x="740" y="7" :class="tones(row[3])">{{row[3]}}</text>
    </g>
   </template>
  </svg>
 <div class="takeaway"><b>{{beats[step][0].length>12?'现场':beats[step][0]}}</b><span :key="step" class="enter">{{kind==='meaning'&&!step?'A 断线两秒。B 的在线状态一直是绿灯。':kind==='regression'&&!step?'同样修好了重复启动。下周再改代码，哪份交付能提醒你？':beats[step][1]}}</span></div>
</div>
</template>
<style scoped>
.field-demo{width:100%;font-size:22px}
.lead{font-size:23px;font-weight:600}
.machine{display:block;width:100%;height:220px;border-block:1px solid var(--line);margin:13px 0}
.machine text{fill:var(--ink);font-size:21px}
.machine path{stroke:#899cb6;stroke-width:2;fill:none}
.machine .stamp{fill:var(--sub);font-size:17px}
.machine .lost,.machine .warn{fill:#ae3d0c;font-weight:650}
.machine .blue,.machine .accent{fill:var(--blue);font-weight:650}
.machine .lost path{stroke:#ae3d0c}
.accent,.takeaway b{color:var(--blue);font-weight:650}
.takeaway{display:flex;gap:20px;font-size:20px;align-items:baseline}
.takeaway b{flex:none}
</style>
