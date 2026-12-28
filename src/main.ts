/// <reference types="vite/client" />
import './styles/main.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { assistMarketScroll } from './lib/market-scroll';
import { coverScene } from './scenes/cover';
import { incidentScene, compareScene } from './scenes/intro';
import { ch1Cover, ch1Panorama, ch1Trace } from './scenes/ch1';
import { ch2Cover, ch2Timeline, ch2Map, ch2Markets } from './scenes/ch2';
import { ch3Cover, ch3Screen, ch3Price, ch3Scale, ch3Receipt, ch3Supply } from './scenes/ch3';
import { ch4Cover, ch4Interviews, ch4Reviews, ch4Danmaku } from './scenes/ch4';
import { endingQuiz, endingAdvice, endingSources } from './scenes/ending';
import { NOTES } from './data/notes';
import { initModal, openModal } from './lib/modal';
import { artSlotsManifest, hydrateArtSlots } from './lib/art';
import { $, $$ } from './lib/dom';
import { prefersReduced } from './lib/pin';
import { setScroller, scrollToY } from './lib/scroll';

gsap.registerPlugin(ScrollTrigger);

const SCENES: any[] = [
  coverScene,
  incidentScene,
  compareScene,
  ch1Cover,
  ch1Panorama,
  ch1Trace,
  ch2Cover,
  ch2Timeline,
  ch2Map,
  ch2Markets,
  ch3Cover,
  ch3Screen,
  ch3Price,
  ch3Scale,
  ch3Receipt,
  ch3Supply,
  ch4Cover,
  ch4Interviews,
  ch4Reviews,
  ch4Danmaku,
  endingQuiz,
  endingAdvice,
  endingSources,
];

const CHAPTERS = [
  { key: 'cover', label: '封面', no: '00' },
  { key: 'intro', label: '序', no: '01' },
  { key: 'ch1', label: '01 数据', no: '02' },
  { key: 'ch2', label: '02 版图', no: '03' },
  { key: 'ch3', label: '03 实效', no: '04' },
  { key: 'ch4', label: '04 消费者', no: '05' },
  { key: 'ending', label: '尾声', no: '06' },
];

