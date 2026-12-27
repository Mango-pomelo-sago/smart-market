import { $, $$ } from '../lib/dom';
import { head } from './common';
import { RUBRIC } from '../data/rubric';
import { ADVICE, SOURCES, UPDATED } from '../data/story';
import { openModal } from '../lib/modal';
import { breakTitle } from '../lib/break';

/* ---------------- 21 评分标准小测试 ---------------- */
const WEIGHTS = RUBRIC.weights as { name: string; score: number }[];
const DEFAULTS = [15, 15, 10, 10, 20, 15, 15]; // 合计 100，作为可拖动的起点

function rubricHtml() {
  const groups = WEIGHTS.map((w) => {
    const items = (RUBRIC.items as any[]).filter((it) => it.l1 === w.name);
    return `<tr><th>${w.name}（${w.score} 分）</th><th>二级要素</th><th>分值</th></tr>${items
      .map((it) => `<tr><td>${it.seq}</td><td>${it.l2}</td><td>${it.score}</td></tr>`)
      .join('')}`;
  }).join('');
  return `<p class="modal__meta">${RUBRIC.title} · 满分 ${RUBRIC.total} 分 · ${RUBRIC.pass} 分（含）以上合格</p>
    <table><thead><tr><th>序号</th><th>二级要素</th><th>分值</th></tr></thead><tbody>${(RUBRIC.items as any[])
      .map((it) => `<tr><td>${it.seq}</td><td><b>${it.l1}</b> · ${it.l2}</td><td>${it.score}</td></tr>`)
      .join('')}</tbody></table>
    <p>一级要素合计：${WEIGHTS.map((w) => `${w.name} ${w.score}`).join('、')}（共 100 分）。</p>
    <p><a href="https://sww.sh.gov.cn/zwgkgfqtzcwj/20260414/86429506ed7e45dfb5bc51e8ea1e360c.html" target="_blank" rel="noopener">沪商运行〔2026〕44 号《2026 年上海市标准化菜市场升级改造工作方案》</a> · <a href="https://sww.sh.gov.cn/cmsres/cc/ccadcfd359da494fb7860143046f08a2/83f73d1b41b9465ad29e38bd4152e241.xlsx" target="_blank" rel="noopener">附件 2 建设要点 xlsx</a></p>`;
}

