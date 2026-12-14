<script setup lang="ts">
import FieldDemo from './FieldDemo.vue'
defineProps<{kind:string;source:string;step:number;beats:string[][]}>()
const routes=['in-your-own-words · reframe · grill-with-docs','to-spec → to-tickets','how → architect','implement + tdd','verify-reconnect + code-review']
const snippets=['name: verify-reconnect','description: 重连逻辑有变更时，验证恢复行为。','恢复 A，检查任务数、待写样本和 B 的连续性。','缺少环境时，标记未验证并列出缺少的入口。']
</script>
<template>
<div class="lesson">
 <FieldDemo v-if="['history','meaning','regression','duplicate','missing','bypass'].includes(kind)" :kind="kind" :beats="beats" :step="step"/>
 <template v-else-if="kind==='brief'">
  <div class="request"><b>/{{source}}</b> <span v-for="(b,i) in beats.slice(0,3)" :key="i" :class="{pending:i>step,latest:i===step}">{{b[1]}}</span></div>
  <div class="bottom"><b>{{beats[step][0]}}</b>　{{step===3?beats[3][1]:['先描述这次要处理的具体场景。','把业务上能接受的结果写清楚。','说清楚以后要怎样检查这次改动。'][step]}}</div>
 
 </template>
 <template v-else-if="kind==='receipt'">
  <div class="task">测试用例　同一台设备连续收到两次断线通知</div>
  <div class="results">
   <div>业务要求<strong>1 个任务</strong><small>恢复后只采集一份</small></div>
   <div v-if="step>=1" class="enter"><span>修改前</span><strong class="bad">2 个任务　✕</strong><small>能发现重复启动</small></div>
   <div v-if="step>=2" class="enter"><span>修改后</span><strong class="good">1 个任务　✓</strong><small>用例和预期都没改</small></div>
  </div>
  <code :class="{pending:step<2}">复跑示例　go test -run '^TestRepeatedDisconnect$' -count=1 ./...</code>
  <div class="bottom"><b>{{beats[step][0]}}</b>　{{beats[step][1]}}</div>
 </template>
 <template v-else-if="kind==='journey'">
  <div class="stages"><span v-for="(a,i) in beats" :key="i" :class="{lit:step===i}">{{a[0]}}</span></div>
  <div class="artifact" :key="step"><b>{{routes[step]}}</b><div class="enter">{{beats[step][1]}}</div></div>
  <div class="bottom">按需选用。上一步的结论，就是下一步的输入。</div>
 </template>
 <template v-else-if="kind==='custom'">
  <code>.agents/skills/verify-reconnect/SKILL.md</code>
  <pre>---<span v-for="(line,i) in snippets" :key="i" :class="{pending:i>step,lit:i===step}">{{line}}{{i===1?'\n---':''}}</span></pre>
  <div class="bottom"><b>{{beats[step][0]}}</b>　{{beats[step][1]}}</div>
 </template>
 <template v-else-if="kind==='boundary'">
  <div class="task">/improve-codebase-architecture　先找重复的规则，给我重构候选。</div>
  <div class="rules">
   <div v-for="x in ['超时','断开','手动重连']" :key="x"><span>{{x}}</span><span>{{step>=2?'发起请求':'检查是否停用'}}</span></div>
   <div class="common" :class="{fixed:step>=2}">{{step>=2?'统一检查是否停用':'启动采集'}}</div>
  </div>
  <div class="bottom"><b>{{beats[step][0]}}</b>　{{beats[step][1]}}</div>
 </template>
 <template v-else-if="kind==='guard'">
  <div class="task">同一项操作　对已停用的设备发起批量重连</div>
  <div class="results">
   <div>原来<strong class="bad">意外上线</strong><small>新入口漏掉了判断</small></div>
   <div v-if="step>=1" class="enter">收拢入口<strong class="good">拒绝启动</strong><small>所有入口共用同一条规则</small></div>
   <div v-if="step>=2" class="enter">再次漏改<strong>{{step===2?'预期 0 个任务':'✕  实际 1 个'}}</strong><small>{{step===2?'回归检查已加入 CI':'合并前就能发现'}}</small></div>
  </div>
  <div class="bottom"><b>{{beats[step][0]}}</b>　{{beats[step][1]}}</div>
 </template>
 <template v-else-if="kind==='review'||kind==='evidence'">
  <div class="task">/{{source}}　{{beats[0][1]}}</div>
  <div v-if="kind==='review'" class="reviewline">
   <div v-for="([time,action],i) in [['0 秒','断线，安排重试'],['2 秒','用户点击停用'],['5 秒','重试时间到']]" :key="time">
    <b>{{time}}</b><div>{{action}}</div>
    <small class="enter" v-if="step>=i">{{['等待 5 秒', '定时器还在运行', '设备意外上线'][i]}}</small>
   </div>
  </div>
  <div v-else class="split">
   <div v-for="i in [1,2]" :key="i"><b>{{beats[i][0]}}</b>
    <code class="traces" v-if="step>=i">样本 #17　任务 07<br>样本 #17　任务 <em>{{i===1?'07':'08'}}</em></code>
    <span v-else class="unknown">{{i===1?'应该看到什么？':'实际看到了什么？'}}</span>
   </div>
  </div>
  <div class="bottom">{{step===0?(kind==='review'?'带上代码差异，也带上原始工单。':'同一条数据写了两次，哪一列能区分原因？'):beats[step][1]}}</div>
 </template>
