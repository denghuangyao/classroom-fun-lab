#!/usr/bin/env node
/**
 * 离线 HTML 真实截图抓取 & 成品封面/副图渲染工具（零第三方依赖）
 *
 * 用法 1（单张渲染/截图）：
 *   node scripts/capture-html.mjs --input ./cover.html --output ./out/cover.png --width 1242 --height 1660
 *
 * 用法 2（按 JSON 清单批量抓取游戏真实界面或批量渲染多张成品图）：
 *   node scripts/capture-html.mjs --config ./shots.json
 *
 * JSON 配置文件示例：
 * {
 *   "defaults": { "width": 1920, "height": 1080, "dpr": 1, "waitMs": 400 },
 *   "tasks": [
 *     {
 *       "name": "首页主界面",
 *       "input": "./dist/game.html",
 *       "output": "./screenshots/01-home.png",
 *       "width": 1920,
 *       "height": 1080,
 *       "actions": [
 *         { "type": "wait", "ms": 300 },
 *         { "type": "clickText", "text": "开始游戏" }
 *       ]
 *     }
 *   ]
 * }
 */

import fs from "node:fs";
import path from "node:path";
import { launchHeadlessBrowser, toBrowserUrl } from "./lib/cdp-browser.mjs";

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

/** 打印命令行帮助 */
function printHelp() {
  console.log(`
课堂玩点啥｜离线 HTML 截图与成品图导出工具

单张模式：
  node scripts/capture-html.mjs --input <HTML路径> --output <PNG路径> [--width 1242] [--height 1660] [--dpr 1] [--wait 400] [--full-page] [--browser <浏览器路径>]

批量配置模式：
  node scripts/capture-html.mjs --config <JSON配置路径> [--browser <浏览器路径>]

常用推荐尺寸：
  • 离线游戏教室大屏真截图：--width 1920 --height 1080
  • 小红书 3:4 封面/商品副图成品渲染：--width 1242 --height 1660
  • 小红书 1:1 方形商品主图渲染：--width 1200 --height 1200
`);
}

/**
 * 读取任务列表（兼容单张参数模式与 JSON 批量配置模式）
 * @param {Record<string, any>} args
 */
function loadTasks(args) {
  if (args.config) {
    const configPath = path.resolve(String(args.config));
    const raw = JSON.parse(fs.readFileSync(configPath, "utf8"));
    const baseDir = path.dirname(configPath);
    const defaults = raw.defaults || {};
    const list = Array.isArray(raw.tasks) ? raw.tasks : [];
    if (list.length === 0) {
      throw new Error(`配置文件 ${configPath} 中未包含 tasks 数组。`);
    }

    return list.map((item, idx) => {
      const input = item.input || defaults.input;
      if (!input) {
        throw new Error(`第 ${idx + 1} 个任务缺少 input 字段。`);
      }
      const output = item.output;
      if (!output) {
        throw new Error(`第 ${idx + 1} 个任务缺少 output 字段。`);
      }

      // 配置文件内的相对路径以配置文件所在目录为基准解析
      const resolveRel = (p) =>
        /^(https?|file):\/\//i.test(p) || path.isAbsolute(p) ? p : path.resolve(baseDir, p);

      return {
        name: item.name || `任务-${idx + 1}`,
        input: resolveRel(input),
        output: resolveRel(output),
        width: Number(item.width ?? defaults.width ?? 1242),
        height: Number(item.height ?? defaults.height ?? 1660),
        dpr: Number(item.dpr ?? defaults.dpr ?? 1),
        waitMs: Number(item.waitMs ?? defaults.waitMs ?? 400),
        fullPage: Boolean(item.fullPage ?? defaults.fullPage ?? false),
        clip: item.clip || null,
        actions: Array.isArray(item.actions) ? item.actions : [],
        injectConfig: item.injectConfig || null,
        measure: Array.isArray(item.measure) ? item.measure : [],
      };
    });
  }

  if (!args.input || !args.output) {
    printHelp();
    process.exit(1);
  }

  return [
    {
      name: path.basename(String(args.output)),
      input: String(args.input),
      output: String(args.output),
      width: Number(args.width ?? 1242),
      height: Number(args.height ?? 1660),
      dpr: Number(args.dpr ?? 1),
      waitMs: Number(args.wait ?? 400),
      fullPage: Boolean(args["full-page"]),
      clip: null,
      actions: [],
      injectConfig: null,
      measure: [],
    },
  ];
}

/**
 * 测量页面指定元素相对于截图画面的百分比坐标，直接用于说明书 ```figure 步骤标注
 * @param {import("./lib/cdp-browser.mjs").CdpSession} session
 * @param {Array<{label?: string, selector?: string, text?: string, exact?: boolean}>} targets
 * @param {number} viewportWidth 截图视口宽度
 * @param {number} viewportHeight 截图视口高度
 * @param {{x:number, y:number, width:number, height:number}|null} clip 可选裁切框
 */
