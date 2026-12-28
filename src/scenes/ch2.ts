import { $, $$ } from '../lib/dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { artSlot, hydrateArtSlots } from '../lib/art';
import { roadX, roadDx } from '../lib/timeline-geometry';

import { actCover, head } from './common';
import { TIMELINE } from '../data/story';



/* ---------------- 07 第二章封面 ---------------- */
export const ch2Cover = {
  id: 's07',
  chapter: 'ch2',
  nav: '02',
  title: '上海菜场的智慧化转型：发展到了什么程度？',
  html: actCover({
    id: 's07',
    no: '02',
    kicker: '第二章',
    title: '上海菜场的智慧化转型：|发展到了什么程度？',
    img: '/assets/img/resp/vendor-2000.webp',
    credit: '氛围示意 · Unsplash',
    chapter: 'ch2',
  }),
  init() {},
};

/* ---------------- 08 十年时间线 ---------------- */
const yearBars = [
  { y: '2022', v: 20 },
  { y: '2023', v: 25 },
  { y: '2024', v: 98 },
  { y: '2025', v: 93 },
  { y: '2026', v: 51 },
];

export const ch2Timeline = {
  id: 's08',
  chapter: 'ch2',
  nav: '02',
  title: '从 2016 到 2026：上海智慧菜场的十年',
  html: `
<section class="spread" id="s08" data-screen="s08" data-chapter="ch2" data-frame="on">
  <div class="spread__inner">
    ${head('08', '第二章 · 十年发展历程', '从 2016 到 2026：|上海智慧菜场的十年')}
    <div class="tl__route">
      <div class="tl__steps">
        <div class="tl__trail" aria-hidden="true">
          <div class="tl__road"></div>
          <svg class="tl__walker" viewBox="0 0 42 76">
            <ellipse cx="21" cy="71" rx="15" ry="3" fill="#735432" opacity=".18"/>
            <g fill="none" stroke-linecap="round">
              <path class="tl__leg" d="M20 42L19 55 19 67" stroke="#354736" stroke-width="7"/>
              <path class="tl__leg" d="M22 42L23 55 23 67" stroke="#576545" stroke-width="7"/>
              <path d="M25 24Q31 36 35 36" stroke="#a45029" stroke-width="6"/>
            </g>
            <path fill="#ce773d" d="M12 46Q14 32 14 25Q19 16 27 22L31 44Q23 49 12 46"/>
            <circle cx="22" cy="13" r="8" fill="#e9b885"/>
            <path fill="#493b2e" d="M14 11H23L18 21Q12 19 14 11"/>
            <path fill="#586749" d="M12 13Q12 0 24 4L30 10 35 12Z"/>
            <path fill="#80925c" d="M3 41L1 33 7 35 9 30 14 40Z"/>
            <path fill="#d2a365" stroke="#926233" d="M2 40H20L17 51H5Z"/>
            <path fill="none" stroke="#926233" d="M4 40Q10 25 18 40"/>
            <path d="M18 26L15 34 11 35" fill="none" stroke="#e0934e" stroke-width="6" stroke-linecap="round"/>
          </svg>
        </div>
        ${TIMELINE.map((t) => `
          <article class="tl__step">
            <div class="tl__entry">
              ${artSlot(t.slot, '4/3', t.text, '', `${t.year} ${t.stage}`, t.fallback)}
              <h3><span class="tl__year">${t.year}</span> ${t.stage}</h3>
              <p>${t.text}</p>
              <p class="tl__policy">${t.policy}</p>
            </div>
          </article>`).join('')}
      </div>
      <figure class="tl__summary">
        <figcaption>2022—2026 年入选家数</figcaption>
        <div class="tl__bars">
          ${yearBars.map((b) => `<div class="tl__bar" style="--v:${b.v}"><b>${b.v}</b><i></i><span>${b.y}</span></div>`).join('')}
        </div>
      </figure>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    hydrateArtSlots(root);
    const section = $('#s08', root) as HTMLElement;
    const route = $('.tl__route', section) as HTMLElement;
    const steps = $('.tl__steps', section) as HTMLElement;
    const walker = $('.tl__walker', steps) as SVGElement;
    const entries = $$('.tl__entry', steps);
    const summary = $('.tl__summary', section) as HTMLElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let st: ScrollTrigger | null = null;
    let geo = { h: 0, laneX: 0.35, laneW: 0.3, marks: [] as number[] };

    const measure = () => {
      const sr = steps.getBoundingClientRect();
      const cs = getComputedStyle(steps);
      const laneX = parseFloat(cs.getPropertyValue('--lane-x'));
      const laneW = parseFloat(cs.getPropertyValue('--lane-w'));
      const lead = Math.min(window.innerHeight * 0.2, 150);
      geo = {
        h: steps.offsetHeight,
        laneX: Number.isFinite(laneX) ? laneX : 0.35,
        laneW: Number.isFinite(laneW) ? laneW : 0.3,
        marks: entries.map((entry) => {
          const r = entry.getBoundingClientRect();
          return r.top - sr.top + r.height / 2 - lead;
        }),
      };
    };

    const draw = (progress: number) => {
      const { h, laneX, laneW, marks } = geo;
      if (!h) return;
      const p = Math.max(0, Math.min(1, progress));
      const y = p * h;
      const moving = y > 3 && y < h - 3;
      steps.style.setProperty('--end', `${y.toFixed(1)}px`);
      walker.style.setProperty('--wx', `${((laneX + laneW * roadX(p)) * 100).toFixed(3)}%`);
      walker.style.setProperty('--wy', `${y.toFixed(1)}px`);
      walker.style.setProperty('--face', roadDx(p) < 0 ? '-1' : '1');
      walker.style.setProperty('--stride', `${(moving ? Math.sin(y / 11) * 24 : 0).toFixed(1)}deg`);
      walker.style.setProperty('--bob', `${(moving ? -Math.abs(Math.sin(y / 11)) * 1.6 : 0).toFixed(1)}px`);
      walker.classList.toggle('is-on', y > 3);
      entries.forEach((entry, i) => entry.classList.toggle('is-in', y >= marks[i]));
      summary.classList.toggle('is-in', p >= 0.97);
    };

    const applyMode = (live: boolean) => {
      if (st) {
        st.kill();
        st = null;
      }
      route.classList.toggle('is-live', live);
      if (!live) {
        summary.classList.remove('is-in');
        entries.forEach((entry) => entry.classList.remove('is-in'));
        walker.classList.remove('is-on');
        ['--end', '--wx', '--wy', '--face', '--stride', '--bob'].forEach((k) => steps.style.removeProperty(k));
        return;
      }
      st = ScrollTrigger.create({
        trigger: steps,
        start: 'top 58%',
        end: 'bottom 58%',
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          measure();
          draw(self.progress);
        },
        onUpdate: (self) => draw(self.progress),
      });
      measure();
      draw(st.progress);
    };

    applyMode(!reduced.matches);
    const onChange = () => applyMode(!reduced.matches);
    if (reduced.addEventListener) reduced.addEventListener('change', onChange);
    else (reduced as any).addListener(onChange);
  },
};

export { ch2Map } from './district-map';

/* ---------------- 10 走进 4 家菜场 ---------------- */
export { ch2Markets } from './market-visits';
