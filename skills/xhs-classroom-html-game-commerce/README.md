# 「课堂玩点啥」小红书 HTML 商品运营 Skill 使用指南与提示词手册

本目录为全局 AI 技能 **`xhs-classroom-html-game-commerce`**，已自动被 Antigravity 发现，可在你电脑上的**任意新商品代码仓库**中直接调用。

---

## 一、新代码仓库从 0 到「商品上架 + 推流发布」完整操作步骤

> **怎么开始**：在 Antigravity 中直接打开你的**新商品代码仓库**（或在新对话中把新仓库路径发给 AI），按下面 6 步走完即可。前 5 步由 AI 自动完成材料、成品图与网盘交付包，第 6 步由你在百度网盘和小红书后台手动提交。

### 流程总览（AI 负责 vs 你手动负责）

| 阶段 | 谁来做 | 产出物 |
| :--- | :---: | :--- |
| **Step 1｜代码审计与建档** | AI | `docs/product-brief.md`（唯一事实档案）+ 离线 HTML 体积/零外链审计报告 |
| **Step 2｜上架硬门槛体检** | AI | 5 条上架硬拦截清单核查 + 双视角 6 问优化建议（有阻塞项先修代码） |
| **Step 3｜自动抓真截图 + 导出商品成品图 + 生成上架四件套** | AI | 原始 HTML 高清真截图 + `1242×1660` 商品成品图（≤9 张 PNG）+ ≤20 字商品名 + 商品描述 + 自动发货文案 |
| **Step 4｜一键生成网盘交付包** | AI | `[分类]-[商品简称]（离线版）/` 文件夹（不带版本号便于原链接升级；内含 `00-` 图文 PDF/TXT 说明书、`01-【下载后浏览器打开】..._v1.0.html`） |
| **Step 5｜生成首日 2 篇推流笔记 + 笔记封面成品图** | AI | 2 篇风格错开的防重推流笔记（标题/正文/标签/置顶评论）+ 对应 `1242×1660` 笔记封面 PNG |
| **Step 6｜网盘上传 & 小红书后台发布** | **你手动** | 上传交付包拿网盘链接 → 填进自动发货 → 小红书后台上架商品 → 买家视角实测下载打开 → 发布笔记挂商品卡 |

---

### 方式 A：分步推进（推荐，每一步都能把关，最不容易返工）

直接复制下面每一步的提示词，把 `[...]` 替换成你的实际信息发送即可：

#### Step 1：扫描新仓库、测体积查外链、建立唯一事实档案
> 请使用 `xhs-classroom-html-game-commerce` 技能。这是我的新商品代码仓库，最终交付的离线单文件是 `[如：dist/index.html 或 ./game_offline.html]`。请先运行 `scripts/build-delivery-pack.mjs --audit-only` 测量真实体积并检查是否存在外部网络资源外链，再结合仓库代码与文档，帮我生成 `docs/product-brief.md` 产品唯一事实档案。已确认事实和待验证项分开标明，不要猜测未实测的设备兼容性。

#### Step 2：上架前 5 条硬拦截核查 + 体验体检
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `docs/product-brief.md` 和代码，按 5 条上架硬拦截清单和用户视角 6 问帮我体检这款产品。明确区分「必须先修的上架阻塞项」和「可延后优化的小问题」。

*(如果这一步发现外链、出题逻辑或界面小问题，直接让 AI 修完并同步更新 `docs/product-brief.md`，再继续 Step 3。)*

#### Step 3：自动抓真截图 + 排版导出商品成品图 + 生成小红书上架四件套
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `docs/product-brief.md`：
> 1. 先调用 `scripts/capture-html.mjs` 打开 `[离线 HTML 路径]`，以 1920×1080 自动截取首页、设置界面、核心玩法、结算等真实高清截图保存到 `release/shots/`；
> 2. 基于这些真实截图，采用「AI 无字插画底图 + HTML 精准合成」模式（默认用 `assets/bg-cover-compact-3x4.jpg`，如需贴合新品专属主题可先用 Antigravity `image-generator` 或 Codex `image_gen` 生成 3:4 无字插画底图注入 `bgImage`），套用 `assets/` 里的商品首图卖点总览母版（立体木框黑板标题 + 暖黄用途胶囊 → 代表性原始实机画面 → 2 列 × 3 行卖点卡）与副图母版，按标准 7 张商品图结构渲染导出 1242×1660 PNG 到 `release/product-images/`（不要伪造或修改真实 UI，导出前按手机列表尺寸检查首图标题与卖点卡短标题，按手机点开尺寸检查说明与实机区域）；
> 3. 按小红书「创建商品/服务」表单输出可直接复制的四件套：① 商品名称（严格 ≤20 字，给 5 个备选并标字数）、② 完整商品描述（自动拼接底部通用「发货与使用说明」与品牌结语）、③ 成品图顺序清单、④「无需邮寄 + 自动发货」文案（网盘链接与提取码先留占位符）。