function boot() {
  const app = $('#app') as HTMLElement;
  app.innerHTML = SCENES.map((s) => s.html).join('\n');

  // 先挂好所有场景交互
  for (const s of SCENES) {
    try {
      s.init?.(document);
    } catch (err) {
      console.error('[scene init]', s.id, err);
    }
  }
  hydrateArtSlots(document);
  initModal();

  /* ---------- 平滑滚动 + ScrollTrigger ---------- */
  const reduce = prefersReduced();
  let lenis: Lenis | null = null;
  let navigating = false;
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.28, smoothWheel: true, wheelMultiplier: 2.15, touchMultiplier: 1.4 });
    lenis.on('scroll', ScrollTrigger.update);
    assistMarketScroll(lenis, () => navigating);
    const voices = document.querySelector<HTMLElement>('.neighbors')!;
    const paper = document.querySelector<HTMLElement>('.neighbor-end')!;
    // Sticky voices no longer report their original top. Measure the following page.
    let previous = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const limit = Math.round(y + paper.getBoundingClientRect().top - window.innerHeight);
      if (!navigating && previous <= limit && y > limit &&
          !voices.classList.contains('finished') && !document.body.classList.contains('market-editing')) {
        voices.classList.add('playing');
        lenis!.scrollTo(limit, {immediate:true, force:true});
        previous = limit;
        return;
      }
      previous = y;
    }, {capture:true, passive:true});
    window.addEventListener('wheel', event => {
      if (event.deltaY <= 0 || event.ctrlKey || navigating || voices.classList.contains('finished') ||
          document.body.classList.contains('market-editing')) return;
      if (Math.abs(paper.getBoundingClientRect().top - window.innerHeight) < 1) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, {capture:true, passive:false});
    lenis.on('virtual-scroll', () => { navigating = false; });
    gsap.ticker.add((time) => lenis!.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  setScroller(lenis ? (y: number) => {
    navigating = true;
    lenis!.scrollTo(y, { duration: .9, onComplete: () => { navigating = false; } });
  } : null);
  const scrollToSel = (sel: string) => {
    const el = (typeof sel === 'string' ? document.querySelector(sel) : sel) as HTMLElement | null;
    if (!el) return;
    scrollToY(el.getBoundingClientRect().top + window.scrollY, reduce);
  };
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a[href^="#"], [data-goto]') as HTMLElement | null;
    if (!a) return;
    const sel = a.dataset.goto || a.getAttribute('href');
    if (!sel || sel === '#') return;
    if (document.querySelector(sel)) {
      e.preventDefault();
      scrollToSel(sel);
      const panel = $('#chapbarPanel') as HTMLElement | null;
      if (panel) panel.hidden = true;
    }
  });

  /* ---------- 当前屏 / 章节导航 / 画框 ---------- */
  const sections = $$<HTMLElement>('section[data-screen]');
  const railLinks = $$<HTMLAnchorElement>('#rail a');
  const chapLabel = $('#chapbarLabel') as HTMLElement;
  const chapNo = $('#chapbarNo') as HTMLElement;
  const chapbarBtn = $('#chapbarBtn') as HTMLButtonElement;
  const chapbarPanel = $('#chapbarPanel') as HTMLElement;
  let currentId = 's01';

  const notesById = NOTES;
  const setCurrent = (sec: HTMLElement) => {
    currentId = sec.id;
    document.body.classList.toggle('is-framed', sec.dataset.frame === 'on');
    const ch = sec.dataset.chapter || 'cover';
    railLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.chapter === ch));
    const c = CHAPTERS.find((x) => x.key === ch);
    if (c) {
      chapLabel.textContent = c.label;
      chapNo.textContent = c.no;
    }
  };
  const io = new IntersectionObserver(
    (entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (vis[0]) setCurrent(vis[0].target as HTMLElement);
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );
  sections.forEach((s) => io.observe(s));

  // 顶部紧凑章节条
  chapbarPanel.innerHTML = CHAPTERS.map((c) => {
    const list = SCENES.filter((s) => s.chapter === c.key);
    return `<div class="chapgroup"><b style="font-size:12px">${c.label}</b><ul>${list
      .map((s) => `<li><button type="button" data-go="${s.id}">${s.title.length > 16 ? s.title.slice(0, 16) + '…' : s.title}</button></li>`)
      .join('')}</ul></div>`;
  }).join('');
  chapbarBtn.addEventListener('click', () => {
    const open = chapbarPanel.hidden;
    chapbarPanel.hidden = !open;
    chapbarBtn.setAttribute('aria-expanded', String(open));
  });
  chapbarPanel.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button[data-go]') as HTMLElement | null;
    if (b) {
      scrollToSel('#' + b.dataset.go);
      chapbarPanel.hidden = true;
      chapbarBtn.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('click', (e) => {
    if (!chapbarPanel.hidden && !(e.target as HTMLElement).closest('#chapbar')) {
      chapbarPanel.hidden = true;
      chapbarBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- 进度条 ---------- */
  const bar = $('#progressBar') as HTMLElement;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- i 数据说明 ---------- */
  const noteBtn = $('#noteBtn') as HTMLButtonElement;
  const openCurrentNote = () => {
    const n = notesById[currentId] || notesById.s23;
    openModal(n.title, n.html);
  };
  noteBtn.addEventListener('click', openCurrentNote);

  /* ---------- 环境音 ---------- */
  const audio = $('#ambience') as HTMLAudioElement;
  const soundBtn = $('#soundToggle') as HTMLButtonElement;
  soundBtn.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        audio.volume = 0.5;
        await audio.play();
        soundBtn.setAttribute('aria-pressed', 'true');
        soundBtn.setAttribute('aria-label', '关闭环境音');
        soundBtn.title = '关闭环境音';
      } catch {
        soundBtn.setAttribute('aria-pressed', 'false');
      }
    } else {
      audio.pause();
      soundBtn.setAttribute('aria-pressed', 'false');
      soundBtn.setAttribute('aria-label', '开启环境音');
      soundBtn.title = '环境音';
    }
  });

  /* ---------- 开发辅助 ---------- */
  const params = new URLSearchParams(location.search);
  if (params.has('slots')) {
    const rows = artSlotsManifest
      .map(([id, where, what, size]) => `<tr><td><code>${id}</code></td><td>${where}</td><td>${what}</td><td>${size}</td></tr>`)
      .join('');
    openModal(
      '插图槽位清单',
      `<p class="modal__meta">把成图放到 public/assets/img/art/&lt;槽位ID&gt;.webp（或 .png）后自动替换；当前 ?slots=1 仅用于占位检查。</p>
       <table><thead><tr><th>槽位 ID</th><th>位置</th><th>内容</th><th>比例 / 尺寸</th></tr></thead><tbody>${rows}</tbody></table>`
    );
  }
  if (params.get('edit') === 'hotspots' && import.meta.env.DEV) {
    const hot = $$<HTMLElement>('#s05 .pn__hot');
    const out = document.createElement('pre');
    out.style.cssText = 'position:fixed;left:10px;bottom:10px;z-index:400;background:#293B2D;color:#F4EEDD;padding:8px 10px;font-size:11px;max-width:44vw;white-space:pre-wrap';
    document.body.appendChild(out);
    const dump = () => {
      const data = hot.map((h) => ({ step: Number(h.dataset.hot), label: h.textContent, x: Math.round(parseFloat(h.style.left)), y: Math.round(parseFloat(h.style.top)) }));
      out.textContent = '拖动热点调整位置；坐标：\n' + JSON.stringify(data);
      console.log(JSON.stringify(data));
    };
    hot.forEach((h) => {
      h.style.cursor = 'move';
      h.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const box = (h.closest('.pn__stage-frame') as HTMLElement).getBoundingClientRect();
        const move = (ev: PointerEvent) => {
          h.style.left = `${Math.max(0, Math.min(100, ((ev.clientX - box.left) / box.width) * 100)).toFixed(0)}%`;
          h.style.top = `${Math.max(0, Math.min(100, ((ev.clientY - box.top) / box.height) * 100)).toFixed(0)}%`;
          dump();
        };
        const up = () => {
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', up);
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
      });
    });
    dump();
  }

  /* ---------- 首屏定位与刷新 ---------- */
  if (location.hash) {
    window.setTimeout(() => scrollToSel(location.hash), 120);
  }
  // 字体、图片、内容高度变化后刷新固定场景位置
  const refresh = () => ScrollTrigger.refresh();
  let refreshTimer = 0;
  const refreshSoon = () => {
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(refresh, 160);
  };
  window.addEventListener('load', refreshSoon);
  if (document.fonts?.ready) document.fonts.ready.then(refreshSoon);
  window.setTimeout(refresh, 600);
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(refreshSoon);
    ro.observe(app);
  }
}

boot();

if (import.meta.env.DEV) void import('./editor');
