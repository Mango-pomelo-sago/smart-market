// 适配检查：外层 1600x900 画布随视口缩放不溢出，内层故事页无横向滚动、内容屏齐全、无 JS 错误。
// 站点入口 src/stage.ts 把整站包进固定 1600x900 的 iframe，故「响应式」由外层整体缩放承担，
// 内层始终是 1600x900。这里验证任意外层视口下：画布完整可见、内层不横向溢出、内容屏渲染完整。
import { launch, storyFrame } from './lib/browser.mjs';

const URL = process.env.URL || 'http://127.0.0.1:4173/';
const VIEWPORTS = [
  [2560, 1440], [1920, 1080], [1920, 950], [1600, 900], [1536, 864], [1440, 900],
  [1366, 768], [1366, 650], [1280, 800], [1280, 720], [1152, 700], [1024, 768],
  [1024, 640], [960, 720], [768, 1024], [390, 844], [360, 740],
];

const browser = await launch();
let fails = 0;

for (const [w, h] of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  const frame = await storyFrame(page, { wait: 0 });
  const inner = await frame.evaluate(() => ({
    overX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    sections: document.querySelectorAll('section[data-screen]').length,
    report: !!document.getElementById('market-report'),
  }));
  const outer = await page.evaluate(() => ({
    overX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    overY: document.documentElement.scrollHeight > document.documentElement.clientHeight,
  }));

  const issues = [];
  if (outer.overX || outer.overY) issues.push('外层溢出 ' + JSON.stringify(outer));
  if (inner.overX) issues.push('内层横向滚动');
  if (!inner.sections) issues.push('内层无内容屏');
  if (!inner.report) issues.push('内层缺少三/四章报告容器');
  if (errs.length) issues.push('JS 错误: ' + errs.slice(0, 2).join(' | '));
  if (issues.length) fails++;
  console.log(`${w}x${h}`, issues.length ? 'FAIL ' + issues.join('; ') : 'ok');
  await ctx.close();
}

await browser.close();
console.log(fails ? `RESPONSIVE CHECK FAIL (${fails})` : 'RESPONSIVE CHECK PASS');
process.exit(fails ? 1 : 0);
