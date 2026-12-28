import { $, $$, seeded } from '../lib/dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { artSlot, hydrateArtSlots } from '../lib/art';
import { roadX, roadDx } from '../lib/timeline-geometry';
import { setupPin } from '../lib/pin';
import { actCover, head } from './common';
import { TIMELINE, VISITED_MARKETS } from '../data/story';
import { DISTRICTS, DENOMINATORS, CITY } from '../data/shanghai';
import { MARKETS, MARKET_SUMMARY } from '../data/markets';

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

/* ---------------- 09 上海 16 区地图（2 步） ---------------- */
type Pt = { x: number; y: number; district: string; name: string; address: string; year: number };

function buildPoints(): Pt[] {
  const svgNS = 'http://www.w3.org/2000/svg';
  const testSvg = document.createElementNS(svgNS, 'svg');
  testSvg.setAttribute('width', '0');
  testSvg.setAttribute('height', '0');
  testSvg.style.position = 'absolute';
  testSvg.style.left = '-9999px';
  document.body.appendChild(testSvg);
  const pathEls: Record<string, SVGPathElement> = {};
  for (const [name, info] of Object.entries(DISTRICTS as Record<string, any>)) {
    const p = document.createElementNS(svgNS, 'path') as SVGPathElement;
    p.setAttribute('d', info.d);
    testSvg.appendChild(p);
    pathEls[name] = p;
  }
  const seen = new Map<string, { district: string; name: string; address: string; year: number }>();
  for (const m of MARKETS as readonly any[]) {
    const k = `${m.district}|${m.addrKey}`;
    if (!seen.has(k)) seen.set(k, { district: m.district, name: m.name, address: m.address, year: m.year });
    else {
      const cur = seen.get(k)!;
      cur.year = Math.min(cur.year, m.year);
    }
  }
  const points: Pt[] = [];
  const perDistrict: Record<string, number> = {};
  for (const [k, m] of seen) {
    const info = (DISTRICTS as Record<string, any>)[m.district] || (DISTRICTS as Record<string, any>)['浦东新区'];
    let idx = (perDistrict[m.district] = (perDistrict[m.district] || 0) + 1);
    const rnd = seeded(1000 + idx * 97 + m.district.length * 13 + Math.round(info.cx * 3));
    const [x0, y0, x1, y1] = info.bbox;
    const pad = 3;
    let best: { x: number; y: number } | null = null;
    for (let t = 0; t < 60; t++) {
      const x = x0 + pad + rnd() * Math.max(1, x1 - x0 - pad * 2);
      const y = y0 + pad + rnd() * Math.max(1, y1 - y0 - pad * 2);
      let inside = true;
      try {
        inside = pathEls[m.district]?.isPointInFill(new DOMPoint(x, y)) ?? true;
      } catch {
        inside = true;
      }
      if (inside) {
        best = { x, y };
        break;
      }
    }
    if (!best) best = { x: info.cx + (rnd() - 0.5) * 10, y: info.cy + (rnd() - 0.5) * 10 };
    points.push({ x: +best.x.toFixed(1), y: +best.y.toFixed(1), district: m.district, name: m.name, address: m.address, year: m.year });
  }
  testSvg.remove();
  return points;
}

const DISTRICT_LIST = Object.keys(DISTRICTS as Record<string, any>);

function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * Math.max(0, Math.min(1, t))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

const COVERAGE = DISTRICT_LIST.map((d) => {
  const numer = (MARKET_SUMMARY.uniqueByDistrict as Record<string, number>)[d] || 0;
  const den = (DENOMINATORS as Record<string, any>)[d];
  const rate = den ? numer / den.total : null;
  return { district: d, numer, den, rate };
});

