// 交互冒烟测试。
// 注意：2026-12-28 起序章/第一章改为新的滚动与场景模块（market/market-tour/market-trace 等），
// 原 .inc-voices / #pnRail / #scaleDrop / #mn / #trPlay / #mkTabs / .iv__filters / #rvMarkets 等选择器已失效，
// 待按新架构刷新后补回完整用例。此处先保留仍有效的交互（菜场焕新 iframe、评分小测试、i 弹层、环境音）。
import fs from 'node:fs';
import { launch, storyFrame } from './lib/browser.mjs';

const b = await launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('404')) errs.push(m.text()); });
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
const frame = await storyFrame(page, { wait: 0 });
const dir = 'verify/interact'; fs.mkdirSync(dir, { recursive: true });
const shot = (p) => frame.locator('body').screenshot({ path: p });

// s03 菜场焕新（独立 iframe 交互）
await frame.evaluate(() => document.querySelector('#s03').scrollIntoView({ block: 'center' }));
await page.waitForTimeout(600);
const hx = frame.frameLocator('.hx__frame');
await frame.waitForFunction(() => {
  const f = document.querySelector('.hx__frame');
  return f && f.contentWindow && f.contentWindow.marketExperience && f.contentWindow.marketExperience.state.ready;
}, null, { timeout: 20000 });
await hx.locator('#transformButton').click();
await frame.waitForFunction(() => {
  const f = document.querySelector('.hx__frame');
  const st = f && f.contentWindow && f.contentWindow.marketExperience && f.contentWindow.marketExperience.state;
  return st && st.current === 1 && !st.busy;
}, null, { timeout: 15000 });
await shot(dir + '/s03-after.png');
await hx.locator('#backButton').click();
await frame.waitForFunction(() => {
  const f = document.querySelector('.hx__frame');
  const st = f && f.contentWindow && f.contentWindow.marketExperience && f.contentWindow.marketExperience.state;
  return st && st.current === 0 && !st.busy;
}, null, { timeout: 15000 });
console.log('s03 hx:', await frame.evaluate(() => {
  const f = document.querySelector('.hx__frame');
  return { current: f.contentWindow.marketExperience.state.current };
}));

// s21 评分小测试
await frame.evaluate(() => document.querySelector('#s21').scrollIntoView({ block: 'center' }));
await page.waitForTimeout(600);
await frame.click('#qzCompare'); await page.waitForTimeout(300);
console.log('quiz compare:', await frame.evaluate(() => document.querySelector('#qzResult').textContent));
await frame.click('#qzOfficial'); await page.waitForTimeout(300);
console.log('quiz official:', await frame.evaluate(() => document.querySelector('#qzResult').textContent));
await frame.click('#qzOpen'); await page.waitForTimeout(400);
await shot(dir + '/s21-modal.png');
console.log('quiz modal hidden:', await frame.evaluate(() => document.querySelector('#modal').hidden));
await page.keyboard.press('Escape');

// i 数据说明弹层 + 环境音开关
await frame.click('#noteBtn'); await page.waitForTimeout(300);
console.log('note(title):', await frame.evaluate(() => document.querySelector('#modalTitle').textContent));
await page.keyboard.press('Escape');
await frame.click('#soundToggle'); await page.waitForTimeout(300);
console.log('sound:', await frame.evaluate(() => document.querySelector('#soundToggle').getAttribute('aria-pressed')));

console.log('errors:', errs);
await b.close();
