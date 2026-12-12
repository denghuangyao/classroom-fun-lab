# 课堂玩点啥｜小红书课堂互动工具运营总仓

本仓库用于统一管理「课堂玩点啥」旗下全部 HTML 课堂互动商品的产品档案、商品发布包、推流笔记、视觉素材、数据复盘与运营 Skill，与各产品的独立代码仓库解耦。

## 目录结构（按商品为根 + 账号全局台账）

```text
classroom-fun-lab/
├─ account/                              # 账号级全局运营（跨商品统筹）
│  ├─ publish-log.md                     # 全账号唯一发帖与 3-4-3 挂链控比总台账
│  ├─ reviews/                           # 阶段数据复盘与教师反馈汇总
│  └─ notes/                             # 不绑定单品的「纯老师痛点共鸣 / 多品合集」笔记
├─ products/                             # 按商品为根（每个商品完全自包含）
│  ├─ yingyu-simple/                     # 英语单词互动课堂
│  │  ├─ product-brief.md                # 唯一事实档案（SSOT）
│  │  ├─ product-listing.md              # 小红书商品发布四件套定稿
│  │  ├─ manual.md                       # 买家使用说明书与 FAQ 源稿
│  │  ├─ shots/                          # 产品原始高清截图库（多篇共用）
│  │  ├─ product-images/                 # 商品详情成品图（≤9 张）
│  │  ├─ builds/                         # 各版本离线 HTML 源包归档（已 .gitignore，仅本地留存）
│  │  ├─ delivery/                       # 最新版网盘交付包（由 builds/ 一键生成，已 .gitignore）
│  │  └─ notes/                          # 本商品专属推流笔记（一篇一目录）
│  │     └─ YYYY-MM-DD-NN-[类型]-[短主题]/
│  │        ├─ note.md                   # 标题/正文/标签/置顶评论/60分钟互动包
│  │        ├─ cover.png                 # 主封面图
│  │        ├─ images/                   # 本篇专属配图/拼图（按需）
│  │        └─ video.mp4                 # 本篇演示视频（按需，已 .gitignore）
│  └─ math-sports/                       # 小学数学运动会
│     └─ ...
├─ skills/                               # 运营 Skill 源码备份（与全局 ~/.gemini/config/skills/ 同步）
├─ materials/                            # 体系规划与需求文档
└─ thinking/                             # 运营思考沉淀
```

## 研发仓 vs 运营总仓分工

- **各产品代码仓库**（如 `D:\Coding\study\yingyu_simple`、`D:\Coding\study\math-sports`）：只负责源码开发、自动化测试与构建单文件离线 HTML。
- **本运营总仓**（`D:\Coding\study\classroom-fun-lab`）：统一负责产品建档、商品包装、全账号选题排期、推流笔记归档、发帖控比与数据复盘。

## 日常核心纪律

1. **先读总台账再写笔记**：每次创作新笔记或排期前先读 [account/publish-log.md](./account/publish-log.md)，严控**每周 ≤ 5 篇**、每 10 篇 **3～4 篇挂链产品 / 3～4 篇不挂链纯展示干货 / 2～3 篇不挂链老师痛点共鸣**，且每篇开头钩子与结尾收口不得重复。
2. **发布后随手改状态**：发完笔记后，将 `account/publish-log.md` 中对应行状态更新为 `已发布`，并严格执行发布后黄金 60 分钟互动 SOP。
3. **付费交付物不入 Git**：`**/builds/`、`**/delivery/` 与 `*.mp4` 已在 `.gitignore` 中排除，避免大文件膨胀及付费成品外泄（同时建议本 GitHub 仓库保持 Private 私有）。

## 同步本地 Skill 到本仓库

在 PowerShell 中执行以下命令，将本地全局 Skill 镜像同步到本仓库的 `skills/` 目录：

```powershell
robocopy "C:\Users\huangyao.Deng\.gemini\config\skills\xhs-classroom-html-game-commerce" `
         "D:\Coding\study\classroom-fun-lab\skills\xhs-classroom-html-game-commerce" `
         /MIR /R:1 /W:1
```

> 说明：`/MIR` 为镜像同步（同步新增与修改，并删除目标目录中多余的文件），`/R:1 /W:1` 表示失败重试 1 次、间隔 1 秒。
