<script setup lang="ts">
import {useId} from 'vue'
const props=defineProps<{level?:number}>()
const id='stack'+useId().replace(/[^a-z0-9]/gi,'')
</script>
<template>
<svg viewBox="0 0 560 540" fill="none" aria-label="分层工程图，指令、工作流程与执行资源">
 <defs>
  <pattern :id="id" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".95" fill="#819ac7"/></pattern>
  <pattern :id="id+'h'" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M1 0V5" stroke="#0c34ad" stroke-width="1"/></pattern>
 </defs>
 <g stroke="#97afd1" stroke-width=".85">
  <path d="M10 200 364 23M42 362 520 123M42 425 505 194M54 126 520 359M50 284 485 501M45 377 334 521M95 100V435M465 100V435M280 22V520" stroke-dasharray="4 5"/>
  <path v-for="[x,y] in [[95,100],[465,100],[95,435],[465,435],[280,22],[280,520],[42,362],[520,359]]" :key="x+'-'+y" :d="'M'+x+' '+y+'m-6 0h12m-6 -6v12'" stroke="#426eb8" stroke-width="1.4"/>
 </g>
 <g v-for="(y,i) in [366,266,166]" :key="i" :style="{transform:'translate(280px,'+(y+(props.level===undefined?0:(props.level-1)*(1-i)*13))+'px)',transition:'transform .45s'}">
  <path v-if="!i" d="M-202 34 0-67 202 34 0 135Z" :fill="'url(#'+id+')'"/>
  <path d="M-200 0 0 100 200 0V13L0 113-200 13Z" :fill="i===2?'#103bb9':'#c1d2ff'" stroke="#1945ba" stroke-width="1.6"/>
  <path d="M0 100 200 0V13L0 113Z" :fill="i===2?'#082889':'#88acfc'"/>
  <path d="M-200 0 0 100V113L-200 13Z" :fill="'url(#'+id+'h)'" opacity=".6"/>
  <g transform="matrix(1 .5 -1 .5 0 0)">
   <rect x="-100" y="-100" width="200" height="200" :fill="i===2?'#2258fa':i?'#f8fbff':'#e3ebff'" stroke="#164bd9" stroke-width="1.6"/>
   <g :stroke="i===2?'#91baff':'#7197ff'" stroke-width=".55" :opacity="i===2?.35:.45">
    <path v-for="k in 19" :key="k" :d="'M-100 '+(k*10-100)+'h200M'+(k*10-100)+' -100v200'"/>
   </g>
   <g v-if="i===2" stroke="white">
    <path d="M-78-64V-78H-64M64-78H78V-64M78 64V78H64M-64 78H-78V64" stroke-width="2"/>
    <path d="M-26-30-57 0-26 30M26-30 57 0 26 30M12-46-12 46" stroke-width="11" stroke-linejoin="round"/>
   </g>
   <g v-else-if="i===1" stroke="#2056ee" stroke-width="2.2">
    <path d="M-70 65H-39V29H24V-60M-10 29V64H60V-30M-40 29V-30"/>
    <rect v-for="[x,z] in [[-70,65],[-39,29],[24,29],[-10,64],[60,64],[60,9]]" :key="x+','+z" :x="x-7" :y="z-7" width="14" height="14" :fill="z===29?'#2158ff':'white'"/>
   </g>
   <g v-else stroke="#1955ec" stroke-width="1.4">
    <g v-for="k in 8" :key="k" :transform="'translate('+(k*13-56)+' 0)'">
     <path d="M-20 35V51L0 71V89 M39 -14H54L74-34H88"/>
     <circle cy="88" r="2" fill="#2258fa"/><circle cx="88" cy="-34" r="2" fill="#2258fa"/>
    </g>
    <rect x="-39" y="-40" width="79" height="80" fill="#2258fa"/>
   </g>
  </g>
  <g v-if="i!==2" stroke="#2158fa" stroke-dasharray="3 4"><path d="M-173 0v-81M173 0v-81M0 86V9"/></g>
  <g v-for="k in 4" :key="k" :transform="'translate('+(-186+k*10)+' '+(14+k*5)+')'"><circle r="1.7" fill="white"/></g>
 </g>
</svg>
</template>