</div>
</template>
<style scoped>
.lesson{width:100%;font-size:21px}
.task{font-size:23px;font-weight:580}
.reviewline{display:flex;margin:36px 0 12px}.reviewline>div{flex:1;border-top:3px solid var(--blue);padding:12px 0;line-height:1.9;height:155px}.reviewline b:before{content:"● ";color:var(--blue)}.reviewline small{font-size:19px;color:#b04015}
.split,.results,.stages{display:flex;gap:30px;margin:26px 0 17px}
.split>div,.results>div{flex:1;min-height:166px;border-top:2px solid var(--line);padding-top:14px}
.split>div+div{border-color:var(--blue)}
.lesson b,.lesson a{color:var(--blue)}
.description,.unknown{display:block;min-height:69px;margin:9px 0 4px;font-size:21px}
.unknown,small{color:var(--sub)}
.result{font-size:19px;color:var(--sub)}
.bottom{padding-top:15px;border-top:1px solid var(--line);font-size:20px}
.request{font-size:24px;line-height:1.8;margin-bottom:20px}
.request span,pre span{display:block}
.pending{visibility:hidden}
.latest{color:var(--blue)}
.lesson a{display:inline-block;margin-top:12px;font-size:17px}
.lesson strong{display:block;font-size:31px;margin:8px 0}
.results>div{min-height:128px}
.bad,.traces em{color:#ff9e88;font-style:normal}
.good{color:#61dfb0}
.lesson code,.lesson pre{font:500 19px/1.55 var(--mono);display:block;color:var(--sub);margin:12px 0}
.lesson .traces{font-size:23px;color:var(--ink)}
.stages{gap:12px}
.stages span{flex:1;border-bottom:3px solid currentColor;padding-bottom:10px;color:var(--sub)}
.stages span:not(:last-child):after{content:'→';float:right}
.artifact{min-height:145px;padding-top:12px;font-size:25px;line-height:1.85}
.rules{position:relative;margin:18px auto}
.rules>div:not(.common){display:flex;gap:60px;height:60px;align-items:center}
.rules span{width:162px;position:relative}
.rules span:after{content:'→';position:absolute;right:-35px;color:var(--blue)}
.rules span+span{width:240px}
.rules .common{position:absolute;left:530px;top:12px;height:156px;display:grid;place-items:center;width:335px;border-left:2px solid var(--line);font-size:27px}
.rules .fixed{color:var(--blue);border-color:var(--blue)}
</style>
