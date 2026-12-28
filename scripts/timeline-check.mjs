// 屏 08 十年长卷专项：小人始终在路面内、图文不压道路、反向滚动可收回、减弱动效完整可读
import { chromium } from 'playwright-core';

const URL = process.env.URL || 'http://127.0.0.1:4173/';
const VIEWPORTS = [[1440, 900], [1024, 640], [768, 1024], [390, 844], [360, 740]];
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
let fails = 0;

const snapshot = (page) => page.evaluate(() => {
  const q = (s) => document.querySelector(s);
  const steps = q('#s08 .tl__steps');
  const road = q('#s08 .tl__road').getBoundingClientRect();
  const wr = q('#s08 .tl__walker').getBoundingClientRect();
  const live = q('#s08 .tl__route').classList.contains('is-live');
  const end = parseFloat(getComputedStyle(steps).getPropertyValue('--end')) || 0;
  const entries = [...document.querySelectorAll('#s08 .tl__entry')].map((e) => {
    const r = e.getBoundingClientRect();
    return { in: e.classList.contains('is-in'), op: +getComputedStyle(e).opacity, l: r.left, r: r.right };
  });
  return {
    live,
    end,
    stepsH: steps.offsetHeight,
    road: { l: road.left, r: road.right, t: road.top, b: road.bottom },
    walker: { l: wr.left, r: wr.right, feet: wr.top + wr.height * 0.94, on: q('#s08 .tl__walker').classList.contains('is-on'), display: getComputedStyle(q('#s08 .tl__walker')).display },
    entries,
    summaryIn: q('#s08 .tl__summary').classList.contains('is-in'),
    summaryOpacity: +getComputedStyle(q('#s08 .tl__summary')).opacity,
    overflowX: document.documentElement.scrollWidth > innerWidth,
  };
});

const scrollToP = (page, p) => page.evaluate((p) => {
  const steps = document.querySelector('#s08 .tl__steps');
  const r = steps.getBoundingClientRect();
  window.scrollTo(0, window.scrollY + r.top - innerHeight * 0.58 + p * r.height);
}, p);

for (const [w, h] of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const bad = [];
  let beforeReverse = 0;
  for (const p of [0, 0.12, 0.3, 0.5, 0.7, 0.88, 1]) {
    await scrollToP(page, p);
    await page.waitForTimeout(160);
    const s = await snapshot(page);
    if (s.overflowX) bad.push(`p=${p} 横向溢出`);
    if (!s.live) bad.push(`p=${p} 滚动监听未启用`);
    if (p > 0 && p < 1 && s.walker.on) {
      if (s.walker.l < s.road.l - 1 || s.walker.r > s.road.r + 1) bad.push(`p=${p} 小人走出路面`);
      const target = s.road.t + s.end;
      if (Math.abs(s.walker.feet - target) > 14) bad.push(`p=${p} 小人未在道路前沿 (${Math.round(s.walker.feet - target)}px)`);
    }
    for (const e of s.entries) {
      if (!e.in) continue;
      if (w <= 620) {
        if (e.l < s.road.r - 1) bad.push(`p=${p} 手机图文压到道路 (${Math.round(e.l)} < ${Math.round(s.road.r)})`);
      } else if (!(e.r <= s.road.l + 1 || e.l >= s.road.r - 1)) {
        bad.push(`p=${p} 图文与道路重叠`);
      }
    }
    if (p < 0.9 && s.summaryIn) bad.push(`p=${p} 柱状图提前出现`);
    if (p === 1 && !s.summaryIn) bad.push('路尽头柱状图未出现');
    if (p === 0.7) beforeReverse = s.entries.filter((e) => e.in).length;
  }
  await scrollToP(page, 0.25);
  await page.waitForTimeout(200);
  const back = await snapshot(page);
  if (back.entries.filter((e) => e.in).length >= beforeReverse) bad.push('向上滚动图文未收回');
  if (w <= 620) console.log(`  ${w}x${h} 手机右栏左缘 ${Math.round(back.entries[0].l)} / 道路右缘 ${Math.round(back.road.r)}`);
  if (bad.length) fails++;
  console.log(`== ${w}x${h}`, bad.length ? 'FAIL' : 'ok');
  for (const x of bad) console.log('   ', x);
  await ctx.close();
}

// 减少动效：无滚动监听、无小人，图文与柱状图直接完整显示
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const s = await snapshot(page);
  const bad = [];
  if (s.live) bad.push('仍有 is-live');
  if (s.walker.display !== 'none') bad.push('小人仍显示');
  if (s.entries.some((e) => e.op < 0.99)) bad.push('图文未全部显示');
  if (s.summaryOpacity < 0.99) bad.push('柱状图未显示');
  if (bad.length) fails++;
  console.log('== reduced-motion', bad.length ? 'FAIL' : 'ok');
  for (const x of bad) console.log('   ', x);
  await ctx.close();
}

await browser.close();
console.log(fails ? `TIMELINE CHECK FAIL (${fails})` : 'TIMELINE CHECK PASS');
process.exit(fails ? 1 : 0);
