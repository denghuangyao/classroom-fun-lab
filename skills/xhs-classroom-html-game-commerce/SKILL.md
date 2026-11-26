---
name: xhs-classroom-html-game-commerce
description: >-
  用于「课堂趣玩实验室」在小红书个人售卖小学学科课堂互动游戏（数学、语文、英语等）及课堂管理通用工具
  （点名、分组、抽奖、积分榜、倒计时等）HTML 单文件数字商品的运营规则与工作流技能。
  当用户需要从离线 HTML 建立产品事实档案（product-brief.md）、做产品体验与上架前核查、
  生成商品发布包、撰写小红书笔记、产出配图方案或成品图规范、策划选题、回复教师咨询、
  制定网盘自动发货与合规售后规则、汇总教师反馈或做数据复盘时，使用本技能。
---

# 课堂趣玩实验室｜小红书课堂互动 HTML 商品运营技能

本技能以**单入口 + 按需加载参考模块**运行，兼顾“新产品完整上架”与“日常单点运营任务”。

## 一、核心原则与硬性边界

1. **产品档案（`product-brief.md`）是唯一事实来源（SSOT）**：
   - 每款商品在各自目录维护唯一一份 `product-brief.md`（空白模板见 [product-brief-template.md](./references/product-brief-template.md)），记录交付版本号、实测文件大小、功能边界、三类兼容性状态（已测试通过 / 理论上可运行未实测 / 尚未验证或不支持）、交付清单与证据来源。
   - 写笔记、做商详、出配图或答复“普通希沃能不能用”时，**只读取该档案中的对应字段**，不得跨产品套用示例参数。
   - 产品更新版本后，必须先更新 `product-brief.md`，再同步核对受影响的商品页、FAQ、客服话术和配图。
2. **区分「首发硬检查项」与「可调运营默认值」**：
   - **首发硬检查项（任一项未过不得上架）**：真实运行截图、准确无误的核心功能/出题逻辑、清晰可验证的商用授权、可履约的兼容/交付/售后承诺、以及已核对店铺类目条件并由买家视角跑通的发货链路。
   - **可调运营默认值（按产品与账号数据灵活调整）**：如商品图 5～7 张、初期内容比例（50%演示 / 25%教程 / 15%开发分享 / 10%更新反馈）、笔记正文建议篇幅等，不机械凑数。
3. **严格区分「配图方案」与「成品图」两种交付**：
   - **配图方案**：逐张配图的所需真实截图清单、主副文案、标注文字、构图版式与 AI 辅助背景/装饰说明。
   - **成品图**：使用实际交付版本的真实截图按规范排版合成、可直接上传小红书的图片文件。
   - 执行视觉任务前先明确交付形态；**严禁凭空绘制或修改软件真实 UI**，宣传插画（如角色朝向、动作、比赛方向）亦须与产品真实玩法一致。
4. **缺资料处理与可验证表述**：
   - 缺真实截图时，先交付文案与**缺口截图清单**，不拿想象画面替代；
   - 缺实测的功能或设备兼容性，一律留在内部核对清单中标明“待核验/未验证”，不得写进对外保证；
   - 网盘打开统一表述为：**“请先将文件下载到电脑本地，再用浏览器打开，网盘预览可能无法正常运行交互。”**
   - 补发时限、更新范围、售后承诺须匹配卖家实际服务能力，并符合平台规则与适用法律，**不简单写“一律不退不换”**；
   - 核对发货话术与流程文档**不等于已验证小红书店铺后台设置或实际发货**。
