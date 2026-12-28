import { $, $$, esc } from '../lib/dom';
import { head, actCover } from './common';
import { REVIEWS } from '../data/reviews';
import { INTERVIEWS } from '../data/story';
import { CLOUD_MARKETS, cloudSvg } from '../lib/wordcloud';
import type { Review } from '../lib/charts';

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

/* ---------------- 18 线下访谈：三家菜场同时对照 ---------------- */
function tomatoGrid(data: { label: string; value: number }[]) {
  const seq: number[] = [];
  data.forEach((d, ci) => {
    for (let i = 0; i < d.value; i++) seq.push(ci);
  });
  let cells = '';
  for (let i = 0; i < 100; i++) cells += `<i class="${seq[i] === undefined ? 'na' : `c${seq[i]}`}"></i>`;
  return cells;
}

export const ch4Interviews = {
  id: 's18',
  chapter: 'ch4',
  nav: '04',
  title: '价格、品质、种类、环境',
  html: `
<section class="spread" id="s18" data-screen="s18" data-chapter="ch4" data-frame="on">
  <div class="spread__inner">
    ${head('18', '第四章 · 线下访谈与资料收集', '价格、品质、种类、环境')}
    <p class="lede s-lede iv__lead">首先，对于不同的菜场来说，客户更看重的维度会天然地有所差异：</p>
    <div class="iv__filters" role="group" aria-label="按话题筛选">
      <button type="button" data-cat="-1" class="is-on" aria-pressed="true">全部话题</button>
      <button type="button" data-cat="0" aria-pressed="false">菜品</button>
      <button type="button" data-cat="1" aria-pressed="false">环境</button>
      <button type="button" data-cat="2" aria-pressed="false">其他</button>
    </div>
    <div class="iv__farms" id="ivFarms" data-filter="-1">
      ${INTERVIEWS.filter((m) => m.data)
        .map(
          (m) => `
      <div class="iv__farm">
        <h3>${m.name}</h3>
        <div class="tom-grid" role="img" aria-label="${m.name}：${m.data!.map((d) => `${d.label} ${d.value}%`).join('，')}">${tomatoGrid(m.data!)}</div>
        <div class="iv__chips">
          ${m.data!.map((d, ci) => `<span data-cat="${ci}" title="${d.label}：${d.note || `${d.value}%`}"><i class="c${ci}"></i>${d.label} ${d.value}%</span>`).join('')}
        </div>
      </div>`
        )
        .join('')}
    </div>
    <p class="note iv__hint">每颗番茄代表 1% 的话题提及。选择话题可同时对照三家菜场。</p>
    <p class="lede iv__end">价格、品质、种类、环境——在线下的菜场中，消费者们真实的诉求大多集中于这些板块。如果再把目光放宽，将线上线下的消费者均纳入考量，那么智慧化改造五年来的变化，在买菜的人那里，究竟留下了多少痕迹？</p>
  </div>
</section>`,
  init(root: ParentNode) {
    const farms = $('#ivFarms', root) as HTMLElement;
    const buttons = $$('.iv__filters button', root);
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const cat = (button as HTMLElement).dataset.cat || '-1';
        farms.dataset.filter = cat;
        buttons.forEach((b) => {
          const on = b === button;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', String(on));
        });
      });
    });
  },
};

/* ---------------- 19 线上评价：词云、原评与话题标签 ---------------- */
const RV_TOPICS = ['价格', '环境', '品类', '服务', '管理', '质量', '科技'];
const RV_MARKETS = ['全部菜场', ...Array.from(new Set(REVIEWS.map((r) => r.market)))];

