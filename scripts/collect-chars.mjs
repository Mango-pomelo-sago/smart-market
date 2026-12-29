// 收集页面字体所需的全部字符：heading（桃花源）与 body（思源宋体/黑体）
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const URL = process.env.URL || 'http://127.0.0.1:4173/';
const out = path.join(root, 'content/font-chars.json');

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(URL, { waitUntil: 'networkidle' });
await page.waitForTimeout(700);

const data = await page.evaluate(() => {
  const heading = new Set();
  const body = new Set();
  const add = (set, s) => { for (const c of s || '') set.add(c); };
  // 1) 所有使用桃花源字体的元素（含隐藏步骤）
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    const fam = cs.fontFamily || '';
    // 直接文本节点
    let own = '';
    for (const n of el.childNodes) if (n.nodeType === 3) own += n.textContent;
    if (fam.includes('HYJieLongTaoHuaYuan')) {
      add(heading, own);
      add(heading, el.textContent || '');
    }
    add(body, own);
  }
  add(body, document.body.innerText || '');
  // 2) 所有文本（含隐藏的 modal）
  add(body, document.body.textContent || '');
  return { heading: Array.from(heading).sort().join(''), body: Array.from(body).sort().join('') };
});
await browser.close();

// 3) 源码与脚本里的全部字符（防止动态文案、弹窗文案缺字）
const srcFiles = [];
const walk = (dir) => {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p);
    else if (/\.(ts|mjs)$/.test(ent.name)) srcFiles.push(p);
  }
};
walk(path.join(root, 'src', 'data'));
srcFiles.push(path.join(root, 'index.html'));
for (const f of ['content/script.txt', 'content/ui-whitelist.txt', 'content/research-whitelist.txt']) {
  const p = path.join(root, f);
  if (fs.existsSync(p)) srcFiles.push(p);
}
const srcChars = new Set();
for (const f of srcFiles) for (const c of fs.readFileSync(f, 'utf8')) srcChars.add(c);

const clean = (set) => {
  const out = new Set();
  const fallbackOnly = new Set(['↻']); // 刷新图标由系统字体回退，正文字体不含此符号
  for (const c of set) {
    if (fallbackOnly.has(c)) continue;
    const cp = c.codePointAt(0);
    if (cp < 0x20 || (cp >= 0x7f && cp < 0xa0)) continue; // 控制字符
    if (cp >= 0xfe00 && cp <= 0xfe0f) continue; // variation selector
    if (cp === 0x20e3) continue; // keycap
    if (cp >= 0x1f000 && cp <= 0x1faff) continue; // emoji
    out.add(c);
  }
  return out;
};
const ascii = ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~';
const extra = '①②③④⑤⑥⑦⑧⑨⑩“”‘’—…·、，。：；？！（）《》【】「」→←×✓⇄≈±°';
const bodyAll = clean(new Set([...data.body, ...data.heading, ...srcChars]));
const headingExtra = ascii + '①②③④⑤⑥⑦⑧⑨⑩“”‘’—…·、，。：；？！（）《》【】「」→←×±°';
const embedPath = path.join(root, 'public/assets/s03-huanxin/index.html');
const embedText = fs.existsSync(embedPath)
  ? fs.readFileSync(embedPath, 'utf8').replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')
  : '';
const headingAll = clean(new Set([...data.heading, ...embedText, ...[...headingExtra], '序尾声卷章第']));
const bodyFinal = new Set([...bodyAll, ...ascii, ...extra]);

const result = {
  generatedAt: new Date().toISOString(),
  heading: Array.from(headingAll).sort().join(''),
  body: Array.from(bodyFinal).sort().join(''),
  headingCount: headingAll.size,
  bodyCount: bodyFinal.size,
};
fs.writeFileSync(out, JSON.stringify(result, null, 2), 'utf8');
console.log('heading chars', result.headingCount, '| body chars', result.bodyCount, '->', out);
