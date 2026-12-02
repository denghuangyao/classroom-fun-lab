/**
 * 零依赖本地浏览器（Chrome / Edge）CDP 驱动模块
 * 用于离线 HTML 真实运行截图、封面/副图 HTML 渲染导出 PNG，以及说明书 HTML 导出 PDF。
 */

import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

/**
 * 查找本机可用的 Chrome 或 Edge 浏览器可执行文件路径
 * @param {string} [customPath] 用户手动指定的浏览器路径
 * @returns {string} 浏览器可执行文件绝对路径
 */
export function findBrowserExecutable(customPath) {
  if (customPath) {
    if (!fs.existsSync(customPath)) {
      throw new Error(`指定的浏览器路径不存在: ${customPath}`);
    }
    return customPath;
  }

  const envBrowser = process.env.XHS_BROWSER_PATH;
  if (envBrowser && fs.existsSync(envBrowser)) {
    return envBrowser;
  }

  // 按 Windows / macOS / Linux 常见安装位置依次探测
  const candidates =
    process.platform === "win32"
      ? [
          "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
          "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
          path.join(process.env.LOCALAPPDATA || "", "Google\\Chrome\\Application\\chrome.exe"),
          "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
          "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
          path.join(process.env.LOCALAPPDATA || "", "Microsoft\\Edge\\Application\\msedge.exe"),
        ]
      : process.platform === "darwin"
        ? [
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
          ]
        : [
            "/usr/bin/google-chrome",
            "/usr/bin/chromium",
            "/usr/bin/chromium-browser",
            "/usr/bin/microsoft-edge",
          ];

  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(
    "未在本机找到 Chrome 或 Microsoft Edge，请通过 --browser 参数或 XHS_BROWSER_PATH 环境变量指定浏览器路径。"
  );
}

/**
 * 简单延时工具
 * @param {number} ms 毫秒数
 * @returns {Promise<void>}
 */
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * 将本地文件路径或 URL 规范化为浏览器可打开的地址
 * @param {string} inputPathOrUrl 文件路径或 http/file URL
 * @returns {string}
 */
export function toBrowserUrl(inputPathOrUrl) {
  if (/^(https?|file):\/\//i.test(inputPathOrUrl)) {
    return inputPathOrUrl;
  }
  const absPath = path.resolve(inputPathOrUrl);
  if (!fs.existsSync(absPath)) {
    throw new Error(`目标文件不存在: ${absPath}`);
  }
  return pathToFileURL(absPath).href;
}

/**
 * 通过 CDP WebSocket 与无头浏览器单个页面会话通信
 */
