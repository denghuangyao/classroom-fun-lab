---
name: xhs-classroom-html-game-commerce
description: >-
  用于「课堂玩点啥」在小红书个人售卖小学学科课堂互动游戏（数学、语文、英语等）及课堂管理通用工具
  （点名、分组、抽奖、积分榜、倒计时等）HTML 单文件数字商品的运营规则与工作流技能。
  当用户需要从离线 HTML 建立产品事实档案（product-brief.md）、做产品体验与上架前核查、
  结合小红书竞品信息做商品估价与定价建议、创建小红书商品（≤20字商品名称、含发货与使用说明的商品描述、
  0～9张商品图、无需邮寄与自动发货设置）、生成商品发布包、撰写小红书笔记、产出配图方案或成品图规范、
  策划选题、回复教师咨询、制定网盘自动发货与合规售后规则、汇总教师反馈或做数据复盘时，使用本技能。
---

# 课堂玩点啥｜小红书课堂互动 HTML 商品运营技能

本技能以**单入口 + 按需加载参考模块**运行，兼顾“新产品完整上架”与“日常单点运营任务”。

## 一、核心原则与硬性边界

1. **产品档案（`product-brief.md`）是唯一事实来源（SSOT）**：
   - 每款商品在各自目录维护唯一一份 `product-brief.md`（空白模板见 [product-brief-template.md](./references/product-brief-template.md)），记录交付版本号、研发代码仓与离线 HTML 路径（双仓同步锚点）、实测文件大小（仅内部留档）、核心功能、未做项边界（仅内部防夸大核对与客服被问时如实答复）、三类兼容性状态（已测试通过 / 理论上可运行未实测 / 尚未验证或不支持）、交付清单与证据来源。
   - 写笔记、做商详、出配图或答复“普通希沃能不能用”时，**只读取该档案中的对应字段**，不得跨产品套用示例参数。
   - 产品更新版本后，必须先更新 `product-brief.md`，再同步核对受影响的商品页、FAQ、客服话术和配图。
2. **区分「首发硬检查项」与「可调运营默认值」**：
   - **首发硬检查项（任一项未过不得上架）**：真实运行截图、准确无误的核心功能/出题逻辑、清晰可验证的商用授权、可履约的兼容/交付/售后承诺、以及已核对店铺类目条件并由买家视角跑通的发货链路。
   - **可调运营默认值（按产品与账号数据灵活调整）**：如商品图 5～7 张、内容挂链配比（每 10 篇：3～4 篇挂链卖货 / 3～4 篇不挂链纯展示干货 / 2～3 篇不挂链老师痛点共鸣）、发布频次（每周 3～5 篇，同周不超过 5 篇）、笔记正文建议篇幅等，不机械凑数。
3. **严格区分「配图方案」与「成品图」两种交付，并执行「统一品牌识别 + 灵活内容封面」分级视觉体系**：
   - **配图方案**：逐张配图的所需真实截图清单、主副文案、标注文字、构图版式与 AI 辅助背景/装饰说明。
   - **成品图**：使用实际交付版本的真实截图按规范排版合成、可直接上传小红书的图片文件。
   - **四类图分级规范（详见 [05-brand-guidelines.md](./references/05-brand-guidelines.md)）**：商品首图默认做成紧凑「卖点总览」（沿用 7 张商品图结构与 1242 × 1660 PNG 规格，顶部紧凑保留「黄星+课堂玩点啥」角标，按「一句话用途主标题 → 代表性原始实机画面 → 2 列 × 3 行短标题+一行说明卖点卡」组织，导出前须过手机列表与手机点开双尺寸检查）；产品功能副图用固定角标聚焦单点；**推流笔记封面高自由度、小角标即可，执行「0.5 秒吸睛 + 1 秒懂产品」法则：必须搭配「立体描边情绪主标题 + 直白产品身份条（学科/年级/玩法）+ 高占比实战画面（优先 `poster` 满屏投屏/录屏帧，或 `spotlight` 教室一体机黑框全景 + 局部 `crop` 放大特写）+ 1～2 个画面看点气泡（`callouts`）」，绝不把小截图漂在空白底图上或做纯文字大字报**；教学技巧/开发分享图仅用小星星轻量点缀。
   - 执行视觉任务前先明确交付形态与图片类别；采用 **「AI 生图无字插画氛围底图 + HTML 精准合成」** 混合出图体系（默认复用 `assets/bg-cover-compact-3x4.jpg`，需要定制新品氛围底图时自动调用当前环境的 Antigravity `image-generator` 或 Codex `image_gen` 生成 3:4 无字底图并注入 `bgImage`）；**严禁直接拿 AI 重绘界面当真实产品展示，正式成品图必须嵌回原始 HTML 高清真截图**，宣传插画（如角色朝向、动作、比赛方向）亦须与产品真实玩法一致。
