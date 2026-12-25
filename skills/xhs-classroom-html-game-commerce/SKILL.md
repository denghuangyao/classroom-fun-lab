---
name: xhs-classroom-html-game-commerce
description: >-
  用于「课堂玩点啥」在小红书个人售卖中小学学科课堂互动游戏（数学、语文、英语等）及课堂管理通用工具
  （点名、分组、抽奖、积分榜、倒计时等）HTML 单文件数字商品的运营规则与工作流技能。
  当用户需要从离线 HTML 建立产品事实档案（product-brief.md）、做产品体验与上架前核查、
  结合小红书竞品信息做商品估价与定价建议、创建小红书商品（≤20字商品名称、含发货与使用说明的商品描述、
  0～9张商品图、无需邮寄与自动发货设置）、生成商品发布包、撰写小红书笔记、产出配图方案或成品图规范、
  策划选题、回复教师咨询、制定网盘自动发货与合规售后规则、汇总教师反馈或做数据复盘时，使用本技能。
---

# 课堂玩点啥｜小红书课堂互动 HTML 商品运营技能

本技能采用 **「薄总控路由 + 按需加载参考文档 + 分步专注执行」** 模式。**每次只加载当前任务对应的参考文档，不一次性混做多项互不相关的任务。**

## 一、全链路硬红线（任何任务均须遵守）

1. **产品档案（`product-brief.md`）是唯一事实来源（SSOT）**：
   - 凡涉及功能、人数、年级、兼容性、交付与售后，**只读取该商品的 `product-brief.md`**，严禁跨产品套用或凭空补全；未实测的设备与能力不对外保证；产品更新版本后先更新档案，再按影响面增量同步。
2. **真实性与平台合规底线**：
   - 严禁 AI 重绘伪造真实软件 UI（正式成品图必须嵌回原始 HTML 高清真截图）；严禁编造真实教师好评、课堂反馈或小红书竞品价格/销量；严格区分“产品既有功能”与“教学延伸建议”，不将延伸用法包装为软件内置能力；
   - 保持教育温度与诚实边界：不承诺“用了就提分”等无法保证的教学结果，尊重学生与家长（不贴负面标签、不把某年级表现绝对化、不靠制造教育焦虑卖货）；
   - 小红书站内所有图文、商详、笔记与自动发货均**严禁出现 `微信 / QQ` 站外引流词**、营销限流词（`出售 / 可私 / 闲置 / 有偿`）及绝对化免责词（`一律不退不换`）；**前台笔记全区域（标题、正文、封面、视频字幕/胶囊、置顶评论、评论区回复）更严禁出现 `网盘 / 百度网盘 / 夸克 / 发网盘 / 网盘自动发 / 网盘链接` 等第三方云盘平台词**（小红书社区机审实测会直接判定「笔记存在推广其他平台的内容」并限制推荐和搜索展示）。
3. **前后台分层与对外统一口径**：
   - **前台（推流笔记、封面、视频字幕、置顶评论与评论区）**：严格去说明书化，单篇只打透 1 个切口，完整参数留给商详；**绝不提 `网盘` 等第三方平台词**，挂链承接仅用纯净站内表述（如“同款挂左下角，拍下自动发货，下载到电脑本地用浏览器就能直接开”）；
   - **后台（商详、自动发货、说明书、客服）**：透明交代交付与打开前提（商详/公开区可写“拍下自动发货获取下载链接，请先将文件下载到电脑本地再用浏览器打开，在线预览可能无法正常运行交互”，具体网盘链接、提取码与“勿在网盘内预览”操作指引收口至**拍下后的自动发货消息与随包说明书**）；全渠道对外文案**不标注 MB/KB 文件体积**、**不主动罗列未做功能**、**不出现 `Bug / 故障 / 报错` 等易引发不稳定联想的工程腔词**、用教室日常语言描述适用设备（不甩 `1920×1080` 等技术参数），且**对外交付全链路（含网盘目录、HTML 主文件、说明书与自动发货）均不写死版本号**（版本号仅保留于本地 `builds/` 与 `product-brief.md` 内部管理）。
