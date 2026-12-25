#!/usr/bin/env node
/**
 * 「课堂玩点啥」网盘交付包一键审计与打包脚本（零第三方依赖）
 *
 * 核心职责：
 * 1. 审计离线单文件 HTML：测量真实体积（精确到 KB / MB），扫描是否残留远程脚本/样式/图片/字体外链；
 * 2. 按极简规范生成对外分享网盘目录：[分类]-[商品简称]（离线版）/（全目录及对外文件均不带版本号，升新版直接同名覆盖上传不换链接）
 *    ├── 00-【必看】使用说明书与常见问题.pdf（套用品牌模板由本地浏览器导出 A4 PDF）
 *    ├── 00-【必看】打开前先看这里.txt（纯文本速览，防老电脑无 PDF 阅读器）
 *    ├── 01-【下载后浏览器打开】[商品简称].html（直接平铺，自带防呆提示、不带版本号便于直接覆盖更新）
 *    └── （可选）02-快速上手演示.mp4（直接平铺此层）
 * 3. 输出可直接回填 product-brief.md 与自动发货文案的核验摘要。
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { launchHeadlessBrowser, toBrowserUrl } from "./lib/cdp-browser.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILL_ROOT = path.resolve(__dirname, "..");

/**
 * 解析命令行参数
 * @param {string[]} argv
 */
function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith("--")) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith("--")) {
      args[key] = true;
    } else {
      args[key] = next;
      i++;
    }
  }
  return args;
}

/** 打印帮助信息 */
function printHelp() {
  console.log(`
课堂玩点啥｜网盘交付包审计与打包工具

用法 1（审计并打包完整网盘交付目录）：
  node scripts/build-delivery-pack.mjs \\
    --html <离线主程序HTML路径> \\
    --name <商品简称，如：小学数学运动会> \\
    --out <输出根目录，如：./release/delivery> \\
    [--category <分类前缀，如：数学 / 语文 / 英语 / 工具>] \\
    [--version <可选内部记录版本号，默认不拼入对外HTML文件名>] \\
    [--manual <说明书Markdown路径（支持标准插图与 \`\`\`figure 步骤标注）>] \\
    [--deliver-filename <手动覆盖交付HTML文件名，默认 01-【下载后浏览器打开】[商品名].html>] \\
    [--browsers "Edge / Chrome（谷歌）等电脑浏览器"] \\
    [--screen-tip "适合在教室多媒体一体机（如希沃白板等 Windows 教学大屏）、讲台电脑外接投影或个人电脑上横屏全屏使用，画面更清晰宽敞。"] \\
    [--video <可选演示视频路径>] \\
    [--preview-png <可选说明书预览图PNG输出路径，便于核验标注位置>] \\
    [--audit-only] \\
    [--browser <浏览器路径>]

用法 2（仅单独生成/调试说明书 PDF）：
  node scripts/build-delivery-pack.mjs \\
    --manual <说明书Markdown路径> \\
    --pdf-out <输出PDF路径，如：./release/manual.pdf> \\
    [--name <商品简称>] \\
    [--preview-png <可选预览图PNG输出路径>] \\
    [--browser <浏览器路径>]
`);
}

/**
 * 格式化文件体积
 * @param {number} bytes 字节数
 */
function formatFileSize(bytes) {
  const kb = bytes / 1024;
  const mb = kb / 1024;
  return {
    bytes,
    kb: Number(kb.toFixed(1)),
    mb: Number(mb.toFixed(2)),
    human: mb >= 1 ? `${mb.toFixed(2)} MB` : `${kb.toFixed(1)} KB`,
  };
}

/**
 * 审计离线 HTML 是否存在外部运行时资源依赖（外链脚本、样式、字体、图片、音频或 fetch 请求）
 * @param {string} htmlPath HTML 文件路径
 */
