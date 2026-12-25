import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 1024, height: 768 } });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
const out = await page.evaluate(() => {
  const q = (s) => document.querySelector(s);
  const info = (s) => { const e = q(s); if (!e) return null; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { x: Math.round(r.x), w: Math.round(r.width), h: Math.round(r.height), cols: cs.gridTemplateColumns, disp: cs.display, pos: cs.position }; };
  return { trGrid: info('.iv__body'), trVisual: info('.iv__chart'), phone: info('.waffle'), paths: info('.iv__legend'), sec: info('#s18'), inner: info('#s18 .spread__inner') };
});
console.log(JSON.stringify(out, null, 1));
await b.close();