export const ch4Reviews = {
  id: 's19',
  chapter: 'ch4',
  nav: '04',
  title: '价格、环境与商品本身',
  html: `
<section class="spread" id="s19" data-screen="s19" data-chapter="ch4" data-frame="on">
  <div class="spread__inner">
    ${head('19', '第四章 · 线上数据分析', '价格、环境与商品本身')}
    <p class="lede s-lede rv__intro">对于买菜的人来说，“技术”并不是任何时刻关注的首选项；他们更关心价格、环境与商品本身，只有当技术真正对这些领域起到了作用，才能真正进入大家的视野。</p>
    <div class="rv__contrast">
      <div><b>37 次</b><span>价格话题</span></div>
      <div><b>3 次</b><span>科技话题</span></div>
      <p class="concl">四家菜场的 66 条评价，共有 129 次话题提及。价格、环境和品类合计 101 次，占 78.3%。</p>
    </div>
    <div class="rv__stage">
      <div class="rv__markets" id="rvMarkets" role="tablist" aria-label="选择菜场"></div>
      <h3 class="rv__count" id="rvCount"></h3>
      <p class="note rv__hint">词越大，含该词的原评越多。点菜场名放大，点词查看原话。</p>
      <div class="rv__board is-all" id="rvBoard">
        <div class="rv__clouds" id="rvClouds"></div>
        <aside class="rv__side">
          <div class="rv__receipt">
            <h4 id="rvPicked"></h4>
            <div class="rv__quote" id="rvQuote"></div>
            <button type="button" id="rvNext">下一条原评 →</button>
          </div>
          <h4 class="rv__sub">话题标签 · 提及次数</h4>
          <div class="rv__topics" id="rvTopics"></div>
        </aside>
      </div>
      <details class="rv__more">
        <summary>展开查看话题共现与评分分布</summary>
        <div class="rv__moregrid">
          <div><h4>这些评价中的其他话题</h4><p id="rvLinks"></p></div>
          <div><h4>相关评价的星级分布</h4><p id="rvRating"></p></div>
        </div>
      </details>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    const tabs = $('#rvMarkets', root) as HTMLElement;
    const clouds = $('#rvClouds', root) as HTMLElement;
    const board = $('#rvBoard', root) as HTMLElement;
    const count = $('#rvCount', root) as HTMLElement;
    const picked = $('#rvPicked', root) as HTMLElement;
    const quote = $('#rvQuote', root) as HTMLElement;
    const next = $('#rvNext', root) as HTMLButtonElement;
    const topicsEl = $('#rvTopics', root) as HTMLElement;
    const linksEl = $('#rvLinks', root) as HTMLElement;
    const ratingEl = $('#rvRating', root) as HTMLElement;
    let market = '全部菜场';
    let activeTopic = '';
    let samples: Review[] = [];
    let qi = 0;

    const current = () => (market === '全部菜场' ? REVIEWS : REVIEWS.filter((r) => r.market === market)) as Review[];

    const renderQuote = () => {
      if (!samples.length) {
        quote.innerHTML = `<p>这家菜场的样本中没有这一话题。</p>`;
        next.hidden = true;
        return;
      }
      const r = samples[qi % samples.length];
      quote.innerHTML = `<b>${esc(r.market)}</b><p>“${esc(r.text)}”</p><small>${esc(r.date)}　${r.stars} 星　${qi + 1} / ${samples.length}</small>`;
      next.hidden = samples.length < 2;
    };

    const updateDetails = () => {
      const links = RV_TOPICS.map((t) => [t, samples.filter((r) => r.topics.includes(t)).length] as const)
        .filter(([t, n]) => n > 0 && t !== activeTopic)
        .sort((a, b) => b[1] - a[1]);
      linksEl.textContent = links.length ? links.map(([t, n]) => `${t} × ${n}`).join('　') : '无';
      const good = samples.filter((r) => r.stars >= 4).length;
      const bad = samples.filter((r) => r.stars <= 2).length;
      ratingEl.textContent = `好评 ${good}　中评 ${samples.length - good - bad}　差评 ${bad}`;
    };

    const pickTopic = (topic: string) => {
      activeTopic = topic;
      samples = current().filter((r) => r.topics.includes(topic));
      qi = 0;
      picked.textContent = `标签「${topic}」 · ${samples.length} 条`;
      topicsEl.querySelectorAll('button').forEach((b) => {
        const on = (b as HTMLElement).dataset.topic === topic;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      clouds.querySelectorAll('text.is-chosen').forEach((x) => x.classList.remove('is-chosen'));
      renderQuote();
      updateDetails();
    };

    const pickWord = (word: string, cloudMarket: string) => {
      activeTopic = '';
      samples = current().filter((r) => r.market === cloudMarket && r.text.includes(word));
      qi = 0;
      picked.textContent = `${cloudMarket}「${word}」 · ${samples.length} 条`;
      topicsEl.querySelectorAll('button').forEach((b) => {
        b.classList.remove('is-on');
        b.setAttribute('aria-pressed', 'false');
      });
      clouds.querySelectorAll<SVGTextElement>('text[data-word]').forEach((x) => {
        const same = x.dataset.word === word && x.closest<HTMLElement>('.wc')?.dataset.market === cloudMarket;
        x.classList.toggle('is-chosen', same);
      });
      renderQuote();
      updateDetails();
    };

    const renderTopics = () => {
      const list = current();
      topicsEl.innerHTML = RV_TOPICS.map((t) => {
        const n = list.filter((r) => r.topics.includes(t)).length;
        return `<button type="button" data-topic="${t}" aria-pressed="false">${t} ${n}</button>`;
      }).join('');
    };

    const draw = () => {
      const list = current();
      const mentions = RV_TOPICS.reduce((n, t) => n + list.filter((r) => r.topics.includes(t)).length, 0);
      count.textContent = `${market}　${list.length} 条评价 · ${mentions} 次话题提及`;
      board.classList.toggle('is-all', market === '全部菜场');
      board.classList.toggle('is-single', market !== '全部菜场');
      clouds.innerHTML = market === '全部菜场' ? CLOUD_MARKETS.map((m) => cloudSvg(REVIEWS, m)).join('') : cloudSvg(REVIEWS, market);
      clouds.querySelectorAll<SVGTextElement>('text[data-word]').forEach((t) => {
        const word = t.dataset.word!;
        const cloudMarket = t.closest<HTMLElement>('.wc')?.dataset.market || market;
        t.addEventListener('click', () => pickWord(word, cloudMarket));
        t.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            pickWord(word, cloudMarket);
          }
        });
      });
      clouds.querySelectorAll<HTMLButtonElement>('.wc__label').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          selectMarket(b.dataset.market || '全部菜场');
        });
      });
      renderTopics();
      if (market === '全部菜场') {
        pickTopic('价格');
      } else {
        const first = clouds.querySelector<SVGTextElement>('text[data-word]');
        if (first) pickWord(first.dataset.word!, market);
        else {
          activeTopic = '';
          samples = [];
          picked.textContent = '暂无原评';
          renderQuote();
          updateDetails();
        }
      }
    };

    const selectMarket = (m: string) => {
      market = m;
      tabs.querySelectorAll('button').forEach((b) => {
        const on = (b as HTMLElement).dataset.market === m;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-selected', String(on));
      });
      draw();
    };

    tabs.innerHTML = RV_MARKETS.map((m, i) => `<button type="button" role="tab" data-market="${m}" class="${i === 0 ? 'is-on' : ''}" aria-selected="${i === 0}">${m}</button>`).join('');
    tabs.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => selectMarket((b as HTMLElement).dataset.market || '全部菜场')));
    topicsEl.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-topic]');
      if (b) pickTopic(b.dataset.topic!);
    });
    next.addEventListener('click', () => {
      if (!samples.length) return;
      qi = (qi + 1) % samples.length;
      renderQuote();
    });
    selectMarket('全部菜场');
  },
};

/* ---------------- 20 回到摊前 ---------------- */
export const ch4Danmaku = {
  id: 's20',
  chapter: 'ch4',
  nav: '04',
  title: '回到摊前',
  html: `
<section class="spread" id="s20" data-screen="s20" data-chapter="ch4" data-frame="on">
  <div class="spread__inner">
    ${head('20', '第四章 · 消费者访谈', '回到摊前')}
    <figure class="qo">
      <blockquote class="qo__quotes">
        <p>“它们（智慧设备）是挺好的，要找的话也都可以找到”</p>
        <p>“但是现在说实话没感觉到什么区别，如果要我们更多用的话，那肯定再实在一点会更好”</p>
      </blockquote>
      <figcaption class="lede qo__end">在线下走访中，消费者们曾这么说；他们并不排斥技术，只是希望它能够在一个服务的位置上，真正让“买菜”这件事，有越来越好、越来越方便的变化。</figcaption>
    </figure>
  </div>
</section>`,
  init() {},
};
