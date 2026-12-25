// 截图与尺寸检查：node scripts/shoot.mjs [viewports] [--all]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const URL = process.env.URL || 'http://127.0.0.1:4173/';
const outDir = path.resolve(import.meta.dirname, '../verify/screens');
fs.mkdirSync(outDir, { recursive: true });

const VIEWPORTS = [
  { name: '2560x1440', width: 2560, height: 1440 },
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '1920x950', width: 1920, height: 950 },
  { name: '1600x900', width: 1600, height: 900 },
  { name: '1536x864', width: 1536, height: 864 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1366x768', width: 1366, height: 768 },
  { name: '1366x650', width: 1366, height: 650 },
  { name: '1280x800', width: 1280, height: 800 },
  { name: '1280x720', width: 1280, height: 720 },
  { name: '1152x700', width: 1152, height: 700 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '1024x640', width: 1024, height: 640 },
  { name: '960x720', width: 960, height: 720 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '390x844', width: 390, height: 844 },
  { name: '360x740', width: 360, height: 740 },
];

const args = process.argv.slice(2);
const filter = args.filter((a) => a.includes('x'));
const shootAll = args.includes('--all');
const onlyIds = args.filter((a) => a.startsWith('s')).map((s) => s.toLowerCase());

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
});

const results = [];
for (const vp of VIEWPORTS) {
  if (filter.length && !filter.includes(vp.name)) continue;
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  const layout = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    scrollHeight: document.documentElement.scrollHeight,
    sections: Array.from(document.querySelectorAll('section[data-screen]')).map((s) => {
      const r = s.getBoundingClientRect();
      return { id: s.id, h: Math.round(r.height), top: Math.round(r.top + window.scrollY), pin: s.classList.contains('spread--pin') };
    }),
  }));
  results.push({ vp: vp.name, overflowX: layout.scrollWidth > layout.clientWidth, sw: layout.scrollWidth, cw: layout.clientWidth, errors: errors.slice(0, 8) });
  const dir = path.join(outDir, vp.name);
  fs.mkdirSync(dir, { recursive: true });

  for (const sec of layout.sections) {
    if (onlyIds.length && !onlyIds.includes(sec.id)) continue;
    const single = page.locator('#' + sec.id);
    const steps = await page.evaluate((id) => {
      const s = document.getElementById(id);
      if (!s) return 1;
      const st = Number(s.dataset.steps || 1);
      return s.classList.contains('is-static') ? 1 : st;
    }, sec.id);
    for (let step = 0; step < steps; step++) {
      await page.evaluate(({ id, step, steps: n }) => {
        const s = document.getElementById(id);
        if (!s) return;
        const range = s.offsetHeight - window.innerHeight;
        const y = n > 1 ? s.offsetTop + range * ((step + 0.35) / n) : s.offsetTop;
        window.scrollTo(0, Math.max(0, Math.round(y)));
      }, { id: sec.id, step, steps });
      await page.waitForTimeout(step === 0 ? 650 : 900);
      const suffix = steps > 1 ? `-${step + 1}` : '';
      if (shootAll || vp.name === '1440x900' || onlyIds.length) {
        await page.screenshot({ path: path.join(dir, `${sec.id}${suffix}.png`), fullPage: false });
      }
      // 记录主内容是否溢出视口（非 pin 场景，桌面端）
      if (!sec.pin && vp.width >= 1024) {
        const over = await page.evaluate((id) => {
          const s = document.getElementById(id);
          const r = s.getBoundingClientRect();
          const inner = s.querySelector('.spread__inner');
          if (!inner) return null;
          const ir = inner.getBoundingClientRect();
          return { innerBottom: Math.round(ir.bottom), viewport: window.innerHeight, contentH: inner.scrollHeight, clientH: inner.clientHeight };
        }, sec.id);
        if (step === 0 && over) results.push({ vp: vp.name, id: sec.id, ...over });
      }
    }
  }
  if (vp.name === '1440x900' || vp.name === '390x844') {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(dir, '_cover.png') });
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results.filter((r) => r.overflowX || r.errors?.length || (r.innerBottom && r.innerBottom > r.viewport + 2)), null, 2));
console.log('done');