export const ch2Map = {
  id: 's09',
  chapter: 'ch2',
  nav: '02',
  title: '十年间，智慧菜场铺到了哪里？',
  html: `
<section class="spread spread--pin" id="s09" data-screen="s09" data-chapter="ch2" data-frame="on" data-steps="2">
  <div class="pin__stage">
    <div class="spread__inner">
      ${head('09', '第二章 · 上海 16 区', '十年间，智慧菜场铺到了哪里？')}
      <div class="mp__grid">
        <div class="mp__canvas" id="mpCanvas">
          <svg class="mp__svg" id="mpSvg" viewBox="0 0 800 660" role="img" aria-label="上海 16 个行政区地图：2022—2026 年菜场点位与各区覆盖率">
            <defs>
              <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="6" height="6" fill="none" />
                <line x1="0" y1="0" x2="0" y2="6" stroke="#293B2D" stroke-width="1.4" opacity=".55" />
              </pattern>
            </defs>
            <g class="mp__districts">
              ${DISTRICT_LIST.map((d) => `<path class="district" data-d="${d}" d="${(DISTRICTS as any)[d].d}"><title>${d}</title></path>`).join('')}
            </g>
            <g class="mp__hatches"></g>
            <g class="mp__pts" id="mpPts"></g>
            <g class="mp__visited" id="mpVisited">
              ${[
                [288, 338],
                [372, 318],
                [315, 382],
                [452, 388],
              ]
                .map(
                  ([x, y], i) =>
                    `<g class="mp__pin" data-mk="${i}" transform="translate(${x},${y})"><circle r="7.5" fill="none" stroke="#B85236" stroke-width="2.4"/><circle r="2.2" fill="#B85236"/><title>${VISITED_MARKETS[i].name}</title></g>`
                )
                .join('')}
            </g>
          </svg>
          <div class="mp__tip" id="mpTip" hidden></div>
          <div class="mp__legend" id="mpLegend"></div>
        </div>
        <div class="mp__side">
          <div class="mp__stepbtn" id="mpStepBtn" role="tablist" aria-label="地图两步">
            <button type="button" data-mstep="0" class="is-on">① 菜场点位</button>
            <button type="button" data-mstep="1">② 区域覆盖率</button>
          </div>
          <div class="mp__big"><strong id="mpBig">287</strong><span id="mpBigLabel">家次入选 · 2022—2026</span></div>
          <div class="mp__scrub" id="mpScrub">
            <label for="mpYear">年份</label>
            <input id="mpYear" type="range" min="2022" max="2026" step="1" value="2026" />
            <output id="mpYearOut">2026</output>
          </div>
          <p class="lede" id="mpLede">先出现菜场点位：呈现智慧菜场在上海的空间分布。</p>
          <p class="mp__total" id="mpTotal">全市 800+ 家菜场 · 500+ 具备改造条件 · 计划 2027 年基本完成</p>
          <p class="note" id="mpNote">1 点 = 1 家入选菜场（区内位置为示意）</p>
          <p class="mp__visit-legend" id="mpVisitLegend"><i aria-hidden="true"></i>红圈 = 走访菜场：${VISITED_MARKETS.map((m) => m.short).join('、')}</p>
        </div>
      </div>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    const section = $('#s09', root) as HTMLElement;
    const svg = $('#mpSvg', section) as unknown as SVGSVGElement;
    const ptsG = $('#mpPts', section) as unknown as SVGGElement;
    const hatches = svg.querySelector('.mp__hatches') as SVGGElement;
    const canvas = $('#mpCanvas', section) as HTMLElement;
    const tip = $('#mpTip', section) as HTMLElement;
    const legend = $('#mpLegend', section) as HTMLElement;
    const big = $('#mpBig', section) as HTMLElement;
    const bigLabel = $('#mpBigLabel', section) as HTMLElement;
    const scrub = $('#mpScrub', section) as HTMLElement;
    const yearInput = $('#mpYear', section) as HTMLInputElement;
    const yearOut = $('#mpYearOut', section) as HTMLElement;
    const lede = $('#mpLede', section) as HTMLElement;
    const note = $('#mpNote', section) as HTMLElement;
    const stepBtns = $$('#mpStepBtn button', section);
    const districts = $$('.district', svg);
    const visited = $('#mpVisited', svg) as unknown as SVGGElement;

    const points = buildPoints();
    const NS = 'http://www.w3.org/2000/svg';
    for (const p of points) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', String(p.x));
      c.setAttribute('cy', String(p.y));
      c.setAttribute('r', '3');
      c.setAttribute('fill', '#B85236');
      c.setAttribute('stroke', '#F4EEDD');
      c.setAttribute('stroke-width', '0.8');
      c.dataset.year = String(p.year);
      const t = document.createElementNS(NS, 'title');
      t.textContent = `${p.name} · ${p.address}（${p.year} 年入选）`;
      c.appendChild(t);
      ptsG.appendChild(c);
    }
    // 覆盖率叠层（斜纹：分母为 2014 年名录）
    for (const c of COVERAGE) {
      if (!c.den) continue;
      const p = districts.find((d) => d.dataset.d === c.district);
      if (!p) continue;
      const o = document.createElementNS(NS, 'path');
      o.setAttribute('d', p.getAttribute('d')!);
      o.setAttribute('fill', c.den.fresh ? 'none' : 'url(#hatch)');
      o.dataset.hatch = c.district;
      o.style.opacity = '0';
      o.style.pointerEvents = 'none';
      hatches.appendChild(o);
    }

    let mode = 0;
    let year = 2026;
    const cumulative: Record<number, number> = {};
    let acc = 0;
    for (const y of MARKET_SUMMARY.years as number[]) {
      acc += (MARKET_SUMMARY.byYear as Record<string, number>)[String(y)] || 0;
      cumulative[y] = acc;
    }

    const setMode = (m: number) => {
      mode = m;
      section.dataset.currentStep = String(m);
      stepBtns.forEach((b) => b.classList.toggle('is-on', Number(b.dataset.mstep) === m));
      scrub.style.visibility = m === 0 ? 'visible' : 'hidden';
      visited.style.opacity = m === 0 ? '1' : '0.25';
      if (m === 0) {
        districts.forEach((d) => {
          d.classList.remove('is-cov');
          d.style.fill = '';
        });
        $$('path', hatches).forEach((o) => (o.style.opacity = '0'));
        ptsG.style.opacity = '1';
        legend.innerHTML = `<i style="background:#B85236;border-radius:50%"></i>入选菜场（按最早入选年份显示）`;
        lede.textContent = '先出现菜场点位：呈现智慧菜场在上海的空间分布。';
        big.textContent = String(cumulative[year]);
        bigLabel.textContent = `家次入选 · 2022—${year}（当年 ${(MARKET_SUMMARY.byYear as any)[String(year)]} 家）`;
        note.textContent = '1 点 = 1 家入选菜场（区内位置为示意）';
        updateYear();
      } else {
        ptsG.style.opacity = '0';
        legend.innerHTML = `<div><i style="background:${mix('#DCE0C8', '#586447', 0.15)}"></i><i style="background:${mix('#DCE0C8', '#586447', 0.45)}"></i><i style="background:${mix('#DCE0C8', '#586447', 0.75)}"></i><i style="background:${mix('#DCE0C8', '#586447', 1)}"></i> 覆盖率 低 → 高</div><div style="margin-top:2px"><i style="background:url(#hatch)"></i>斜纹 = 分母为 2014 年底名录</div>`;
        for (const c of COVERAGE) {
          const p = districts.find((d) => d.dataset.d === c.district);
          if (!p) continue;
          const t = c.rate == null ? 0 : (c.rate - 0.12) / 0.55;
          p.classList.add('is-cov');
          p.style.fill = mix('#DCE0C8', '#586447', t);
        }
        $$('path', hatches).forEach((o) => (o.style.opacity = '1'));
        lede.textContent = '再出现区域覆盖率：用不同深浅的绿色表示各区智慧菜场占当地菜场总数的比例。';
        big.textContent = '283';
        bigLabel.textContent = '个去重地址（287 家次）· 覆盖 16 区';
        note.textContent = '悬停各区查看分子 / 分母 / 分母年份';
      }
    };

    const updateYear = () => {
      yearOut.textContent = String(year);
      ptsG.querySelectorAll('circle').forEach((c) => {
        const y = Number((c as SVGCircleElement).dataset.year);
        (c as SVGCircleElement).style.opacity = y <= year ? '1' : '0';
      });
      if (mode === 0) {
        big.textContent = String(cumulative[year]);
        bigLabel.textContent = `家次入选 · 2022—${year}（当年 ${(MARKET_SUMMARY.byYear as any)[String(year)]} 家）`;
      }
    };
    yearInput.addEventListener('input', () => {
      year = Number(yearInput.value);
      updateYear();
    });

    // tooltip（覆盖率模式）
    const showTip = (e: MouseEvent, name: string) => {
      if (mode !== 1) return;
      const c = COVERAGE.find((x) => x.district === name);
      if (!c || !c.den) return;
      const r = canvas.getBoundingClientRect();
      tip.hidden = false;
      tip.textContent = `${name}：${c.numer} / ${c.den.total} = ${(c.rate! * 100).toFixed(1)}%（分母 ${c.den.year} 年）`;
      tip.style.left = `${Math.min(r.width - 120, Math.max(120, e.clientX - r.left))}px`;
      tip.style.top = `${Math.max(40, e.clientY - r.top)}px`;
    };
    districts.forEach((d) => {
      d.addEventListener('mousemove', (e) => showTip(e as MouseEvent, (d as HTMLElement).dataset.d!));
      d.addEventListener('mouseleave', () => (tip.hidden = true));
    });

    const handle = setupPin(section, 2, (i) => setMode(i));
    stepBtns.forEach((b) =>
      b.addEventListener('click', () => {
        const m = Number(b.dataset.mstep);
        if (handle.static) setMode(m);
        else handle.goTo(m);
      })
    );
    setMode(0);
    year = 2026;
    updateYear();

    // 红圈（4 家走访菜场）点击跳到屏 10
    $$('.mp__pin', svg).forEach((pin) => {
      pin.addEventListener('click', () => {
        document.getElementById('s10')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  },
};

/* ---------------- 10 走进 4 家菜场 ---------------- */
const MK_VIEW: Record<string, string> = {
  gaoling: '256 308 78 58',
  guohe: '340 284 58 66',
  wuzhong: '290 350 60 80',
  huamu: '330 265 320 292',
};
const MK_POS: Record<string, [number, number]> = {
  gaoling: [288, 338],
  guohe: [372, 318],
  wuzhong: [315, 382],
  huamu: [452, 388],
};

export const ch2Markets = {
  id: 's10',
  chapter: 'ch2',
  nav: '02',
  title: '从上海全景，走进四家菜场',
  html: `
<section class="spread" id="s10" data-screen="s10" data-chapter="ch2" data-frame="on">
  <div class="spread__inner">
    ${head('10', '第二章 · 4 家实地走访', '从上海全景，走进四家菜场。')}
    <div class="mk__grid">
      <div class="mk__photo" id="mkPhoto">
        ${VISITED_MARKETS.map((m, i) => {
          const contain = m.fit === 'contain';
          const vars = `--fit:${m.fit};--pos:${m.pos};background:${m.mat === 'dark' ? '#0c1620' : 'var(--paper)'};${contain ? '--ix:7%;--iy:6%;--iw:86%;--ih:82%;' : ''}`;
          return `<img src="${m.photo}" alt="${m.alt}" class="${i === 0 ? 'is-on' : ''}" style="${vars}" data-mk="${m.key}" fetchpriority="low" decoding="async" />`;
        }).join('')}
        <div class="mk__photo-cap"><span id="mkCapName">${VISITED_MARKETS[0].name}</span><span id="mkCapMeta">${VISITED_MARKETS[0].district} · ${VISITED_MARKETS[0].address}</span></div>
      </div>
      <div class="mk__right">
        <div class="mk__mini" id="mkMini">
          <svg viewBox="0 0 800 660" preserveAspectRatio="xMidYMid meet" aria-label="当前菜场所在区放大地图">
            ${DISTRICT_LIST.map((d) => `<path class="district" data-d="${d}" d="${(DISTRICTS as any)[d].d}"></path>`).join('')}
            <g id="mkPins"></g>
            <circle id="mkMarker" cx="288" cy="338" r="2.6" fill="#B85236" stroke="#F4EEDD" stroke-width=".9" />
          </svg>
        </div>
        <div class="mk__tabs" id="mkTabs" role="tablist" aria-label="四家走访菜场">
          ${VISITED_MARKETS.map(
            (m, i) => `<button type="button" role="tab" data-mk="${m.key}" class="${i === 0 ? 'is-on' : ''}" aria-selected="${i === 0}">${m.short}</button>`
          ).join('')}
        </div>
        <p class="mk__line" id="mkLine">${VISITED_MARKETS[0].line}</p>
      </div>
    </div>
  </div>
</section>`,
  init(root: ParentNode) {
    const imgs = $$('#mkPhoto img', root) as HTMLImageElement[];
    const tabs = $$('#mkTabs button', root);
    const name = $('#mkCapName', root) as HTMLElement;
    const meta = $('#mkCapMeta', root) as HTMLElement;
    const line = $('#mkLine', root) as HTMLElement;
    const mini = $('#mkMini', root) as HTMLElement;
    const svg = mini.querySelector('svg') as unknown as SVGSVGElement;
    const marker = $('#mkMarker', svg) as unknown as SVGCircleElement;
    const districts = $$('.district', svg);
    // 地图上的 4 个点位（悬停即切换，脚本要求「鼠标悬浮点位显示菜场图片」）
    const NS = 'http://www.w3.org/2000/svg';
    const pinsG = $('#mkPins', svg) as unknown as SVGGElement;
    VISITED_MARKETS.forEach((m, i) => {
      const [x, y] = MK_POS[m.key];
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'mp__pin');
      g.setAttribute('transform', `translate(${x},${y})`);
      g.innerHTML = `<circle r="1.9" fill="#293B2D" stroke="#F4EEDD" stroke-width=".8"/><title>${m.name}</title>`;
      g.addEventListener('mouseenter', () => select(m.key));
      g.addEventListener('click', () => select(m.key));
      pinsG.appendChild(g);
    });
    const select = (key: string) => {
      const m = VISITED_MARKETS.find((x) => x.key === key) || VISITED_MARKETS[0];
      imgs.forEach((img) => img.classList.toggle('is-on', img.dataset.mk === key));
      tabs.forEach((b) => {
        const on = b.dataset.mk === key;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-selected', String(on));
      });
      name.textContent = m.name;
      meta.textContent = `${m.district} · ${m.address}`;
      line.textContent = m.line;
      svg.setAttribute('viewBox', MK_VIEW[key] || '0 0 800 660');
      districts.forEach((d) => d.classList.toggle('is-focus', d.dataset.d === m.district));
      const [x, y] = MK_POS[key];
      marker.setAttribute('cx', String(x));
      marker.setAttribute('cy', String(y));
      marker.style.display = '';
    };
    tabs.forEach((b) => b.addEventListener('click', () => select(b.dataset.mk!)));
    svg.addEventListener('mouseleave', () => {});
    select('gaoling');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => {
        for (const e of es) if (e.isIntersecting) {
          select('gaoling');
          io.disconnect();
        }
      }, { threshold: 0.3 });
      io.observe(root.querySelector('#s10') as Element);
    }
  },
};
