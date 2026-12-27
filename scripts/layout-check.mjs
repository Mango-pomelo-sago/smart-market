// 版式检查：标题断句点、段落孤字、文字压图、文字溢出
import { chromium } from 'playwright-core';

const URL = process.env.URL || 'http://127.0.0.1:4173/';
const VIEWPORTS = [[1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080], [390, 844]];
const PUNCT = '，。：；？！、”’》」';

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
let fails = 0;

for (const [w, h] of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  const res = await page.evaluate(({ punct, desktop }) => {
    const out = { breaks: [], orphans: [], overlaps: [], overflows: [], overlapCTRL: [], microcopy: [] };
    const isVisible = (el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0 && parseFloat(cs.opacity) > 0.05;
    };
    const linesOf = (el) => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const map = new Map();
      let t;
      let idx = 0;
      while ((t = walker.nextNode())) {
        for (let i = 0; i < t.textContent.length; i++) {
          const ch = t.textContent[i];
          if (/\s/.test(ch)) continue;
          const r = document.createRange();
          r.setStart(t, i);
          r.setEnd(t, i + 1);
          const rect = r.getBoundingClientRect();
          if (!rect.width) continue;
          const key = Math.round(rect.top / 5) * 5;
          if (!map.has(key)) map.set(key, { text: '', first: idx, last: idx });
          const cur = map.get(key);
          cur.text += ch;
          cur.last = idx;
          idx++;
        }
      }
      return { lines: [...map.keys()].sort((a, b) => a - b).map((k) => map.get(k)), n: idx };
    };

    // 1) 标题断行只允许在标点 / 显式 <wbr> / 空格之后（桌面端）
    if (desktop) {
      for (const el of document.querySelectorAll('.title, .act-cover__title')) {
        const info = linesOf(el);
        if (info.lines.length <= 1) continue;
        // 收集允许断行的字符序号：标点后、<wbr> 后
        const allowed = new Set();
        let k = 0;
        let prevPunct = false;
        let seenCl = 0;
        const walk = (node) => {
          for (const n of node.childNodes) {
            if (n.nodeType === 3) {
              for (const ch of n.textContent) {
                if (/\s/.test(ch)) {
                  k++;
                  prevPunct = true;
                  continue;
                }
                if (prevPunct) allowed.add(k);
                prevPunct = punct.includes(ch);
                k++;
              }
            } else if (n.nodeName === 'WBR') {
              prevPunct = true;
            } else {
              const isCl = n.classList && n.classList.contains('cl');
              if (isCl) {
                if (seenCl > 0) allowed.add(k);
                seenCl++;
              }
              walk(n);
            }
          }
        };
        walk(el);
        for (let i = 1; i < info.lines.length; i++) {
          if (!allowed.has(info.lines[i].first)) {
            out.breaks.push(`${el.textContent.trim().slice(0, 18)} | 断在「${info.lines[i - 1].text.slice(-3)} / ${info.lines[i].text.slice(0, 3)}」`);
          }
        }
      }
    }

    // 2) 段落孤字（末行 ≤2 字）
    if (desktop) {
      const sel = '.concl, .lede, .pn__copy p, .dv__copy p, .ad__card p, .mk__line, .s-lede, .tl__policy, .rc__copy p, .mp__side .lede';
      for (const el of document.querySelectorAll(sel)) {
        if (!isVisible(el)) continue;
        if (!el.textContent.trim()) continue;
        const info = linesOf(el);
        if (info.lines.length > 1) {
          const last = info.lines[info.lines.length - 1].text;
          if (last.length <= 2) out.orphans.push(`${el.className.toString().slice(0, 16)} | …${info.lines[info.lines.length - 2].text.slice(-6)} / ${last}`);
        }
      }
    }

    // 3) 文字压图（排除封面、占位说明、弹幕、粒子画布、全景热点标注与交互卡片）
    for (const s of document.querySelectorAll('section[data-screen]')) {
      if (s.classList.contains('spread--photo')) continue;
      const media = Array.from(s.querySelectorAll('img, svg, canvas')).filter(isVisible).filter((m) => !m.closest('.book-frame, .rail, .chapbar, .pn__bg, .inc-hero__bg'));
      const texts = Array.from(s.querySelectorAll('h1,h2,h3,p,li,button,label,figcaption,.tag,.note,.concl,.lede,.tl__year,.tl__stage-name,.mp__big,.big-text,.dotgrid-label,.lamps-big,.scale-ui__display,.dm__quotes,.cost__big,.ad__card p,.mp__visit-legend')).filter(isVisible).filter((t) => t.textContent.trim());
      for (const t of texts) {
        if (t.closest('.art-slot, .pn__hot, .pn__bg-ph, .cmp__fx, .dm__stage')) continue;
        const tr = t.getBoundingClientRect();
        for (const m of media) {
          if (m.contains(t) || t.contains(m)) continue;
          if (m.classList.contains('cmp__fx')) continue;
          if (m.closest('.art-slot__ph, .pn__bg-ph')) continue;
          const mr = m.getBoundingClientRect();
          const ix = Math.max(0, Math.min(tr.right, mr.right) - Math.max(tr.left, mr.left));
          const iy = Math.max(0, Math.min(tr.bottom, mr.bottom) - Math.max(tr.top, mr.top));
          const area = ix * iy;
          if (area > 0.22 * Math.min(tr.width * tr.height, mr.width * mr.height) && area > 300) {
            out.overlaps.push(`${s.id} | 「${t.textContent.trim().slice(0, 12)}」× ${(m.className.baseVal ?? m.className ?? m.tagName).toString().slice(0, 20) || m.tagName}`);
          }
        }
      }
    }

    // 4) 文字溢出
    for (const el of document.querySelectorAll('.title, .act-cover__title, .tag, .tl__year, .mp__big strong, .big-text, .lamps-big b, .dotgrid-label b, .qz__row label, .rail a')) {
      if (!isVisible(el)) continue;
      if (el.scrollWidth > el.clientWidth + 1) out.overflows.push(`${el.className.toString().slice(0, 18)} | ${el.textContent.trim().slice(0, 16)} (+${el.scrollWidth - el.clientWidth}px)`);
    }

    // 5) 零碎说明文字：不再允许照片署名；除来源页外不允许超长 .note
    if (document.querySelectorAll('.photo-credit').length) out.microcopy.push('存在 .photo-credit');
    for (const el of document.querySelectorAll('.note')) {
      if (el.closest('#s23')) continue;
      if (!isVisible(el)) continue;
      const t = el.textContent.trim();
      if (t.length > 30) out.microcopy.push(`${el.closest('section')?.id || '?'} | .note 过长 (${t.length}): ${t.slice(0, 26)}`);
    }

    // 6) 弹幕控制条不得压在舞台内
    const stage = document.querySelector('#dmStage');
    const ctrl = document.querySelector('#dmCtrl');
    if (stage && ctrl) {
      const a = stage.getBoundingClientRect();
      const b = ctrl.getBoundingClientRect();
      const iy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
      if (iy > 2) out.overlapCTRL.push('dmCtrl 压在 dmStage 上');
    }
    return out;
  }, { punct: PUNCT, desktop: w >= 1024 });

  const all = [
    ...res.breaks.map((x) => '断句: ' + x),
    ...res.orphans.map((x) => '孤字: ' + x),
    ...res.overlaps.map((x) => '重叠: ' + x),
    ...res.overflows.map((x) => '溢出: ' + x),
    ...res.overlapCTRL,
    ...res.microcopy.map((x) => '小字: ' + x),
  ];
  if (all.length) fails++;
  console.log(`== ${w}x${h}`, all.length ? 'FAIL' : 'ok');
  for (const x of all) console.log('   ', x);
  await ctx.close();
}
await browser.close();
console.log(fails ? `LAYOUT CHECK FAIL (${fails})` : 'LAYOUT CHECK PASS');
process.exit(fails ? 1 : 0);
