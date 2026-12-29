// 文案审计：把页面上的每行可见文字与脚本正文、核查台账逐条比对
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const norm = (s) =>
  String(s)
    .replace(/\s+/g, '')
    .replace(/[，。；：、“”‘’（）()《》【】—…·,./%\-+→←×✓⇄·:；!?！？"']/g, '')
    .toLowerCase();

const script = norm(fs.readFileSync(path.join(root, 'content/script.txt'), 'utf8'));
const revSrc = fs.readFileSync(path.join(root, 'src/data/reviews.ts'), 'utf8');
const revJson = JSON.parse(revSrc.slice(revSrc.indexOf('['), revSrc.lastIndexOf(']') + 1));
const reviewsCorpus = norm(revJson.map((r) => r.text + ' ' + r.market).join(' '));
const wlPath = path.join(root, 'content/research-whitelist.txt');
const wl = fs.existsSync(wlPath) ? fs.readFileSync(wlPath, 'utf8').split('\n').map(norm).filter(Boolean) : [];
const uiPath = path.join(root, 'content/ui-whitelist.txt');
const ui = fs.existsSync(uiPath) ? fs.readFileSync(uiPath, 'utf8').split('\n').map(norm).filter(Boolean) : [];

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(process.env.URL || 'http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(900);
const data = await page.evaluate(() => {
  const out = {};
  const collect = (root, sel) => {
    for (const s of root.querySelectorAll(sel)) {
      const lines = s.innerText.split('\n').map((x) => x.trim()).filter((x) => x.length >= 6);
      out[s.id] = Array.from(new Set(lines));
    }
  };
  collect(document, 'section[data-screen]');
  const report = document.getElementById('market-report')?.shadowRoot;
  if (report) collect(report, 'section[id]');
  return out;
});
await browser.close();

const unmatched = [];
let total = 0;
for (const [id, lines] of Object.entries(data)) {
  for (const line of lines) {
    total++;
    const n = norm(line);
    if (n.length < 4) continue;
    if (script.includes(n)) continue;
    if (reviewsCorpus.includes(n)) continue;
    if (wl.some((w) => w && (n.includes(w) || w.includes(n)))) continue;
    if (ui.some((w) => w && (n === w || n.includes(w) || w.includes(n)))) continue;
    // 允许由脚本短句拼接/切分的情况：把整行按标点拆成短语后再比对
    const parts = line.split(/[，。；：、！？,.;:]/).map(norm).filter((x) => x.length >= 4);
    const allOk = parts.length > 0 && parts.every((p) => script.includes(p) || wl.some((w) => w && (p.includes(w) || w.includes(p))) || ui.some((w) => w && (p === w || p.includes(w))));
    if (allOk) continue;
    unmatched.push({ id, line });
  }
}
fs.mkdirSync(path.join(root, 'verify'), { recursive: true });
fs.writeFileSync(path.join(root, 'verify/copy-audit.json'), JSON.stringify({ total, unmatched }, null, 2));
console.log(`lines ${total}, unmatched ${unmatched.length}`);
for (const u of unmatched) console.log(`${u.id} | ${u.line}`);