export function auditOfflineHtml(htmlPath) {
  const absPath = path.resolve(htmlPath);
  if (!fs.existsSync(absPath)) {
    throw new Error(`找不到目标 HTML 文件: ${absPath}`);
  }
  const content = fs.readFileSync(absPath, "utf8");
  const stat = fs.statSync(absPath);

  const findings = [];

  // 检测外部资源标签属性（src / href / poster）
  const tagAttrRegex = /<(script|link|img|audio|video|source|iframe)\b[^>]*?\b(src|href|poster)\s*=\s*["'](https?:\/\/[^"']+|\/\/[^"']+)["']/gi;
  let match;
  while ((match = tagAttrRegex.exec(content)) !== null) {
    findings.push({
      type: `外链标签 <${match[1].toLowerCase()} ${match[2]}>`,
      url: match[3],
      severity: "high",
    });
  }

  // 检测 CSS @import 或 url(http...)
  const cssUrlRegex = /url\(\s*["']?(https?:\/\/[^"')]+|\/\/[^"')]+)["']?\s*\)|@import\s+["'](https?:\/\/[^"']+|\/\/[^"']+)["']/gi;
  while ((match = cssUrlRegex.exec(content)) !== null) {
    const url = match[1] || match[2];
    // 排除 SVG 命名空间等非网络加载 URI
    if (/w3\.org\/(2000\/svg|1999\/xlink|1999\/xhtml)/i.test(url)) continue;
    findings.push({
      type: "CSS 外部资源引用",
      url,
      severity: "high",
    });
  }

  // 检测明显的外网请求调用（仅提示核查，不直接判定失败）
  const netCallRegex = /\b(fetch|XMLHttpRequest|WebSocket|axios)\s*\(\s*["'`](https?:\/\/[^"'`]+)["'`]/gi;
  while ((match = netCallRegex.exec(content)) !== null) {
    findings.push({
      type: `脚本网络调用 ${match[1]}`,
      url: match[2],
      severity: "medium",
    });
  }

  // 去重
  const uniqueMap = new Map();
  for (const item of findings) {
    const key = `${item.type}|${item.url}`;
    if (!uniqueMap.has(key)) uniqueMap.set(key, item);
  }
  const uniqueFindings = Array.from(uniqueMap.values());
  const highRiskCount = uniqueFindings.filter((f) => f.severity === "high").length;

  return {
    filePath: absPath,
    fileName: path.basename(absPath),
    size: formatFileSize(stat.size),
    hasLocalStorage: /\blocalStorage\b/.test(content),
    hasEval: /\beval\s*\(/.test(content),
    externalResources: uniqueFindings,
    offlineClean: highRiskCount === 0,
  };
}

/**
 * HTML 文本转义，防止注入非法标签
 * @param {string} str 原始文本
 * @returns {string}
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * 将说明书中引用的图片路径解析为无头浏览器可访问的 URL
 * @param {string} rawSrc 图片原始路径或 URL
 * @param {string} baseDir 解析相对路径所依据的基准目录（通常为说明书 Markdown 所在目录）
 * @returns {string}
 */
function resolveImageSrc(rawSrc, baseDir) {
  const cleaned = String(rawSrc || "").trim().replace(/^<|>$/g, "");
  if (!cleaned) {
    throw new Error("说明书图片缺少有效路径（src 为空）。");
  }
  if (/^(data:|file:\/\/|https?:\/\/)/i.test(cleaned)) {
    return cleaned;
  }
  // 支持 @assets/<文件名> 直接引用技能内置通用素材（如 @assets/guide-open-html-windows.png）
  if (cleaned.startsWith("@assets/")) {
    const assetRel = cleaned.slice("@assets/".length);
    const assetAbs = path.resolve(SKILL_ROOT, "assets", assetRel);
    if (!fs.existsSync(assetAbs)) {
      throw new Error(`说明书引用的内置素材不存在: ${assetAbs}（原始写法: ${cleaned}）`);
    }
    return pathToFileURL(assetAbs).href;
  }
  const absPath = path.isAbsolute(cleaned) ? cleaned : path.resolve(baseDir, cleaned);
  if (!fs.existsSync(absPath)) {
    throw new Error(`说明书引用的图片文件不存在: ${absPath}（原始写法: ${cleaned}）`);
  }
  return pathToFileURL(absPath).href;
}

/**
 * 渲染带可选步骤 1/2/3 标注与高亮框的说明书截图区块
 * @param {object} spec 图块配置对象
 * @param {string} spec.src 图片路径
 * @param {string} [spec.caption] 图注说明
 * @param {string} [spec.width] 可选容器宽度（如 "88%"、"140mm"）
 * @param {Array<object>} [spec.steps] 可选步骤标注列表（百分比坐标 0~100）
 * @param {string} baseDir 相对路径解析基准目录
 * @returns {string} HTML 片段
 */
function renderFigureBlock(spec, baseDir) {
  const imgUrl = resolveImageSrc(spec.src, baseDir);
  const caption = spec.caption ? String(spec.caption).trim() : "";

  // 仅接受安全的 CSS 宽度声明，避免样式拼装异常
  const rawWidth = spec.width ? String(spec.width).trim() : "";
  const safeWidth = /^\d+(?:\.\d+)?(%|px|mm|cm)$/.test(rawWidth) ? rawWidth : "";
  const stageClass = safeWidth ? "figure-stage has-explicit-width" : "figure-stage";
  const stageStyle = safeWidth ? ` style="width:${safeWidth};"` : "";

  const overlayHtml = [];
  const steps = Array.isArray(spec.steps) ? spec.steps : [];

  steps.forEach((step, idx) => {
    if (!step || typeof step !== "object") return;

    // 校验可选自定义标注色（默认使用模板红 #e53935）
    const rawColor = step.color ? String(step.color).trim() : "";
    const colorStyle =
      /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(rawColor) ||
      /^(rgb|rgba|hsl|hsla)\([0-9.,%\s]+\)$/.test(rawColor)
        ? `--step-color:${rawColor};`
        : "";

    let hasBox = false;
    let boxLeft = 0;
    let boxTop = 0;
    if (Array.isArray(step.box) && step.box.length === 4) {
      const [bx, by, bw, bh] = step.box.map(Number);
      if ([bx, by, bw, bh].every(Number.isFinite)) {
        hasBox = true;
        boxLeft = bx;
        boxTop = by;
        overlayHtml.push(
          `<div class="step-box" style="${colorStyle}left:${bx}%;top:${by}%;width:${bw}%;height:${bh}%;"></div>`
        );
      }
    }

    // 支持显式传入 num: null / "" 仅绘制高亮框而不绘制数字圆标
    const showBadge = step.num !== null && step.num !== "";
    if (!showBadge) return;

    const pinX = step.x !== undefined ? Number(step.x) : hasBox ? boxLeft : NaN;
    const pinY = step.y !== undefined ? Number(step.y) : hasBox ? boxTop : NaN;
    if (!Number.isFinite(pinX) || !Number.isFinite(pinY)) {
      throw new Error(`说明书 figure 标注第 ${idx + 1} 项缺少有效的百分比坐标 x/y（或 box）。`);
    }

    const badgeText = step.num !== undefined ? String(step.num) : String(idx + 1);
    const labelText = step.label ? String(step.label).trim() : "";
    const allowedPos = new Set(["right", "left", "top", "bottom"]);
    // 未指定标签方向时自动防边缘截断：靠右区域标签放左侧，其余放右侧
    const pos = allowedPos.has(step.pos) ? step.pos : pinX > 72 ? "left" : "right";

    const labelHtml = labelText ? `<span class="step-label">${escapeHtml(labelText)}</span>` : "";
    overlayHtml.push(
      `<div class="step-pin pos-${pos}" style="${colorStyle}left:${pinX}%;top:${pinY}%;">` +
        `<span class="step-badge">${escapeHtml(badgeText)}</span>` +
        labelHtml +
      `</div>`
    );
  });

  const captionHtml = caption
    ? `<figcaption class="figure-caption">${escapeHtml(caption)}</figcaption>`
    : "";

  return [
    `<figure class="manual-figure">`,
    `  <div class="${stageClass}"${stageStyle}>`,
    `    <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(caption || "界面操作示意图")}" />`,
    ...overlayHtml.map((item) => `    ${item}`),
    `  </div>`,
    captionHtml ? `  ${captionHtml}` : "",
    `</figure>`,
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * 拆分 Markdown 表格单行单元格
 * @param {string} line 表格行文本
 * @returns {string[]}
 */
function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

/**
 * 极简 Markdown 转 HTML（支持标题、列表、引用、表格、加粗、行内代码、标准插图及 ```figure 步骤标注图块）
 * @param {string} md Markdown 原文
 * @param {object} [options]
 * @param {string} [options.baseDir] 解析相对图片路径的基准目录
 * @returns {string} HTML 片段
 */
function markdownToSimpleHtml(md, options = {}) {
  const baseDir = options.baseDir || process.cwd();

  /**
   * 提取标题末尾可选的显式锚点（如 `### 小节标题 {#custom-question}`）
   * @param {string} rawHeading 去掉 `# ` 前缀后的原始标题文本
   * @returns {{ text: string, idAttr: string }} 清洗后的标题文本与 HTML id 属性片段
   */
  const parseHeadingAnchor = (rawHeading) => {
    const match = rawHeading.match(/\s*\{#([A-Za-z0-9_-]+)\}\s*$/);
    if (!match) return { text: rawHeading, idAttr: "" };
    // 仅允许安全字符作为锚点 id，避免破坏 HTML 结构
    return {
      text: rawHeading.slice(0, match.index).trim(),
      idAttr: ` id="${match[1]}"`,
    };
  };

  const inlineFormat = (str) =>
    escapeHtml(str)
      // 解析文档内部锚点跳转链接 `[显示文案](#anchor-id)`，供 PDF 点击跳转对应章节
      .replace(/\[([^\]]+)\]\(#([A-Za-z0-9_-]+)\)/g, '<a class="doc-anchor-link" href="#$2">$1</a>')
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");

  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      out.push("</ul>");
      inUl = false;
    }
    if (inOl) {
      out.push("</ol>");
      inOl = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      closeLists();
      continue;
    }

    // 1. 解析 ```figure 围栏 JSON 块（带步骤 1/2/3 标注与高亮框的真实界面截图）
    if (/^```figure\s*$/i.test(line)) {
      closeLists();
      const startLine = i + 1;
      const jsonLines = [];
      let closed = false;
      for (i = i + 1; i < lines.length; i++) {
        if (/^```\s*$/.test(lines[i].trim())) {
          closed = true;
          break;
        }
        jsonLines.push(lines[i]);
      }
      if (!closed) {
        throw new Error(`说明书第 ${startLine} 行的 \`\`\`figure 代码块缺少结束标记 \`\`\`。`);
      }
      let spec;
      try {
        spec = JSON.parse(jsonLines.join("\n"));
      } catch (err) {
        throw new Error(`说明书第 ${startLine} 行的 \`\`\`figure JSON 格式错误: ${err.message}`);
      }
      out.push(renderFigureBlock(spec, baseDir));
      continue;
    }

    // 2. 解析独立成行的标准 Markdown 图片：![图注](相对或绝对路径)
    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      closeLists();
      out.push(renderFigureBlock({ src: imgMatch[2], caption: imgMatch[1] }, baseDir));
      continue;
    }

    // 3. 解析简易 Markdown 管道表格
    const nextLine = i + 1 < lines.length ? lines[i + 1].trim() : "";
    if (
      line.includes("|") &&
      /^\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/.test(nextLine)
    ) {
      closeLists();
      const headers = splitTableRow(line);
      const bodyRows = [];
      // 跳过分隔行
      i += 2;
      while (i < lines.length && lines[i].trim().includes("|")) {
        bodyRows.push(splitTableRow(lines[i]));
        i++;
      }
      i--; // 回退一行交给外层 for 循环自增

      const thead = `<thead><tr>${headers.map((h) => `<th>${inlineFormat(h)}</th>`).join("")}</tr></thead>`;
      const tbody = bodyRows
        .map(
          (row) =>
            `<tr>${headers.map((_, idx) => `<td>${inlineFormat(row[idx] ?? "")}</td>`).join("")}</tr>`
        )
        .join("");
      out.push(`<table>${thead}<tbody>${tbody}</tbody></table>`);
      continue;
    }

    // 4. 解析标题、分割线、引用、列表与段落
    if (/^[-*_]{3,}$/.test(line)) {
      closeLists();
      out.push("<hr />");
    } else if (line.startsWith("### ")) {
      closeLists();
      const { text, idAttr } = parseHeadingAnchor(line.slice(4));
      out.push(`<h3${idAttr}>${inlineFormat(text)}</h3>`);
    } else if (line.startsWith("## ")) {
      closeLists();
      const { text, idAttr } = parseHeadingAnchor(line.slice(3));
      out.push(`<h2${idAttr}>${inlineFormat(text)}</h2>`);
    } else if (line.startsWith("# ")) {
      closeLists();
      const { text, idAttr } = parseHeadingAnchor(line.slice(2));
      out.push(`<h1 class="doc-h1"${idAttr}>${inlineFormat(text)}</h1>`);
    } else if (line.startsWith("> ")) {
      closeLists();
      out.push(`<blockquote>${inlineFormat(line.slice(2))}</blockquote>`);
    } else if (/^[-*•]\s+/.test(line)) {
      if (inOl) {
        out.push("</ol>");
        inOl = false;
      }
      if (!inUl) {
        out.push("<ul>");
        inUl = true;
      }
      out.push(`<li>${inlineFormat(line.replace(/^[-*•]\s+/, ""))}</li>`);
    } else if (/^\d+\.\s+/.test(line)) {
      if (inUl) {
        out.push("</ul>");
        inUl = false;
      }
      if (!inOl) {
        out.push("<ol>");
        inOl = true;
      }
      out.push(`<li>${inlineFormat(line.replace(/^\d+\.\s+/, ""))}</li>`);
    } else {
      closeLists();
      out.push(`<p>${inlineFormat(line)}</p>`);
    }
  }
  closeLists();
  return out.join("\n");
}

