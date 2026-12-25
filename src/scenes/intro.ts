import { $, $$, onVisible } from '../lib/dom';
import { artSlot, hydrateArtSlots } from '../lib/art';
import { prefersReduced } from '../lib/pin';
import { breakTitle } from '../lib/break';
import { INCIDENT } from '../data/story';

/* ---------------- 02 事件引入 ---------------- */
export const incidentScene = {
  id: 's02',
  chapter: 'intro',
  nav: '序',
  title: '不该流入市场的病猪肉，却悄无声息地出现在普通百姓的餐桌上。',
  html: `
<section class="spread spread--dark inc" id="s02" data-screen="s02" data-chapter="intro" data-frame="off" data-dark="1">
  <div class="spread__inner">
    <header class="s-head">
      <div class="s-head__main">
        <span class="spread__no spread__no--light">02</span>
        <div class="s-head__title">
          <p class="kicker" style="color:var(--lime)">序 · 从一块猪肉说起</p>
          <h2 class="title title--light">${breakTitle('不该流入市场的病猪肉，|却悄无声息地|出现在普通百姓的餐桌上。')}</h2>
        </div>
      </div>
    </header>
    <div class="inc__grid">
      <ol class="inc__tl">
        ${INCIDENT.map(
          (it) => `<li class="${it.strong ? 'is-strong' : ''}"><time>${it.date}</time><span>${it.text}</span></li>`
        ).join('')}
      </ol>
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
      }, 1100);
    }, { threshold: 0.5 });
  },
};

/* ---------------- 03 三问 + 前后对比 ---------------- */
export const compareScene = {
  id: 's03',
  chapter: 'intro',
  nav: '序',
  title: '在上海，智慧菜场正在尝试用数字技术回答这一问题。',
  html: `
<section class="spread cmp" id="s03" data-screen="s03" data-chapter="intro" data-frame="on">
  <div class="spread__inner">
    <header class="s-head">
      <div class="s-head__main">
        <span class="spread__no">03</span>
        <div class="s-head__title">
          <p class="kicker">序 · 在上海</p>
          <h2 class="title">${breakTitle('在上海，|智慧菜场正在|尝试用数字技术回答这一问题。')}</h2>
        </div>
      </div>
    </header>
    <div class="cmp__stage" id="cmpStage">
      <div class="cmp__canvas" id="cmpCanvas">
        <div class="cmp__layer cmp__before" id="cmpBefore">
          <img src="/assets/img/supplied/vendor-weighing.webp" alt="菜摊老板、电子秤与菜篮" id="cmpBeforeImg" />
        </div>
        <div class="cmp__layer cmp__after" id="cmpAfter">
          ${artSlot('panorama-25d', '16/9', '2.5D 数字化菜场全景：进货登记、快检、摊位电子秤、后台、入口大屏、电子价目表（16:9，≥3200px）', 'art-slot--fill', '数字化智慧菜场全景')}
        </div>
        <canvas class="cmp__fx" id="cmpFx" aria-hidden="true"></canvas>
      </div>
      <div class="cmp__text">
        <div class="cmp__q" id="cmpQ">
          <ol>
            <li><span>你有想过，自己每天买到的肉究竟来自哪里吗？</span></li>
            <li><span>它经过了哪些检验检疫，又是如何来到你面前的摊位上的？</span></li>
            <li><span>从养殖到餐桌，如何让每一个环节都有迹可循？</span></li>
          </ol>
        </div>
        <div class="cmp__over" id="cmpOver">
          <p class="lede">一笔交易可以被记录，一份检测结果可以被查询，一件商品的来源可以被追溯。过去散落在摊主账本、纸质票据和管理台账中的信息，有望通过数字化系统实现连接。</p>
          <p class="concl">一座传统菜场，转型成为一个以数据驱动的数字化系统。</p>
        </div>
        <div class="cmp__bar">
          <span class="note">点击画面，或按按钮：传统菜场 → 数字化菜场</span>
          <button class="cta-btn" id="cmpToggle" type="button" aria-pressed="false">看看数字化菜场 →</button>
        </div>
      </div>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    hydrateArtSlots(root);
    const canvas = $('#cmpCanvas', root) as HTMLElement;
    const stage = $('#cmpStage', root) as HTMLElement;
    const before = $('#cmpBefore', root) as HTMLElement;
    const after = $('#cmpAfter', root) as HTMLElement;
    const fx = $('#cmpFx', root) as HTMLCanvasElement;
    const toggle = $('#cmpToggle', root) as HTMLButtonElement;
    const qItems = $$('#cmpQ li', root);
    const afterSlot = after.querySelector('.art-slot') as HTMLElement;
    const afterImg = after.querySelector('img') as HTMLImageElement;
    const beforeImg = $('#cmpBeforeImg', root) as HTMLImageElement;
    let on = false;
    let busy = false;

    if (!prefersReduced()) {
      qItems.forEach((li, i) => window.setTimeout(() => li.classList.add('in'), 500 + i * 650));
    } else {
      qItems.forEach((li) => li.classList.add('in'));
    }

    const paintParticles = (toAfter: boolean) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return 0;
      canvas.width = w;
      canvas.height = h;
      const hasAfter = afterSlot.classList.contains('has-img') && afterImg.naturalWidth > 0;
      const hasBefore = beforeImg.naturalWidth > 0;
      if (!hasAfter || !hasBefore) return 0;
      const off = (img: HTMLImageElement) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d')!;
        const r = Math.min(w / img.naturalWidth, h / img.naturalHeight);
        const dw = img.naturalWidth * r;
        const dh = img.naturalHeight * r;
        ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
        return ctx.getImageData(0, 0, w, h).data;
      };
      let a: Uint8ClampedArray, b: Uint8ClampedArray;
      try {
        a = off(beforeImg);
        b = off(afterImg);
      } catch {
        return 0;
      }
      const step = 6;
      const pts: { x: number; y: number; tx: number; ty: number; c: string; d: number }[] = [];
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const i = (y * w + x) * 4;
          const alpha = toAfter ? a[i + 3] : b[i + 3];
          if (alpha < 60) continue;
          const col = toAfter ? b : a;
          const ac = toAfter ? a : b;
          if (col[i + 3] < 40 && ac[i + 3] < 40) continue;
          pts.push({
            x: toAfter ? x : (x + (Math.random() - 0.5) * 20),
            y: toAfter ? y : (y + (Math.random() - 0.5) * 20),
            tx: toAfter ? x : (x + (Math.random() - 0.5) * 20),
            ty: toAfter ? y : (y + (Math.random() - 0.5) * 20),
            c: `rgba(${col[i]},${col[i + 1]},${col[i + 2]},${Math.min(1, col[i + 3] / 255 + 0.08)})`,
            d: Math.random() * 0.35,
          });
        }
      }
      if (!pts.length) return 0;
      const ctx = canvas.getContext('2d')!;
      const t0 = performance.now();
      const dur = 950;
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / dur);
        ctx.clearRect(0, 0, w, h);
        for (const p of pts) {
          const e = Math.min(1, Math.max(0, (t - p.d) / (1 - 0.35)));
          const k = 1 - Math.pow(1 - e, 3);
          const x = toAfter ? p.x : p.x;
          const y = p.y;
          const nx = x + (p.tx - x) * k;
          const ny = y + (p.ty - y) * k;
          ctx.fillStyle = p.c;
          ctx.fillRect(nx, ny, toAfter ? step - 1 : 3, toAfter ? step - 1 : 3);
        }
        if (t < 1) requestAnimationFrame(tick);
        else ctx.clearRect(0, 0, w, h);
      };
      requestAnimationFrame(tick);
      return pts.length;
    };

    const set = (next: boolean) => {
      if (busy || next === on) return;
      on = next;
      toggle.setAttribute('aria-pressed', String(on));
      toggle.textContent = on ? '← 回到传统菜场' : '看看数字化菜场 →';
      if (prefersReduced()) {
        before.classList.toggle('is-off', on);
        after.classList.toggle('is-on', on);
        canvas.classList.toggle('is-on', on);
        stage.classList.toggle('is-on', on);
        return;
      }
      busy = true;
      const n = paintParticles(on);
      if (n) {
        window.setTimeout(() => {
          before.classList.toggle('is-off', on);
          after.classList.toggle('is-on', on);
          canvas.classList.toggle('is-on', on);
        stage.classList.toggle('is-on', on);
        }, 420);
        window.setTimeout(() => { busy = false; }, 1000);
      } else {
        before.classList.toggle('is-off', on);
        after.classList.toggle('is-on', on);
        canvas.classList.toggle('is-on', on);
        stage.classList.toggle('is-on', on);
        window.setTimeout(() => { busy = false; }, 700);
      }
    };
    toggle.addEventListener('click', () => set(!on));
    canvas.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('button,a')) return;
      set(!on);
    });
  },
};
