import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
for (const vp of [{w:1440,h:900},{w:1366,h:768},{w:1280,h:720},{w:1024,h:768}]) {
  const ctx = await b.newContext({ viewport: { width: vp.w, height: vp.h } });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  const out = await page.evaluate(() => {
    const res = [];
    for (const s of document.querySelectorAll('section[data-screen]')) {
      if (s.classList.contains('spread--pin') || s.classList.contains('spread--photo')) continue;
      const r = s.getBoundingClientRect();
      const inner = s.querySelector('.spread__inner');
      if (!inner) continue;
      const ir = inner.getBoundingClientRect();
      // 检查内部是否有元素超出 section 底边
      let maxBottom = 0; let who = '';
      inner.querySelectorAll('*').forEach((el) => {
        const er = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed' || cs.position === 'absolute') return;
        if (er.height === 0) return;
        if (er.bottom > maxBottom) { maxBottom = er.bottom; who = (el.className || el.tagName).toString().slice(0, 40); }
      });
      if (maxBottom > r.bottom + 1 || inner.scrollHeight > inner.clientHeight + 2) {
        res.push({ id: s.id, bottomOver: Math.round(maxBottom - r.bottom), scrollOver: inner.scrollHeight - inner.clientHeight, who });
      }
    }
    return res;
  });
  console.log(vp.w + 'x' + vp.h, JSON.stringify(out));
  await ctx.close();
}
await b.close();
