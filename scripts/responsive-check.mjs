// 多设备适配检查：各桌面视口无溢出、pin 步骤连续、窗口缩放时固定场景自动切换
import { chromium } from 'playwright-core';

const URL = process.env.URL || 'http://127.0.0.1:4173/';
const VIEWPORTS = [
  [2560, 1440], [1920, 1080], [1920, 950], [1600, 900], [1536, 864], [1440, 900],
  [1366, 768], [1366, 650], [1280, 800], [1280, 720], [1152, 700], [1024, 768],
  [1024, 640], [960, 720], [768, 1024], [390, 844], [360, 740],
];
const PINS = ['s05', 's08', 's09'];
const STATIC_MQ = '(max-width: 1023px), (max-width: 1200px) and (max-height: 680px), (prefers-reduced-motion: reduce)';

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
let fails = 0;

for (const [w, h] of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  const base = await page.evaluate((mq) => {
    const overX = document.documentElement.scrollWidth > document.documentElement.clientWidth;
    const expectStatic = matchMedia(mq).matches;
    const pins = Array.from(document.querySelectorAll('.spread--pin')).map((s) => ({
      id: s.id,
      static: s.classList.contains('is-static'),
      steps: Number(s.dataset.steps || 1),
    }));
    const over = [];
    // 固定高度屏不得有内容被裁切；延展屏（auto 高度）只查横向
    for (const s of document.querySelectorAll('section[data-screen]')) {
      const cs = getComputedStyle(s);
      const fixed = s.classList.contains('spread--photo') || (s.classList.contains('spread--pin') && !s.classList.contains('is-static'));
      if (!fixed) continue;
      if (cs.overflowY !== 'visible' && s.scrollHeight > s.clientHeight + 4) over.push(s.id + '+' + (s.scrollHeight - s.clientHeight));
      const inner = s.querySelector('.spread__inner');
      if (inner && inner.scrollHeight > inner.clientHeight + 4) over.push(s.id + 'inner+' + (inner.scrollHeight - inner.clientHeight));
    }
    return { overX, expectStatic, pins, over: over.join(' ') };
  }, STATIC_MQ);

  const issues = [];
  if (base.overX) issues.push('横向滚动');
  if (base.over) issues.push('纵向溢出: ' + base.over);
  if (base.pins.some((p) => p.static !== base.expectStatic)) issues.push('pin 静态状态与预期不符: ' + JSON.stringify(base.pins));

  // pin 步骤序列（仅非静态）
  if (!base.expectStatic) {
    for (const id of PINS) {
      const info = await page.evaluate((id) => {
        const s = document.getElementById(id);
        return { top: s.offsetTop, h: s.offsetHeight, steps: Number(s.dataset.steps || 1) };
      }, id);
      const n = info.steps;
      const seq = [];
      const samples = n * 4;
      for (let k = 0; k < samples; k++) {
        // 每步取 4 个中间采样点（避开步与步的边界）
        const p = (k + 0.5) / samples;
        await page.evaluate(({ top, range, p }) => window.scrollTo(0, top + range * p), { top: info.top, range: Math.max(0, info.h - h), p });
        await page.waitForTimeout(90);
        seq.push(Number(await page.evaluate((id) => { const sec = document.getElementById(id); const el = sec.querySelector('[data-step].is-active'); return el?.dataset.step ?? sec.dataset.currentStep ?? -1; }, id)));
      }
      const got = Array.from(new Set(seq)).filter((x) => x >= 0).sort((a, b) => a - b);
      const want = Array.from({ length: n }, (_, i) => i);
      if (got.join(',') !== want.join(',')) issues.push(`${id} 步骤序列 ${got.join(',')} ≠ ${want.join(',')}`);
    }
  }
  if (errs.length) issues.push('JS 错误: ' + errs.slice(0, 2).join(' | '));
  if (issues.length) fails++;
  console.log(`${w}x${h}`, issues.length ? 'FAIL ' + issues.join('; ') : 'ok', base.expectStatic ? '(static)' : '(pin)');
  await ctx.close();
}

// 缩放测试：1440x900 中途缩到 900x700，再放大回来
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  const atPin = await page.evaluate(() => {
    const s = document.getElementById('s05');
    window.scrollTo(0, s.offsetTop + (s.offsetHeight - innerHeight) * 0.5);
    return document.getElementById('s05').classList.contains('is-static');
  });
  await page.waitForTimeout(300);
  await page.setViewportSize({ width: 900, height: 700 });
  await page.waitForTimeout(700);
  const small = await page.evaluate(() => ({
    static: document.getElementById('s05').classList.contains('is-static'),
    overX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    s02: (() => { const s = document.getElementById('s02'); const i = s.querySelector('.spread__inner'); return i.scrollHeight - i.clientHeight; })(),
  }));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(700);
  const back = await page.evaluate(() => ({
    static: document.getElementById('s05').classList.contains('is-static'),
    steps: document.querySelectorAll('#s05 .pn__step.is-active').length,
    activeStep: document.querySelector('#s05 .pn__step.is-active')?.dataset.step,
  }));
  const ok = !atPin && small.static && !small.overX && !back.static && back.steps === 1;
  if (!ok) fails++;
  console.log('resize 1440→900→1440', ok ? 'ok' : 'FAIL', JSON.stringify({ atPin, small, back }));
  await ctx.close();
}

await browser.close();
console.log(fails ? `RESPONSIVE CHECK FAIL (${fails})` : 'RESPONSIVE CHECK PASS');
process.exit(fails ? 1 : 0);
