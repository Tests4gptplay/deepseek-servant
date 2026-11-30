# 《王冠与辰星》：DSS 0.6.0 多角色长任务 Showcase

[English](README.en.md) · [Showcase 总览](../README.md) · [返回 DeepSeek Servant](../../../README.md) · [0.6.0 Release](https://github.com/Tests4gptplay/deepseek-servant/releases/tag/v0.6.0)

这次 Showcase 用一款 Godot 4.7 HD-2D JRPG 的持续制作和交付，展示 DSS 如何把一个长任务拆成制作与核验两条主线，让多个 Worker 同时推进，并在执行环境变化后继续沿用已有成果，最终交付三平台玩家包和完整源码。

## 直接下载

| 内容 | 用途 | 大小 |
| --- | --- | ---: |
| [Windows 玩家包](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Windows-20261130.zip) | 解压后在 Windows 运行 | 120,828,205 字节 |
| [Linux 玩家包](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Linux-20261130.zip) | 解压后在 Linux 运行 | 111,177,259 字节 |
| [Web 玩家包](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Web-20261130.zip) | 解压后通过本地或网站 HTTP 服务打开 | 92,985,756 字节 |
| [完整源码](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Source-20261130.zip) | Godot 4.7 工程、脚本与运行素材 | 以 Release 资产为准 |
| [SHA-256 校验表](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/SHA256SUMS.txt) | 核对下载文件 | — |

DSS 插件本体可从同一 [0.6.0 Release](https://github.com/Tests4gptplay/deepseek-servant/releases/tag/v0.6.0) 下载，安装入口见[项目首页](../../../README.md#安装与使用)。

## 实机画面

### 暮灯村

![暮灯村实机画面](images/01-village.png)

### 风栈镇

![风栈镇实机画面](images/02-windwharf.png)

### 白钟王城

![白钟王城实机画面](images/03-capital.png)

## 本轮成果

| 项目 | 结果 |
| --- | --- |
| 运行版本 | DSH 0.2.3-alpha.3 + DSS 0.6.0 |
| 总历时 | 21 小时 03 分 56.735 秒，包含等待、交接与环境恢复 |
| 任务结构 | 游戏制作主线 + 独立记录与核验主线 |
| Worker 席位 | 每个任务配置 8 席 |
| 同时在途峰值 | 4 条 Worker 工作线：3 条制作、1 条记录核验 |
| 源码规模 | 567 个文件，129,334,255 字节 |
| 玩家交付 | Windows、Linux、Web |
| 收尾结果 | 原制作任务、记录任务、Recorder 与 Cleaner 全部完成；191 条归档引用完成核验 |

8 席表示本轮可用的并行容量；实测峰值 4 表示同一时刻真正处于执行中的 Worker 工作线数量。这里分别列出容量和实际使用量，便于直接看出本轮并行程度。

## DSS 如何推进这项任务

1. **理解目标并持续保留任务状态**：围绕游戏制作、画面与交付要求维护同一个原任务。
2. **拆分制作与核验**：制作线推进场景、脚本、资源和跨平台构建；记录线独立整理进度、并行数据与交付证据。
3. **并行推进**：多条 Worker 工作线同时处理制作、检查和记录，Planner 持续验收阶段成果。
4. **接上已有成果**：执行环境变化后继续使用已经完成的工程与记录，从原任务的现有进度往下做。
5. **统一交付与归档**：整理完整工程、三个玩家包、截图、校验信息和 Showcase，并完成最终归档。

## 交付核验

- 源码统计与最终工程指纹一致：567 个文件，129,334,255 字节。
- Linux 与 Web 构建完成实际运行检查。
- Windows 构建完成导出、解包与 SHA-256 核对。
- 三个平台的玩家包、完整源码和校验表统一放在 0.6.0 Release，公开入口不依赖其他私有目录。

[查看 0.6.0 更新说明](../../releases/0.6.0.md) · [查看 Worker 生命周期验收](../../testing/0.6.0-worker-lifecycle-acceptance.md)
