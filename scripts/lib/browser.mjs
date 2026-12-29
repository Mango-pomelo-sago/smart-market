// 共享浏览器启动助手：跨平台定位 Chrome/Chromium，并返回承载故事页的内层 frame。
// 站点入口 src/stage.ts 会把整站包进一个固定 1600x900 的 iframe；所有 DOM 检查都应作用于该 frame。
import { chromium } from 'playwright-core';

const CANDIDATES = [
  process.env.CHROME_PATH,
  process.env.CHROME_BIN,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

export async function launch(opts = {}) {
  const attempt = (executablePath) =>
    chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'], ...opts });
  for (const p of CANDIDATES) {
    try {
      return await attempt(p);
    } catch {
      /* try next candidate */
    }
  }
  // 兜底：尝试 Playwright 自带的浏览器（若已安装）
  try {
    return await chromium.launch({ headless: true, args: ['--no-sandbox'], ...opts });
  } catch (e) {
    throw new Error(
      '未找到可用的 Chrome/Chromium。请设置环境变量 CHROME_PATH 指向浏览器可执行文件。' +
        (e && e.message ? ' 原因：' + e.message : '')
    );
  }
}

export async function storyFrame(page, { wait = 800 } = {}) {
  if (wait) await page.waitForTimeout(wait);
  const frame = page.frames().find((f) => f.url().includes('desktop-frame=1'));
  return frame || page.mainFrame();
}