async function measureElements(session, targets, viewportWidth, viewportHeight, clip) {
  const originX = clip ? Number(clip.x || 0) : 0;
  const originY = clip ? Number(clip.y || 0) : 0;
  const baseW = clip ? Number(clip.width || viewportWidth) : viewportWidth;
  const baseH = clip ? Number(clip.height || viewportHeight) : viewportHeight;
  const targetsJson = JSON.stringify(targets);

  return session.evaluate(`(() => {
    const targets = ${targetsJson};
    const originX = ${originX};
    const originY = ${originY};
    const baseW = ${baseW};
    const baseH = ${baseH};
    const round1 = (n) => Math.round(n * 10) / 10;

    // 与 clickText 同源的可见文本查找，优先交互标签与最内层最短文本节点
    const findByText = (wanted, exact) => {
      const targetText = String(wanted || "").trim();
      const isMatch = (txt) => (exact ? txt === targetText : txt.includes(targetText));
      const pickBest = (selector) => {
        const list = Array.from(document.querySelectorAll(selector)).filter((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return false;
          const style = window.getComputedStyle(el);
          if (style.visibility === "hidden" || style.display === "none") return false;
          const txt = (el.innerText || el.textContent || "").trim();
          return isMatch(txt);
        });
        if (list.length === 0) return null;
        list.sort((a, b) => (a.innerText || a.textContent || "").trim().length - (b.innerText || b.textContent || "").trim().length);
        return list[0];
      };
      return pickBest('button, a, [role="button"], input, select, label') || pickBest('.btn, span, div');
    };

    return targets.map((t, idx) => {
      const el = t.selector ? document.querySelector(t.selector) : t.text ? findByText(t.text, Boolean(t.exact)) : null;
      const name = t.label || t.selector || t.text || ('目标' + (idx + 1));
      if (!el) {
        return { label: name, found: false };
      }
      const rect = el.getBoundingClientRect();
      const left = round1(((rect.left - originX) / baseW) * 100);
      const top = round1(((rect.top - originY) / baseH) * 100);
      const width = round1((rect.width / baseW) * 100);
      const height = round1((rect.height / baseH) * 100);
      return {
        label: name,
        found: true,
        x: round1(left + width / 2),
        y: round1(top + height / 2),
        box: [left, top, width, height],
      };
    });
  })()`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || args.h) {
    printHelp();
    return;
  }

  const tasks = loadTasks(args);
  const { session, close } = await launchHeadlessBrowser({
    browserPath: args.browser ? String(args.browser) : undefined,
  });

  const results = [];
  try {
    for (const task of tasks) {
      const url = toBrowserUrl(task.input);
      await session.setViewport(task.width, task.height, task.dpr);
      await session.navigateAndWait(url, task.waitMs);

      // 如果模板提供了全局渲染钩子 window.applyTemplateConfig，则注入 JSON 配置并重新等待图片加载
      if (task.injectConfig) {
        const cfgJson = JSON.stringify(task.injectConfig);
        await session.evaluate(`(async () => {
          if (typeof window.applyTemplateConfig === 'function') {
            window.applyTemplateConfig(${cfgJson});
          }
          const imgs = Array.from(document.images || []);
          await Promise.all(imgs.map((img) => {
            if (img.complete) return Promise.resolve();
            return new Promise((r) => {
              img.addEventListener('load', r, { once: true });
              img.addEventListener('error', r, { once: true });
              setTimeout(r, 5000);
            });
          }));
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        })()`);
      }

      if (task.actions.length > 0) {
        await session.runActions(task.actions);
      }

      // 如配置了 measure，记录按钮/区域相对于截图画面的精确百分比坐标，直接用于说明书步骤标注
      let measured = [];
      if (task.measure.length > 0) {
        measured = await measureElements(session, task.measure, task.width, task.height, task.clip);
      }

      const savedPath = await session.capturePng(task.output, {
        fullPage: task.fullPage,
        clip: task.clip,
      });
      const stat = fs.statSync(savedPath);
      results.push({
        name: task.name,
        output: savedPath,
        width: task.width * task.dpr,
        height: task.height * task.dpr,
        sizeKB: Number((stat.size / 1024).toFixed(1)),
        ...(measured.length > 0 ? { measure: measured } : {}),
      });
      console.log(
        `[已导出] ${task.name} -> ${savedPath} (${task.width * task.dpr}x${task.height * task.dpr}, ${(stat.size / 1024).toFixed(1)} KB)`
      );
      if (measured.length > 0) {
        console.log("  [步骤标注坐标测算]");
        measured.forEach((m, idx) => {
          if (!m.found) {
            console.log(`    ${idx + 1}. ${m.label}: 未找到元素`);
          } else {
            console.log(
              `    ${idx + 1}. ${m.label}: x=${m.x}, y=${m.y}, box=${JSON.stringify(m.box)}`
            );
          }
        });
      }
    }
  } finally {
    await close();
  }

  console.log(`\n完成，共导出 ${results.length} 张 PNG 图片。`);
}

main().catch((err) => {
  console.error(`[出图失败] ${err.message}`);
  process.exit(1);
});
