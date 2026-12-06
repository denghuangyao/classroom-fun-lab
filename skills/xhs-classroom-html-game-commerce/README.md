# 「课堂玩点啥」小红书 HTML 商品运营 Skill 使用指南与提示词手册

本目录为全局 AI 技能 **`xhs-classroom-html-game-commerce`**，已自动被 Antigravity 发现，可在你电脑上的**任意新商品代码仓库**中直接调用。

---

## 一、新代码仓库从 0 到「商品上架 + 推流发布」完整操作步骤

> **工作区约定（推荐运营总仓模式）**：
> - **研发代码仓**（如 `D:\Coding\study\yingyu_simple`、`D:\Coding\study\math-sports`）：专注源码、测试与构建离线 HTML；
> - **统一运营总仓**（默认 `D:\Coding\study\classroom-fun-lab`）：按商品为根存放 `products/<slug>/`（档案、商详、截图、商品图、各版本离线 HTML 源包 `builds/`、最新版网盘交付包 `delivery/`、单品笔记），并在 `account/` 下维护全账号唯一总台账 `account/publish-log.md`、复盘 `account/reviews/` 及不绑单品的通用痛点/合集笔记 `account/notes/`。
> - **日常写笔记/排期/复盘**：直接打开运营总仓 `D:\Coding\study\classroom-fun-lab` 即可跨所有商品统筹；代码仓打出的新版离线 HTML 建议统一放进 `products/<slug>/builds/`（已 `.gitignore` 仅本地留存，不污损 `delivery/` 且可保留历史版本），由 AI 直接基于 `builds/` 完成审计、抓图与 `delivery/` 打包（如在单品代码仓直接运行，自动兼容 `docs/` + `release/` 路径）。

### 流程总览（AI 负责 vs 你手动负责，以下默认按运营总仓路径书写，单仓模式自动兼容 `docs/` + `release/`）

| 阶段 | 谁来做 | 产出物 |
| :--- | :---: | :--- |
| **Step 1｜代码审计与建档** | AI | `products/<slug>/product-brief.md`（唯一事实档案）+ 离线 HTML 体积/零外链审计报告 |
| **Step 2｜上架硬门槛体检** | AI | 5 条上架硬拦截清单核查 + 双视角 6 问优化建议（有阻塞项先修代码） |
| **Step 3｜自动抓真截图 + 导出商品成品图 + 生成并存档上架四件套** | AI | 原始 HTML 高清真截图（`shots/`）+ `1242×1660` 商品成品图（`product-images/`，≤9 张 PNG）+ `products/<slug>/product-listing.md`（≤20 字商品名 + 商品描述 + 自动发货文案存档） |
| **Step 4｜一键生成网盘交付包** | AI | `products/<slug>/delivery/[分类]-[商品简称]（离线版）/` 文件夹（不带版本号便于原链接升级；内含 `00-` 图文 PDF/TXT 说明书、`01-【下载后浏览器打开】..._v1.0.html`） |
| **Step 5｜生成并存档首发 2 篇错峰笔记（1 篇不挂链蓄水 + 1 篇挂链卖货）+ 封面成品图** | AI | `products/<slug>/notes/YYYY-MM-DD-NN-[类型]-[短主题]/`（每篇独立目录含 `note.md` + `cover.png` + 按需 `images/` / `video.mp4`）+ `account/publish-log.md` 全账号总台账 |
| **Step 6｜网盘上传 & 小红书后台发布（卡时段 + 执行黄金 60 分钟互动）** | **你手动** | 上传交付包拿网盘链接 → 填进自动发货 → 小红书后台上架商品 → 买家视角实测下载打开 → 卡 19:00～21:00（或 12:00～13:30）错天发布笔记并执行发布后 5 步冷启动互动 |

---

### 方式 A：分步推进（推荐，每一步都能把关，最不容易返工）

直接复制下面每一步的提示词，把 `[...]` 替换成你的实际信息发送即可（在运营总仓 `D:\Coding\study\classroom-fun-lab` 中运行；如在独立单品仓运行，将 `products/[商品slug]/` 换为 `docs/`、`release/` 即可）：

