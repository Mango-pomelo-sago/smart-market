import { prefersReduced } from '../lib/pin';
import { breakTitle } from '../lib/break';
import { INCIDENT } from '../data/story';

/* ---------------- 02 事件引入 ---------------- */


const reports = [
  ['暗访上篇', '澎湃新闻', '记者跟踪运猪车，追查病猪如何进入定点屠宰厂', '34673610'],
  ['暗访下篇', '澎湃新闻', '追踪濒死病猪宰销产业链（下）', '34674144'],
  ['事件进展', '澎湃号 · 媒体', '四部门约谈哈尔滨市政府主要负责人，要求严肃追责', '34740224'],
  ['媒体评论', '人民日报', '病猪事件追责升级，更要查透责任链', '34758775'],
];

export const incidentScene = {
  id: 's02',
  chapter: 'intro',
  nav: '序',
  title: '哈尔滨濒死病猪宰销事件',
  html: `
<section class="spread spread--dark inc inc-acts" id="s02" data-screen="s02" data-chapter="intro" data-frame="off" data-dark="1">
  <div class="case-track">
    <svg class="case-thread" viewBox="0 0 1600 2700" aria-hidden="true">
      <path d="M1040 -5 C1040 180 820 210 820 450 S1090 1020 1090 1290 S820 1930 820 2230 Q820 2500 1000 2705"/>
    </svg>
    ${INCIDENT.map((item,i)=>`
      <article class="case-step case-step--${i+1}">
        <div class="case-copy">
          <h2><time datetime="2026-12-${item.date.slice(3,5)}" aria-label="${item.date}">${item.date}</time></h2>
          <p class="case-lead">${item.title}</p>
          <p>${item.text}</p>
        </div>
        <figure class="case-art" role="img" aria-label="${item.art}"></figure>
        <i class="case-point" aria-hidden="true"></i>
      </article>`).join('')}
  </div>
  <div class="inc-proof">
    <div class="inc-proof__inner">
      <header>
        <h2>不该流入市场的病猪肉，<br />却悄无声息地出现在普通百姓的餐桌上</h2>
        <p>不少消费者对日常购买的食品产生了担忧...........</p>
      </header>
      <div class="inc-proof__grid">
        ${reports.map(([tag,source,title,id],i)=>{
          const url = 'https://www.thepaper.cn/newsDetail_forward_'+id;
          return `<figure><img src="/assets/img/prologue/closeup-${i+1}.webp" alt="" loading="lazy" decoding="async" />
            <a class="case-report" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${source}，${title}（新窗口打开）">
              <span>${tag} ↗</span>
              <div><small>${source}</small><strong>${title}</strong><u>${url}</u></div>
            </a></figure>`;
        }).join('')}
      </div>
    </div>
  </div>

  <div class="voice-scene neighbors">
    <img class="neighbor-left" src="/assets/img/prologue/grandma.webp" alt="" loading="lazy" />
    <img class="neighbor-right" src="/assets/img/prologue/grandpa.webp" alt="" loading="lazy" />
    <small hidden>居民心声 · 情境模拟</small>
    <div class="conversation">
      <p>每天都要买肉，谁知道自己有没有买到过这种猪肉？</p>
      <p>看起来都是正常的肉，我们普通老百姓怎么分辨？</p>
      <p>这块肉是从哪儿运来的？</p>
      <p>摊位上能看到检验合格证吗？</p>
      <p>万一出了问题，拿着小票能查到哪一批吗？</p>
      <p>要是买菜时扫一下，就能查到来路，那该多好。</p>
    </div>
    <blockquote class="neighbor-quote">
      <p>从养殖到餐桌，每个环节都该留痕，<br>断了销路自然没人收病猪。</p>
      <cite>——网友「希望在前方812」</cite>
    </blockquote>
  </div>
  <div class="voice-scene neighbor-end">
    <div class="table-art" aria-hidden="true">
      <img src="/assets/img/prints/bok-choy.webp" alt="" loading="lazy">
      <img src="/assets/img/prints/tomatoes.webp" alt="" loading="lazy">
    </div>
    <h2 aria-label="民以食为天，食以安为先。"><span class="ink-row">民以<b class="food-letter">食</b>为天</span><span class="ink-row"><b class="food-letter">食</b>以<strong>安</strong>为<b class="first-letter">先</b></span></h2>
  </div>
</section>`,
  init(root: ParentNode) {
    const steps = root.querySelectorAll('.case-step');
    if (!prefersReduced()) {
      // Keep both scenes aligned while their backgrounds dissolve.
      const cover = document.querySelector<HTMLElement>('#s01')!;
      const track = root.querySelector<HTMLElement>('.case-track')!;
      const smooth = (x:number) => {
        const t = Math.max(0, Math.min(1, x));
        return t*t*(3-2*t);
      };
      // Overlap half a frame so the dissolve takes only half a screen of scrolling.
      cover.style.marginBottom = '-50vh';
      let last = -1;
      function blend() {
        const height = window.innerHeight / 2;
        const t = Math.max(0, Math.min(1, window.scrollY / height));
        if (last === t) return;
        last = t;
        cover.style.transform = t === 0 ? '' : 'translateY('+t*height+'px)';
        cover.style.opacity = String(1-smooth(t/.82));
        cover.style.visibility = t >= .82 ? 'hidden' : '';
        cover.style.pointerEvents = t > .48 ? 'none' : '';
        cover.style.setProperty('--depart', String(smooth(t/.5)));
        track.style.transform = t === 1 ? '' : 'translateY('+(t-1)*height+'px)';
        track.style.setProperty('--enter', String(smooth((t-.32)/.59)));
      }
      window.addEventListener('scroll', blend, {passive:true});
      blend();
      const observer = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (e.intersectionRatio >= .32) e.target.classList.add('arrived');
          else if (!e.isIntersecting) e.target.classList.remove('arrived');
        }
      }, { threshold: [0, .32] });
      steps.forEach((step,index) => { if (!index) return; step.classList.add('animated'); observer.observe(step); });
    }
    if (!prefersReduced()) {
      const voices = root.querySelector<HTMLElement>('.neighbors')!;
      const paper = root.querySelector<HTMLElement>('.neighbor-end')!;
      // The paper stays in normal flow so scroll targets retain their positions.
      paper.classList.add('ink-motion');
      voices.style.position = 'sticky';
      voices.style.top = '0';
      const reveal = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= .3) paper.classList.add('written');
        else if (!entry.isIntersecting) paper.classList.remove('written');
      }, { threshold: [0, .3] });
      reveal.observe(paper);
      voices.classList.add('sequenced');
      // Start on approach. Keep the completed conversation visible on the way back.
      function playVoices() {
        const top = paper.getBoundingClientRect().top - window.innerHeight;
        if (top <= window.innerHeight * .38) voices.classList.add('playing');
        if (top >= window.innerHeight) voices.classList.remove('playing','finished');
      }
      voices.querySelector('blockquote')!.addEventListener('animationend', event => {
        if (event.animationName === 'voice-in') voices.classList.add('finished');
      });
      window.addEventListener('scroll', playVoices, {passive:true});
      playVoices();
    }
  },
};

/* ---------------- 03 三问 + 菜场焕新互动 ---------------- */
export const compareScene = {
  id: 's03',
  chapter: 'intro',
  nav: '序',
  title: '在上海，智慧菜场正在尝试用数字技术回答这一问题。',
  html: `
<section class="spread hx" id="s03" data-screen="s03" data-chapter="intro" data-frame="on">
  <div class="spread__inner hx__inner">
    <header class="s-head hx__head">
      <div class="s-head__main">
        <span class="spread__no">03</span>
        <div class="s-head__title">
          <h2 class="title">${breakTitle('在上海，|智慧菜场正在|尝试用数字技术回答这一问题。')}</h2>
        </div>
      </div>
    </header>
    <div class="hx__stage">
      <iframe class="hx__frame" src="/assets/s03-huanxin/index.html" title="菜场焕新：从旧日烟火到智慧日常" loading="eager"></iframe>
    </div>
  </div>
</section>`,
  init() {},
};