4. **缺资料降级与实操边界**：
   - 出图前先明确交付 **「配图方案」** 还是 **「成品图」**；缺真实截图时自动降级为配图方案 + 缺口截图清单；
   - 核对发货文案与流程文档**不等于**已验证小红书店铺后台设置或真实买家发货链路。
5. **按需粒度、局部改稿与冲突核对纪律**：
   - **日常单点任务**：用户只要标题/定价/客服回复等某一项，就只给该项，不强行输出整套材料；
   - **复合/完整上架任务**：按阶段分步交付，完成并确认当前环节后再进入下一步，避免单轮堆砌导致质量下降；
   - **局部改稿与压字数保护**：用户要求改标题、缩短正文或微调某一段时，保留已确认方向与切口，不擅自推翻重写其他内容；压字数时优先删重复解释与空话铺垫，**严禁把具体核心机制删成干瘪概括词**；
   - **资料冲突主动提醒**：发现 `product-brief.md`、截图与用户口述存在年级、玩法数或主题不一致时，主动提醒用户核对，不自行猜测补齐。

---

## 二、按任务按需加载路由（先定位任务，再只读对应文档）

| 用户任务场景 | 前置读取与交付/存档要点 | 按需加载参考文档 |
| :--- | :--- | :--- |
| **建 / 更新产品档案（`product-brief.md`）** | 审计离线 HTML 与测试记录，区分已确认/待验证/不支持，写入双仓路径与版本号 | [product-brief-template.md](./references/product-brief-template.md) + [01-user-review-and-production.md](./references/01-user-review-and-production.md) |
| **代码仓升级 / 双仓版本同步** | 归档新版 HTML 至 `products/<slug>/builds/`，重测更新档案，按影响面增量同步截图/商详/交付包 | [01-user-review-and-production.md](./references/01-user-review-and-production.md) + [03-delivery-aftersales-compliance.md](./references/03-delivery-aftersales-compliance.md)（图文变动再读 `05`/`06`） |
| **产品体验评审 / 上架前核查** | 执行双视角 6 问体检 + 5 条上架硬拦截清单检查（任一硬拦截项未过不得上架），结合学段偏好与买单力输出迭代建议 | [01-user-review-and-production.md](./references/01-user-review-and-production.md) + [07-audience-insights-and-value-mining.md](./references/07-audience-insights-and-value-mining.md) |
| **提炼产品亮点 / 买单力与学段画风诊断** | 读 `product-brief.md`；按分学段学生偏好、教师买单 6 触发器与三层漏斗提炼前台钩子 vs 后台成交卖点 | [07-audience-insights-and-value-mining.md](./references/07-audience-insights-and-value-mining.md)（需写文案或定视觉再按需读 `02` / `05`） |
| **商品估价 / 小红书竞品定价建议** | 读 `product-brief.md`；有竞品样本做去噪对标，无样本仅给 L1～L4 初估 + 搜词清单 | [04-pricing-competitor-review.md](./references/04-pricing-competitor-review.md)（评估溢价锚点时可加读 `07`） |
| **创建小红书商品 / 生成商品发布包** | 读 `product-brief.md`；输出后台四件套（商品名/商详/商品图/自动发货），同步存档 `product-listing.md` | [06-product-creation-template.md](./references/06-product-creation-template.md) + [05-brand-guidelines.md](./references/05-brand-guidelines.md)（需深挖卖点或顺带写首篇笔记时再读 `07` / `02`） |
| **制作商品图 / 笔记封面（配图方案或成品图）** | 读 `product-brief.md`；先定交付形态（方案/成品）、目标学段画风与高光热态截图，单一视觉文档直达 | [05-brand-guidelines.md](./references/05-brand-guidelines.md)（需核对分学段画风偏好时可加读 `07`） |
| **写一篇小红书笔记** | 读 `product-brief.md` 与全账号总台账 `account/publish-log.md`；整套笔记按「一篇一目录」存档并追记台账 | [02-packaging-and-promotion.md](./references/02-packaging-and-promotion.md)（需先提炼 L1/L2 钩子读 `07`，需同步合成封面成品图读 `05`） |
| **策划周期选题与发帖排期** | 读 `account/publish-log.md` 与 `product-brief.md`；按周频与 3-4-3 挂链矩阵输出排期表 | [02-packaging-and-promotion.md](./references/02-packaging-and-promotion.md) |
| **网盘交付包 / 说明书 / 客服答疑 / 合规售后** | 读 `product-brief.md` 第 3、5 节；生成交付包/PDF 说明书或合规回复教师咨询 | [03-delivery-aftersales-compliance.md](./references/03-delivery-aftersales-compliance.md) |
| **数据复盘 / 汇总教师反馈** | 仅基于真实数据，区分事实与推测（样本不足直说“暂时无法判断”）；反馈归类并输出迭代优先级 | [04-pricing-competitor-review.md](./references/04-pricing-competitor-review.md) |