#### Step 1：扫描新仓库、测体积查外链、建立唯一事实档案
> 请使用 `xhs-classroom-html-game-commerce` 技能。这是我的新商品（slug：`[商品slug]`），代码仓位于 `[如：D:\Coding\study\xxx]`，最终交付的离线单文件位于 `[如：D:\Coding\study\xxx\dist\index.html]`。请先运行 `scripts/build-delivery-pack.mjs --audit-only` 测量真实体积并检查是否存在外部网络资源外链，再结合仓库代码与文档，帮我生成 `products/[商品slug]/product-brief.md` 产品唯一事实档案（把代码仓路径和离线 HTML 路径一并记入第 1 节方便后续双仓同步）。已确认事实和待验证项分开标明，不要猜测未实测的设备兼容性。

#### Step 2：上架前 5 条硬拦截核查 + 体验体检
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `products/[商品slug]/product-brief.md` 和代码，按 5 条上架硬拦截清单和用户视角 6 问帮我体检这款产品。明确区分「必须先修的上架阻塞项」和「可延后优化的小问题」。

*(如果这一步发现外链、出题逻辑或界面小问题，直接让 AI 修完并同步更新 `products/[商品slug]/product-brief.md`，再继续 Step 3。)*

#### Step 3：自动抓真截图 + 排版导出商品成品图 + 生成小红书上架四件套
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `products/[商品slug]/product-brief.md`：
> 1. 先调用 `scripts/capture-html.mjs` 打开 `[离线 HTML 路径]`，以 1920×1080 自动截取首页、设置界面、核心玩法、结算等真实高清截图保存到 `products/[商品slug]/shots/`；
> 2. 基于这些真实截图，采用「AI 无字插画底图 + HTML 精准合成」模式（默认用 `assets/bg-cover-compact-3x4.jpg`，如需贴合新品专属主题可先用 Antigravity `image-generator` 或 Codex `image_gen` 生成 3:4 无字插画底图注入 `bgImage`），套用 `assets/` 里的商品首图卖点总览母版（立体木框黑板标题 + 暖黄用途胶囊 → 代表性原始实机画面 → 2 列 × 3 行卖点卡）与副图母版，按标准 7 张商品图结构渲染导出 1242×1660 PNG 到 `products/[商品slug]/product-images/`（不要伪造或修改真实 UI，导出前按手机列表尺寸检查首图标题与卖点卡短标题，按手机点开尺寸检查说明与实机区域）；
> 3. 按小红书「创建商品/服务」表单输出可直接复制的四件套，并同步存档到 `products/[商品slug]/product-listing.md`：① 商品名称（严格 ≤20 字，给 5 个备选并标字数）、② 完整商品描述（严格 ≤950 字符，自动拼接底部通用「发货与使用说明」与品牌结语）、③ 成品图顺序清单、④「无需邮寄 + 自动发货」文案（网盘链接与提取码先留占位符）。

