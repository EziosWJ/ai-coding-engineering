<script setup lang="ts">
import {computed} from 'vue'
const props=defineProps<{step:number;beats:string[][]}>()
const sync=[1,3,7]
const samples=[
  [0.6,1.8,4.5],
  [0.9,2.8,6.6],
  [0.72,2.3,5.45],
]
const times=computed(()=>samples.map(row=>props.step===0?[1,2,3,4,5,6,7]:props.step===1?sync:row))
</script>
<template>
<div class="reframe">
 <div class="quote"><b>{{beats[0][0]}}</b>{{beats[0][1]}}</div>
 <div class="middle">
  <div class="meaning" v-for="i in [1,2]" :key="i">
   <div class="words">“{{i===1?'反复重试':'挤在同一秒'}}”<span> → </span>{{beats[i][1]}}</div>
   <div v-if="step>=i" class="enter term">{{beats[i][0]}} <small>{{i===1?'Exponential backoff':'Jitter'}}</small></div>
   <div v-else class="unknown">{{i===1?'怎么降低重试频率？':'怎么错开重试时刻？'}}</div>
  </div>
  <div class="chart">
   <div class="caption">{{['固定间隔 · 每秒重试','指数退避 · 依次等 1、2、4 秒','指数退避 + 随机抖动'][Math.min(step,2)]}}</div>
   <svg viewBox="0 0 475 147" role="img" :aria-label="step<2?'三台设备在相同时间发起请求':'三台设备独立随机等待，重试时刻错开'">
    <g v-for="n in 8" :key="n" :transform="'translate('+(62+(n-1)*55)+',0)'">
     <path d="M0 9V112" stroke="#c4cedd" stroke-dasharray="3 4"/><text y="136" text-anchor="middle">{{n-1}}</text>
    </g>
    <text x="460" y="136">s</text>
    <g v-for="(row,i) in times" :key="i" :transform="'translate(0,'+(22+i*38)+')'">
     <text y="6">{{['A','B','C'][i]}}</text>
     <path d="M36 0H453" stroke="#b1bfd1"/>
     <circle v-for="(x,j) in row" :key="j" r="6.5" :cx="62+x*55" :fill="step<2?'#ca5427':'#2156ed'"/>
    </g>
   </svg>
   <div class="observation">{{['每个点代表一次重试，竖排表示同时发起。','次数少了，三台设备仍在同一刻重试。','时刻错开了，第一秒内仍有 3 次重试。'][Math.min(step,2)]}}</div>
  </div>
 </div>
 <div class="conclusion" :key="step">
  <b>{{step===3?beats[3][0]:'给 Agent'}}</b>
  <span class="enter">{{step===3?beats[3][1]:'/reframe  结合代码解释这两个现象的专业叫法，再帮我改写问题。'}}</span>
 </div>
</div>
</template>
<style scoped>
.reframe{width:100%}
.quote,.conclusion{display:flex;align-items:center;gap:20px;font-size:22px}
.quote b,.conclusion b{color:var(--blue);width:104px;flex:none;font-size:19px}
.middle{position:relative;padding:15px 0 10px;margin:14px 0;border-block:1px solid var(--line)}
.meaning{height:96px;display:flex;flex-direction:column;justify-content:center;gap:4px}
.words{font-size:20px}
.words span{color:#62748c}
.term{font-weight:650;font-size:24px;color:var(--blue)}
.term small,.unknown{font-size:18px;font-weight:480;color:var(--sub)}
.chart{position:absolute;right:0;top:10px;width:454px}
.chart svg{width:100%;display:block}
.chart text{fill:#45556c;font:16px var(--mono)}
.chart circle{transition:cx .52s ease,fill .4s}
.caption{font-size:18px;color:var(--ink);font-weight:620}
.observation{font-size:17px;color:var(--sub)}
.conclusion{font-size:21px}
</style>
