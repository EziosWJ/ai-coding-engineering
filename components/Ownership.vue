<script setup lang="ts">
defineProps<{design:boolean;step:number;beats:string[][]}>()
</script>
<template>
<div class="ownership">
 <div class="request"><b>{{design?'/architect':'/how'}}</b>{{beats[0][1]}}</div>
 <div v-if="!design" class="paths">
  <div class="device">设备 A 断线</div>
  <svg viewBox="0 0 994 190" aria-hidden="true">
   <path d="M156 95H172Q192 95 192 70V67Q192 48 212 48H237l-8 -5m8 5-8 5M470 48H541l-8 -5m8 5-8 5M717 48H788l-8 -5m8 5-8 5"/>
   <path v-if="step>=2" d="M156 95H172Q192 95 192 120V123Q192 142 212 142H237l-8 -5m8 5-8 5M470 142H541l-8 -5m8 5-8 5M717 142H788l-8 -5m8 5-8 5"/>
  </svg>
  <div v-for="(row,i) in [['超时回调','watch.go'],['断开回调','socket.go']]" :key="i" class="route" :class="{hiddenPath:i===1&&step<2}">
   <div>{{row[0]}}<small>{{row[1]}}</small></div>
   <div v-if="step>i" class="enter">安排重连</div>
   <div v-if="step>i" class="enter">启动采集<small>Start(A)</small></div>
   <div v-else class="query">接下来谁处理？</div>
  </div>
 </div>
 <div v-else class="alternatives">
  <div class="choice" :class="{muted:step===3}">
   <b>A　两个入口各自判断</b>
   <div class="diagram">
    <span>超时</span><span>断开</span>
    <svg viewBox="0 0 458 120"><path d="M66 27H395M66 93H395"/></svg>
    <span>我还没启动</span><span>我还没启动</span>
    <span v-for="i in 2" :key="i" class="answer" :class="{warn:step>=1}">{{step>=1?'启动采集':'？'}}</span>
   </div>
  </div>
  <div class="choice">
   <b>B　同一设备共用一个管理器</b>
   <div class="diagram">
    <span>超时</span><span>断开</span>
    <svg viewBox="0 0 458 120"><path d="M66 27H90Q110 27 110 60H145M66 93H90Q110 93 110 60M295 60H387"/></svg>
    <span class="owner">只放行第一个<small>RequestStart(A)</small></span>
    <span class="answer once" :class="{ok:step>=2}">{{step>=2?'启动一次':'？'}}</span>
   </div>
  </div>
 </div>
 <div class="reason" :key="step">
  <b>{{step?beats[step][0]:design?'比较标准':'调查目标'}}</b>
  <span class="enter">{{step?beats[step][1]:design?'两个通知同时到达，谁有权启动任务？':'先找调用入口，沿代码追到真正启动采集的位置。'}}</span>
 </div>
</div>
</template>
<style scoped>
.ownership{width:100%;font-size:21px}
.request,.reason{display:flex;align-items:center;gap:20px;height:65px}
.request{border-bottom:1px solid var(--line)}
.reason{border-top:1px solid var(--line)}
.request b,.reason b{color:var(--blue);min-width:126px}
.request b{font-family:var(--mono)}
.paths,.alternatives{height:190px;position:relative}
svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#6282cd;stroke-width:2}
.route{position:relative;height:50%;display:grid;grid-template-columns:233px 176px 185px;align-items:center;justify-content:space-between;margin-left:237px;margin-right:21px}
.device,.route>div,.diagram span{display:grid;align-content:center;text-align:center;border:1px solid #a6b8d6;background:var(--paper);height:72px}
.device{position:absolute;top:59px;width:156px;background:var(--blue);color:white;border:0}
.route div:last-child,.owner{color:var(--blue)}
.route .query{border:none;grid-column:2/4;font-size:20px}
small{display:block;font:500 16px var(--mono);color:var(--sub)}
.hiddenPath{visibility:hidden}
.alternatives{display:flex;justify-content:space-between;align-items:center}
.choice{width:458px;transition:opacity .3s}
.muted{opacity:.55}
.diagram{display:grid;position:relative;grid-template-columns:66px 188px 104px;grid-template-rows:54px 54px;gap:12px 50px;grid-auto-flow:column;margin-top:10px}
.diagram span{position:relative;height:auto;font-size:19px}
.diagram .owner,.diagram .once{grid-row:span 2;align-self:center;height:80px}
.diagram .warn{color:#ac3328;border-color:#dc766c}
.diagram .ok{color:#067355;border-color:#139c76;background:#e4f6ee}
</style>