4. **缺资料处理、前后台分层表达与可验证表述**：
   - **区分「推流笔记（前台种草）」与「商品页/发货/客服（后台合规兜底）」的表达口径**：
     - **推流笔记与笔记配图（严格去说明书化）**：核心逻辑是让老师觉得“这不就是我上课正头疼的事吗”而非看产品说明书。**“四要素讲全”交给商品详情页，单篇推流笔记只打透 1 个切口**；**笔记正文平台硬上限严格 ≤ 1000 字（含标签、换行与 Emoji）**，日常推流优先控在短篇幅（实拍录屏 80～150 字 / 痛点共鸣 150～250 字 / 合集打包 180～280 字），用反差/吐槽/悬念等有起伏的活人节奏 + 手机端 1～2 行短句留白；**严禁出现 `本工具包含 / 具备以下核心优势 / 不仅支持…还支持…` 等说明书腔**，**严禁 `出售 / 可私 / 闲置 / 有偿` 等营销限流词**，**默认不写**“暂不提供免费试用”“单个 HTML 文件（约 3.7MB）”“（图为 Windows+Edge 模拟演示）”等生硬技术/免责话术；结尾优先留 1 个低门槛评论互动钩子（需要出单时仅顺手带半句商品卡/网盘自动发货轻引导，详细发货与打开说明放置顶评论与商详）；
     - **商品详情页、自动发货、随包说明书/FAQ 与客服答疑**：保留完整透明的交付形态、网盘下载到本地打开提示、适用设备与必要使用前提，降低售后纠纷；**但同样须用老师听得懂的教室日常语言和简洁真诚的口吻表达**——
       1. **全部对外文案与交付物一律不标注具体文件体积（如 `约 4.10 MB`）**：包括商品描述、商品图、自动发货文案、随包说明书 PDF/TXT 与笔记，具体体积仅留存内部 `product-brief.md`；同时**仅 HTML 主文件保留版本号（便于老买家区分新旧版），自动发货文案与随包说明书 PDF/TXT 均不写死版本号与含版本号的长文件名**，且**商品/服务描述严格 ≤ 950 字符**（平台上限 1000 字符，按 UTF-16 含换行、空格与 Emoji 计，生成后须核验字符数）、自动发货严格控制字数（占位符版 ≤ 410 字，填入真实网盘链接后总长 ≤ 500 字），防止被小红书输入框截断，且后续升级替换新版 HTML 时所有配套文案与说明书均免修改；
       2. **适用设备贴合教室真实场景**：优先用老师熟悉的设备表述（如“教室多媒体一体机（如希沃白板等 Windows 教学大屏）、讲台电脑外接投影、笔记本或台式电脑，用 Edge / Chrome 等电脑浏览器打开，推荐横屏全屏使用”），**不写 `1920×1080` 等技术分辨率参数，也不写“已在 Windows + Microsoft Edge 离线实测通过，也可尝试现代浏览器”这类生硬测试报告腔**；
       3. **本产品没有的功能无需在对外文案特别说明**：商详、自动发货、笔记、配图与说明书只如实讲清“实际包含什么功能”以及“必要的打开方式/设备前提（如先下载到本地、横屏大屏使用、不支持手机竖屏）”，**不主动罗列“本工具不含 XX 功能 / 暂不支持 XX”**；未做功能仅留存 `product-brief.md` 防止编造宣传，并在老师主动咨询时诚实答复；
       4. **售后表达简洁真诚**：底部售后统一用“本商品为离线数字文件，发货后不支持无理由退换，下单前请老师先看看演示和适用设备，确认合用再拍～使用中遇到链接失效、文件打不开、不会设置或发现小 Bug，随时私信我，看到会尽快帮您排查解决。”（**避免“按平台规则处理”等冷硬法务腔，也不主动写“退款”字眼**）；
       5. **规避站外词与违背玩法的冗余补充**：小红书站内所有商品图、商品描述、笔记与自动发货均**严禁出现“微信 / QQ”等站外平台词**（防文本/OCR 误判引流）；商品图 7（使用与购前须知）中随包说明简写为 **“随包附带使用说明书”**，不重复提示“网盘内直接预览”，多人触屏只按硬件事实说明（**严禁擅自脑补“也可轮流点选或由老师操控”**等与竞赛玩法冲突的替代建议），并检查无末尾孤字折行；
   - 缺真实截图时，先交付文案与**缺口截图清单**，不拿想象画面替代；
   - 缺实测的功能或设备兼容性，留在内部核对清单与商品页边界说明中标明，不得在笔记或客服中做超出事实的保证（如不保证未知一体机型号的多指并发能力）；
   - 网盘打开统一表述（用于商品页/发货/说明书/置顶或客服答疑）：**“请先将文件下载到电脑本地，再用浏览器打开，网盘预览可能无法正常运行交互。”**
   - 补发时限、更新范围、售后承诺须匹配卖家实际服务能力，并符合平台规则与适用法律，**不简单写“一律不退不换”**；
   - 核对发货话术与流程文档**不等于已验证小红书店铺后台设置或实际发货**。
