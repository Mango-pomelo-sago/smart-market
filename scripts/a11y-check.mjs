import { launch, storyFrame } from './lib/browser.mjs';
const b = await launch();
// 1) reduced motion
{
  const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  const frame = await storyFrame(page, { wait: 0 });
  const info = await frame.evaluate(() => ({
    staticPins: document.querySelectorAll('.spread--pin.is-static').length,
    totalPins: document.querySelectorAll('.spread--pin').length,
    overX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    height: document.documentElement.scrollHeight,
    stepsVisible: Array.from(document.querySelectorAll('.pn__step')).filter((e) => getComputedStyle(e).visibility === 'visible').length,
    hxFrame: !!document.querySelector('#s03 iframe.hx__frame[title]'),
  }));
  console.log('reduced:', JSON.stringify(info), 'errors:', errs);
  await ctx.close();
}
// 2) 360x740 mobile overflow + section heights
{
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 } });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  const frame = await storyFrame(page, { wait: 0 });
  const res = await frame.evaluate(() => {
    const bad = [];
    for (const s of document.querySelectorAll('section[data-screen]')) {
      const r = s.getBoundingClientRect();
      for (const el of s.querySelectorAll('*')) {
        const er = el.getBoundingClientRect();
        if (er.width === 0 || er.height === 0) continue;
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed') continue;
        if (er.right > r.right + 2 && er.left < r.right) {
          // 忽略被 overflow hidden 父级裁切的装饰
          bad.push({ id: s.id, cls: (el.className.baseVal ?? el.className ?? '').toString().slice(0, 40), over: Math.round(er.right - r.right) });
        }
      }
    }
    return { overX: document.documentElement.scrollWidth > document.documentElement.clientWidth, sw: document.documentElement.scrollWidth, bad: bad.slice(0, 15) };
  });
  console.log('360:', JSON.stringify(res));
  await frame.locator('body').screenshot({ path: 'verify/screens/360x740/_cover.png' });
  await ctx.close();
}
// 3) keyboard: tab to first interactive, arrow keys on slider in quiz
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const frame = await storyFrame(page, { wait: 0 });
  await frame.evaluate(() => document.querySelector('#qz3').scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(500);
  await frame.focus('#qz3');
  const before = await frame.inputValue('#qz3');
  await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
  const after = await frame.inputValue('#qz3');
  await page.keyboard.press('Tab');
  const focus = await frame.evaluate(() => document.activeElement?.id || document.activeElement?.className);
  console.log('keyboard slider:', before, '->', after, 'next focus:', focus);
  await ctx.close();
}
await b.close();
