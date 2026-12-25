import { $, $$, esc } from '../lib/dom';
import { head, actCover } from './common';
import { REVIEWS } from '../data/reviews';
import { INTERVIEWS } from '../data/story';
import { bubbleSvg, sankeySvg, chordSvg, highlight, CAT_COLORS, KEYWORDS } from '../lib/charts';
import { createDanmaku, type DmItem } from '../lib/danmaku';

/* ---------------- 17 第四章封面 ---------------- */
export const ch4Cover = {
  id: 's17',
  chapter: 'ch4',
  nav: '04',
  title: '消费者真正需要什么？',
  html: actCover({
    id: 's17',
    no: '04',
    kicker: '第四章',
    title: '消费者真正需要什么？',
    img: '/assets/img/resp/hero-market-2000.webp',
    credit: '氛围示意 · Unsplash',
    chapter: 'ch4',
  }),
  init() {},
};

/* ---------------- 18 线下访谈（三家切换） ---------------- */
function waffleHtml(data: { label: string; value: number }[]) {
  let cells = '';
  const seq: string[] = [];
  data.forEach((d, ci) => {
    for (let i = 0; i < d.value; i++) seq.push(`c${ci}`);
  });
  for (let i = 0; i < 100; i++) cells += `<i class="${seq[i] || ''}"></i>`;
  return cells;
}

export const ch4Interviews = {
  id: 's18',
  chapter: 'ch4',
  nav: '04',
  title: '不同菜场，消费者看重的维度天然不同',
  html: `
<section class="spread" id="s18" data-screen="s18" data-chapter="ch4" data-frame="on">
  <div class="spread__inner">
    ${head('18', '第四章 · 线下访谈', '不同菜场，消费者看重的维度天然不同')}
    <div class="iv__tabs" id="ivTabs" role="tablist" aria-label="选择菜场">
      ${INTERVIEWS.map((m, i) => `<button type="button" role="tab" data-iv="${m.key}" class="${i === 0 ? 'is-on' : ''}" aria-selected="${i === 0}">${m.name}</button>`).join('')}
    </div>
    <div class="iv__body">
      <div class="iv__chart" id="ivChart"></div>
      <div class="iv__side" id="ivSide"></div>
    </div>
    <p class="note" style="flex:none;margin-top:8px">数据来源：小组线下访谈整理。价格、品质、种类、环境——在线下的菜场中，消费者们真实的诉求大多集中于这些板块。如果再把目光放宽，将线上线下的消费者均纳入考量，那么智慧化改造五年来的变化，在买菜的人那里，究竟留下了多少痕迹？</p>
  </div>
</section>`,
  init(root: ParentNode) {
    const tabs = $$('#ivTabs button', root);
    const chart = $('#ivChart', root) as HTMLElement;
    const side = $('#ivSide', root) as HTMLElement;
    const select = (key: string) => {
      const m = INTERVIEWS.find((x) => x.key === key) || INTERVIEWS[0];
      tabs.forEach((b) => {
        const on = b.dataset.iv === key;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-selected', String(on));
      });
      if (!m.data) {
        chart.innerHTML = `<div class="iv__pending">数据待补</div>`;
        side.innerHTML = `<p class="lede">阳普国和的访谈比例正在从视频中整理，补齐后会替换这一块。</p><p class="note">当前可查看：真如高陵、乌中市集。</p>`;
        return;
      }
      chart.innerHTML = `<div class="waffle" role="img" aria-label="${m.name}：${m.data.map((d) => `${d.label} ${d.value}%`).join('，')}">${waffleHtml(m.data)}</div>`;
      side.innerHTML = `
        <div class="iv__legend">
          ${m.data
            .map((d) => `<div><i style="background:${d.label === '菜品' ? 'var(--leaf)' : d.label === '环境' ? 'var(--tomato)' : 'var(--carrot)'}"></i><b>${d.value}%</b><span>${d.label}${d.note ? ` · ${d.note}` : ''}</span></div>`)
            .join('')}
        </div>
        <p class="concl">${m.name}：${m.line}</p>
        <p class="note">100 个点 = 100% 的访谈提及。${m.source}。</p>`;
    };
    tabs.forEach((b) => b.addEventListener('click', () => select(b.dataset.iv!)));
    select('gaoling');
  },
};