/**
 * 构建默认使用说明书 Markdown（当用户未额外提供自定义说明书文件时使用；不写死版本号，便于后续直接替换新版 HTML）
 */
function buildDefaultManualMarkdown({ name, browsers, screenTip }) {
  return `# 《${name}》离线使用说明书与常见问题

感谢购买！本工具为单文件离线网页小工具，无需安装任何软件，下载到教室一体机或电脑本地后，用浏览器即可断网打开使用。

## 一、三步打开方法（必看）
1. **先下载到本地**：在网盘中点击【下载】，将文件夹内 \`01-【下载后浏览器打开】\` 开头的 \`.html\` 文件保存到电脑桌面、D盘或 U 盘。（⚠️ 请勿直接在网盘内点击“在线预览”，网盘预览可能无法正常运行交互。）
2. **用浏览器打开**：找到本地保存的 \`.html\` 文件，鼠标右键 →【打开方式】→ 选择 **${browsers}**。
3. **全屏上课**：打开后点击界面全屏按钮，或按键盘 \`F11\`（部分笔记本为 \`Fn + F11\`）进入全屏，教室大屏观看更清晰。

\`\`\`figure
{
  "src": "@assets/guide-open-html-windows.png",
  "caption": "图：Windows 电脑右键选择浏览器打开 .html 文件示意图",
  "width": "76%"
}
\`\`\`

## 二、适用设备与运行提示
- ${screenTip}
- 拷进 U 盘带到教室电脑即可打开，教室没有网络也能正常使用。

## 三、常见问题排查
- **Q1：为什么在网盘里点开页面空白、错位或按钮没反应？**
  A：网盘的在线预览窗口会限制网页交互功能。请先将文件完整下载到电脑本地，再在桌面或文件夹里用电脑浏览器打开。
- **Q2：双击文件后变成了记事本 / Word / WPS 打开怎么办？**
  A：电脑默认打开方式不对。请在 \`.html\` 文件上点击鼠标右键 →【打开方式】→【选择其他应用】→ 选择 ${browsers} 并勾选“始终使用此应用”。
- **Q3：教室没有网络能用吗？**
  A：可以。所有画面和音效都已打包在这个文件里，下载到教室电脑或拷进 U 盘后，没网也能直接用浏览器打开使用。
- **Q4：为什么没有声音？**
  A：请检查：① 页面内声音/音量开关是否开启；② 教室一体机或电脑音箱是否静音；③ 浏览器通常需要先点击页面内任意按钮后才会播放声音。
- **Q5：遇到打不开或操作疑问怎么办？**
  A：请随时在小红书私信「课堂玩点啥」，看到后第一时间协助您排查解决。
`;
}