class CdpSession {
  /**
   * @param {string} wsUrl 页面的 WebSocket 调试地址
   */
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.nextId = 1;
    /** @type {Map<number, {resolve: Function, reject: Function, method: string}>} */
    this.pending = new Map();
    /** @type {Map<string, Set<Function>>} */
    this.eventListeners = new Map();
  }

  /** 建立 WebSocket 连接 */
  async connect() {
    if (typeof WebSocket !== "function") {
      throw new Error("当前 Node.js 版本不支持内置 WebSocket，请升级至 Node.js 22 及以上版本。");
    }

    await new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;

      const onOpen = () => {
        ws.removeEventListener("error", onError);
        resolve();
      };
      const onError = (err) => {
        ws.removeEventListener("open", onOpen);
        reject(new Error(`连接浏览器 CDP WebSocket 失败: ${err?.message || "未知错误"}`));
      };

      ws.addEventListener("open", onOpen, { once: true });
      ws.addEventListener("error", onError, { once: true });
      ws.addEventListener("message", (event) => this._handleMessage(event.data));
      ws.addEventListener("close", () => {
        for (const [, waiter] of this.pending) {
          waiter.reject(new Error(`CDP 连接提前关闭（等待命令 ${waiter.method}）`));
        }
        this.pending.clear();
      });
    });
  }

  /**
   * 处理 CDP 返回的 JSON 消息
   * @param {string|Buffer} rawData
   */
  _handleMessage(rawData) {
    let msg;
    try {
      msg = JSON.parse(String(rawData));
    } catch {
      return;
    }

    // 带 id 的为命令响应
    if (typeof msg.id === "number") {
      const waiter = this.pending.get(msg.id);
      if (!waiter) return;
      this.pending.delete(msg.id);
      if (msg.error) {
        waiter.reject(new Error(`CDP 命令 ${waiter.method} 执行失败: ${msg.error.message}`));
      } else {
        waiter.resolve(msg.result);
      }
      return;
    }

    // 不带 id 的为服务端事件
    if (msg.method) {
      const listeners = this.eventListeners.get(msg.method);
      if (listeners) {
        for (const fn of listeners) {
          fn(msg.params);
        }
      }
    }
  }

  /**
   * 发送 CDP 命令并等待结果
   * @param {string} method CDP 方法名
   * @param {object} [params] 参数对象
   * @param {number} [timeoutMs=30000] 超时时间
   * @returns {Promise<any>}
   */
  send(method, params = {}, timeoutMs = 30000) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP 命令 ${method} 超时（${timeoutMs}ms）`));
      }, timeoutMs);

      this.pending.set(id, {
        method,
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
      });

      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  /**
   * 等待某一个 CDP 事件触发一次
   * @param {string} eventName 事件名
   * @param {number} [timeoutMs=15000] 超时毫秒
   * @returns {Promise<any>}
   */
  waitForEvent(eventName, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      let listeners = this.eventListeners.get(eventName);
      if (!listeners) {
        listeners = new Set();
        this.eventListeners.set(eventName, listeners);
      }

      const timer = setTimeout(() => {
        listeners.delete(handler);
        reject(new Error(`等待 CDP 事件 ${eventName} 超时（${timeoutMs}ms）`));
      }, timeoutMs);

      const handler = (params) => {
        clearTimeout(timer);
        listeners.delete(handler);
        resolve(params);
      };

      listeners.add(handler);
    });
  }

  /**
   * 在页面中执行 JS 表达式并返回值
   * @param {string} expression JS 表达式或函数调用
   * @returns {Promise<any>}
   */
  async evaluate(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      const text =
        res.exceptionDetails.exception?.description ||
        res.exceptionDetails.text ||
        "页面脚本执行异常";
      throw new Error(text);
    }
    return res.result?.value;
  }

  /**
   * 设置浏览器视口大小与设备缩放比
   * @param {number} width 逻辑宽度
   * @param {number} height 逻辑高度
   * @param {number} [deviceScaleFactor=1] 缩放倍率
   */
  async setViewport(width, height, deviceScaleFactor = 1) {
    await this.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor,
      mobile: false,
    });
  }

  /**
   * 导航到指定 URL 并等待页面、字体与图片加载完成
   * @param {string} url 页面 URL
   * @param {number} [extraWaitMs=300] 渲染完成后的额外稳定等待时间
   */
  async navigateAndWait(url, extraWaitMs = 300) {
    const loadPromise = this.waitForEvent("Page.loadEventFired", 25000);
    await this.send("Page.navigate", { url });
    await loadPromise;

    // 等待文档字体和全部 <img> 解码完成，避免截图出现空白图片或字体闪烁
    await this.evaluate(`(async () => {
      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch {}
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

    if (extraWaitMs > 0) {
      await sleep(extraWaitMs);
    }
  }

  /**
   * 执行轻量页面交互步骤（用于自动点开不同游戏玩法、弹窗或设置界面再截图）
   * 支持动作：click / clickText / fill / eval / wait / viewport
   * @param {Array<object>} actions 动作列表
   */
  async runActions(actions = []) {
    for (const action of actions) {
      const type = action.type;
      if (type === "wait") {
        await sleep(Number(action.ms ?? 300));
      } else if (type === "viewport") {
        await this.setViewport(
          Number(action.width),
          Number(action.height),
          Number(action.deviceScaleFactor ?? 1)
        );
      } else if (type === "click") {
        const selector = JSON.stringify(action.selector);
        const ok = await this.evaluate(`(() => {
          const el = document.querySelector(${selector});
          if (!el) return false;
          el.click();
          return true;
        })()`);
        if (!ok && !action.optional) {
          throw new Error(`未找到可点击元素: ${action.selector}`);
        }
      } else if (type === "clickText") {
        // 按可见元素文本匹配点击：优先交互标签，并优先选中最内层、文本最短的节点（避免误点外层容器 div）
        const targetText = JSON.stringify(action.text);
        const exact = Boolean(action.exact);
        const ok = await this.evaluate(`(() => {
          const wanted = ${targetText}.trim();
          const isMatch = (txt) => (${exact} ? txt === wanted : txt.includes(wanted));
          const pickBest = (selector) => {
            const list = Array.from(document.querySelectorAll(selector)).filter((el) => {
              const rect = el.getBoundingClientRect();
              if (rect.width <= 0 || rect.height <= 0) return false;
              const style = window.getComputedStyle(el);
              if (style.visibility === 'hidden' || style.display === 'none') return false;
              const txt = (el.innerText || el.textContent || '').trim();
              return isMatch(txt);
            });
            if (list.length === 0) return null;
            // 优先选不包含更深层匹配子元素且文本最短的节点
            list.sort((a, b) => {
              const lenA = (a.innerText || a.textContent || '').trim().length;
              const lenB = (b.innerText || b.textContent || '').trim().length;
              return lenA - lenB;
            });
            return list[0];
          };
          const matched =
            pickBest('button, a, [role="button"], input[type="button"], input[type="submit"], label') ||
            pickBest('.btn, span, div');
          if (!matched) return false;
          matched.click();
          return true;
        })()`);
        if (!ok && !action.optional) {
          throw new Error(`未找到包含文本 "${action.text}" 的可点击元素`);
        }
      } else if (type === "fill") {
        const selector = JSON.stringify(action.selector);
        const value = JSON.stringify(String(action.value ?? ""));
        const ok = await this.evaluate(`(() => {
          const el = document.querySelector(${selector});
          if (!el) return false;
          el.focus();
          el.value = ${value};
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
          return true;
        })()`);
        if (!ok && !action.optional) {
          throw new Error(`未找到可填写元素: ${action.selector}`);
        }
      } else if (type === "eval") {
        await this.evaluate(String(action.script || ""));
      } else {
        throw new Error(`不支持的交互动作类型: ${type}`);
      }

      // 每个动作后默认留出短动画稳定时间
      if (type !== "wait" && action.waitAfterMs !== 0) {
        await sleep(Number(action.waitAfterMs ?? 250));
      }
    }
  }

  /**
   * 导出当前页面 PNG 截图
   * @param {string} outputPath 输出 PNG 路径
   * @param {object} [options] 截图选项（fullPage / clip）
   */
  async capturePng(outputPath, options = {}) {
    const params = {
      format: "png",
      fromSurface: true,
    };

    if (options.clip) {
      params.clip = { ...options.clip, scale: options.clip.scale ?? 1 };
    } else if (options.fullPage) {
      params.captureBeyondViewport = true;
    }

    const res = await this.send("Page.captureScreenshot", params);
    const outAbs = path.resolve(outputPath);
    fs.mkdirSync(path.dirname(outAbs), { recursive: true });
    fs.writeFileSync(outAbs, Buffer.from(res.data, "base64"));
    return outAbs;
  }

  /**
   * 将当前页面打印导出为 A4 PDF
   * @param {string} outputPath 输出 PDF 路径
   * @param {object} [pdfOptions] CDP Page.printToPDF 参数覆盖
   */
  async printPdf(outputPath, pdfOptions = {}) {
    const res = await this.send("Page.printToPDF", {
      printBackground: true,
      preferCSSPageSize: true,
      paperWidth: 8.27, // A4 宽度（英寸）
      paperHeight: 11.69, // A4 高度（英寸）
      marginTop: 0.45,
      marginBottom: 0.45,
      marginLeft: 0.45,
      marginRight: 0.45,
      ...pdfOptions,
    });
    const outAbs = path.resolve(outputPath);
    fs.mkdirSync(path.dirname(outAbs), { recursive: true });
    fs.writeFileSync(outAbs, Buffer.from(res.data, "base64"));
    return outAbs;
  }

  /** 关闭 WebSocket */
  close() {
    if (this.ws && this.ws.readyState <= 1) {
      this.ws.close();
    }
  }
}