/* ---------------- 19 线上评价（三图 tab） ---------------- */
const RV_TABS = [
  { key: 'bubble', label: '高频词气泡', concl: '对于买菜的人来说，“技术”并不是任何时刻关注的首选项；他们更关心价格、环境与商品本身。' },
  { key: 'sankey', label: '菜场 × 话题 × 态度', concl: '价格、环境、品类是四个菜场共同的高频话题；涉及“技术”的提及只有 3 次。' },
  { key: 'chord', label: '话题共现', concl: '只有当技术真正对这些领域起到了作用，才能真正进入大家的视野。' },
];

export const ch4Reviews = {
  id: 's19',
  chapter: 'ch4',
  nav: '04',
  title: '线上评价：技术，还不是首选项',
  html: `
<section class="spread" id="s19" data-screen="s19" data-chapter="ch4" data-frame="on">
  <div class="spread__inner">
    ${head('19', '第四章 · 线上数据分析', '线上评价：技术，还不是首选项')}
    <div class="rv__tabs" id="rvTabs" role="tablist" aria-label="评价图表切换">
      ${RV_TABS.map((t, i) => `<button type="button" role="tab" data-rv="${t.key}" class="${i === 0 ? 'is-on' : ''}" aria-selected="${i === 0}">${t.label}</button>`).join('')}
    </div>
    <div class="rv__main">
      ${RV_TABS.map((t, i) => `<div class="rv__chart${i === 0 ? ' is-on' : ''}" data-rv="${t.key}"><div class="rv__svg" style="width:100%;height:100%"></div></div>`).join('')}
    </div>
    <div class="rv__foot">
      <p class="concl" id="rvConcl">${RV_TABS[0].concl}</p>
      <div style="text-align:right;flex:none">
        <div class="rv-legend">${Object.entries({ 价格: CAT_COLORS['价格'], 环境: CAT_COLORS['环境'], 商品: CAT_COLORS['商品'], 服务: CAT_COLORS['服务'], 管理: CAT_COLORS['管理'], 技术: CAT_COLORS['技术'] })
          .map(([k, c]) => `<span><i style="background:${c}"></i>${k}</span>`)
          .join('')}</div>
        <p class="note">大众点评 ${REVIEWS.length} 条 · 2022.2—2026.9 · 四个菜场；话题按附录 2 标注，一条评论可涉及多个话题。</p>
      </div>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    const charts: Record<string, HTMLElement> = {};
    $$('.rv__chart', root).forEach((c) => (charts[(c as HTMLElement).dataset.rv!] = c as HTMLElement));
    (charts.bubble.querySelector('.rv__svg') as HTMLElement).innerHTML = bubbleSvg(REVIEWS);
    (charts.sankey.querySelector('.rv__svg') as HTMLElement).innerHTML = sankeySvg(REVIEWS);
    (charts.chord.querySelector('.rv__svg') as HTMLElement).innerHTML = chordSvg(REVIEWS);
    const tabs = $$('#rvTabs button', root);
    const concl = $('#rvConcl', root) as HTMLElement;
    tabs.forEach((b) =>
      b.addEventListener('click', () => {
        const k = b.dataset.rv!;
        tabs.forEach((x) => {
          x.classList.toggle('is-on', x === b);
          x.setAttribute('aria-selected', String(x === b));
        });
        Object.entries(charts).forEach(([key, el]) => el.classList.toggle('is-on', key === k));
        concl.textContent = RV_TABS.find((t) => t.key === k)!.concl;
      })
    );
  },
};

/* ---------------- 20 弹幕与原话 ---------------- */
const QUOTES = [
  '“它们（智慧设备）是挺好的，要找的话也都可以找到。”',
  '“但是现在说实话没感觉到什么区别，如果要我们更多用的话，那肯定再实在一点会更好。”',
];

export const ch4Danmaku = {
  id: 's20',
  chapter: 'ch4',
  nav: '04',
  title: '菜场里的声音',
  html: `
<section class="spread" id="s20" data-screen="s20" data-chapter="ch4" data-frame="on">
  <div class="spread__inner">
    ${head('20', '第四章 · 评论弹幕：关键词一起标粗', '菜场里的声音')}
    <div class="dm__stage" id="dmStage">
      <div class="dm__ctrl">
        <button type="button" id="dmPause" aria-pressed="false">暂停</button>
        <select id="dmSpeed" aria-label="弹幕速度"><option value="0.6">慢</option><option value="1" selected>中</option><option value="1.6">快</option></select>
        <select id="dmMarket" aria-label="按菜场筛选"><option value="">全部菜场</option></select>
        <button type="button" id="dmTech" aria-pressed="false">只看技术相关</button>
      </div>
    </div>
    <div class="dm__quotes">
      <span>消费者原话</span>
      <p id="dmQuote">${QUOTES[0]}</p>
    </div>
    <p class="note" style="flex:none">评论原文来自大众点评（${REVIEWS.length} 条），未改写；加粗词为技术、价格、环境、商品等相关词。黑底为涉及“科技”话题的评论。</p>
  </div>
</section>`,
  init(root: ParentNode) {
    const stage = $('#dmStage', root) as HTMLElement;
    const markets = Array.from(new Set(REVIEWS.map((r) => r.market)));
    const sel = $('#dmMarket', root) as HTMLSelectElement;
    markets.forEach((m) => {
      const o = document.createElement('option');
      o.value = m;
      o.textContent = m;
      sel.appendChild(o);
    });
    const items: DmItem[] = REVIEWS.map((r) => ({
      html: highlight(r.text).replace(/^“?/, '') + ` <span style="opacity:.6;font-size:10px">— ${r.market}</span>`,
      tech: r.topics.includes('科技'),
      market: r.market,
      topics: r.topics,
    }));
    const dm = createDanmaku(stage, items);
    let onlyTech = false;
    const apply = () => {
      const pool = items.filter((it) => (!sel.value || it.market === sel.value) && (!onlyTech || it.tech));
      dm.setPool(pool);
    };
    sel.addEventListener('change', apply);
    const techBtn = $('#dmTech', root) as HTMLButtonElement;
    techBtn.addEventListener('click', () => {
      onlyTech = !onlyTech;
      techBtn.classList.toggle('is-on', onlyTech);
      techBtn.setAttribute('aria-pressed', String(onlyTech));
      apply();
    });
    const pauseBtn = $('#dmPause', root) as HTMLButtonElement;
    let paused = false;
    pauseBtn.addEventListener('click', () => {
      paused = !paused;
      dm.setPaused(paused);
      pauseBtn.textContent = paused ? '继续' : '暂停';
      pauseBtn.classList.toggle('is-on', paused);
      pauseBtn.setAttribute('aria-pressed', String(paused));
    });
    ($('#dmSpeed', root) as HTMLSelectElement).addEventListener('change', (e) => {
      dm.setSpeed(Number((e.target as HTMLSelectElement).value));
    });
    let qi = 0;
    const qEl = $('#dmQuote', root) as HTMLElement;
    window.setInterval(() => {
      if (paused) return;
      qi = (qi + 1) % QUOTES.length;
      qEl.style.opacity = '0';
      window.setTimeout(() => {
        qEl.textContent = QUOTES[qi];
        qEl.style.opacity = '1';
      }, 300);
    }, 6500);
  },
};