/**
 * 生成纯文本速览文件（防止学校老电脑没有 PDF 阅读器；不写死版本号，便于升版免改）
 * @param {{name:string, browsers:string, screenTip:string, mainFileLabel?:string}} params 速览文案参数
 */
function buildQuickStartTxt({ name, browsers, screenTip, mainFileLabel }) {
  // 未指定自定义文件名时沿用通用防呆描述
  const fileTip = mainFileLabel
    ? `「${mainFileLabel}」文件`
    : "「01-【下载后浏览器打开】」开头的 .html 文件";
  return [
    `《${name}》打开前必看（课堂玩点啥）`,
    "==========================================",
    "",
    "【重要提醒】",
    "请先将文件下载到电脑本地，再用浏览器打开，网盘预览可能无法正常运行交互！",
    "",
    "【三步快速上手】",
    `1. 下载到本地：将文件夹内${fileTip}下载保存到电脑桌面、D盘或 U 盘；`,
    `2. 浏览器打开：右键该文件 -> 打开方式 -> 选择 ${browsers}；`,
    "3. 全屏上课：点击页面全屏按钮，或按键盘 F11（部分笔记本 Fn+F11）进入全屏。",
    "",
    "【屏幕与环境说明】",
    `- ${screenTip}`,
    "- 如双击误用记事本/WPS 打开，请右键“打开方式”改为浏览器并勾选“始终使用此应用”。",
    "- 如没有声音，请检查页面音量开关、电脑音箱音量，并先点击页面内任意按钮激活音频。",
    "",
    "更详细的图文说明与常见问题，请查看同目录《00-【必看】使用说明书与常见问题.pdf》。",
    "使用过程中遇到任何问题，欢迎随时小红书私信「课堂玩点啥」协助处理！",
    "",
  ].join("\r\n");
}