5. **严格区分「真实软件实录」与「真实课堂反馈」**：
   - 笔记配图必须来自真实软件运行截图，严禁 AI 伪造软件 UI；尚未采集到真实已购教师或真实课堂反馈前严禁编造教师好评；但不要求在推流笔记正文和笔记图角落反复生硬标注“Windows+Edge 模拟演示”。

---

## 二、首期验收范围与长期拆分路线

- **首期最小验收范围（优先跑通这 3 项真实任务）**：
  1. 从离线 HTML 与项目资料建立标准产品档案 `product-brief.md`；
  2. 基于档案生成一套完整的小红书商品发布包（标题、商详、配图方案/成品图规范、交付与售后草稿）；
  3. 生成一篇真实演示型小红书笔记（含配图脚本与事实核对清单）。
- **长期八项能力清单（当前收拢在单入口内，后续高频复用后再拆独立 Skill）**：
  `product-audit`（事实核验）、`xiaohongshu-product-listing`（商品包装）、`xiaohongshu-content-planner`（选题策划）、`xiaohongshu-note-writer`（笔记创作）、`xiaohongshu-visual-brief`（配图策划）、`product-customer-support`（客服答疑）、`xiaohongshu-analytics-review`（数据复盘）、`product-feedback-loop`（反馈迭代）。

---

## 三、按任务按需加载路由（核心调度）

**仅在做新品完整上架筹备时，才按顺序走完整流程；日常单点任务直接切入对应模块，并严格遵循输出粒度（用户只问标题就只给标题，不强行输出整套材料）。**

