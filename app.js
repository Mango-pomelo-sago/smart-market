/* ==========================================================================
   上海菜场变「智慧」的第十年 —— 交互层（原生，无依赖）
   单屏分页：进度条、目录高亮、键盘翻屏、揭示、计数、66 点、翻面卡
   ========================================================================== */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqFine = window.matchMedia('(pointer: fine)');
  const reduced = () => mqReduce.matches;

  /* 1. 标题逐字揭示 ------------------------------------------------ */
  function splitLines() {
    let index = 0;
    const splitNode = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          for (const ch of Array.from(child.textContent)) {
            if (/\s/.test(ch)) { frag.appendChild(document.createTextNode(' ')); continue; }
            const outer = document.createElement('span');
            outer.className = 'char';
            outer.style.setProperty('--i', index++);
            const inner = document.createElement('i');
            inner.textContent = ch;
            outer.appendChild(inner);
            frag.appendChild(outer);
          }
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          splitNode(child);
        }
      });
    };
    $$('[data-split-lines]').forEach((box) => {
      index = 0;
      $$('.line', box).forEach((line) => splitNode(line));
    });
  }

  /* 2. 66 个点（一个点 = 一条评价） -------------------------------- */
  function initDots() {
    const box = $('#reviewDots');
    if (!box) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 66; i++) {
      const dot = document.createElement('i');
      dot.style.setProperty('--n', i);
      frag.appendChild(dot);
    }
    box.appendChild(frag);
  }

  /* 3. 揭示 -------------------------------------------------------- */
  function initReveal() {
    $$('.flip-grid, .status-grid, .boards').forEach((group) => {
      $$('[data-reveal]', group).forEach((el, i) => el.style.setProperty('--delay', `${i * 70}ms`));
    });
    const items = $$('[data-reveal]');
    if (reduced() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    items.forEach((el) => io.observe(el));
  }

  /* 4. 数字计数 ---------------------------------------------------- */
  function animateCount(el) {
    if (el.dataset.done === '1') return;
    el.dataset.done = '1';
    const target = parseInt(el.dataset.count, 10);
    if (!Number.isFinite(target)) return;
    if (reduced()) { el.textContent = String(target); return; }
    const duration = 850;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = String(target);
    };
    requestAnimationFrame(tick);
  }

  function initCounters() {
    const all = $$('[data-count]');
    if (!all.length) return;
    if (reduced() || !('IntersectionObserver' in window)) {
      all.forEach((el) => { el.textContent = el.dataset.count; el.dataset.done = '1'; });
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    all.forEach((el) => io.observe(el));
  }

  /* 5. 分页：进度条 + 目录高亮 + 当前屏 ----------------------------- */
  function initDeck() {
    const slides = $$('.slide');
    const bar = $('#progressBar');
    const links = $$('.rail a');
    if (!slides.length) return;

    const setCurrent = (index) => {
      slides.forEach((s, i) => s.classList.toggle('is-current', i === index));
      if (bar) bar.style.transform = `scaleX(${(index + 1) / slides.length})`;
      const chapter = slides[index].dataset.chapter;
      links.forEach((a) => a.classList.toggle('is-active', a.dataset.chapter === chapter));
    };
    setCurrent(0);

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const i = slides.indexOf(entry.target);
            if (i >= 0) setCurrent(i);
          }
        });
      }, { threshold: 0.55 });
      slides.forEach((s) => io.observe(s));
    }

    // 键盘翻屏（交互控件内不拦截）
    document.addEventListener('keydown', (e) => {
      const t = e.target;
      if (t && (t.closest('button, a, input, textarea, select') || t.isContentEditable)) return;
      const current = slides.findIndex((s) => s.classList.contains('is-current'));
      let next = null;
      if (e.key === 'PageDown' || e.key === 'ArrowDown') next = Math.min(slides.length - 1, current + 1);
      else if (e.key === 'PageUp' || e.key === 'ArrowUp') next = Math.max(0, current - 1);
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = slides.length - 1;
      if (next === null || next === current) return;
      e.preventDefault();
      slides[next].scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    });
  }

  /* 6. 封面：木刻插画随指针轻微移动 -------------------------------- */
  function initCover() {
    const cover = $('#s-cover');
    const art = $('.cover__art');
    if (!cover || !art) return;
    cover.addEventListener('pointermove', (e) => {
      if (reduced() || !mqFine.matches) return;
      const r = cover.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - .5) * 10;
      const y = ((e.clientY - r.top) / r.height - .5) * 8;
      art.style.setProperty('--art-x', `${x.toFixed(1)}px`);
      art.style.setProperty('--art-y', `${y.toFixed(1)}px`);
    });
    cover.addEventListener('pointerleave', () => {
      art.style.setProperty('--art-x', '0px');
      art.style.setProperty('--art-y', '0px');
    });
  }

  /* 7. 翻面卡 ------------------------------------------------------ */
  function initFlips() {
    $$('.flip').forEach((card) => {
      card.addEventListener('click', () => {
        card.setAttribute('aria-pressed', String(card.getAttribute('aria-pressed') !== 'true'));
      });
    });
  }

  function boot() {
    splitLines();
    initDots();
    initReveal();
    initCounters();
    initDeck();
    initCover();
    initFlips();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