#### Step 4：一键生成网盘交付文件夹（含真实截图与步骤标注 PDF 说明书）
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `products/[商品slug]/product-brief.md`，复用 `products/[商品slug]/shots/` 的真实界面截图，先为这款商品整理一份专属的《使用说明书与常见问题 FAQ》Markdown 保存到 `products/[商品slug]/manual.md`（关键设置/操作界面插入真实截图，并用 ` ```figure ` 标出步骤 1、2、3 与高亮框），再调用 `scripts/build-delivery-pack.mjs`（附带 `--preview-png` 核验标注无偏位）将 `[离线 HTML 路径]` 打包成规范的网盘分享目录输出到 `products/[商品slug]/delivery/`（分类：`[数学/语文/英语/工具]`，商品简称：`[商品名]`，版本号：`[如：1.0]`，目录不带版本号、主程序自动命名为 `01-【下载后浏览器打开】..._v1.0.html`，并自动生成图文 PDF 说明书和纯文本速览）。

#### Step 5：生成首发 2 篇错峰笔记（1 不挂链 + 1 挂链）+ 封面成品图与互动脚本
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `products/[商品slug]/product-brief.md` 和全账号总台账 `account/publish-log.md`：
> 1. 帮我写首发错峰发布的 **2 篇去说明书化、头尾完全不重复的笔记**（遵守每 10 篇 3-4-3 挂链控比，**1 篇不挂商品链接的纯展示/痛点共鸣蓄水帖 + 1 篇挂商品链接的实拍/录屏演示卖货帖**，建议分两天在 19:00～21:00 发布；**正文平台硬上限严格 ≤1000 字含标签，每篇只打透 1 个切口不堆砌全功能**；重点词前置标题严格 ≤20 字；不含说明书腔和出售/可私/闲置等营销词；附带置顶评论及**发布后黄金 60 分钟互动执行包**：老师群自然分享话术、场景化回复参考、垂直热门笔记同行感评论），按「一篇笔记一个文件夹」分别存档到 `products/[商品slug]/notes/YYYY-MM-DD-NN-[类型]-[短主题]/note.md`，同时自动追记 `account/publish-log.md` 总台账；
> 2. 复用 `products/[商品slug]/shots/` 里**正在 PK/抢答的高冲突实战截图**（若有投屏实拍/录屏动态帧则优先用 `poster` 满屏布局，否则优先用 `spotlight` 教室大屏黑框+局部 `crop` 放大特写布局），调用 `scripts/capture-html.mjs` 和 `assets/note-cover-template.html`，必须带「立体描边情绪大字 + 直白产品身份条（学科/年级/形态）+ 1～2 个画面看点气泡（`callouts`）」，两篇选不同高反差底色主题（如 `vivid / coral / chalk`），将 2 张 1242×1660 封面图直接渲染导出为各自笔记目录下的 `cover.png`（专属配图放同目录 `images/`）并按手机双列缩略图目测验收。

#### Step 6：你手动完成最后 4 件平台实操（约 5 分钟 + 发布后 60 分钟互动）
1. **上传网盘**：把 `products/[商品slug]/delivery/[分类]-[商品简称]（离线版）/` 整个文件夹上传到你百度网盘的 `课堂玩点啥/` 目录下，分享此文件夹拿链接与提取码（以后升新版直接在该文件夹内删旧传新，链接永久不变）；
2. **上架小红书商品**：在小红书后台「创建商品/服务」中：
   - 粘贴 Step 3 的商品名称（≤20 字）与商品描述；
   - 上传 `products/[商品slug]/product-images/` 里的成品图（≤9 张）；
   - 发货方式勾选 **「无需邮寄」** → 关闭「买家自提」→ 点击 **「自动发货 → 去设置」**，粘贴自动发货文案并**替换真实网盘链接与提取码**；
3. **买家视角验收（不可跳过）**：亲自点开你填好的网盘链接，走一遍「保存/下载到本地 → 右键浏览器打开 → 全屏操作」，确认无误再上架；
4. **卡时段错峰发布 + 执行黄金 60 分钟互动**：优先在 **19:00～21:00**（次选 **12:00～13:30**，避开 6:00～8:00）先发不挂链蓄水帖，隔天再发挂链卖货帖（每周总发帖严格 ≤ 5 篇）；每篇发完立刻执行「5 分钟小号搜标题查收录 → 10 分钟自留置顶评论 → 30 分钟自然分享 2～3 个老师群 → 1 小时内带场景秒回评论私信 → 6 小时内到垂直热门笔记留同行感评论」。

---

### 方式 B：一条龙偷懒版提示词（适合代码已测稳的小工具）

如果你已经确认离线 HTML 功能和素材版权都没问题，想一句指令把上架前全部文件一次性跑出来，直接复制下面这段：

> 请使用 `xhs-classroom-html-game-commerce` 技能，帮我为新商品（slug：`[商品slug]`）做**完整新品上架与首发推流筹备**。交付离线 HTML 路径为 `[如：D:\Coding\study\xxx\dist\index.html]`，商品名 `[如：识字大闯关]`，版本 `[如：v1.0]`，已实测环境为 `[如：Windows 11 + Edge/Chrome 横屏]`。请按顺序执行并落盘到 `products/[商品slug]/`（如在单品代码仓运行则自动兼容 `docs/` + `release/`）：
> 1. 审计离线 HTML 体积与零外链，建立 `products/[商品slug]/product-brief.md`；
> 2. 跑一遍 5 条上架硬拦截核查，如有阻塞项先停下来告诉我，无阻塞项则继续；
> 3. 调用 `scripts/capture-html.mjs` 自动截取真实高清界面到 `products/[商品slug]/shots/`，并套用 `assets/` 母版导出商品主封面与副图成品 PNG 到 `products/[商品slug]/product-images/`；
> 4. 输出小红书创建商品四件套文案（≤20 字商品名、≤950 字符商品描述、图序说明、自动发货文案占位版）并存档到 `products/[商品slug]/product-listing.md`；
> 5. 调用 `scripts/build-delivery-pack.mjs` 在 `products/[商品slug]/delivery/` 生成网盘交付包（含图文 PDF 说明书与 TXT 速览）；
> 6. 读取 `account/publish-log.md` 生成首发 2 篇错峰笔记（1 篇不挂链纯展示/痛点蓄水 + 1 篇挂链演示卖货，头尾不重复，含置顶评论与黄金 60 分钟互动执行包），按「一篇一目录」分别存档到 `products/[商品slug]/notes/YYYY-MM-DD-NN-[类型]-[短主题]/`（内含 `note.md` 与 `cover.png`）并自动追记 `account/publish-log.md` 总台账。

---

## 二、日常运营单点提示词（按需直达，不强行输出长报告）

> **调用原则**：在提问开头带上 `请使用 xhs-classroom-html-game-commerce 技能` 最稳妥；你只问标题就只给标题，只写两篇推流就只给两篇。

### 1. 日常写笔记（直接打开运营总仓 `classroom-fun-lab`，全账号 3-4-3 控比 + 自动存档排重）
- **单品笔记 + 封面图 + 互动脚本 + 自动存档排重（高频推荐）**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `products/[商品slug]/product-brief.md` 和全账号总台账 `account/publish-log.md`（自动检查全账号本周发帖篇数、挂链比例并避开历史标题与头尾句），帮我写 **1 篇 `[产品卖货-挂链接 / 纯展示干货-不挂链接 / 老师痛点共鸣-不挂链接]` 笔记**（**正文硬上限 ≤1000 字含标签**且控在 80～280 字短篇幅、**只打透 1 个切口不罗列功能清单**、**开头钩子与结尾收口完全不同于历史台账**，不含说明书腔和出售/可私/闲置等营销词）。请按「一篇笔记一个文件夹」创建 `products/[商品slug]/notes/YYYY-MM-DD-NN-[类型]-[短主题]/`，将完整笔记（含置顶评论、推荐发布时段及**发布后黄金 60 分钟互动执行包**）写入 `note.md`，基于 `products/[商品slug]/shots/` 真实截图导出高反差封面图为同目录 `cover.png`（若有专属副图放同目录 `images/`），并自动追记 `account/publish-log.md`。
- **账号权重修复（不绑单品的纯老师痛点共鸣 / 不挂链纯展示笔记）**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，读取全账号总台账 `account/publish-log.md`（及对应商品 `products/[商品slug]/product-brief.md`，若为纯通用老师痛点帖可不绑单品）。我最近连续发了好几条挂商品链接的产品笔记，目前曝光/转化不高，请帮我策划并写出接下来用于拉回权重的 **2～3 条不挂商品链接的纯展示/短视频或老师痛点共鸣笔记**（零推销、强画面/强共鸣、头尾各不相同），注明错天发布时段（避开早 6:00～8:00），配好每篇的置顶互动评论与发布后 60 分钟互动话术，单品帖存 `products/[商品slug]/notes/`、通用痛点帖存 `account/notes/`，并追记 `account/publish-log.md`。

### 2. 只要局部一小项（快速微调）
- **只要标题**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，基于 `products/[商品slug]/product-brief.md`，围绕「`[如：一年级 20 以内口算 / 课堂随机点名]`」只给我 5 个严格 ≤20 字、不夸大、风格不同的小红书标题，标出最推荐的 1 个。
- **只要封面大字**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，这张图是我截的「`[界面名称]`」，只给我 3 组能在手机双列缩略图一眼看清的封面主副标题。
- **单改某一张成品图**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，把 `products/[商品slug]/product-images/02-xxx.png` 的主标题改成「`[新标题]`」，底色换成草绿色主题，重新用 `scripts/capture-html.mjs` 导出覆盖。

### 3. 策划全账号周期选题与发帖排期（每周 3～5 篇 · 10 篇 3-4-3 控比）
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取全账号总台账 `account/publish-log.md` 和 `products/` 下各商品的 `product-brief.md`，结合近期教学节点「`[如：期末复习 / 期中口算 / 公开课热身]`」，按**全账号每周 3～5 篇（绝不超过 5 篇）**、每 10 篇严控 **3～4 篇挂链卖货 / 3～4 篇不挂链纯展示干货 / 2～3 篇不挂链老师痛点共鸣** 的比例，帮我排一份跨商品的完整周期选题表，注明所属商品（或通用）、建议发布时段（19:00～21:00 或 12:00～13:30）、是否挂商品链接、唯一单点切口、叙事节奏与所需真实截图/录屏。

### 4. 回复老师评论或私信咨询（如“普通希沃能不能用”）
> 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `products/[商品slug]/product-brief.md`，有老师问：「`[粘贴老师原话]`」，请严格按档案里的兼容性事实写一段简洁、友好、不乱打包票的回复。

### 5. 商品估价与小红书竞品对标定价
- **已有小红书竞品截图或清单（推荐，最准）**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `products/[商品slug]/product-brief.md`，结合我提供的小红书搜词截图 / 竞品信息：`[粘贴图片或竞品名、标价、主卖 SKU、销量、评论痛点]`，帮我剔除低价引流 SKU 与无效噪点，输出《商品估价与小红书竞品对标报告》（含首发尝鲜价、日常主售价、可选 SKU 与调价信号）。
- **暂时还没去小红书搜竞品（先初估 + 拿搜词清单）**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `products/[商品slug]/product-brief.md`，先按 L1～L4 产品层级给我一个无竞品样本的经验初估价格带，并列出 2～3 组小红书精准搜词，告诉我该截哪些页面发给你校准定价。

### 6. 复盘笔记数据 / 汇总教师反馈
- **数据复盘**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，这是我最近 `[X]` 篇笔记的后台数据：`[粘贴曝光、点击、收藏、商品点击、咨询、成交及评论疑问]`，帮我复盘，严格区分数据事实与推测，样本不够请直接说暂时无法判断，并给出下篇可执行的小改动。
- **教师反馈汇总**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，这是最近收到的老师评论与私信反馈：`[粘贴反馈记录]`，帮我归类排序成下版本迭代清单，并标出改完后需要同步更新 `product-brief.md`、商详还是 FAQ。

### 7. 代码仓 ↔ 运营总仓双仓同步（版本升级 / 反馈回传）
- **正向同步（把代码仓打出的新版 HTML 放进 `products/<slug>/builds/` 后，在运营总仓按影响面增量同步）**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，为商品 `[商品slug]` 做 **`[旧版本，如 v1.0]` → `[新版本，如 v1.1]` 双仓版本同步**。我已把新版离线 HTML 放进 `products/[商品slug]/builds/[新版文件名.html]`（若尚未复制则请先从代码仓同步归档到 `builds/`），请先读取 `products/[商品slug]/product-brief.md` 中的代码仓路径并结合最近改动（`[简述本次修改点，或直接读代码仓最近 git log]`）按顺序执行：
  > 1. 运行 `scripts/build-delivery-pack.mjs --audit-only` 重测新版 HTML 体积并核查零外链；
  > 2. 更新 `products/[商品slug]/product-brief.md`（版本号、更新日期、实测体积、功能/兼容性变动，并在第 6 节登记变更与同步核对项）；
  > 3. **按影响面精准增量更新**（未受影响的材料不重做，历史已发笔记不改）：
  >    - 若界面/交互/玩法有变化：重抓受影响界面到 `shots/`，重渲染对应 `product-images/`，并同步更新 `manual.md`；
  >    - 若功能范围/适用场景/边界有变化：同步更新 `product-listing.md`；
  >    - 重新调用 `scripts/build-delivery-pack.mjs` 生成新版 `delivery/` 网盘交付包，并列出我需要去网盘/小红书后台手动替换的最小清单。
  - *（手动收尾：网盘进入原商品文件夹删旧版 HTML、传新版 HTML；若说明书有变则一并替换 PDF；因交付目录名、自动发货文案与说明书均不写死版本号，链接与自动发货文案无需改动，最后走一遍买家视角下载测试即可。）*
- **反向同步（运营总仓收集的老师反馈 / 复盘结论 → 输出代码仓修改清单）**：
  > 请使用 `xhs-classroom-html-game-commerce` 技能，读取 `products/[商品slug]/product-brief.md`，把我刚收集到的老师反馈/问题整理存档到 `account/reviews/`：`[粘贴反馈或复盘记录]`。请按 Bug / 需求 / 兼容性 / 购买疑问归类并标明优先级，单独输出一份可直接粘贴给 `[商品slug]` 代码仓的「研发修改清单」，同时列出代码改完后需要回到运营总仓同步更新的文件清单。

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
  - `02-packaging-and-promotion.md`：商品包装 + 3-4-3 挂链控比推流笔记 + 黄金 60 分钟互动 SOP + 配图双交付标准
  - `03-delivery-aftersales-compliance.md`：网盘自动发货验收 + 客服与评论场景化回复 8 原则 + 合规售后与 FAQ
  - `04-pricing-competitor-review.md`：L1～L4 分层定价 + 小红书竞品去噪与对标估价 4 步法 + 事实/推测分离复盘 + 教师反馈汇总
  - `05-brand-guidelines.md`：「课堂玩点啥」品牌视觉与四类封面分级规范
  - `06-product-creation-template.md`：小红书创建商品四件套标准模板（≤20 字商品名、商品描述、0～9 张图、自动发货）
- `assets/`（品牌定稿素材与 5 套可注入渲染母版）：
  - `avatar-ketangwandiansha.jpg` / `avatar-ketangwandiansha-transparent.png` / `bg-cover-compact-3x4.jpg`（默认首图底图） / `bg-detail-campus-3x4.jpg`（默认副图同源晴空底图） / `bg-school-blackboard-3x4.jpg`（备用）
  - `product-cover-template.html`（商品主封面卖点总览母版）
  - `product-detail-template.html`（商品功能详情副图母版）
  - `note-cover-template.html`（推流笔记高点击封面母版）
  - `note-collage-template.html`（推流笔记双图拼图副图母版）
  - `manual-pdf-template.html`（买家使用说明书 A4 PDF 模板）
- `scripts/`（零依赖自动化脚本）：
  - `lib/cdp-browser.mjs`、`capture-html.mjs`、`build-delivery-pack.mjs`

---

## 五、长期维护的 3 个极简好习惯

1. **产品改版本，先改 `product-brief.md`**：只要改了人数、新增专题、修了 Bug 或新测了 Chrome/希沃真机，第一时间让 AI 更新该商品的 `product-brief.md`，再同步更新商详、说明书和客服话术。
2. **善用运营总仓与 `account/publish-log.md` 全账号总台账**：商品上架文案自动留档在 `products/<slug>/product-listing.md`，每篇单品笔记收拢在 `products/<slug>/notes/`、通用痛点/合集笔记收拢在 `account/notes/`，统一追记 `account/publish-log.md`；发布完成后随手把对应行状态从 `待发布` 改成 `已发布`，AI 下次写笔记就会自动替你跨商品控周频（≤ 5 篇）、控挂链比例（3-4-3）并避开历史头尾重复。
3. **每次更新网盘文件，必走一次买家视角下载测试**：核对自动发货文案里的网盘链接与提取码有效、填入链接后未超过 500 字上限（文案不写死版本号与长文件名，替换新版 HTML 后无需同步改自动发货）。
