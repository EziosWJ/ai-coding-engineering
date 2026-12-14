<script setup lang="ts">
defineProps<{kind:string;step:number;beats:string[][]}>()
const hosts=[
 ['Claude Code','claude-code','/tdd'],
 ['Codex','codex','$tdd'],
 ['OpenCode','opencode','请用 skill 工具加载 tdd']
]
</script>
<template>
<div class="setup-demo">
 <div v-if="kind==='terminal'">在项目终端运行　<span>仓库 mattpocock/skills　·　技能 tdd</span></div>
 <div v-else>选中 tdd 后输入　<span>{{beats[0][1]}}</span></div>
 <div v-for="[host,id,entry] in hosts" :key="host" class="hostline">
  <b>{{host}}</b>
  <code v-if="kind==='terminal'">{{beats[0][1]}} <strong :class="{mark:step}">-a {{id}}</strong></code>
  <code v-else>{{entry}}</code>
 </div>
 <div class="advice" :key="step">{{step?beats[step][1]:kind==='terminal'?'需要 Node.js 和 npm。下面三行只选一行，命令可从安装指南复制。':'下面是三种工具各自的调用方式。'}}</div>
</div>
</template>
<style scoped>
.setup-demo{width:100%;font-size:22px}
.setup-demo span,.mark,.advice{color:var(--blue)}
.hostline{display:flex;align-items:center;border-top:1px solid var(--line);height:64px}
.hostline:nth-child(2){margin-top:20px}
.hostline b{width:175px}
.hostline code{font:500 19px var(--mono);color:inherit}
.advice{font-size:20px;border-top:1px solid var(--line);padding-top:16px}
</style>
