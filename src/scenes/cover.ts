export const coverScene = {
  id: 's01',
  chapter: 'cover',
  nav: '封面',
  title: '“智”在菜场，“惠”在何处？',
  html: `
<section class="spread spread--photo cover" id="s01" data-screen="s01" data-chapter="cover" data-frame="off">
  <figure class="photo-bg">
    <img src="/assets/img/resp/produce-1440.webp" srcset="/assets/img/resp/produce-960.webp 960w, /assets/img/resp/produce-1440.webp 1440w, /assets/img/resp/produce-2000.webp 2000w" sizes="100vw" alt="菜场蔬果摊" fetchpriority="high" decoding="async" />
  </figure>
  <div class="photo-scrim"></div>
  <div class="cover__inner">
    <p class="cover__kicker">数看上海智慧菜场十年  数据新闻报道</p>
    <h1 class="cover__title">“<em><span>智</span></em>”在菜场，<br />     “<em><span>惠</span></em>”在何处？</h1>
  </div>
  <p class="cover__hint">向下滑动，让我们从一块猪肉说起</p>
  <img class="cover__basket" src="/assets/img/prints/market-basket.webp" alt="" aria-hidden="true" decoding="async" />
</section>`,
  init() {},
};