#### Step 4：一键生成网盘交付文件夹（含真实截图与步骤标注 PDF 说明书）
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `docs/product-brief.md`，复用 `release/shots/` 的真实界面截图，先为这款商品整理一份专属的《使用说明书与常见问题 FAQ》Markdown（关键设置/操作界面插入真实截图，并用 ` ```figure ` 标出步骤 1、2、3 与高亮框），再调用 `scripts/build-delivery-pack.mjs`（附带 `--preview-png` 核验标注无偏位）将 `[离线 HTML 路径]` 打包成规范的网盘分享目录输出到 `release/delivery/`（分类：`[数学/语文/英语/工具]`，商品简称：`[商品名]`，版本号：`[如：1.0]`，目录不带版本号、主程序自动命名为 `01-【下载后浏览器打开】..._v1.0.html`，并自动生成图文 PDF 说明书和纯文本速览）。

#### Step 5：生成首日 2 篇防重推流笔记 + 对应笔记封面成品图
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `docs/product-brief.md`：
> 1. 帮我写首日要发的 **2 篇风格错开的推流笔记**（标题严格 ≤20 字，自然讲清产品是什么、包含什么、为什么这么设计、解决什么痛点与价值，两篇在叙事顺序、展开重点和语气排版上错开，并附标签、置顶评论与事实核对清单）；
> 2. 复用 `release/shots/` 里的真实截图，调用 `scripts/capture-html.mjs` 和 `assets/note-cover-template.html`（两篇选不同底色主题与版式），为这 2 篇笔记各渲染导出 1 张 1242×1660 痛点封面成品图到 `release/note-covers/`。

#### Step 6：你手动完成最后 4 件平台实操（约 5 分钟）
1. **上传网盘**：把 `release/delivery/[分类]-[商品简称]（离线版）/` 整个文件夹上传到你百度网盘的 `课堂玩点啥/` 目录下，分享此文件夹拿链接与提取码（以后升新版直接在该文件夹内删旧传新，链接永久不变）；
2. **上架小红书商品**：在小红书后台「创建商品/服务」中：
   - 粘贴 Step 3 的商品名称（≤20 字）与商品描述；
   - 上传 `release/product-images/` 里的成品图（≤9 张）；
   - 发货方式勾选 **「无需邮寄」** → 关闭「买家自提」→ 点击 **「自动发货 → 去设置」**，粘贴自动发货文案并**替换真实网盘链接与提取码**；
3. **买家视角验收（不可跳过）**：亲自点开你填好的网盘链接，走一遍「保存/下载到本地 → 右键浏览器打开 → 全屏操作」，确认无误再上架；
4. **发布推流笔记**：上传 `release/note-covers/` 的封面图 + 真实界面截图（及可选 30～60 秒实操录屏），粘贴 Step 5 文案并关联刚上架的商品卡。

---

### 方式 B：一条龙偷懒版提示词（适合代码已测稳的小工具）

如果你已经确认离线 HTML 功能和素材版权都没问题，想一句指令把上架前全部文件一次性跑出来，直接复制下面这段：

> 请使用 `xhs-classroom-html-game-commerce` 技能，帮我为当前仓库做**完整新品上架与首发推流筹备**。交付离线 HTML 路径为 `[如：dist/index.html]`，商品名 `[如：识字大闯关]`，版本 `[如：v1.0]`，已实测环境为 `[如：Windows 11 + Edge/Chrome 横屏]`。请按顺序执行：
> 1. 审计离线 HTML 体积与零外链，建立 `docs/product-brief.md`；
> 2. 跑一遍 5 条上架硬拦截核查，如有阻塞项先停下来告诉我，无阻塞项则继续；
> 3. 调用 `scripts/capture-html.mjs` 自动截取真实高清界面到 `release/shots/`，并套用 `assets/` 母版导出商品主封面与副图成品 PNG 到 `release/product-images/`；
> 4. 输出小红书创建商品四件套文案（≤20 字商品名、完整商品描述、图序说明、自动发货文案占位版）；
> 5. 调用 `scripts/build-delivery-pack.mjs` 在 `release/delivery/` 生成网盘交付包（含图文 PDF 说明书与 TXT 速览）；
> 6. 生成首日 2 篇风格错开的防重推流笔记，并调用 `note-cover-template.html` 导出 2 张不同主题的笔记封面图到 `release/note-covers/`。

---

## 二、日常运营单点提示词（按需直达，不强行输出长报告）

> **调用原则**：在提问开头带上 `请使用 xhs-classroom-html-game-commerce 技能` 最稳妥；你只问标题就只给标题，只写两篇推流就只给两篇。

### 1. 每天发 2 篇防重推流笔记（高频常用）
- **带历史避重 + 自动出封面图（推荐）**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `docs/product-brief.md`，帮我写今天要发的 **2 篇防重推流笔记**（标题 ≤20 字，四要素齐全、两篇错开叙事顺序和展开重点），避开我最近发过的角度：`[粘贴前 3 天发过的标题或角度]`。同时基于 `release/shots/` 里的真实截图，调用 `scripts/capture-html.mjs` 和 `assets/note-cover-template.html` 为这两篇各导出 1 张不同底色主题的 1242×1660 封面图到 `release/note-covers/`。

### 2. 只要局部一小项（快速微调）
- **只要标题**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，基于 `docs/product-brief.md`，围绕「`[如：一年级 20 以内口算 / 课堂随机点名]`」只给我 5 个严格 ≤20 字、不夸大、风格不同的小红书标题，标出最推荐的 1 个。
- **只要封面大字**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，这张图是我截的「`[界面名称]`」，只给我 3 组能在手机双列缩略图一眼看清的封面主副标题。
- **单改某一张成品图**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，把 `release/product-images/02-xxx.png` 的主标题改成「`[新标题]`」，底色换成草绿色主题，重新用 `scripts/capture-html.mjs` 导出覆盖。

### 3. 策划一周选题（14 篇日更排期）
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `docs/product-brief.md`，结合近期教学节点「`[如：期末复习 / 期中口算 / 开学准备]`」，帮我排一周每天 2 篇共 14 篇不重复的推流选题表，每篇聚焦 1 个单点并注明所需真实截图。

### 4. 回复老师评论或私信咨询（如“普通希沃能不能用”）
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `docs/product-brief.md`，有老师问：「`[粘贴老师原话]`」，请严格按档案里的兼容性事实写一段简洁、友好、不乱打包票的回复。

### 5. 商品估价与小红书竞品对标定价
- **已有小红书竞品截图或清单（推荐，最准）**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `docs/product-brief.md`，结合我提供的小红书搜词截图 / 竞品信息：`[粘贴图片或竞品名、标价、主卖 SKU、销量、评论痛点]`，帮我剔除低价引流 SKU 与无效噪点，输出《商品估价与小红书竞品对标报告》（含首发尝鲜价、日常主售价、可选 SKU 与调价信号）。
- **暂时还没去小红书搜竞品（先初估 + 拿搜词清单）**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `docs/product-brief.md`，先按 L1～L4 产品层级给我一个无竞品样本的经验初估价格带，并列出 2～3 组小红书精准搜词，告诉我该截哪些页面发给你校准定价。

### 6. 复盘笔记数据 / 汇总教师反馈
- **数据复盘**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，这是我最近 `[X]` 篇笔记的后台数据：`[粘贴曝光、点击、收藏、商品点击、咨询、成交及评论疑问]`，帮我复盘，严格区分数据事实与推测，样本不够请直接说暂时无法判断，并给出下篇可执行的小改动。
- **教师反馈汇总**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，这是最近收到的老师评论与私信反馈：`[粘贴反馈记录]`，帮我归类排序成下版本迭代清单，并标出改完后需要同步更新 `product-brief.md`、商详还是 FAQ。

---

## 三、内置脚本手动命令速查（通常由 AI 自动调用，备用参考）

运行前提：本机已安装 **Node.js ≥ v22** 与 **Chrome 或 Microsoft Edge**（零额外 `npm install` 依赖）。

```powershell
# 1. 仅审计离线 HTML 真实体积与零外链
node C:\Users\huangyao.Deng\.gemini\config\skills\xhs-classroom-html-game-commerce\scripts\build-delivery-pack.mjs `
  --html ".\dist\index.html" --audit-only

# 2. 一键生成网盘交付目录（含真实截图/步骤标注 PDF 说明书与 TXT 速览，目录名不带版本号便于原链接升级）
node C:\Users\huangyao.Deng\.gemini\config\skills\xhs-classroom-html-game-commerce\scripts\build-delivery-pack.mjs `
  --html ".\dist\index.html" --category "数学" --name "小学数学运动会" --version "1.0" --manual ".\docs\manual.md" --out ".\release\delivery"

