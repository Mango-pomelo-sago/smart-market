import { $, $$, esc, onVisible } from '../lib/dom';
import { artSlot, hydrateArtSlots } from '../lib/art';
import { setupPin, prefersReduced } from '../lib/pin';
import { actCover, head, miniViz } from './common';
import { breakTitle } from '../lib/break';
import { COST } from '../data/costs';

/* ---------------- 04 第一章封面 ---------------- */
export const ch1Cover = {
  id: 's04',
  chapter: 'ch1',
  nav: '01',
  title: '数字化在智慧菜场是如何运作的？',
  html: actCover({
    id: 's04',
    no: '01',
    kicker: '第一章',
    title: '数字化在智慧菜场|是如何运作的？',
    img: '/assets/img/resp/scale-2000.webp',
    credit: '氛围示意 · Unsplash',
    chapter: 'ch1',
  }),
  init() {},
};

/* ---------------- 05 2.5D 全景固定段（7 步） ---------------- */
const HOT = [
  { step: 0, label: '数据源头', x: 20, y: 40 },
  { step: 1, label: '电子秤', x: 33, y: 61 },
  { step: 2, label: '管理平台', x: 50, y: 39 },
  { step: 4, label: '数字大屏', x: 76, y: 28 },
  { step: 5, label: '电子价目表', x: 70, y: 56 },
  { step: 6, label: '溯源小票', x: 51, y: 74 },
];
function pnBg(active: number) {
  return `<div class="pn__bg">
    <div class="pn__stage-frame">
      ${artSlot('panorama-25d', '16/9', '2.5D 数字化菜场全景：进货登记、快检台、摊位电子秤、后台管理室、入口大屏、电子价目表、摊位（16:9，≥3200px，水彩手绘风）', 'art-slot--fill', '', '', true)}
      <span class="pn__bg-ph">全景底图待补 · 热点顺序：${HOT.map((h) => h.label).join(' → ')}<br />成图后可用 ?edit=hotspots 校准位置</span>
      ${HOT.map(
        (h) => `<button class="pn__hot${h.step === active ? ' is-on' : ''}" type="button" data-hot="${h.step}" style="left:${h.x}%;top:${h.y}%">${h.label}</button>`
      ).join('')}
    </div>
  </div>`;
}

const totalSmart = COST.smartSystem * 10000;
const scaleSum = COST.scales.reduce((s, x) => s + x.total, 0);
const scaleShare = +((scaleSum / totalSmart) * 100).toFixed(2);
const costSegs = [
  { name: '称重收银秤', pct: 57.97 },
  { name: '识别电子秤', pct: 13.49 },
  { name: '大数据分析平台', pct: 12.49 },
  { name: '智慧客流采集', pct: 6.3 },
  { name: '弱电布线', pct: 3.75 },
  { name: '智慧农残检测', pct: 2.25 },
  { name: '其余三项', pct: 3.75 },
];