5. **严格区分「模拟演示」与「真实课堂反馈」**：
   - 不提供免费试用；开发机/实机演示须明确标注演示环境，尚未采集到真实已购教师或真实课堂反馈前严禁编造。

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
| **建/更新产品档案（`product-brief.md`）** | 审计 HTML/文档/测试记录，区分已确认、待验证、不支持，输出标准化档案 | [product-brief-template.md](./references/product-brief-template.md) + [01-user-review-and-production.md](./references/01-user-review-and-production.md) |
| **产品体验评审 / 视觉与内容优化** | 双视角 6 问体检 + 5 条上架硬拦截清单检查（24/30 仅作内部打磨参考） | [01-user-review-and-production.md](./references/01-user-review-and-production.md) |
| **生成商品发布包（标题/商详/配图）** | 先读 `product-brief.md`；明确交付「配图方案」还是「成品图」 | [02-packaging-and-promotion.md](./references/02-packaging-and-promotion.md) + [05-brand-guidelines.md](./references/05-brand-guidelines.md) |
| **写一篇小红书笔记** | 先读 `product-brief.md`；支持每日双更防重（可不用痛点切入点与固定模板，单篇聚焦 1 个点，同日两篇错开形态与长短）；要整套才给 9 项，只问某一项则只给该项 | [02-packaging-and-promotion.md](./references/02-packaging-and-promotion.md) + [05-brand-guidelines.md](./references/05-brand-guidelines.md) |
| **策划一周选题（轻量入口）** | 基于产品档案与教学节点输出选题列表（目标、场景、钩子、所需真实截图），避免纯广告化 | [02-packaging-and-promotion.md](./references/02-packaging-and-promotion.md) |
| **回复教师咨询 / 写发货与售后 / 合规审查** | 先读 `product-brief.md` 的兼容性与售后边界字段；先答真问题，未知型号不保证兼容 | [03-delivery-aftersales-compliance.md](./references/03-delivery-aftersales-compliance.md) |
| **复盘单篇笔记或阶段数据** | 基于真实提供数据，区分数据事实、可能推测与待验证假设；样本不足直说“暂时无法判断” | [04-pricing-competitor-review.md](./references/04-pricing-competitor-review.md) |
| **汇总教师反馈（轻量入口）** | 按 Bug/需求/兼容性/门槛/购买疑问归类，给出优先级与需同步更新的档案/商详/FAQ 项 | [04-pricing-competitor-review.md](./references/04-pricing-competitor-review.md) |

---

## 四、完整新品上架流程（仅完整上架时按序执行）

1. **建立产品唯一事实档案**：审计 HTML 与测试记录，输出该商品的 `product-brief.md`，标记待验证项与版权状态。
2. **上架硬门槛与体验体检**：检查 5 条硬拦截项（出题/运行/宣传一致/版权/发货链路），结合双视角 6 问优化产品短板。
3. **提炼包装与定价**：按实测参数翻译核心卖点，参考 [04-pricing-competitor-review.md](./references/04-pricing-competitor-review.md) 确定价格带与 SKU。
4. **产出商品发布包与配图**：结合 [05-brand-guidelines.md](./references/05-brand-guidelines.md) 编写商详、首篇演示笔记，并按约定交付「配图方案」或「成品图」。
5. **配置交付包与售后说明**：准备网盘交付目录（首选交付方案）、图文/纯文本 FAQ 与合规售后条款，排查违禁词。
6. **发布前实操核验（不可跳过）**：
   - 核对小红书当前店铺与类目的实际交付与自动发货条件；
   - 以**真实买家视角**跑通收链接 → 下载到本地 → 浏览器打开运行全流程；
   - 确认以上全部人工验收通过后，由经营者本人确认上架。

---

## 五、技能安装与打包完整性检查

复制、迁移、安装或打包本技能时，必须确认以下 **6 份参考文件**完整存在于本 `SKILL.md` 同级的 `references/` 目录中，且文件名与相对路径完全一致：

- [ ] `references/product-brief-template.md`
- [ ] `references/01-user-review-and-production.md`
- [ ] `references/02-packaging-and-promotion.md`
- [ ] `references/03-delivery-aftersales-compliance.md`
- [ ] `references/04-pricing-competitor-review.md`
- [ ] `references/05-brand-guidelines.md`
