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
await page.evaluate(() => document.querySelector('.inc-voices').scrollIntoView({ block: 'center' })); await page.waitForTimeout(4300);
await page.screenshot({ path: dir + '/s02-final.png' });
console.log('s02 final:', await page.evaluate(() => document.querySelector('#incStage').className));

// s03 embedded 菜场焕新 interaction
await go('#s03');
const frame = page.frameLocator('.hx__frame');
await page.waitForFunction(() => {
  const f = document.querySelector('.hx__frame');
  return f && f.contentWindow && f.contentWindow.marketExperience && f.contentWindow.marketExperience.state.ready;
}, null, { timeout: 20000 });
await frame.locator('#transformButton').click();
await page.waitForFunction(() => {
  const f = document.querySelector('.hx__frame');
  const st = f && f.contentWindow && f.contentWindow.marketExperience && f.contentWindow.marketExperience.state;
  return st && st.current === 1 && !st.busy;
}, null, { timeout: 15000 });
await page.waitForTimeout(600);
await page.screenshot({ path: dir + '/s03-after.png' });
console.log('s03 hx:', await page.evaluate(() => {
  const f = document.querySelector('.hx__frame');
  const d = f.contentDocument;
  return { frame: !!f, current: f.contentWindow.marketExperience.state.current, backVisible: !d.querySelector('#backButton').hidden, newOpacity: d.querySelector('#newImage').style.opacity };
}));
await frame.locator('#backButton').click();
await page.waitForFunction(() => {
  const f = document.querySelector('.hx__frame');
  const st = f && f.contentWindow && f.contentWindow.marketExperience && f.contentWindow.marketExperience.state;
  return st && st.current === 0 && !st.busy;
}, null, { timeout: 15000 });
console.log('s03 back:', await page.evaluate(() => {
  const f = document.querySelector('.hx__frame');
  return { current: f.contentWindow.marketExperience.state.current, oldOpacity: f.contentDocument.querySelector('#oldImage').style.opacity };
}));

// s05 step0 subcard
await page.evaluate(() => { const s = document.querySelector('#s05'); window.scrollTo(0, s.offsetTop + 10); });
await page.waitForTimeout(700);
await page.click('#pnOpenSub'); await page.waitForTimeout(400);
await page.screenshot({ path: dir + '/s05-sub.png' });
await page.click('#pnSubClose');
// s05 step2 (scale): use rail button
await page.evaluate(() => document.querySelector('#pnRail button[data-go="1"]').click());
await page.waitForTimeout(900);
const scaleBefore = await page.evaluate(() => ({ name: document.querySelector('#scaleName').textContent, origin: document.querySelector('#scaleOrigin').textContent, price: document.querySelector('#scalePrice').textContent, btns: document.querySelectorAll('.scale-ui__btns button').length }));
await page.click('#scaleDrop'); await page.waitForTimeout(900);
await page.screenshot({ path: dir + '/s05-scale-dropped.png' });
await page.click('#scaleDone'); await page.waitForTimeout(500);
await page.screenshot({ path: dir + '/s05-scale-done.png' });
console.log('scale before:', scaleBefore, 'after:', await page.evaluate(() => ({ disp: document.querySelector('#scaleDisp').textContent, name: document.querySelector('#scaleName').textContent, total: document.querySelector('#scaleTotal').textContent, rec: document.querySelector('#scaleRec').className })));

// s05 step3 mincer
await page.evaluate(() => document.querySelector('#pnRail button[data-go="2"]').click());
await page.waitForTimeout(500);
const mnBefore = await page.evaluate(() => ({ revealed: document.querySelector('#mn').classList.contains('is-revealed'), done: document.querySelectorAll('#mn .is-done').length }));
await page.click('#mn .mn__row:nth-of-type(4)'); await page.waitForTimeout(900);
await page.screenshot({ path: dir + '/s05-mincer.png' });
console.log('mn before:', mnBefore, 'after:', await page.evaluate(() => ({ revealed: document.querySelector('#mn').classList.contains('is-revealed'), done: document.querySelectorAll('#mn .is-done').length })));

// s06 trace: hidden until button click
await go('#s06'); await page.waitForTimeout(400);
const trBefore = await page.evaluate(() => ({ played: document.querySelector('#s06').classList.contains('is-played'), paths: Array.from(document.querySelectorAll('.tr__path')).map((p) => p.className), imgOpacity: getComputedStyle(document.querySelector('#trPhone img')).opacity }));
await page.click('#trPlay'); await page.waitForTimeout(2200);
await page.screenshot({ path: dir + '/s06-played.png' });
console.log('trace before:', trBefore, 'after:', await page.evaluate(() => ({ played: document.querySelector('#s06').classList.contains('is-played'), paths: Array.from(document.querySelectorAll('.tr__path')).map((p) => p.className), imgOpacity: getComputedStyle(document.querySelector('#trPhone img')).opacity })));

// s09 step 2
await page.evaluate(() => { const s = document.querySelector('#s09'); window.scrollTo(0, s.offsetTop + (s.offsetHeight - innerHeight) * 0.8); });
await page.waitForTimeout(900);
await page.screenshot({ path: dir + '/s09-cov.png' });

// s10 tab switch
await go('#s10'); await page.click('#mkTabs button[data-mk="huamu"]'); await page.waitForTimeout(700);
await page.screenshot({ path: dir + '/s10-huamu.png' });

// s18 filters: three markets side by side
await go('#s18'); await page.click('.iv__filters button[data-cat="1"]'); await page.waitForTimeout(400);
console.log('s18 filter:', await page.evaluate(() => ({ filter: document.querySelector('#ivFarms').dataset.filter, dim: getComputedStyle(document.querySelector('#ivFarms .tom-grid i')).opacity })));
await page.screenshot({ path: dir + '/s18-env.png' });
await page.click('.iv__filters button[data-cat="-1"]'); await page.waitForTimeout(200);

// s19 cloud / market / topic / quote switching
await go('#s19');
await page.click('#rvMarkets button[data-market="乌中市集"]'); await page.waitForTimeout(500);
console.log('rv wuzhong:', await page.evaluate(() => ({ count: document.querySelector('#rvCount').textContent, picked: document.querySelector('#rvPicked').textContent, quote: document.querySelector('#rvQuote').textContent.replace(/\s+/g, ' ').slice(0, 50) })));
await page.screenshot({ path: dir + '/s19-wuzhong.png' });
await page.click('#rvTopics button[data-topic="环境"]'); await page.waitForTimeout(250);
console.log('rv topic:', await page.evaluate(() => ({ picked: document.querySelector('#rvPicked').textContent, rating: document.querySelector('#rvRating').textContent })));
await page.click('#rvMarkets button[data-market="全部菜场"]'); await page.waitForTimeout(500);
await page.locator('#rvClouds text[data-word]').first().click(); await page.waitForTimeout(250);
console.log('rv word:', await page.evaluate(() => ({ picked: document.querySelector('#rvPicked').textContent, nextHidden: document.querySelector('#rvNext').hidden })));
await page.locator('#rvNext').click(); await page.waitForTimeout(200);
console.log('s19 details:', await page.evaluate(() => document.querySelector('#rvLinks').textContent.slice(0, 40)));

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