const stepsHtml = [
  {
    title: '数据源头：采集与录入',
    copy:
      '普陀区高陵万有集市，农产品进入市场后，一方面，集市通过农贸ERP管理系统，对供应商、商品采购及溯源信息进行统一管理，为食品来源追踪提供数据基础。另一方面，智能化食品检测设备对鱼类、肉类、蔬菜和水果等农产品进行有害物质快速检测。',
    visual: `
      <div class="pn__panel pn__panel--card" style="width:min(94%,560px)">
        <div class="flow2" id="flow2">
          <div class="flow2__row" data-flow="0"><b>进货溯源</b><div class="flow2__chain"><span>供应商</span><i>→</i><span>商品采购</span><i>→</i><span>溯源信息</span><i>→</i><span>农贸 ERP</span></div></div>
          <div class="flow2__row" data-flow="1"><b>食品快检</b><div class="flow2__chain"><span>鱼 · 肉 · 菜 · 果</span><i>→</i><span>有害物质快检</span><i>→</i><span>物联网上传监管平台</span></div></div>
        </div>
        <div class="scale-ui__btns"><button type="button" id="pnOpenSub">打开采集与录入卡片</button></div>
      </div>
      <div class="pn__subcard" id="pnSub" hidden>
        <div class="pn__subcard-head">
          <h4>一条数据，从哪里开始？</h4>
          <div class="pn__subtabs" role="tablist">
            <button type="button" role="tab" class="is-on" data-sub="0" aria-selected="true">① 进货溯源</button>
            <button type="button" role="tab" data-sub="1" aria-selected="false">② 食品快检</button>
            <button type="button" id="pnSubClose" aria-label="关闭卡片">× 回到全景</button>
          </div>
        </div>
        <div class="pn__subbody">
          <div class="sub is-on" data-sub="0">
            <p>一方面，集市通过农贸ERP管理系统，对供应商、商品采购及溯源信息进行统一管理，为食品来源追踪提供数据基础。</p>
            <div class="flow2"><div class="flow2__row"><b>供应商</b><div class="flow2__chain"><span>供货单位</span><i>→</i><span>采购单</span><i>→</i><span>批次</span><i>→</i><span>摊位</span></div></div></div>
          </div>
          <div class="sub" data-sub="1">
            <p>智能化食品检测设备对鱼类、肉类、蔬菜和水果等农产品进行有害物质快速检测。借助物联网技术，检测数据被自动采集并上传至监管平台。</p>
            <div class="flow2"><div class="flow2__row"><b>快检</b><div class="flow2__chain"><span>抽样</span><i>→</i><span>检测项目</span><i>→</i><span>结果</span><i>→</i><span>监管平台</span></div></div></div>
          </div>
        </div>
      </div>`,
  },
  {
    title: '智慧电子秤：实时交易采集',
    copy:
      '在高陵万有集市，智能电子秤与计算机收银系统相结合。商品上秤后，系统调取商品信息，根据实时重量和预设单价自动计算金额。交易完成后，商户名称、交易时间、商品名称、数量、单价、金额及食品溯源信息被记录，并同步上传至后台管理系统。',
    visual: `
      <div class="pn__panel pn__panel--plain" style="width:100%;height:100%">
        <div class="scale-ui" id="scaleUi">
          <div class="scale-ui__left">
            <div class="scale-ui__display" id="scaleDisp">0.000 kg</div>
            <img class="scale-ui__img" src="/assets/img/supplied/smart-scale.webp" alt="水彩电子秤" fetchpriority="low" decoding="async" />
            <div class="scale-ui__dish" id="scaleDish"></div>
            <div class="scale-ui__chive" id="chive">
              ${artSlot('art-chive', '1/1', '一把韭菜', 'art-chive', '', '', true)}
              <img src="/assets/img/prints/price-greens.webp" alt="一把韭菜" id="chiveFallback" loading="lazy" decoding="async" />
            </div>
          </div>
          <div class="scale-ui__right">
            <span class="mini-tag">示意数据</span>
            <div class="scale-ui__rows" id="scaleRows">
              <div><small>商品（识别）</small><span id="scaleName">—</span></div>
              <div><small>产地（细分）</small><span id="scaleOrigin">—</span></div>
              <div><small>单价</small><span id="scalePrice">—</span></div>
              <div><small>重量</small><span id="scaleW">— kg</span></div>
            </div>
            <div class="scale-ui__total"><span>应收（按实时重量）</span><b id="scaleTotal">¥ —</b></div>
            <div class="scale-ui__rec" id="scaleRec">交易记录：蔬菜 05 摊 · 12:09 · 韭菜 · 0.750 kg · ¥4.80/kg · ¥3.60 · 溯源信息 ✓ → 已上传后台管理系统</div>
            <div class="scale-ui__btns">
              <button type="button" id="scaleDrop">把韭菜放上秤</button>
              <button type="button" id="scaleDone" disabled>完成交易</button>
              <button type="button" id="scaleReset">重置</button>
            </div>
          </div>
        </div>
      </div>`,
  },
  {
    title: '智慧管理平台：数据中枢',
    copy:
      '随着商品信息的录入与一笔笔交易的发生，分散在各个摊位、各类设备中的数据不断汇入智慧管理平台。数据在这里进行汇总、关联与分析，由此转化为销售统计、价格走势、食品安全记录等可供管理和查询的信息，并进一步传输至数字大屏、电子价目表等前端设备。',
    visual: `
      <div class="pn__panel pn__panel--card" style="width:min(96%,620px)">
        <h4>点一行数据：看它被加工成什么 <span class="mini-tag">示意数据</span></h4>
        <div class="mn" id="mn">
          <div class="mn__head"><span>数据来源</span><span>原始数据</span><span>输出信息</span><span>可视化形式</span></div>
          <div class="mn__row" data-mn="0"><span class="src">录入数据</span><span>商品名称、产地、供应商、进货批次</span><span>商品来源及流通路径</span><span class="viz">${miniViz.route}</span></div>
          <div class="mn__row" data-mn="1"><span class="src">录入数据</span><span>检测对象、检测项目、检测结果</span><span>食品安全检测信息</span><span class="viz">${miniViz.table}</span></div>
          <div class="mn__row" data-mn="2"><span class="src">交易数据</span><span>商品名称、成交单价、交易时间</span><span>今日菜价及历史走势</span><span class="viz">${miniViz.line}</span></div>
          <div class="mn__row" data-mn="3"><span class="src">交易数据</span><span>商品名称、成交重量、交易时间</span><span>今日热销商品排行</span><span class="viz">${miniViz.bars}</span></div>
        </div>
      </div>`,
  },
  {
    title: '为什么是电子秤',
    copy:
      '智能电子秤占据了智慧管理系统预算的 71% 以上：在崇明中兴镇的改造可研报告里，电子秤两项合计 28.6 万元，占智慧管理系统 40.02 万元的 71.46%。称重收银秤负责称重、计价与收银；带识别功能的电子秤在此之上加了摄像头，能自动识别品类。',
    visual: `
      <div class="pn__panel pn__panel--card" style="width:min(96%,620px)">
        <div class="cost">
          <div class="cost__big"><strong>${scaleShare}%</strong><span>电子秤两项 28.6 万 ÷ 智慧管理系统 40.02 万 · 项目总改造 364.96 万元</span></div>
          <div class="cost__bar" role="img" aria-label="智慧管理系统 40.02 万元构成">
            ${costSegs
              .map((s) => `<span class="cost__seg" style="width:${s.pct}%" title="${s.name} ${s.pct}%">${s.pct >= 25 ? `${s.name}<br />${s.pct}%` : ''}</span>`)
              .join('')}
          </div>
          <div class="cost__labels">
            ${costSegs
              .map((s) => `<div><span>${s.name}</span><b>${s.pct}%</b></div>`)
              .join('')}
          </div>
          <div class="cost__pair">
            <div><b>称重收银秤</b> 58 台 × 4000 元 = 23.2 万（57.97%）：称重、计价、收银。</div>
            <div><b>带识别功能的电子秤</b> 12 台 × 4500 元 = 5.4 万（13.49%）：在称重之上加摄像头，自动识别品类。</div>
          </div>
        </div>
      </div>`,
  },
  {
    title: '数字大屏',
    copy: '经过后台汇总与分析，直观的数据图表，在菜场入口的数字大屏上动态更新，一进门我们就能了解市场交易情况和菜价变化。',
    visual: `
      <div class="pn__panel pn__panel--plain" style="width:100%">
        <div class="bs">
          <img src="/assets/img/prologue/screen.webp" alt="智慧农贸市场数据大屏（示意插画）" fetchpriority="low" decoding="async" />
          <div class="bs__chips"><span>交易统计</span><span>菜价走势</span><span>检测公示</span><span>热销排行</span></div>
        </div>
      </div>`,
  },
  {
    title: '电子价目表',
    copy:
      '后台系统将商品名称、单价等数据实时同步至摊位的电子价目表。随着价格数据的更新，屏幕上的菜价也随之变化，让我们无需逐一询价，就能直观地了解和比较不同商品的价格。',
    visual: `
      <div class="pn__panel pn__panel--plain" style="width:100%">
        <div class="pt">
          <img src="/assets/img/supplied/price-screen.webp" alt="水彩风格的今日菜价屏" fetchpriority="low" decoding="async" />
          <span class="pt__sync">后台同步 → 摊位价签</span>
          <div class="pt__glow" aria-hidden="true"></div>
        </div>
      </div>`,
  },
  {
    title: '溯源小票',
    copy:
      '至此，从商品进入菜场，到一笔交易完成，相关信息已经被转化为一条条数据记录。而这些数据，还可以通过一张小小的购物小票被完整追溯。',
    visual: `
      <div class="pn__panel pn__panel--plain" style="width:100%;height:100%">
        <div class="rc">
          <div class="rc__slot"><img src="/assets/img/supplied/receipt.webp" alt="水彩风格的小票，带溯源二维码" fetchpriority="low" decoding="async" /></div>
          <div class="rc__copy">
            <p>小票上关联着交易记录；扫一扫二维码，就能查询商品来源。</p>
            <a class="cta-btn rc__btn" href="#s06" data-goto="#s06">扫一扫，看看这块猪肉从哪里来</a>
          </div>
        </div>
      </div>`,
  },
];

