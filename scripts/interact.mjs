import { chromium } from 'playwright-core';
import fs from 'node:fs';
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('404')) errs.push(m.text()); });
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
const dir = 'verify/interact'; fs.mkdirSync(dir, { recursive: true });
const go = async (sel, extra = 0) => { await page.evaluate(([s, e]) => { const el = document.querySelector(s); window.scrollTo(0, el.offsetTop + e); }, [sel, extra]); await page.waitForTimeout(600); };

// s02 final quote
await go('#s02'); await page.waitForTimeout(2200);
await page.screenshot({ path: dir + '/s02-final.png' });
console.log('s02 final:', await page.evaluate(() => document.querySelector('#incStage').className));

// s03 toggle
await go('#s03');
await page.click('#cmpToggle'); await page.waitForTimeout(1400);
await page.screenshot({ path: dir + '/s03-after.png' });
console.log('s03 after:', await page.evaluate(() => ({ before: document.querySelector('#cmpBefore').className, after: document.querySelector('#cmpAfter').className, canvas: document.querySelector('#cmpCanvas').className })));

// s05 step0 subcard
await page.evaluate(() => { const s = document.querySelector('#s05'); window.scrollTo(0, s.offsetTop + 10); });
await page.waitForTimeout(700);
await page.click('#pnOpenSub'); await page.waitForTimeout(400);
await page.screenshot({ path: dir + '/s05-sub.png' });
await page.click('#pnSubClose');
// s05 step2 (scale): use rail button
await page.evaluate(() => document.querySelector('#pnRail button[data-go="1"]').click());
await page.waitForTimeout(900);
await page.click('#scaleDrop'); await page.waitForTimeout(900);
await page.screenshot({ path: dir + '/s05-scale-dropped.png' });
await page.click('#scaleDone'); await page.waitForTimeout(500);
await page.screenshot({ path: dir + '/s05-scale-done.png' });
console.log('scale:', await page.evaluate(() => ({ disp: document.querySelector('#scaleDisp').textContent, total: document.querySelector('#scaleTotal').textContent, rec: document.querySelector('#scaleRec').className })));

// s05 step3 mincer
await page.evaluate(() => document.querySelector('#pnRail button[data-go="2"]').click());
await page.waitForTimeout(2200);
await page.screenshot({ path: dir + '/s05-mincer.png' });
console.log('mn done:', await page.evaluate(() => document.querySelectorAll('#mn .is-done').length));

// s06 trace auto
await go('#s06'); await page.waitForTimeout(1900);
await page.screenshot({ path: dir + '/s06-played.png' });
console.log('trace:', await page.evaluate(() => Array.from(document.querySelectorAll('.tr__path')).map((p) => p.className)));

// s09 step 2
await page.evaluate(() => { const s = document.querySelector('#s09'); window.scrollTo(0, s.offsetTop + (s.offsetHeight - innerHeight) * 0.8); });
await page.waitForTimeout(900);
await page.screenshot({ path: dir + '/s09-cov.png' });

// s10 tab switch
await go('#s10'); await page.click('#mkTabs button[data-mk="huamu"]'); await page.waitForTimeout(700);
await page.screenshot({ path: dir + '/s10-huamu.png' });

// s18 tabs
await go('#s18'); await page.click('#ivTabs button[data-iv="guohe"]'); await page.waitForTimeout(400);
await page.screenshot({ path: dir + '/s18-guohe.png' });
await page.click('#ivTabs button[data-iv="wuzhong"]'); await page.waitForTimeout(400);
console.log('iv wuzhong:', await page.evaluate(() => document.querySelector('#ivSide').textContent.replace(/\s+/g, ' ').slice(0, 80)));

// s19 tabs
await go('#s19');
for (const k of ['sankey', 'chord']) { await page.click(`#rvTabs button[data-rv="${k}"]`); await page.waitForTimeout(500); await page.screenshot({ path: `${dir}/s19-${k}.png` }); }
console.log('s19 concl:', await page.evaluate(() => document.querySelector('#rvConcl').textContent));

// s21 quiz
await go('#s21'); await page.click('#qzCompare'); await page.waitForTimeout(300);
console.log('quiz:', await page.evaluate(() => document.querySelector('#qzResult').textContent));
await page.click('#qzOfficial'); await page.waitForTimeout(300);
console.log('quiz official:', await page.evaluate(() => document.querySelector('#qzResult').textContent));
await page.click('#qzOpen'); await page.waitForTimeout(400);
await page.screenshot({ path: dir + '/s21-modal.png' });
console.log('modal hidden:', await page.evaluate(() => document.querySelector('#modal').hidden), 'title:', await page.evaluate(() => document.querySelector('#modalTitle').textContent));
await page.keyboard.press('Escape');

// note button
await go('#s12');
await page.click('#noteBtn'); await page.waitForTimeout(300);
console.log('note(title):', await page.evaluate(() => document.querySelector('#modalTitle').textContent));
await page.keyboard.press('Escape');

// music toggle
await page.click('#soundToggle'); await page.waitForTimeout(300);
console.log('sound:', await page.evaluate(() => document.querySelector('#soundToggle').getAttribute('aria-pressed')));

console.log('errors:', errs);
await b.close();
