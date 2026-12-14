---
theme: default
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
clicks: 0
---

<Lecture :num="1" :step="$clicks" />

<!--
**断线现场 · 0:20**　目标 / 简讲　用一个问题贯穿全场，如何知道工作真的完成了？

**入场　从 Vibe Coding 到工程化开发**　大家平时让 AI 写完代码后，做的第一件事是什么？今天我们用同一条需求，看看在哪些时刻应该停下来做判断，哪些工作可以放心交给 Agent。

过渡　接下来，这条需求，你会直接交给 AI 吗？

[依据 · overview](https://github.com/mattpocock/skills/tree/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf)
-->

---
title: "这条需求，你会直接交给 AI 吗？"
clicks: 1
---

<Lecture :num="2" :step="$clicks" />

<!--
**断线现场 · 0:40**　目标 / 简讲　越早暴露假设，越容易改变方向。

**入场　开发者**　请大家想一下自己平时怎么发任务。把这句话直接粘到 Agent 里，第一眼会看它回了什么？

[click] **推进 1　Agent**　回复很具体。问题是，我们没有说过设备可以回放历史。假如它只保存当前读数，这段设计还成立吗？

过渡　接下来，断网这几秒，究竟丢了什么？

[依据 · overview](https://github.com/mattpocock/skills/tree/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf)
-->

---
title: "断网这几秒，究竟丢了什么？"
clicks: 3
---

<Lecture :num="3" :step="$clicks" />

<!--
**断线现场 · 1:30**　目标 / 简讲　先弄清数据在哪里，再决定软件能承诺什么。

**入场　断网前**　沿着三行从上往下读。设备每秒测一次，采集器收到读数后再写进数据库。#41 已写入，#42 还在队列中。

[click] **推进 1　网络断开**　设备只保存最新值。等下一秒的读数覆盖了旧值，谁还能把过去的值找回来？

[click] **推进 2　恢复连接**　回看上一页的承诺。设备没有回放能力。图里还有哪一份数据是我们能保护的？

[click] **推进 3　工单改写**　指着队列里的 #42。一个“不丢”藏着两种完全不同的要求。后面我们会拿这条样本验收。

过渡　接下来，用 npx 装一个 Skill，按工具选一行

[依据 · overview](https://github.com/mattpocock/skills/tree/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf)
-->

---
title: "用 npx 装一个 Skill，按工具选一行"
clicks: 1
---

<Lecture :num="4" :step="$clicks" />

<!--
**找到并安装 Skills · 1:05**　目标 / 简讲　记住仓库、技能名和目标工具。可在下方手册复制完整命令。

**入场　项目目录**　先装好 Node.js 和 npm。在练习项目的终端运行。认准 GitHub 上的 mattpocock/skills，选 Matt 的 tdd。下面把命令和参数拼在一起展示。

[click] **推进 1　选一个工具**　-a 后面是工具名。用哪一个就复制哪一行，无需重复运行。安装要联网，演示是预制的。

过渡　接下来，装好后，在项目里开一个新会话

[依据 · platform](https://github.com/vercel-labs/skills)
-->

---
title: "装好后，在项目里开一个新会话"
clicks: 2
---

<Lecture :num="5" :step="$clicks" />

<!--
**找到并安装 Skills · 0:55**　目标 / 简讲　先选中技能，再交代你这次要解决的问题。

**入场　同一件事**　先用一个只读请求检查能否加载。这里演示的是文件安装，插件可能有前缀。

[click] **推进 1　确认加载**　Claude Code 输入斜杠，Codex 输入美元符号选取。OpenCode 可以请 Agent 用 skill 工具加载指定 ID。仅看到模型回答不代表加载成功。

[click] **推进 2　换到 Lauren 的示例**　后续斜杠加名称是课堂简写。在 Claude Code 装好 Lauren 的 pstack 插件后，通过 /pstack: 前缀选择。单装 tdd 不包含其他技能。

过渡　接下来，“别影响 B”，只要 B 在线就够了吗？

[依据 · platform](https://github.com/vercel-labs/skills)
-->

---
title: "“别影响 B”，只要 B 在线就够了吗？"
clicks: 2
---

<Lecture :num="6" :step="$clicks" />

<!--
**写代码之前 · 1:30**　目标 / 简讲　用一次复述发现误解，再用能观察到的结果纠正它。

**入场　开发者**　把工单的后半句交给 Lauren 的技能。它负责复述，等待确认是我们额外提出的要求。

[click] **推进 1　Agent 复述**　请看 B 的绿灯。A 断开后，B 仍然在线，但它每秒的读数还在刷新吗？

[click] **推进 2　开发者纠正**　同一段时间，要求 B 的采集序号从 7 走到 9。这样才有了后续可以验证的要求。

过渡　接下来，用 /reframe 把一个现象拆成两个问题

[依据 · in-your-own-words](https://github.com/cursor/plugins/blob/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack/skills/in-your-own-words/SKILL.md)
-->

---
title: "用 /reframe 把一个现象拆成两个问题"
clicks: 3
---

<Lecture :num="7" :step="$clicks" />

<!--
**写代码之前 · 1:50**　目标 / 简讲　能说出现象却不知道专业叫法时，用 /reframe 找出影响方案的概念，再把原话改成能验证的问题。

**入场　开发者原话**　上一页我们请 Agent 复述意图。这次我自己也不知道该搜什么词。把这句原话和重试代码交给 /reframe，请它教我相关术语，再替我改写问题。图中每个点代表一次尝试，竖着对齐表示同时发起。

[click] **推进 1　指数退避**　先看“反复重试”。每次失败后，分别等 1、2、4 秒再试，于是点落在第 1、3、7 秒。横着看变稀了，竖着看三台设备还在同一时刻发请求。仅把间隔调长漏掉了什么？

[click] **推进 2　随机抖动**　再看“挤在同一秒”。借鉴分布式客户端重试时的随机抖动，让各台设备在退避窗口里独立抽取等待时间。看第一秒的三个点。三个时刻分开了，但按秒统计仍有三次。能不能降低峰值，要看实际时间窗口。原 Skill 会核查出处、借鉴相邻领域，完整输出有 8 到 12 个术语，这里只展开两个。

[click] **推进 3　改写后**　现在我们知道该向 Agent 要什么证据了。用同一批设备和同一段模拟断网，比较固定间隔、指数退避和加抖动三种策略的每秒请求峰值与恢复耗时。哪种代价可以接受？让下一页的需求访谈来确认。

过渡　接下来，/grill-with-docs  ·  把漏问的事问出来

[依据 · reframe](https://github.com/cursor/plugins/blob/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack/skills/reframe/SKILL.md)
-->

---
title: "/grill-with-docs  ·  把漏问的事问出来"
clicks: 3
---

<Lecture :num="8" :step="$clicks" />

<!--
**写代码之前 · 1:55**　目标 / 简讲　用追问找出没写进工单的例外，把口头取舍留给后续实现和审查。

**入场　开发者**　普通指令“按原需求做”会把业务取舍交给模型猜。这里请它先从仓库找事实，只把必须由人决定的事带回来。

[click] **推进 1　Agent**　这个问题容易被忽略。请听众想象刚点了停用，五秒后又显示在线。这样符合预期吗？

[click] **推进 2　开发者**　业务方在这里做出取舍。追问的价值在于提前发现用户操作与自动行为的冲突。

[click] **推进 3　确认后留下**　要求把决定记下，再单独请 Agent 将它转成验收条件。稍后会拿这个条件反查提交。

过渡　接下来，换个同事接手，他还能知道当时怎么定的吗？

[依据 · grill-with-docs](https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/grill-with-docs/SKILL.md)
-->

---
title: "换个同事接手，他还能知道当时怎么定的吗？"
clicks: 2
---

<Lecture :num="9" :step="$clicks" />

<!--
**写代码之前 · 0:55**　目标 / 简讲　让后续实现和审查都能引用同一份约定。

**入场　GLOSSARY.md**　领域术语表给同一词汇一个稳定定义。两个模块对“恢复”的理解也可能不同。

[click] **推进 1　决策记录 · ADR**　这次记录停用与自动重试的优先级。只为有价值、难以从代码看出的决定写 ADR。

[click] **推进 2　验收条件**　我们再从决定中提取验收条件。这是课堂组合用法，不保证原技能自动产出完整规格。

过渡　接下来，/how  ·  现在是谁在启动采集？

[依据 · grill-with-docs](https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/grill-with-docs/SKILL.md)
-->

---
title: "/how  ·  现在是谁在启动采集？"
clicks: 3
---

<Lecture :num="10" :step="$clicks" />

<!--
**写代码之前 · 1:50**　目标 / 简讲　读陌生代码时，用 /how 追踪入口、调用关系和副作用，列出还缺的证据。

**入场　开发者**　我们回到开场那个有缺陷的初版。先别要求修复。how 让只读子 Agent 沿着代码解释系统怎样运行。给它明确的起点和终点，要求给出位置。

[click] **推进 1　第一条路径**　模拟代码里，watch.go 的超时回调调度了一次重连，成功回调调用 Start(A)。单看这条路径，很容易以为任务只有一个。

[click] **推进 2　第二条路径**　再找所有调用者，发现 socket.go 也会发出通知。同一次断线有可能走两条路径。强调这是代码调查，不是已经发生的运行记录。

[click] **推进 3　调查结论**　把事实和待验证的推测分开。两个入口是事实；是否重复启动、是否导致重复入库，还要靠后面的受控复现。现在可以提出设计问题，谁负责决定能不能启动？

过渡　接下来，/architect  ·  谁来决定能不能启动？

[依据 · how](https://github.com/cursor/plugins/blob/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack/skills/how/SKILL.md)
-->

---
title: "/architect  ·  谁来决定能不能启动？"
clicks: 3
---

<Lecture :num="11" :step="$clicks" />

<!--
**写代码之前 · 2:20**　目标 / 简讲　用 /architect 比较不同的状态归属和接口，让设计取舍落到一条可以验证的约束上。

**入场　开发者**　上一页查清了超时、断开两个入口。现在给 architect 一个不允许被破坏的条件，并请它比较接口和状态的归属。图里仍然是设备 A。

[click] **推进 1　方案 A**　让超时入口和断开入口各存一个标记。每个入口都能挡住自己重复收到的消息，却不知道另一边已经启动。两个局部判断都正确，合起来仍可能出错。

[click] **推进 2　方案 B**　两个入口都只调用 RequestStart(A)。每台设备有一个状态所有者，在一个不可分割的操作里检查并认领。第二个请求复用已有任务。代价是要统一处理失败释放和停用。

[click] **推进 3　设计决定**　为什么选 B？调用方不用了解其他入口，新增手动重连也走同一接口。图是设计承诺，不保证实现正确。若把检查和认领写成两个操作，仍可能失败。下一步请 tdd 验证。

过渡　接下来，下周有人改了代码，谁会发现又启动了两次？

[依据 · architect](https://github.com/cursor/plugins/blob/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack/skills/architect/SKILL.md)
-->

---
title: "下周有人改了代码，谁会发现又启动了两次？"
clicks: 3
---

<Lecture :num="12" :step="$clicks" />

<!--
**开发与诊断 · 1:30**　目标 / 简讲　如果一条业务规则值得长期保护，交付时就向 Agent 要一条可反复运行的测试。

**入场　断线通知来了两次，只能启动一个采集任务。**　两条线代表两种交付。今天都修好了，下周在两个版本中引入同一个错误。这里对比两次示例交付，不代表普通对话一定不写测试。

[click] **推进 1　直接让 AI 改**　Agent 加了一段判断，报告手动试过一次。并没有留下专门检查重复通知的用例。

[click] **推进 2　带上 /tdd**　测试驱动开发可以理解成先约定一道验收题。本例中，无论以后谁修改代码，跑这道题都能检查这个行为。

[click] **推进 3　交付差异**　普通提示也能要求写测试。使用 Matt 的技能，让“行为先说清、每个行为留一条有效测试”成为稳定的工作习惯。

过渡　接下来，怎么用 /tdd？先把验收题说清楚

[依据 · tdd](https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/tdd/SKILL.md)
-->

---
title: "怎么用 /tdd？先把验收题说清楚"
clicks: 3
---

<Lecture :num="13" :step="$clicks" />

<!--
**开发与诊断 · 1:35**　目标 / 简讲　给 Agent 一个场景、一条业务预期和你要带走的证据。

**入场　告诉它场景**　点击菜单选 Matt 的 tdd。先把设备、输入和时序说清楚。这里是连续送达，两个回调同时到达属于另一个条件。

[click] **推进 1　给出预期**　数量来自刚才的人为约定。没有这个数字，模型只要看到设备在线就可能认为够了。不必指定它用锁还是用队列。

[click] **推进 2　指定交付**　明确希望拿到什么。这些证据要求是我们的任务指令，不保证只选技能就有完整报告。

[click] **推进 3　下一步**　如果它只回答“完成了”，就让它给出用例位置、失败原因与可执行的命令。下一页看如何判断返回的报告值不值得信。

过渡　接下来，拿到测试报告，你只需要核对三件事

[依据 · tdd](https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/tdd/SKILL.md)
-->

---
title: "拿到测试报告，你只需要核对三件事"
clicks: 3
---

<Lecture :num="14" :step="$clicks" />

<!--
**开发与诊断 · 1:25**　目标 / 简讲　核对测试目标、旧版反例和新版结果，留下能复跑的命令。

**入场　① 测的是原需求吗？**　如果它只测是否连接成功，哪怕满屏通过也没有回答我们的问题。

[click] **推进 1　② 能抓到旧问题吗？**　这个失败值得保留，因为原因正是我们担心的重复启动。环境没启动或代码编译失败不算抓住问题。

[click] **推进 2　③ 同一题再跑，结果呢？**　这是同一个输入和相同的期望。拿到复跑命令后，未来改代码可以再次运行，也可以接入 CI。

[click] **推进 3　适用边界**　这就是下一页的悬念。让开发者知道今天保护了什么，也知道什么还不能保证。本课固定版本的 Matt tdd 将重构放到后续审查。

过渡　接下来，一次偶发故障，为什么不让 AI 直接修？

[依据 · tdd](https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/tdd/SKILL.md)
-->

---
title: "一次偶发故障，为什么不让 AI 直接修？"
clicks: 3
---

<Lecture :num="15" :step="$clicks" />

<!--
**开发与诊断 · 1:30**　目标 / 简讲　反复修不好时，先要能区分原因的证据。

**入场　顺序测试通过了，现场偶尔还是写入两次。**　上面的测试只覆盖顺序通知。先不要把猜测当结论。

[click] **推进 1　直接说**　数据库去重或许能保护结果，却不能证明后台只启动了一个任务。

[click] **推进 2　换个要求**　让 Agent 去找能让我们在两种解释中做选择的现场记录。

[click] **推进 3　判断标准**　当你看到 AI 对同一个故障连续改动却解释不清时，切到诊断技能。

过渡　接下来，/diagnosing-bugs  ·  重复的到底是哪一步？

[依据 · diagnosing-bugs](https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/diagnosing-bugs/SKILL.md)
-->

---
title: "/diagnosing-bugs  ·  重复的到底是哪一步？"
clicks: 4
---

<Lecture :num="16" :step="$clicks" />

<!--
**开发与诊断 · 2:25**　目标 / 简讲　拿到可以复现和排除其他解释的证据，再决定改哪里。

**入场　给 Agent**　要它保留稳定的复现方法，记录同一设备、同一样本和任务 ID。先问听众，如果一个任务写了两次，ID 应该有什么特征？

[click] **推进 1　如果只是写入重试**　屏幕上是预测，不是观测。单看数据库两条相同数据无法区分原因。

[click] **推进 2　模拟现场记录**　两个 ID 分别为 07、08，均来自该设备的采集器。下一步看它们什么时候开始。

[click] **推进 3　定位到入口**　用可控时序重放，同时记录登记前后的顺序。现在知道问题在检查与登记没有合在一起，不靠修改等待时间掩盖。

[click] **推进 4　可以交付什么**　原来的顺序用例仍然有效。新证据告诉我们还要增加并发用例。开发人员收到的报告要包含复现条件、定位证据和回归结果。

过渡　接下来，一条测试通过，整张工单能关了吗？

[依据 · diagnosing-bugs](https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/diagnosing-bugs/SKILL.md)
-->

---
title: "一条测试通过，整张工单能关了吗？"
clicks: 3
---

<Lecture :num="17" :step="$clicks" />

<!--
**验证与审查 · 1:25**　目标 / 简讲　一条测试保护一个行为，系统验收检查多项承诺能否一起成立。

**入场　验收重连功能。**　让学员回忆工单里另外两个承诺。

[click] **推进 1　只看测试**　局部用例并没有启动完整系统，也没读数据。

[click] **推进 2　看真实行为**　需要把一连串操作和观察点固定下来，否则每次回归都得靠人回忆。

[click] **推进 3　使用时机**　有现成验收脚本时先复用。没有稳定入口，才需要创建。

过渡　接下来，把每次发版的手工检查交给 Agent

[依据 · create-verification-skill](https://github.com/cursor/plugins/blob/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack/skills/create-verification-skill/SKILL.md)
-->

---
title: "把每次发版的手工检查交给 Agent"
clicks: 3
---

<Lecture :num="18" :step="$clicks" />

<!--
**验证与审查 · 1:35**　目标 / 简讲　第一次生成项目验收方法，以后复用同一份方法。

**入场　只做一次**　用 Lauren 的生成技能创建项目专用的验证 Skill。只在隔离环境运行，不能断开生产设备。

[click] **推进 1　定义成功**　人负责告诉它哪些读数算通过。设定在三次采集周期内完成补写。

[click] **推进 2　要求交付**　没有启动入口或权限时要报告未验证。验收流程本身也需要被验证。

[click] **推进 3　以后的每次发版**　生成技能与执行技能的名字不同。课件用模拟产物说明区别，并不附赠真实设备脚本。

过渡　接下来，哪条证据还没过关？

[依据 · create-verification-skill](https://github.com/cursor/plugins/blob/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack/skills/create-verification-skill/SKILL.md)
-->

---
title: "哪条证据还没过关？"
clicks: 3
---

<Lecture :num="19" :step="$clicks" />

<!--
**验证与审查 · 1:20**　目标 / 简讲　验收报告同时展示证据、失败条件和未覆盖范围。

**入场　建立基线**　使用生成的项目技能。记下样本 ID、初始任务数和 B 的采集序号。

[click] **推进 1　注入事件**　模拟隔离环境中的故障，不接触现场设备。观察活跃任务、落库记录和对照设备。

[click] **推进 2　发现缺口**　场景参数设定为三次采集周期内完成补写。即使连接恢复，仍要报告验收失败。

[click] **推进 3　修复后重放**　保留待写队列并在恢复后冲刷。以相同窗口重放，确认样本只写入一次，B 的序号连续。仍未验证进程崩溃场景。

过渡　接下来，/code-review  ·  三项都通过，还漏了什么？

[依据 · create-verification-skill](https://github.com/cursor/plugins/blob/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack/skills/create-verification-skill/SKILL.md)
-->

---
title: "/code-review  ·  三项都通过，还漏了什么？"
clicks: 3
---

<Lecture :num="20" :step="$clicks" />

<!--
**验证与审查 · 2:25**　目标 / 简讲　给审查者同时提供代码差异和原始需求，要求指出能影响交付的具体场景。

**入场　给 Agent**　单问“有没有问题”容易只得到风格建议。给出准确分支基准和原始工单，选择 Matt 的技能。

[click] **推进 1　代码风险**　看改动里的停用函数。它只关闭了当前连接，没有清理定时任务。这是代码层面缺少资源清理。

[click] **推进 2　需求缺口**　回到需求里的停用承诺。验收只覆盖了断线恢复，没有覆盖等待期间停用。

[click] **推进 3　交付决定**　对风险较大的改动，可再用 Lauren 的 interrogate 试图用反例推翻结论。只有真实运行证明的发现才保留。

过渡　接下来，同一条规则，为什么要改三个地方？

[依据 · code-review](https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/code-review/SKILL.md)
-->

---
title: "同一条规则，为什么要改三个地方？"
clicks: 3
---

<Lecture :num="21" :step="$clicks" />

<!--
**持续改进 · 1:55**　目标 / 简讲　当同一条规则要在多处同步修改时，先向 Agent 要一份有证据的重构候选报告。

**入场　改动前**　前面的设计统一了任务的启动权，但各调用方还在自行决定停用策略。问听众以后新增定时重连时，谁会记得再写一次？

[click] **推进 1　给 Agent**　调用 improve-codebase-architecture。可以先索取报告，再选一个值得讨论的切口。不授权一次性重写。

[click] **推进 2　候选设计**　变化是调用者不再需要知道停用规则。代价是旧入口需要迁移，先挑一个用测试保护。

[click] **推进 3　验收变化**　深模块的价值可以通过下次需求来衡量。规则变了要改几处？调用者需要知道多少细节？

过渡　接下来，同一句提醒，你已经说过几次？

[依据 · improve-codebase-architecture](https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/improve-codebase-architecture/SKILL.md)
-->

---
title: "同一句提醒，你已经说过几次？"
clicks: 3
---

<Lecture :num="22" :step="$clicks" />

<!--
**持续改进 · 1:50**　目标 / 简讲　重复纠正时，把“以后记住”变成项目自身的保护。

**入场　设备已停用。点“立即重连”，竟然又上线了。**　这是重构迁移时遗漏的旧入口。提醒能解决眼前问题，下次换一个会话又要重新说明。

[click] **推进 1　只修这次**　现在能过了。但批量操作、命令行、定时重试都可能走别的路径。

[click] **推进 2　调用 /correct**　提供已脱敏的纠正记录和反例。没有访问权限时不能假定它知道过往对话。

[click] **推进 3　看结果**　要它用历史错误说明新约束能否阻止或发现同类问题。

过渡　接下来，再加一个入口，旧错误还能重演吗？

[依据 · correct](https://github.com/cursor/plugins/blob/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack/skills/correct/SKILL.md)
-->

---
title: "再加一个入口，旧错误还能重演吗？"
clicks: 3
---

<Lecture :num="23" :step="$clicks" />

<!--
**持续改进 · 1:25**　目标 / 简讲　让一个曾经发生过的错误成为长期有效的检查。

**入场　拿旧错误试一次**　给它看旧版会误触发的操作，确认这个反例本身有效。

[click] **推进 1　收起绕行入口**　优先改结构。做不到时评估类型、静态检查、测试和文档，按成本与效果选取。

[click] **推进 2　留下回归用例**　把约束转成每次能重新检查的结果。

[click] **推进 3　下次有人删掉判断**　要的结果是错误出现时马上可见。需要将测试接入真实 CI 才能自动发现。

过渡　接下来，团队自己的 Skill，最少要写什么？

[依据 · correct](https://github.com/cursor/plugins/blob/0a7e681e52d45436846fd182ca728e7d5b5f7435/pstack/skills/correct/SKILL.md)
-->

---
title: "团队自己的 Skill，最少要写什么？"
clicks: 3
---

<Lecture :num="24" :step="$clicks" />

<!--
**持续改进 · 1:30**　目标 / 简讲　把团队反复使用的检查写进项目，下次通过菜单选用。

**入场　名称**　用上文的验收流程演示最小文件结构。项目根目录下用 .agents/skills/verify-reconnect/SKILL.md，示例针对 Codex。

[click] **推进 1　适用时机**　描述什么时候使用，比泛泛地写“帮助开发”更容易选中。

[click] **推进 2　检查内容**　具体启动方式可引用仓库脚本。右侧项目手册给出可复制模板。

[click] **推进 3　失败处理**　这个示例是供团队填写的模板。没有操作入口时不能假装已经通过。分享给同事前，在一个已知失败场景中试过。

过渡　接下来，一个新需求，怎样从对话走到交付？

[依据 · spec](https://agentskills.io/specification)
-->

---
title: "一个新需求，怎样从对话走到交付？"
clicks: 4
---

<Lecture :num="25" :step="$clicks" />

<!--
**从明天开始 · 1:35**　目标 / 简讲　上一步留下什么，决定下一步需要给 Agent 什么。

**入场　先定边界**　标出按需选择的 in-your-own-words、reframe 和 grill-with-docs。清晰的小任务可以直接跳过。

[click] **推进 1　留下规格**　to-spec 会发布工单，to-tickets 可记录依赖。使用前确认外部写入权限。

[click] **推进 2　选方案**　让 how 查现状，architect 比方案。决定由谁负责合并请求，再动手。

[click] **推进 3　实现**　implement 可以调用 tdd。原版本还会提交并启动审查，先确认分支与权限。这是教学组合，不要求固定顺序。

[click] **推进 4　验收与审查**　这里用已经生成的 verify-reconnect。验收与独立审查补充不同证据。

过渡　接下来，明天上班，按手头的任务选

[依据 · implement](https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/implement/SKILL.md)
-->

---
title: "明天上班，按手头的任务选"
clicks: 2
---

<Lecture :num="26" :step="$clicks" />

<!--
**从明天开始 · 1:05**　目标 / 简讲　从当前最大的疑问出发，选一个能带来明确产出的 Skill。

**入场　做新功能**　先用 grill-with-docs 对齐目标。设计有争议再用 architect。用 tdd 留下行为检查，最后验收。

[click] **推进 1　修 Bug**　不稳定的故障从 diagnosing-bugs 入手。已经有稳定反例，就直接从一条测试开始。

[click] **推进 2　维护老项目**　先 how，再 code-review。反复改多处就调查重构机会。反复提醒同一件事就用 correct。

过渡　接下来，让 AI 执行工程方法，让工程系统验证 AI 的结果。

[依据 · overview](https://github.com/mattpocock/skills/tree/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf)
-->

---
title: "让 AI 执行工程方法，让工程系统验证 AI 的结果。"
clicks: 0
---

<Lecture :num="27" :step="$clicks" />

<!--
**从明天开始 · 0:40**　目标 / 简讲　明确目标，建立反馈，保留证据。

**入场　**　回到开场。如果 Agent 明天再说已经完成，你现在可以问它，执行了哪项检查，依据是什么，哪些风险还没有覆盖？标准课程到这里结束。

标准课结束，按 H 查看资料。

[依据 · overview](https://github.com/mattpocock/skills/tree/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf)
-->