export const ch1Panorama = {
  id: 's05',
  chapter: 'ch1',
  nav: '01',
  title: '一座菜场里，数据怎样流动？',
  html: `
<section class="spread spread--pin pn" id="s05" data-screen="s05" data-chapter="ch1" data-frame="on" data-steps="7">
  <div class="pin__stage">
    <div class="spread__inner">
      <header class="pn__head">
        <div class="s-head__main">
          <span class="spread__no">05</span>
          <div class="s-head__title">
            <h2 class="title">一座菜场里，数据怎样流动？</h2>
            <p class="note pn__flow">数据录入与采集 → 后台汇总与分析 → 前端实时展示与查询</p>
          </div>
        </div>
      </header>
      <div class="pn__steps" id="pnSteps">
        ${stepsHtml
          .map(
            (s, i) => `
        <div class="pn__step${i === 0 ? ' is-active' : ''}" data-step="${i}">
          <div class="pn__copy">
            <h3><i>${String(i + 1).padStart(2, '0')}</i>${breakTitle(s.title)}</h3>
            <p>${s.copy}</p>
          </div>
          <div class="pn__visual">
            ${i === 0 ? pnBg(i) : ''}
            ${s.visual}
          </div>
        </div>`
          )
          .join('')}
      </div>
      <div class="pn__rail" id="pnRail" role="tablist" aria-label="数据流动 7 步">
        <button type="button" data-go="0"><b>01</b>数据源头</button>
        <button type="button" data-go="1"><b>02</b>电子秤</button>
        <button type="button" data-go="2"><b>03</b>管理平台</button>
        <button type="button" data-go="3"><b>04</b>为什么是电子秤</button>
        <button type="button" data-go="4"><b>05</b>数字大屏</button>
        <button type="button" data-go="5"><b>06</b>电子价目表</button>
        <button type="button" data-go="6"><b>07</b>溯源小票</button>
        <span class="pn__hint">滚动继续 →</span>
      </div>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    hydrateArtSlots(root);
    const section = $('#s05', root) as HTMLElement;
    $$('.pn__bg', section).forEach((bg) => {
      const slot = bg.querySelector('.art-slot');
      const img = bg.querySelector('.art-slot img') as HTMLImageElement | null;
      const mark = () => bg.classList.toggle('is-empty', !slot || !slot.classList.contains('has-img'));
      mark();
      if (img) {
        img.addEventListener('load', () => { if (img.naturalWidth) mark(); });
        img.addEventListener('error', () => window.setTimeout(mark, 0));
      }
    });
    const panoBg = $('.pn__bg', section) as HTMLElement | null;
    const railBtns = $$('#pnRail button', section);
    let handle: ReturnType<typeof setupPin>;
    handle = setupPin(section, 7, (i) => {
      if (panoBg) {
        const visual = $(`.pn__step[data-step="${i}"] .pn__visual`, section);
        if (visual && panoBg.parentElement !== visual) visual.prepend(panoBg);
        $$('.pn__hot', section).forEach((h) => h.classList.toggle('is-on', Number(h.dataset.hot) === i));
      }
      railBtns.forEach((b) => b.classList.toggle('is-on', Number(b.dataset.go) === i));
      const flowRows = $$('#flow2 .flow2__row', section);
      if (i >= 1) flowRows.forEach((r) => r.classList.add('is-lit'));
    });
    railBtns.forEach((b) => b.addEventListener('click', () => handle.goTo(Number(b.dataset.go))));
    $$('.pn__hot', section).forEach((b) =>
      b.addEventListener('click', () => handle.goTo(Number(b.dataset.hot)))
    );

    // ① 采集卡
    const sub = $('#pnSub', section) as HTMLElement;
    const openSub = () => { sub.hidden = false; };
    $('#pnOpenSub', section)?.addEventListener('click', openSub);
    $('#pnSubClose', section)?.addEventListener('click', () => {
      sub.hidden = true;
      $$('#flow2 .flow2__row', section).forEach((r) => r.classList.add('is-lit'));
    });
    $$('.pn__subtabs button[data-sub]', section).forEach((b) =>
      b.addEventListener('click', () => {
        const k = b.dataset.sub;
        $$('.pn__subtabs button[data-sub]', section).forEach((x) => {
          x.classList.toggle('is-on', x === b);
          x.setAttribute('aria-selected', String(x === b));
        });
        $$('.pn__subbody .sub', section).forEach((s) => s.classList.toggle('is-on', (s as HTMLElement).dataset.sub === k));
      })
    );

    // ② 电子秤
    const ui = $('#scaleUi', section) as HTMLElement;
    const chive = $('#chive', section) as HTMLElement;
    const dish = $('#scaleDish', section) as HTMLElement;
    const disp = $('#scaleDisp', section) as HTMLElement;
    const rows = $('#scaleRows', section) as HTMLElement;
    const nameEl = $('#scaleName', section) as HTMLElement;
    const originEl = $('#scaleOrigin', section) as HTMLElement;
    const priceEl = $('#scalePrice', section) as HTMLElement;
    const wEl = $('#scaleW', section) as HTMLElement;
    const totalEl = $('#scaleTotal', section) as HTMLElement;
    const rec = $('#scaleRec', section) as HTMLElement;
    const doneBtn = $('#scaleDone', section) as HTMLButtonElement;
    const dropBtn = $('#scaleDrop', section) as HTMLButtonElement;

    let onScale = false;
    const place = () => {
      if (onScale) return;
      onScale = true;
      chive.classList.add('is-on');
      chive.style.transform = '';
      dish.classList.add('is-hot');
      ui.classList.add('is-on');
      window.setTimeout(() => {
        disp.textContent = '0.750 kg';
        disp.classList.add('is-on');
        nameEl.textContent = '韭菜';
        originEl.textContent = '上海浦东';
        priceEl.textContent = '¥4.80 / kg';
        wEl.textContent = '0.750 kg';
        totalEl.textContent = '¥ 3.60';
        doneBtn.disabled = false;
      }, 420);
    };
    const reset = () => {
      onScale = false;
      chive.classList.remove('is-on', 'is-drag');
      chive.style.transform = '';
      dish.classList.remove('is-hot');
      ui.classList.remove('is-on');
      disp.textContent = '0.000 kg';
      disp.classList.remove('is-on');
      nameEl.textContent = '—';
      originEl.textContent = '—';
      priceEl.textContent = '—';
      wEl.textContent = '— kg';
      totalEl.textContent = '¥ —';
      rec.classList.remove('is-on');
      doneBtn.disabled = true;
      doneBtn.textContent = '完成交易';
    };
    dropBtn.addEventListener('click', place);
    $('#scaleReset', section)?.addEventListener('click', reset);
    doneBtn.addEventListener('click', () => {
      rec.classList.add('is-on');
      doneBtn.textContent = '已生成 ✓';
      doneBtn.disabled = true;
    });

    // 拖拽（无效时退回；有效落点 = 秤盘）
    let sx = 0, sy = 0, dragging = false, moved = false;
    chive.addEventListener('pointerdown', (e) => {
      if (onScale) return;
      dragging = true;
      moved = false;
      sx = e.clientX;
      sy = e.clientY;
      chive.setPointerCapture(e.pointerId);
      chive.classList.add('is-drag');
    });
    chive.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      chive.style.transform = `translate(${dx}px, ${dy}px) rotate(-6deg)`;
    });
    const endDrag = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      chive.classList.remove('is-drag');
      const r = dish.getBoundingClientRect();
      const hit = e.clientX >= r.left - 40 && e.clientX <= r.right + 40 && e.clientY >= r.top - 40 && e.clientY <= r.bottom + 40;
      if (hit || !moved) place();
      else chive.style.transform = '';
    };
    chive.addEventListener('pointerup', endDrag);
    chive.addEventListener('pointercancel', endDrag);

    // ③ 碎钞机
    const mn = $('#mn', section) as HTMLElement;
    $$('#mn .mn__row', section).forEach((row) =>
      row.addEventListener('click', () => {
        const on = row.classList.toggle('is-done');
        if (on) mn.classList.add('is-revealed');
      })
    );
  },
};

/* ---------------- 06 扫码溯源 ---------------- */
export const ch1Trace = {
  id: 's06',
  chapter: 'ch1',
  nav: '01',
  title: '扫一扫，看看这块猪肉从哪里来',
  html: `
<section class="spread" id="s06" data-screen="s06" data-chapter="ch1" data-frame="on">
  <div class="spread__inner">
    ${head('06', '第一章 · 一张小票的来路', '扫一扫，看看这块猪肉从哪里来。')}
    <div class="tr__grid">
      <div class="tr__copy">
        <p class="lede">至此，从商品进入菜场，到一笔交易完成，相关信息已经被转化为一条条数据记录。而这些数据，还可以通过一张小小的购物小票被完整追溯。</p>
      </div>
      <div class="tr__visual">
        <div class="tr__phone" id="trPhone">
          <img src="/assets/img/new/trace-pork.webp" alt="肋排溯源页：售卖店铺 高陵-五丰上食；生产商/屠宰场 上海五丰上食食品有限公司" loading="lazy" decoding="async" />
          <div class="tr__scan" aria-hidden="true"></div>
        </div>
        <div class="tr__paths">
          <div class="tr__path" data-p="0">
            <h4>肉类 · 肋排 <span>→ 屠宰场</span></h4>
            <div class="tr__nodes"><span>高陵-五丰上食（摊位）</span><i>→</i><span>上海五丰上食（生产商 / 屠宰场）</span></div>
          </div>
          <div class="tr__path" data-p="1">
            <h4>水果 <span>→ 批发市场</span></h4>
            <div class="tr__nodes"><span>乌中市集 102 摊位</span><i>→</i><span>供应商（三沪南路 2000 号）</span><i>×</i><span class="stop">止步</span></div>
          </div>
          <img class="tr__fruit" src="/assets/img/new/trace-fruit.webp" alt="乌中市集水果溯源页（已打码）：供应商、集市、摊位信息" loading="lazy" decoding="async" />
        </div>
      </div>
      <div class="tr__actions tr__actions--row">
        <button class="cta-btn" id="trPlay" type="button">扫一扫，看看这块猪肉从哪里来</button>
      </div>
      <div class="tr__end">
        <p class="concl">数字化让食物的每一个关键环节都有据可查，那么，一块来路不明的猪肉就不再那么容易混上我们的餐桌。</p>
        <p class="concl">而这样的数字化探索，在上海已经持续了十年。</p>
      </div>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    const section = $('#s06', root) as HTMLElement;
    const phone = $('#trPhone', root) as HTMLElement;
    const paths = $$('.tr__path', root);
    const play = () => {
      paths.forEach((p) => p.classList.remove('is-on'));
      phone.classList.remove('is-scanning');
      section.classList.add('is-played');
      void phone.offsetWidth;
      phone.classList.add('is-scanning');
      window.setTimeout(() => paths[0]?.classList.add('is-on'), prefersReduced() ? 0 : 900);
      window.setTimeout(() => paths[1]?.classList.add('is-on'), prefersReduced() ? 0 : 1700);
    };
    $('#trPlay', root)?.addEventListener('click', play);
  },
};