export const endingQuiz = {
  id: 's21',
  chapter: 'ending',
  nav: '尾声',
  title: '如果由你来定规则，100 分怎么分？',
  html: `
<section class="spread" id="s21" data-screen="s21" data-chapter="ending" data-frame="on">
  <div class="spread__inner">
    ${head('21', '尾声 · 评价规则', '如果由你来定规则，100 分怎么分？')}
    <div class="qz__grid">
      <div class="qz__rows" id="qzRows">
        ${WEIGHTS.map(
          (w, i) => `
        <div class="qz__row" data-i="${i}">
          <label for="qz${i}">${w.name}<small class="qz-off"> <span class="qz-official" hidden>· 官方 ${w.score}</span></small></label>
          <input id="qz${i}" type="range" min="0" max="40" step="1" value="${DEFAULTS[i]}" />
          <output for="qz${i}">${DEFAULTS[i]}</output>
        </div>`
        ).join('')}
      </div>
      <aside class="qz__side">
        <div class="qz__total"><span>你已分配</span><b id="qzTotal">100</b></div>
        <div class="qz__result" id="qzResult" role="status">把 100 分分给你认为重要的部分，然后和上海市的规则比一比。</div>
        <div class="qz__btns">
          <button type="button" id="qzCompare">和上海规则比一比</button>
          <button type="button" id="qzOfficial">按上海规则填入</button>
          <button type="button" id="qzOpen">查看评分标准原文</button>
        </div>
        <p class="qz__hint">五年是过程，也是新的起点。目前，上海市已经给出了一套具体的量化评价标准，并在实践过程中不断进行优化。</p>
      </aside>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    const rows = $$('.qz__row', root);
    const inputs = rows.map((r) => r.querySelector('input') as HTMLInputElement);
    const outs = rows.map((r) => r.querySelector('output') as HTMLElement);
    const total = $('#qzTotal', root) as HTMLElement;
    const result = $('#qzResult', root) as HTMLElement;
    const officialEls = $$('.qz-official', root);
    let revealed = false;

    const read = () => inputs.map((i) => Number(i.value));
    const sync = () => {
      const vals = read();
      inputs.forEach((inp, i) => (outs[i].textContent = String(vals[i])));
      const sum = vals.reduce((a, b) => a + b, 0);
      total.textContent = String(sum);
      total.style.color = sum === 100 ? 'var(--leaf)' : 'var(--tomato)';
      return vals;
    };
    const compare = () => {
      const vals = sync();
      const sum = vals.reduce((a, b) => a + b, 0);
      if (!sum) {
        result.className = 'qz__result';
        result.textContent = '100 分还一分没分出去：先拖动滑条，再和上海规则比。';
        return;
      }
      const norm = vals.map((v) => (v / sum) * 100);
      const diffs = norm.map((v, i) => v - WEIGHTS[i].score);
      const tv = diffs.reduce((a, b) => a + Math.abs(b), 0) / 2;
      officialEls.forEach((e) => ((e as HTMLElement).hidden = false));
      revealed = true;
      if (tv <= 8) {
        result.className = 'qz__result is-ok';
        result.textContent = `基本合适：你给各块分配的权重，和上海市 2026 年的规则很接近（整体差异 ${tv.toFixed(0)} 分）。`;
        return;
      }
      const ranked = diffs
        .map((d, i) => ({ d, name: WEIGHTS[i].name }))
        .sort((a, b) => Math.abs(b.d) - Math.abs(a.d))
        .slice(0, 2);
      const hi = ranked.filter((r) => r.d > 0);
      const lo = ranked.filter((r) => r.d < 0);
      const parts = [
        ...ranked.map((r) => `「${r.name}」${r.d > 0 ? '高' : '低'} ${Math.abs(r.d).toFixed(0)} 分`),
      ];
      result.className = 'qz__result is-off';
      result.textContent = `和上海规则相比：${parts.join('，')}（整体差异 ${tv.toFixed(0)} 分）。对照线下访谈，真如高陵的受访者最看重菜品（60%）与环境（30%）；在上海规则里，“光线明亮、通风良好、环境整洁”占 3 分，“信息化明码标价”占 2 分。`;
    };
    inputs.forEach((inp, changed) => inp.addEventListener('input', () => {
      const vals = read();
      let over = vals.reduce((a, b) => a + b, 0) - 100;
      if (over > 0) {
        for (let k = inputs.length - 1; k >= 0 && over > 0; k--) {
          if (k === changed) continue;
          const take = Math.min(vals[k], over);
          vals[k] -= take;
          over -= take;
        }
        if (over > 0) vals[changed] = Math.max(0, vals[changed] - over);
        vals.forEach((v, k) => (inputs[k].value = String(v)));
      }
      sync();
      if (revealed) compare();
    }));
    $('#qzCompare', root)?.addEventListener('click', compare);
    $('#qzOfficial', root)?.addEventListener('click', () => {
      inputs.forEach((inp, i) => (inp.value = String(WEIGHTS[i].score)));
      revealed = true;
      officialEls.forEach((e) => ((e as HTMLElement).hidden = false));
      sync();
      result.className = 'qz__result is-ok';
      result.textContent = '已按上海 2026 年规则填入：基础与安全、制度与系统、经营管理……每一块都有对应分值。你可以再拖动，看看哪一块的权重最值得调整。';
    });
    $('#qzOpen', root)?.addEventListener('click', () => {
      openModal('2026 年上海市标准化菜市场升级改造建设要点', rubricHtml());
    });
    sync();
  },
};

/* ---------------- 22 四条建议 + 结语 ---------------- */
const ADVICE_ICONS = [
  '/assets/img/prints/market-board.webp',
  '/assets/img/prints/device-ticket.webp',
  '/assets/img/prints/route-small.webp',
  '/assets/img/prints/price-greens.webp',
];

export const endingAdvice = {
  id: 's22',
  chapter: 'ending',
  nav: '尾声',
  title: '未来的智慧菜场，或许也可以',
  html: `
<section class="spread" id="s22" data-screen="s22" data-chapter="ending" data-frame="on">
  <div class="spread__inner">
    ${head('22', '尾声 · 四条建议', '未来的智慧菜场，或许也可以')}
    <div class="ad__grid">
      ${ADVICE.map(
        (a, i) => `
      <div class="ad__card">
        <img src="${ADVICE_ICONS[i]}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div><b>${String(i + 1).padStart(2, '0')} · ${a.title}</b><p>${a.text}</p></div>
      </div>`
      ).join('')}
    </div>
    <div class="ad__closing">
      <img class="ad__scene" src="/assets/img/prologue/screen-scene.webp" alt="" loading="lazy" decoding="async" />
      <p>${breakTitle('说到底，菜场里的屏幕和电子秤，只有对准了买菜的人，|才算真正完成了“智慧化”。')}</p>
      <img src="/assets/img/supplied/vegetables-2.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
    </div>
  </div>
</section>`,
  init() {},
};

/* ---------------- 23 数据与来源 ---------------- */
export const endingSources = {
  id: 's23',
  chapter: 'ending',
  nav: '尾声',
  title: '数据与来源',
  html: `
<section class="spread spread--notes" id="s23" data-screen="s23" data-chapter="ending" data-frame="on" data-dark="1">
  <div class="spread__inner">
    <header class="s-head">
      <div class="s-head__main">
        <span class="spread__no spread__no--light">23</span>
        <div class="s-head__title">
          <h2 class="title title--light">数据与图片来源</h2>
        </div>
      </div>
      <p class="note note--light">数据截至 ${UPDATED} · 2026 年名单为 11 月 12—18 日公示版本（51 家）</p>
    </header>
    <div class="src">
      ${SOURCES.map(
        (g, i) => `
      <details>
        <summary>${g.group}</summary>
        <ul>${g.items
          .map((it) => `<li>${it.url ? `<a href="${it.url}" target="_blank" rel="noopener">${it.name}</a>` : it.name}</li>`)
          .join('')}</ul>
      </details>`
      ).join('')}
    </div>
    <p class="note note--light" style="flex:none;margin-top:8px">口径说明：金额单位为万元；名单数量为“家次”（含跨年重复），去重地址数单列；现场数据为 4 家走访菜场样本，非全量；示意性界面数据已标注“示意”。</p>
  </div>
</section>`,
  init() {},
};
