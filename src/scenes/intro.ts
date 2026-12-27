import { $, onVisible } from '../lib/dom';
import { prefersReduced } from '../lib/pin';
import { breakTitle } from '../lib/break';
import { INCIDENT } from '../data/story';

/* ---------------- 02 事件引入 ---------------- */
const INC_HERO = INCIDENT.filter((it) => it.strong);
const INC_REST = INCIDENT.filter((it) => !it.strong);

function incItems(list: typeof INCIDENT) {
  return list
    .map((it) => `<li class="${it.strong ? 'is-strong' : ''}"><time>${it.date}</time><span>${it.text}</span></li>`)
    .join('');
}

export const incidentScene = {
  id: 's02',
  chapter: 'intro',
  nav: '序',
  title: '不该流入市场的病猪肉，却悄无声息地出现在普通百姓的餐桌上。',
  html: `
<section class="spread spread--dark inc inc-acts" id="s02" data-screen="s02" data-chapter="intro" data-frame="off" data-dark="1">
  <div class="inc-hero">
    <img class="inc-hero__bg" src="/assets/img/prologue/cover.webp" alt="" fetchpriority="high" decoding="async" />
    <div class="inc-hero__scrim" aria-hidden="true"></div>
    <div class="inc-hero__inner">
      <div class="s-head__main">
        <span class="spread__no spread__no--light">02</span>
        <div class="s-head__title">
          <h2 class="title title--light">${breakTitle('不该流入市场的病猪肉，|却悄无声息地|出现在普通百姓的餐桌上。')}</h2>
        </div>
      </div>
      <ol class="inc__tl inc__tl--hero">${incItems(INC_HERO)}</ol>
    </div>
  </div>

  <div class="inc-proof">
    <div class="inc-proof__inner">
      <ol class="inc__tl inc__tl--proof">${incItems(INC_REST)}</ol>
      <div class="inc-proof__grid">
        ${[1, 2, 3, 4]
          .map(
            (i) => `<figure><img src="/assets/img/prologue/closeup-${i}.webp" alt="" loading="lazy" decoding="async" /></figure>`
          )
          .join('')}
      </div>
    </div>
  </div>

  <div class="inc-voices">
    <div class="inc-voices__inner">
      <img class="inc-person inc-person--l" src="/assets/img/prologue/grandma.webp" alt="" loading="lazy" decoding="async" />
      <div class="inc__stage" id="incStage">
        <div class="inc__stream" id="incStream" aria-hidden="true">
          <p class="inc__cmt">“每天都要买肉，谁知道自己有没有买到过这种猪肉？”</p>
          <p class="inc__cmt">“看起来都是正常的肉，我们普通老百姓怎么分辨？”</p>
        </div>
        <blockquote class="inc__quote">
          <p>从养殖到餐桌，每个环节都该留痕，断了销路自然没人收病猪。</p>
          <cite>——网友「希望在前方812」</cite>
        </blockquote>
      </div>
      <img class="inc-person inc-person--r" src="/assets/img/prologue/grandpa.webp" alt="" loading="lazy" decoding="async" />
      <p class="inc__end">民以食为天，食以安为先。</p>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    const stage = $('#incStage', root) as HTMLElement;
    if (!stage) return;
    if (prefersReduced()) {
      stage.classList.add('is-final');
      ($('#incStream', root) as HTMLElement)?.classList.add('is-gone');
      return;
    }
    onVisible(stage, () => {
      window.setTimeout(() => {
        ($('#incStream', root) as HTMLElement)?.classList.add('is-gone');
        stage.classList.add('is-final');
      }, 3200);
    }, { threshold: 0.5 });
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
      <iframe class="hx__frame" src="/assets/s03-huanxin/index.html" title="菜场焕新：从旧日烟火到智慧日常" loading="lazy"></iframe>
    </div>
  </div>
</section>`,
  init() {},
};