| 用户任务场景 | 执行要点与默认输出粒度 | 按需加载的参考文档 |
| :--- | :--- | :--- |
| **建/更新产品档案（`product-brief.md`）** | 审计 HTML/文档/测试记录（可先运行 `scripts/build-delivery-pack.mjs --audit-only` 获取实测体积与零外链检测结果），写入研发代码仓路径与离线 HTML 版本包路径（运营总仓统一归档在 `products/<slug>/builds/`，已 `.gitignore`），区分已确认、待验证、不支持，输出标准化档案 | [product-brief-template.md](./references/product-brief-template.md) + [01-user-review-and-production.md](./references/01-user-review-and-production.md) |
| **代码仓升级 / 双仓版本同步** | 在运营总仓读取 `products/<slug>/product-brief.md` 中的代码仓路径与 `products/<slug>/builds/` 最新版本 HTML（若新版仍在代码仓产出目录，可先归档复制进 `products/<slug>/builds/<产品>_v[版本号].html`）：① 运行 `--audit-only` 重测体积与零外链，并对照代码改动更新 `product-brief.md` 与第 6 节变更记录；② **按影响面增量同步**——界面/玩法变动重抓受影响 `shots/`、重出对应 `product-images/` 与 `manual.md`，功能/边界变动更新 `product-listing.md`，基于 `builds/` 新版 HTML 重打 `delivery/` 交付包（历史已发笔记不动；网盘原文件夹删旧传新即可，自动发货文案免改）；③ 运营反馈回传代码仓时，汇总至 `account/reviews/` 并输出带优先级的研发修改清单 | [product-brief-template.md](./references/product-brief-template.md) + [01-user-review-and-production.md](./references/01-user-review-and-production.md) + [03-delivery-aftersales-compliance.md](./references/03-delivery-aftersales-compliance.md)（商详/配图变动时再读 `05`/`06`） |
| **产品体验评审 / 视觉与内容优化** | 双视角 6 问体检 + 5 条上架硬拦截清单检查（24/30 仅作内部打磨参考） | [01-user-review-and-production.md](./references/01-user-review-and-production.md) |
| **商品估价 / 小红书竞品定价建议** | 先读 `product-brief.md`；有小红书竞品样本（截图/清单/合规浏览实采）时执行去噪与 4 步对标估价，无样本时仅给 L1～L4 经验初估 + 搜词清单（严禁编造竞品价与销量），输出首发尝鲜价、日常主售价与 SKU 建议 | [04-pricing-competitor-review.md](./references/04-pricing-competitor-review.md) |
| **创建小红书商品 / 生成商品发布包** | 先读对应商品的 `product-brief.md`（运营总仓位于 `products/<slug>/product-brief.md`，单仓位于 `docs/product-brief.md`）；按平台真实表单输出四件套并**同步存档至 `products/<slug>/product-listing.md`**（单仓模式存 `release/product-listing.md`，含更新日期与档案版本号）：① 商品/服务名称（严格 ≤ 20 字）、② 商品/服务描述（严格 ≤ 950 字符，平台上限 1000 字符，聚焦「是什么 / 适合谁用 / 怎么交付 / 售后说明」并含底部通用说明）、③ 商品图（≤ 9 张，明确「配图方案」或调用 `scripts/capture-html.mjs` 抓取真实截图并渲染「成品图」到 `product-images/`）、④ 无需邮寄 + 精简自动发货文案（占位符版 ≤ 410 字，含真实链接严格 ≤ 500 字）；交付包可用 `scripts/build-delivery-pack.mjs` 一键生成到 `delivery/` | [06-product-creation-template.md](./references/06-product-creation-template.md) + [02-packaging-and-promotion.md](./references/02-packaging-and-promotion.md) + [05-brand-guidelines.md](./references/05-brand-guidelines.md) |
| **写一篇小红书笔记** | 先读对应 `product-brief.md`（纯通用老师痛点帖可不绑单品）与**全账号唯一总台账 `account/publish-log.md`**（单仓模式读 `release/publish-log.md`，自动检查全账号周频 ≤ 5 篇、3-4-3 挂链比例与历史头尾防重）；**先定矩阵角色与是否挂链**（每 10 篇严控 3～4 篇挂链产品 / 3～4 篇不挂链纯展示干货 / 2～3 篇不挂链痛点共鸣；若近期连发多篇挂链转化低，先发 2～3 篇不挂链纯展示拉回权重）；**严格去说明书化**（四要素完整交付交给商详，单篇只打透 1 个切口，不罗列功能清单）；**正文平台硬上限 ≤ 1000 字（含标签与 Emoji）**，日常控在 80～280 字短篇幅，**每篇开头与结尾必须更换防重复**，1～2 行短句留白，严禁说明书腔与 `出售/可私/闲置/有偿`；重点词前置 ≤20 字标题、优先 19:00～21:00（次选 12:00～13:30，避开 6:00～8:00）发布；要整套给 9 项（含置顶评论与**发布后黄金 60 分钟～6 小时冷启动互动执行包**），**按「一篇一目录」存档至 `products/<slug>/notes/YYYY-MM-DD-NN-[类型]-[短主题]/`（不绑单品的纯痛点/多品合集帖存 `account/notes/`，内含 `note.md`、`cover.png`、按需 `images/`、`video.mp4`）并追记 `account/publish-log.md`**，严禁再建分散的 `note-covers/` 等目录；只问某一项则只给该项（不强制建目录） | [02-packaging-and-promotion.md](./references/02-packaging-and-promotion.md) + [05-brand-guidelines.md](./references/05-brand-guidelines.md) |
| **策划周期选题与发帖排期（轻量入口）** | 先读 `account/publish-log.md`（单仓读 `release/publish-log.md`）与对应商品 `product-brief.md`；按 **全账号每周 3～5 篇（同周不超过 5 篇）** 与 **每 10 篇 3-4-3 挂链控比矩阵**（产品卖货 3～4 篇挂链 / 纯展示干货 3～4 篇不挂链 / 老师痛点共鸣 2～3 篇不挂链），结合教学节点与教师发布时段输出排期表（注明所属商品/通用、是否挂链、时段、起伏节奏、唯一单点切口与所需真实素材）；若账号近期连发挂链疑似被限流，先排 2～3 篇不挂链纯展示/短视频修复权重 | [02-packaging-and-promotion.md](./references/02-packaging-and-promotion.md) |
| **回复教师咨询 / 写发货与售后 / 合规审查** | 先读 `product-brief.md` 的兼容性与售后边界字段；先答真问题，未知型号不保证兼容 | [03-delivery-aftersales-compliance.md](./references/03-delivery-aftersales-compliance.md) |
| **复盘单篇笔记或阶段数据** | 基于真实提供数据，区分数据事实、可能推测与待验证假设；样本不足直说“暂时无法判断” | [04-pricing-competitor-review.md](./references/04-pricing-competitor-review.md) |
| **汇总教师反馈（轻量入口）** | 按 Bug/需求/兼容性/门槛/购买疑问归类，给出优先级与需同步更新的档案/商详/FAQ 项 | [04-pricing-competitor-review.md](./references/04-pricing-competitor-review.md) |