/**
 * 将说明书 Markdown 套用品牌模板并导出为 A4 PDF（支持真实界面截图与步骤 1/2/3 标注）
 * @param {object} options
 * @param {string} options.productName 商品名称（显示于页眉）
 * @param {string} options.manualMd 说明书 Markdown 原文
 * @param {string} options.manualBaseDir 解析说明书中相对图片路径的基准目录
 * @param {string} options.destPdfPath 输出 PDF 路径
 * @param {string} [options.browserPath] 可选浏览器可执行文件路径
 * @param {string} [options.previewPngPath] 可选整页预览 PNG 路径（便于核验截图与标注位置）
 */
async function exportManualPdf({
  productName,
  mainFileLabel,
  manualMd,
  manualBaseDir,
  destPdfPath,
  browserPath,
  previewPngPath,
}) {
  const manualBodyHtml = markdownToSimpleHtml(manualMd, { baseDir: manualBaseDir });

  const pdfTemplatePath = path.join(SKILL_ROOT, "assets", "manual-pdf-template.html");
  if (!fs.existsSync(pdfTemplatePath)) {
    throw new Error(`缺少说明书 PDF 模板文件: ${pdfTemplatePath}`);
  }

  const { session, close } = await launchHeadlessBrowser({ browserPath });
  try {
    // 贴近 A4 纸内容区宽度（210mm - 26mm 边距 ≈ 695px，视口取 794px 便于预览与打印比例一致）
    await session.setViewport(794, 1123, 2);
    await session.navigateAndWait(toBrowserUrl(pdfTemplatePath), 150);

    const payload = JSON.stringify({
      productName,
      mainFileLabel: mainFileLabel || "",
      bodyHtml: manualBodyHtml,
    });
    await session.evaluate(`window.renderManual(${payload})`);

    // 等待动态注入正文中的所有真实截图加载与解码完毕，避免 PDF 中出现空白图片
    const brokenImages = await session.evaluate(`(async () => {
      const imgs = Array.from(document.images || []);
      await Promise.all(imgs.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
          setTimeout(resolve, 10000);
        });
      }));
      await Promise.all(imgs.map((img) => (typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve())));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return imgs
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src') || '(空路径)');
    })()`);

    if (Array.isArray(brokenImages) && brokenImages.length > 0) {
      throw new Error(`说明书中有 ${brokenImages.length} 张图片加载失败：${brokenImages.join(", ")}`);
    }

    if (previewPngPath) {
      // 给预览图增加柔和外边距，模拟纸面观感后再整页截图
      await session.evaluate(`(() => {
        document.body.dataset.prevPadding = document.body.style.padding || "";
        document.body.style.padding = "28px 34px";
      })()`);
      await session.capturePng(previewPngPath, { fullPage: true });
      await session.evaluate(`(() => {
        document.body.style.padding = document.body.dataset.prevPadding || "";
      })()`);
    }

    await session.printPdf(destPdfPath);
  } finally {
    await close();
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || args.h) {
    printHelp();
    process.exit(0);
  }

  // 模式 A：仅单独导出/调试说明书 PDF（无需提供离线 HTML 与打包目录）
  if (args["pdf-out"]) {
    const manualPath = args.manual ? path.resolve(String(args.manual)) : null;
    if (manualPath && !fs.existsSync(manualPath)) {
      throw new Error(`找不到说明书 Markdown 文件: ${manualPath}`);
    }
    const browsers = String(args.browsers || "Edge / Chrome（谷歌）等电脑浏览器");
    const screenTip = String(
      args["screen-tip"] || "适合在教室多媒体一体机（如希沃白板等 Windows 教学大屏）、讲台电脑外接投影或个人电脑上横屏全屏使用，画面更清晰宽敞。"
    );
    const productName = String(args.name || "课堂互动工具").trim();
    const manualMd = manualPath
      ? fs.readFileSync(manualPath, "utf8")
      : buildDefaultManualMarkdown({ name: productName, browsers, screenTip });
    const manualBaseDir = manualPath ? path.dirname(manualPath) : process.cwd();
    const destPdfPath = path.resolve(String(args["pdf-out"]));
    const previewPngPath = args["preview-png"] ? path.resolve(String(args["preview-png"])) : undefined;

    const mainFileLabel = args["main-file"] ? String(args["main-file"]).trim() : "";

    await exportManualPdf({
      productName,
      mainFileLabel,
      manualMd,
      manualBaseDir,
      destPdfPath,
      browserPath: args.browser ? String(args.browser) : undefined,
      previewPngPath,
    });

    const stat = fs.statSync(destPdfPath);
    console.log("=== 说明书 PDF 导出完成 ===");
    console.log(`PDF 路径：${destPdfPath}（${formatFileSize(stat.size).human}）`);
    if (previewPngPath) {
      console.log(`预览截图：${previewPngPath}`);
    }
    return;
  }

  if (!args.html) {
    printHelp();
    process.exit(1);
  }

  // 第一步：离线单文件审计
  const audit = auditOfflineHtml(String(args.html));
  console.log("=== 离线 HTML 交付审计结果 ===");
  console.log(`文件名称：${audit.fileName}`);
  console.log(`实测体积：${audit.size.human}（${audit.size.bytes} 字节）`);
  console.log(`零外链检查：${audit.offlineClean ? "通过（未检测到高危远程资源外链）" : `未通过（发现 ${audit.externalResources.length} 处外链/网络引用）`}`);
  console.log(`localStorage 检测：${audit.hasLocalStorage ? "有使用（需确认 file:// 降级保护）" : "未检测到"}`);
  console.log(`eval() 检测：${audit.hasEval ? "警告：检测到 eval() 调用，请核查安全与精度" : "未检测到"}`);

  if (audit.externalResources.length > 0) {
    console.log("外链/网络引用明细：");
    for (const item of audit.externalResources) {
      console.log(`  - [${item.severity}] ${item.type}: ${item.url}`);
    }
  }

  if (args["audit-only"]) {
    return;
  }

  if (!args.name || !args.out) {
    throw new Error("打包模式必须提供 --name 和 --out 参数（仅审计可加 --audit-only，仅导出 PDF 可用 --pdf-out）。");
  }

  /** 清理文件名中的空格及 URL/系统危险特殊字符，避免本地 file:// 打开异常 */
  const sanitizeName = (str) =>
    String(str)
      .trim()
      .replace(/[\s#%&+?<>:"/\\|*]+/g, "");

  const productName = sanitizeName(args.name);
  const category = args.category ? sanitizeName(args.category) : "";
  // 对外交付 HTML 默认不带版本号（便于网盘直接同名覆盖更新；版本号留于本地 builds/ 与 product-brief.md 内部管理）
  const deliverFileName = args["deliver-filename"]
    ? sanitizeName(args["deliver-filename"])
    : `01-【下载后浏览器打开】${productName}.html`;
  // 说明书页眉与 TXT 速览主文件描述：优先使用 --main-file，其次若显式指定了 --deliver-filename 则同步展示该文件名
  const mainFileLabel = args["main-file"]
    ? String(args["main-file"]).trim()
    : args["deliver-filename"]
      ? deliverFileName
      : "";
  const browsers = String(args.browsers || "Edge / Chrome（谷歌）等电脑浏览器");
  const screenTip = String(
    args["screen-tip"] || "适合在教室多媒体一体机（如希沃白板等 Windows 教学大屏）、讲台电脑外接投影或个人电脑上横屏全屏使用，画面更清晰宽敞。"
  );

  // 对外分享文件夹名不带版本号，方便后续升新版原地替换、永久复用同一网盘链接
  const packDirName = category
    ? `${category}-${productName}（离线版）`
    : `${productName}（离线版）`;
  const packDir = path.resolve(String(args.out), packDirName);
  fs.mkdirSync(packDir, { recursive: true });

  // 第二步：平铺复制离线主程序 HTML
  const destHtmlPath = path.join(packDir, deliverFileName);
  fs.copyFileSync(audit.filePath, destHtmlPath);

  // 第三步：写入纯文本速览 TXT（不写死版本号，后续升级替换 HTML 时免同步修改）
  const txtFileName = "00-【必看】打开前先看这里.txt";
  const destTxtPath = path.join(packDir, txtFileName);
  fs.writeFileSync(
    destTxtPath,
    buildQuickStartTxt({ name: productName, browsers, screenTip, mainFileLabel }),
    "utf8"
  );

  // 第四步：套用品牌模板导出图文 PDF 说明书（不写死版本号与文件体积）
  const manualPath = args.manual ? path.resolve(String(args.manual)) : null;
  if (manualPath && !fs.existsSync(manualPath)) {
    throw new Error(`找不到说明书 Markdown 文件: ${manualPath}`);
  }
  const manualMd = manualPath
    ? fs.readFileSync(manualPath, "utf8")
    : buildDefaultManualMarkdown({ name: productName, browsers, screenTip });
  const manualBaseDir = manualPath ? path.dirname(manualPath) : process.cwd();

  const pdfFileName = "00-【必看】使用说明书与常见问题.pdf";
  const destPdfPath = path.join(packDir, pdfFileName);
  const previewPngPath = args["preview-png"] ? path.resolve(String(args["preview-png"])) : undefined;

  await exportManualPdf({
    productName,
    mainFileLabel,
    manualMd,
    manualBaseDir,
    destPdfPath,
    browserPath: args.browser ? String(args.browser) : undefined,
    previewPngPath,
  });

  // 第五步（可选）：平铺复制演示视频（不嵌套多余子目录）
  let copiedVideoName = null;
  if (args.video) {
    const srcVideo = path.resolve(String(args.video));
    if (!fs.existsSync(srcVideo)) {
      throw new Error(`指定的演示视频不存在: ${srcVideo}`);
    }
    const ext = path.extname(srcVideo) || ".mp4";
    copiedVideoName = `02-快速上手演示${ext}`;
    const destVideo = path.join(packDir, copiedVideoName);
    fs.copyFileSync(srcVideo, destVideo);
  }

  // 汇总交付清单
  const manifest = {
    packDir,
    packDirName,
    audit,
    files: [
      pdfFileName,
      txtFileName,
      deliverFileName,
      ...(copiedVideoName ? [copiedVideoName] : []),
    ],
  };

  console.log("\n=== 网盘交付包构建完成 ===");
  console.log(`交付目录：${packDir}`);
  console.log("内含文件清单：");
  manifest.files.forEach((f, idx) => console.log(`  ${idx + 1}. ${f}`));
  if (previewPngPath) {
    console.log(`说明书核验预览图：${previewPngPath}`);
  }
  if (!audit.offlineClean) {
    console.warn("\n⚠️ 注意：离线 HTML 存在高危外链引用，请先内联清理后再上传网盘上架！");
  }
}

main().catch((err) => {
  console.error(`[打包失败] ${err.message}`);
  process.exit(1);
});
