# DeepSeek Servant

**基于 DeepSeek Harness 的自主 AI 助理与多 Agent 持续任务插件。**

围绕长期任务协调规划、执行与成果评价，保存进展、成果和经验，支持后续接续与方法调整。

[安装与使用](#安装与使用) · [0.6.0 正式发布](https://github.com/Tests4gptplay/deepseek-servant/releases/tag/v0.6.0) · [0.6.0 更新说明](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/releases/0.6.0.md) · [DSS Showcase](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/showcase/README.md) · [English](https://github.com/Tests4gptplay/deepseek-servant/blob/main/README.en.md)

<p align="center">
<img src="https://raw.githubusercontent.com/Tests4gptplay/deepseek-servant/v0.3.0/docs/images/deepseek-servant-maids-duo.webp" width="480" alt="DeepSeek Servant 短裙与长裙女仆角色设计">
</p>

## 工作方式

DSS 是独立安装的社区插件，使用 [DeepSeek Harness（DSH）](https://github.com/deepseek-ai/deepseek-harness) 的原生 Agent、模型与工具能力。用户通过前台对话提出需求，Planner 规划并检查成果，Worker 在所选工作区执行。

任务目标、执行进展、已接受成果与工作记忆持续保留，为后续执行和任务接续提供依据。

### 核心能力

- **规划、执行与评价**：按目标拆分工作，支持并行执行、阶段检查、方法调整和最终交付。
- **任务控制与接续**：暂停、继续、取消和修订目标；查看需要补充的信息与已接受成果。
- **对话、历史与附件**：工作期间持续交流，按日期回看对话，浏览任务历史及已保存的成果。
- **工作记忆与技能**：保存和回查任务记录、工作规划随记与知识，积累可复用的技能。
- **可配置的工作环境**：选择模型、预设、工作区与 Worker 席位；模型提供者、工具权限和凭据沿用 DSH 配置。

## 工作模式

### Local

在当前 DSH 实例中保存任务状态并持续执行。对话、任务进度与成果可在同一界面中查看和管理。

### DSS-cah （实验性）

继承自 [CAH](https://github.com/Tests4gptplay/chat-agent-harness) 的远程作业模式，通过 Git 仓库传递任务、进展及成果，在相应 DSH 实例的工作区中执行，也支持多人共同开展工作。

试用时需配置专用私有仓库，并确认参与者的访问权限。

[操作指南](https://github.com/Tests4gptplay/deepseek-servant/blob/main/PRIVATE_GIT.md) · [已测场景与限制](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/testing/0.5.0.md)

## 0.6.0 的改进

- **按角色选择后台模型**：可分别设置 Organizer、Planner、Worker、Recorder 和 Helper；未单独指定时跟随前台模型。
- **Worker 生命周期管理**：可按需要设置软、硬上限。软上限提醒当前 Worker 整理进展并准备交接；硬上限由 Host 接续当前工作线。两项留空时沿用原有不设限行为。
- **接续稳定性**：持久化席位恢复去重；Local 角色通过 DSH Session 投影读取新增消息，继续沿用原任务、上下文和已有成果。
- **正式成果展示**：《王冠与辰星》长任务完成 Windows、Linux、Web 玩家包和完整 Godot 源码交付，DSS Showcase 提供实机截图、运行数据与下载入口。

[完整更新说明](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/releases/0.6.0.md) · [Worker 生命周期验收](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/testing/0.6.0-worker-lifecycle-acceptance.md) · [《王冠与辰星》Showcase](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/showcase/crown-and-morning-star/README.md) · [下载 0.6.0](https://github.com/Tests4gptplay/deepseek-servant/releases/tag/v0.6.0)

## 0.5.6 的改进

- **记录管理**：直接清理归档根目录，工作清单与缓存、心跳记录分类管理；新增「清理全部」。
- **任务与界面响应**：复用任务视图，优化归档投影，合并 Local/Git 重复查询和精确路径读取。
- **后台角色接续**：改善席位恢复与角色继续执行，保留原任务及已有进展。
- **代码与分发**：清理未引用的旧实现，统一公开包元数据和发布流程。

[完整更新说明](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/releases/0.5.6.md) · [复杂任务与压力验收](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/testing/0.5.6-complex-acceptance.md) · [下载 0.5.6](https://github.com/Tests4gptplay/deepseek-servant/releases/tag/v0.5.6)

## 0.5.5 的改进

- **取消运行时锁版**：继续使用 DSH 原生文件夹浏览组件，DSS 不再指定该组件的版本。
- **延续席位交接修复**：同一工作线换人不提前释放席位。

[完整更新说明与下载](https://github.com/Tests4gptplay/deepseek-servant/releases/tag/v0.5.5)

## 0.5.3 的改进（版本已撤下）

- **换人不丢席位**：同一任务线更换 Worker 时延续原席位，避免候补工作在两席仍占满时提前领工。
- **断点后接续**：交接中重启或后继唤起失败后重试，仍按原任务线接续，不重投。

## 0.5.2 的改进

- **任务与成果检索**：按标题或任务 ID 搜索当前任务和成果档案。
- **新任务优先显示**：有创建时间的任务按时间从新到旧排列。
- **原任务接续**：执行轮次结束却没有有效交接时，针对原任务排查；Worker 换人时沿用原工作线的席位，从已有进度继续。

[完整更新说明](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/releases/0.5.2.md) · [增量验收](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/testing/0.5.2.md)

## 0.5.1 的改进

- 优化前台响应、后台协作及归档收尾，减少 Git 协作中的重复访问和推送冲突。
- 修复连接状态指示，改善文件夹选择和记录搬迁；搬迁失败时可在设置页直接重试或放弃。

[完整更新说明](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/releases/0.5.1.md) · [测试环境与同场景对比](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/testing/0.5.1.md)

## 0.5.0 的改进

- **任务交付与后续整理分开**：成果先交付，记录整理随后继续。
- **历史记录与内容更新**：完善原文保留、按日期回看和任务历史，修正部分更新后仍显示旧内容的问题。
- **分类记录管理**：明确不同记录的清理范围，保留需要长期使用的技能与成果。
- **实验性远程作业**：完善 DSS-cah 的数据读写和状态更新。
- **Windows 启动兼容性**：默认 Python 不可用时，利用已有的可用环境恢复启动。

[完整更新说明 →](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/releases/0.5.0.md) · [实验结果与计时口径 →](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/testing/0.5.0.md)

## 安装与使用

在 DSH 中打开 **插件 → 添加插件**，输入：

```text
github:Tests4gptplay/deepseek-servant#v0.6.0
```

也可从 [0.6.0 正式发行页](https://github.com/Tests4gptplay/deepseek-servant/releases/tag/v0.6.0) 下载 [`deepseek-servant-0.6.0.tgz`](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/deepseek-servant-0.6.0.tgz)。npm 安装入口继续使用 `deepseek-servant` 或 `@tests4gptplay/deepseek-servant`，可用版本以 [deepseek-servant](https://www.npmjs.com/package/deepseek-servant) · [@tests4gptplay/deepseek-servant](https://www.npmjs.com/package/@tests4gptplay/deepseek-servant) 页面为准。

### 第一次使用### 第一次使用

1. 安装并启用后，从侧栏打开 **DeepSeek Servant**，选择可用模型与工作区。
2. 说明目标、交付物和验收要求。前台确认需求，Planner 拆分和检查工作，Worker 在指定工作区执行。
3. 在任务页查看进度、结果和需要补充的信息；继续交流、调整目标，或按需暂停、继续和取消。
4. 使用 DSS-cah 进行远程作业时，按操作指南连接仓库。

[Desktop / Web 安装与升级](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/INSTALLATION.md) · [使用指南](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/USAGE.md) · [下载 0.6.0](https://github.com/Tests4gptplay/deepseek-servant/releases/tag/v0.6.0)

### 环境与依赖

Python 解释器使用 DSH 配置或环境中已有版本。Node 依赖由 DSH 官方安装流程处理，包括 koffi。

Git 能力使用开源项目 **Dulwich**。Dulwich **1.2.21** 与 urllib3 **2.8.0** 随包提供，分别按 Apache-2.0 和 MIT 许可分发；随包第三方组件保留各自的版权及许可声明，详见[第三方声明](THIRD_PARTY_NOTICES.md)。Python 低于 3.12 时另需满足 `typing_extensions` 条件依赖。

已测环境与覆盖范围见 [0.6.0 Worker 生命周期验收](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/testing/0.6.0-worker-lifecycle-acceptance.md) 与 [DSS Showcase](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/showcase/README.md)。

## 记录与数据管理

任务、工作记忆、知识、完整对话和历史档案保存在所选记录位置。可通过 **Servant 记录管理**迁移记录，迁移不改变任务工作区。

记录统计与分类清理覆盖任务历史、聊天、工作清单与缓存、归档、调试记录等内容；「清理全部」同时处理相应类别和心跳目录。清理前确认所选范围，技能、知识、DSH 自身的会话日志及用户工作区保持原有管理方式。

[数据保留与清理](https://github.com/Tests4gptplay/deepseek-servant/blob/main/RETENTION.md)

## 技术评述与项目实践

当 AI 从回答问题走向工程、研究和创作任务，需要解决的不只是单次推理：工作如何跨越会话边界，成果如何被接续，遇到中断如何恢复，以及方法失效后如何重新选择路线。

[CAH](https://github.com/Tests4gptplay/chat-agent-harness) 与 DSS 围绕这些问题持续演进：以持久任务为中心，将模型推理、角色协作、工作记忆与执行环境分开考虑。CAH 提供长期任务和路线调整的实践，DSS 将这条技术路线带入 DSH 原生 Agent 环境。

**共同目标是让执行者可以更换、工作方法可以调整，任务接续时保留目标、进展与已有成果。**

[CAH / DSS 的技术框架与工程实践](https://github.com/Tests4gptplay/deepseek-servant/blob/7f499a83433481844c9643be93ff3a986a65e22b/docs/reviews/CAH-DSS-TECHNICAL-FRAMEWORK.zh-CN.md)

### 独立实践与架构趋同

DSS [v0.2.0（2026-10-26）](https://github.com/Tests4gptplay/deepseek-servant/releases/tag/v0.2.0) 已公开多角色协作、持久任务记录与异常接续。这条独立路线延续自 [CAH v1.0.4（2026-09-20）](https://github.com/Tests4gptplay/chat-agent-harness/releases/tag/v1.0.4)。

DeepSeek 于 2026-10-31 公开的 [Super-agent 研究原型](https://github.com/deepseek-ai/dsh-superagent-prototype) 在交互与执行分工、任务持久化和中断恢复等方面呈现相近方向。双方沿各自的工程路线，探索持续任务执行。

[CAH 公开运行记录](https://github.com/Tests4gptplay/chat-agent-harness-records)

## 验证与进一步了解

0.6.0 的 Worker 生命周期、热更新与重启接续见[本版验收记录](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/testing/0.6.0-worker-lifecycle-acceptance.md)；《王冠与辰星》展示了同一版本下的真实长任务、并行协作与跨平台交付。历史版本的专项验收继续按实际运行版本列出。

- [0.5.0 更新说明](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/releases/0.5.0.md)
- [使用指南](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/USAGE.md)
- [实现与验证记录](https://github.com/Tests4gptplay/deepseek-servant/blob/main/IMPLEMENTATION.md)
- [0.4.1 公开验证资料](https://github.com/Tests4gptplay/deepseek-servant/blob/d28a4d8538abc966608761bcfd60d568dec11cc9/docs/testing/EVIDENCE.md)

<details>
<summary>历史设计与开发资料</summary>

设计与验收资料：

- [v0.3.0 架构资料](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.3.0/DESIGN.md)
- [统一设计基线](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.3.0/docs/DSS_MASTER_DESIGN_20261025.md)
- [早期架构资料](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.3.0/docs/history/architecture-20261024.md)
- [alpha.40 验收](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.3.0/docs/acceptance-private-git-20261026.md)
- [alpha.39 验收](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.3.0/docs/acceptance-20261026.md)

</details>

## Showcase：持续任务实战

### 《王冠与辰星》：DSS 0.6.0 多角色长任务

这轮工作以 Godot 4.7 HD-2D JRPG 的持续制作和交付为目标。DSS 将制作与独立核验分成两条主线，让多个 Worker 同时推进，并在执行环境变化后继续沿用已有成果，最终整理出 Windows、Linux、Web 玩家包和完整源码。

<p align="center">
  <img src="docs/showcase/crown-and-morning-star/images/01-village.png" width="900" alt="《王冠与辰星》当前交付版实机画面：暮灯村">
</p>

- **总历时：** 21 小时 03 分 56.735 秒，包含等待、交接与环境恢复。
- **并行执行：** 每个任务配置 8 个 Worker 席位；记录到的同时在途峰值为 4 条 Worker 工作线，其中 3 条制作、1 条记录核验。
- **交付成果：** 567 个源码文件，共 129,334,255 字节；三平台玩家包与完整 Godot 工程已进入同一 0.6.0 Release。
- **任务接续：** 从原任务持续推进到制作、核验、归档全部完成，没有把恢复后的工作另起成新的成果线。

**[查看完整 Showcase、三张实机截图与运行记录](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/showcase/crown-and-morning-star/README.md)**

[Windows 玩家包](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Windows-20261130.zip) · [Linux 玩家包](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Linux-20261130.zip) · [Web 玩家包](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Web-20261130.zip) · [完整源码](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Source-20261130.zip) · [全部 Showcase](https://github.com/Tests4gptplay/deepseek-servant/blob/main/docs/showcase/README.md)

### 《鲸骨以北》：跨中断的长期接续

#### Dot 轮：跨四天接续到交付

制作与记录持续推进同一轮游戏任务。整轮 **94 小时 35 分 31 秒**；较早的现场核查见到同一宿主约 **29 小时 30 分钟未重启**，原任务仍有新产出。云环境回滚后沿原任务接续，最后正常交付并归档。

**[Dot 轮报告与实机截图](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/testing/0.5.2/dot-long-run/README.md)**

#### Work 轮：跨中断的接续与纠偏

以网页游戏制作为负载，观察 DSS 在环境和模型中断后续做同一个任务的过程。整轮历时 **41 小时 46 分 42 秒**，包含等待和恢复；原规划者实际读到 **71 次**成果交接。

[阅读完整测试报告](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/testing/0.5.2/work-long-run/REPORT.md) · [时间轴与证据索引](https://github.com/Tests4gptplay/deepseek-servant/blob/v0.5.6/docs/testing/0.5.2/work-long-run/README.md)

## 来源与开源许可

DeepSeek Servant 由 CAH 的 Agent 设计体系延伸而来，并通过 DSH 的原生能力实现持续任务执行。

代码采用 **AGPL-3.0-only**。商业许可另行商议。

角色美术与衍生图标单独采用 **CC BY-NC-SA 4.0**，保留署名链 **上善无形 → ZipZipPipe**；本项目图标与页面素材由 Tests4gptplay 提供并适配。再利用时请保留署名、注明修改，并遵守非商业性使用及相同方式共享条款。

[LICENSE](https://github.com/Tests4gptplay/deepseek-servant/blob/main/LICENSE) · [NOTICE](https://github.com/Tests4gptplay/deepseek-servant/blob/main/NOTICE) · [第三方声明](https://github.com/Tests4gptplay/deepseek-servant/blob/main/THIRD_PARTY_NOTICES.md)

## 支持项目 / Support

[GitHub Sponsors](https://github.com/sponsors/Tests4gptplay) · [Ko-fi](https://ko-fi.com/kou392350) · [支付宝 / Alipay](https://github.com/Tests4gptplay/deepseek-servant/blob/main/SPONSOR.md)