---

## 四、完整新品上架流程（仅完整上架时按序执行）

1. **建立产品唯一事实档案**：审计 HTML 与测试记录，输出该商品的 `product-brief.md`，标记待验证项与版权状态。
2. **上架硬门槛与体验体检**：检查 5 条硬拦截项（出题/运行/宣传一致/版权/发货链路），结合双视角 6 问优化产品短板。
3. **提炼包装与竞品对标定价**：按实测参数翻译核心卖点，参考 [04-pricing-competitor-review.md](./references/04-pricing-competitor-review.md) 结合小红书在售竞品样本（或先按 L1～L4 经验初估并搜词校准）确定首发尝鲜价、日常主售价与可选 SKU。
4. **产出小红书创建商品四件套与推流笔记**：按 [06-product-creation-template.md](./references/06-product-creation-template.md) 生成 ≤ 20 字商品名、≤ 950 字符商品描述（平台上限 1000 字符，含交付与售后说明）、0～9 张商品图（结合 [05-brand-guidelines.md](./references/05-brand-guidelines.md) 交付「配图方案」或「成品图」），以及首篇演示笔记。
5. **配置网盘交付包与自动发货**：准备网盘交付目录与说明书，后台勾选「无需邮寄」并按通用模板配置「自动发货」，核对售后条款并排查违禁词。
6. **发布前实操核验（不可跳过）**：
   - 核对小红书当前店铺与类目的实际交付与自动发货条件；
   - 以**真实买家视角**跑通收链接 → 下载到本地 → 浏览器打开运行全流程；
   - 确认以上全部人工验收通过后，由经营者本人确认上架。

---

## 五、内置出图与打包工具脚本（零第三方依赖）

本技能自带纯 Node.js（≥ v22）+ 本机 Chrome/Edge 的无头自动化脚本，位于同级 `scripts/` 目录，给到离线 HTML 仓库即可直接完成真实界面抓图、成品图渲染与网盘交付包构建：

