# AI 辅助软件工程 · 从 Vibe Coding 到工程化开发

中文投屏课件，27 页连续演示，约 40 分钟。讲解 Agent 的工程方法，设备系统仅作预制教学模拟。本项目不会连接 AI 服务或真实设备。

在线预览：<https://ezioswj.github.io/ai-coding-engineering/> 。推送到 main 后由 GitHub Actions 自动构建并部署 `dist`，构建使用 `--base /ai-coding-engineering/` 适配子路径。站点公开，包含讲师备注。

## 离线播放

解压离线包后，在含 dist 的目录启动。已安装 Node.js 22 或 24 时可直接运行下列命令，无需 npm 安装。Windows 也可双击 start.cmd。

```sh
node scripts/serve.mjs
```

浏览器打开 [课件](http://127.0.0.1:4317/) 或 [配套资料](http://127.0.0.1:4317/guide.html)。保持终端运行，演示后 Ctrl+C 停止。没有 Node.js 时可使用 Python 3 替代。

```sh
python3 -m http.server 4317 --bind 127.0.0.1 --directory dist
```

使用 Chrome 或 Edge。资源从本地 HTTP 加载，请勿双击 dist/index.html。访问来源链接、下载技能和重新安装构建依赖时才需要网络。排练时先打开投影窗口，按 P 允许弹窗，在同一浏览器配置下将讲师窗口留在笔记本，只共享观众窗口。讲师窗口的备注与点击步骤对应。公开部署会包含讲稿，讲师视图不提供访问隔离。

| 操作 | 按键 |
| --- | --- |
| 前进或回退一个步骤 | →、← |
| 下一页或上一页 | ↓、↑ |
| 全屏、退出 | F、Esc |
| 打开独立讲师窗口 | P |
| 重播当前页 | R |
| 逐页概览和输入页码 | O、G |
| 资料、示例、讲稿及逐页链接 | H |

第 27 页结束。点击技能名打开对应的调用示例。点击底部短线跳转本页步骤。若有演示器，使用 PageDown、PageUp 逐步推进。浏览器系统设置“减少动态效果”可关闭大部分过渡。

## 源码开发

推荐 Node.js 24 和 npm 11，已提供 package-lock.json。

```sh
npm ci
npm run dev
npm run build
npm run preview
```

开发服务器和静态预览各自启动，使用两个终端或先结束上一命令。修改 data/course.mjs、data/prompts.mjs 或手册后运行 npm run prepare-deck 重新生成内容。请勿直接修改 slides.md、public/guide.html、讲师手册、调用示例、速查手册及来源清单。画面在 components，视觉规则在 style.css。正式规格在 specifications。

## 测试与部署

先完成构建。首次安装浏览器后执行测试，或用 CHROME 环境变量指定兼容 Chromium 可执行文件。测试在 127.0.0.1:14317 启动临时服务，在操作系统临时目录保留截图。

```sh
npx playwright install chromium
npm test
```

公司内网演示时可从解压目录运行以下命令，或将 dist 整体放在静态站点根路径。使用服务器实际内网 IP 替换地址并从客户端验证。此本机预览服务不提供身份验证，仅用于可信网络。

```sh
HOST=0.0.0.0 PORT=4317 node scripts/serve.mjs
```

端口冲突可修改 PORT。若演示窗口不同步，请确认同一浏览器配置、域名、协议、端口，检查 Slidev 的同步设置。升级后若页面空白，重新完整解压并强制刷新。字体许可在 public/licenses 和 dist/licenses。