/**
 * 启动一个临时无头浏览器实例并返回一个可用的 CDP 会话管理器
 * @param {object} [options]
 * @param {string} [options.browserPath] 浏览器路径
 * @returns {Promise<{session: CdpSession, close: () => Promise<void>}>}
 */
export async function launchHeadlessBrowser(options = {}) {
  const browserExe = findBrowserExecutable(options.browserPath);
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "xhs-cdp-profile-"));

  // 使用随机可用调试端口，避免与用户正在使用的浏览器冲突
  const args = [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--disable-background-networking",
    "--mute-audio",
    "--allow-file-access-from-files",
    "--remote-debugging-port=0",
    `--user-data-dir=${userDataDir}`,
    "about:blank",
  ];

  const child = spawn(browserExe, args, {
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });

  // 从浏览器 stderr 中解析实际的 DevTools 调试端口
  const devToolsUrl = await new Promise((resolve, reject) => {
    let stderrBuf = "";
    const timer = setTimeout(() => {
      reject(new Error(`启动无头浏览器超时，输出日志：\n${stderrBuf}`));
    }, 15000);

    child.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`无头浏览器异常退出（code=${code}）：\n${stderrBuf}`));
    });

    child.stderr.on("data", (chunk) => {
      stderrBuf += chunk.toString("utf8");
      const match = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
  });

  // 通过调试端口的 HTTP 接口获取页面目标的 WebSocket 地址
  const portMatch = devToolsUrl.match(/127\.0\.0\.1:(\d+)|localhost:(\d+)/);
  const port = portMatch?.[1] || portMatch?.[2];
  if (!port) {
    child.kill();
    throw new Error(`无法从调试地址解析端口: ${devToolsUrl}`);
  }

  const listResp = await fetch(`http://127.0.0.1:${port}/json/list`);
  const targets = await listResp.json();
  const pageTarget = targets.find((t) => t.type === "page") || targets[0];
  if (!pageTarget?.webSocketDebuggerUrl) {
    child.kill();
    throw new Error("未找到可用的浏览器页面调试目标。");
  }

  const session = new CdpSession(pageTarget.webSocketDebuggerUrl);
  await session.connect();
  await session.send("Page.enable");
  await session.send("Runtime.enable");

  const close = async () => {
    try {
      session.close();
    } catch {}
    try {
      child.kill();
    } catch {}
    // 等待浏览器释放临时 profile 文件锁后再清理目录
    await sleep(250);
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {}
  };

  return { session, close };
}