1. **真实界面抓图 & 成品图渲染（`scripts/capture-html.mjs`）**：
   - 单张渲染：`node scripts/capture-html.mjs --input <HTML> --output <PNG> --width 1242 --height 1660`
   - 批量抓取/渲染：`node scripts/capture-html.mjs --config <shots.json>`（支持 `click`、`clickText`、`fill`、`eval`、`wait` 交互动作抓取真实游戏界面，支持 `measure` 顺带输出目标按钮/区域的精确百分比坐标供说明书步骤标注使用，也支持通过 `injectConfig` 向 `assets/*.html` 模板注入配置批量导出成品 PNG）。
2. **离线 HTML 审计 & 网盘交付包/图文说明书 PDF 构建（`scripts/build-delivery-pack.mjs`）**：
   - 仅审计体积与外链：`node scripts/build-delivery-pack.mjs --html <离线HTML> --audit-only`
   - 一键生成极简对外分享目录（`[分类]-[商品简称]（离线版）/`，不带版本号便于原链接原地更新；内含图文 `00-【必看】使用说明书与常见问题FAQ.pdf`、纯文本 `00-【必看】打开前先看这里.txt`、自动规范命名的 `01-【下载后浏览器打开】[商品简称]_v[版本号].html`）：
     `node scripts/build-delivery-pack.mjs --html <离线HTML> --category <数学/语文/英语/工具> --name <商品简称> --version <版本号> --out <输出目录> [--manual <说明书.md>] [--preview-png <预览图.png>]`
   - 单独生成/调试图文说明书 PDF（说明书 Markdown 支持 `![图注](真实截图)` 普通插图与 ` ```figure ` JSON 块叠加步骤 `1/2/3` 圆标、高亮框及气泡标签，详见 [03-delivery-aftersales-compliance.md](./references/03-delivery-aftersales-compliance.md)）：
     `node scripts/build-delivery-pack.mjs --manual <说明书.md> --name <商品简称> --pdf-out <输出PDF路径> [--preview-png <预览图.png>]`

---

## 六、技能安装与打包完整性检查

复制、迁移、安装或打包本技能时，必须确认以下文件完整存在于本 `SKILL.md` 同级目录中，且文件名与相对路径完全一致：

- **参考规范（7 份）**：
  - [ ] `references/product-brief-template.md`
  - [ ] `references/01-user-review-and-production.md`
  - [ ] `references/02-packaging-and-promotion.md`
  - [ ] `references/03-delivery-aftersales-compliance.md`
  - [ ] `references/04-pricing-competitor-review.md`
  - [ ] `references/05-brand-guidelines.md`
  - [ ] `references/06-product-creation-template.md`
- **视觉与文档母版（`assets/`）**：
  - [ ] `assets/avatar-ketangwandiansha.jpg`
  - [ ] `assets/avatar-ketangwandiansha-transparent.png`
  - [ ] `assets/bg-cover-compact-3x4.jpg`（紧凑校园操场 3:4 默认首图无字底图）
  - [ ] `assets/bg-detail-campus-3x4.jpg`（晴空校园 3:4 默认副图无字底图，与首图视觉同源）
  - [ ] `assets/bg-school-blackboard-3x4.jpg`（备用校园黑板 3:4 无字底图）
  - [ ] `assets/product-cover-template.html`（商品首图卖点总览母版，插画底图 + 精准合成 1242×1660）
  - [ ] `assets/product-detail-template.html`（商品功能详情副图母版）
  - [ ] `assets/note-cover-template.html`（推流笔记高点击封面母版，支持 `poster` 满屏压图 / `spotlight` 教室大屏+局部特写 / `single` / `stack2` / `trio`、立体描边大字、直白产品身份条与 `callouts` 画面看点气泡）
  - [ ] `assets/note-collage-template.html`（推流笔记双图拼图副图母版，3:4 上下双图顶标 + 单行卖点白条，零左右白边）
  - [ ] `assets/manual-pdf-template.html`（买家使用说明书 A4 PDF 模板）
- **出图与打包脚本（`scripts/`）**：
  - [ ] `scripts/lib/cdp-browser.mjs`
  - [ ] `scripts/capture-html.mjs`
  - [ ] `scripts/build-delivery-pack.mjs`