# 2b. 仅单独生成/调试图文说明书 PDF（可选输出预览图 PNG 核对步骤标注位置）
node C:\Users\huangyao.Deng\.gemini\config\skills\xhs-classroom-html-game-commerce\scripts\build-delivery-pack.mjs `
  --manual ".\docs\manual.md" --name "小学数学运动会" --pdf-out ".\release\manual.pdf" --preview-png ".\release\manual-preview.png"

# 3. 批量抓取游戏真实界面截图 / 批量渲染封面与副图成品 PNG
node C:\Users\huangyao.Deng\.gemini\config\skills\xhs-classroom-html-game-commerce\scripts\capture-html.mjs `
  --config ".\release\shots.json"
```

---

## 四、技能目录结构一览

- `SKILL.md`：主入口与调度规则（AI 自动读取）
- `README.md`：本文件（操作步骤 + 可直接复制的提示词手册）
- `references/`（7 份核心规范）：
  - `product-brief-template.md`：商品唯一事实档案模板（`product-brief.md`）
  - `01-user-review-and-production.md`：5 条上架硬拦截清单 + 用户视角 6 问体检 + 制作规范
  - `02-packaging-and-promotion.md`：商品包装 + 日更双更防重推流笔记 + 配图双交付标准
  - `03-delivery-aftersales-compliance.md`：网盘自动发货验收 + 客服回复 7 原则 + 合规售后与 FAQ
  - `04-pricing-competitor-review.md`：L1～L4 分层定价 + 小红书竞品去噪与对标估价 4 步法 + 事实/推测分离复盘 + 教师反馈汇总
  - `05-brand-guidelines.md`：「课堂玩点啥」品牌视觉与四类封面分级规范
  - `06-product-creation-template.md`：小红书创建商品四件套标准模板（≤20 字商品名、商品描述、0～9 张图、自动发货）
- `assets/`（品牌定稿素材与 4 套可注入渲染母版）：
  - `avatar-ketangwandiansha.jpg` / `avatar-ketangwandiansha-transparent.png` / `bg-cover-compact-3x4.jpg`（默认首图底图） / `bg-detail-campus-3x4.jpg`（默认副图同源晴空底图） / `bg-school-blackboard-3x4.jpg`（备用）
  - `product-cover-template.html`（商品主封面母版）
  - `product-detail-template.html`（商品功能详情副图母版）
  - `note-cover-template.html`（推流笔记痛点封面母版）
  - `manual-pdf-template.html`（买家使用说明书 A4 PDF 模板）
- `scripts/`（零依赖自动化脚本）：
  - `lib/cdp-browser.mjs`、`capture-html.mjs`、`build-delivery-pack.mjs`

---

## 五、长期维护的 3 个极简好习惯

1. **产品改版本，先改 `product-brief.md`**：只要改了人数、新增专题、修了 Bug 或新测了 Chrome/希沃真机，第一时间让 AI 更新该商品的 `product-brief.md`，再同步更新商详、说明书和客服话术。
2. **日更建个极简发帖流水账**：随手记下每天发过的标题和角度，写新笔记时贴给 AI 排重，连发一个月也不容易撞车。
3. **每次更新网盘文件，必走一次买家视角下载测试**：核对自动发货文案里的网盘链接与提取码有效、填入链接后未超过 500 字上限（文案不写死版本号与长文件名，替换新版 HTML 后无需同步改自动发货）。