---

## 三、完整新品上架 6 步总览（仅完整上架时按序分步执行）

> 每步对应读取上表中的参考文档，**建议逐阶段确认后再推进下一步**：

1. **建立事实档案**：审计 HTML 与测试记录，完成 `product-brief.md`。
2. **硬拦截与体验体检**：过 5 条上架硬拦截清单 + 双视角 6 问打磨短板。
3. **竞品对标与定价**：结合小红书竞品样本（或 L1～L4 初估校准）确定尝鲜价、日常主售价与 SKU。
4. **商品发布包与成品图**：产出小红书商品四件套（含商品图方案或成品图）并存档 `product-listing.md`。
5. **交付包与自动发货**：用脚本构建网盘交付目录与图文说明书 PDF，配置后台「无需邮寄 + 自动发货」。
6. **实操核验与首波推流**：买家视角跑通“收链接 → 下载 → 本地浏览器打开”后上架，再规划首篇演示笔记。

---

## 四、内置脚本索引与完整性检查

- **内置工具脚本（纯 Node.js ≥ v22 + 本机 Chrome/Edge，零第三方依赖）**：
  - `scripts/capture-html.mjs`：离线 HTML 真实界面抓图、元素坐标测量与模板成品图合成（详细命令见 [05-brand-guidelines.md](./references/05-brand-guidelines.md) 第五节）。
  - `scripts/build-delivery-pack.mjs`：离线 HTML 体积/外链审计、网盘交付目录一键构建与图文说明书 PDF 生成（详细命令见 [03-delivery-aftersales-compliance.md](./references/03-delivery-aftersales-compliance.md) 第三部分）。
- **复制 / 迁移 / 打包完整性清单（须全部与本文件同级存在）**：
  - `references/`（8 份）：`product-brief-template.md`、`01-user-review-and-production.md`、`02-packaging-and-promotion.md`、`03-delivery-aftersales-compliance.md`、`04-pricing-competitor-review.md`、`05-brand-guidelines.md`、`06-product-creation-template.md`、`07-audience-insights-and-value-mining.md`
  - `assets/`（14 份）：`avatar-ketangwandiansha.jpg`、`avatar-ketangwandiansha-transparent.png`、`bg-cover-compact-3x4.jpg`、`bg-detail-campus-3x4.jpg`、`bg-school-blackboard-3x4.jpg`、`bg-classroom-students-3x4.jpg`、`bg-classroom-podium-3x4.jpg`、`guide-open-html-windows.png`、`product-cover-template.html`、`product-detail-template.html`、`note-cover-template.html`、`classroom-scene-template.html`、`note-collage-template.html`、`manual-pdf-template.html`
  - `scripts/`（3 份）：`lib/cdp-browser.mjs`、`capture-html.mjs`、`build-delivery-pack.mjs`
