import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import { scrollToY } from './scroll';

gsap.registerPlugin(ScrollTrigger);

export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** 静态（纵向长卷）判定：窄屏、矮笔电窗口、减少动效 */
export const STATIC_MQ = '(max-width: 1023px), (max-width: 1200px) and (max-height: 680px), (prefers-reduced-motion: reduce)';
export const isNarrow = () => window.matchMedia(STATIC_MQ).matches;

export interface PinHandle {
  static: boolean;
  goTo: (i: number) => void;
  destroy: () => void;
}

/** 固定场景：sticky 舞台 + 滚动进度驱动；窗口变化时自动在「固定分步」与「纵向静态」间切换 */
export function setupPin(section: HTMLElement, steps: number, onChange: (i: number) => void): PinHandle {
  const stepEls = Array.from(section.querySelectorAll<HTMLElement>('[data-step]'));
  const per = 85; // 每步对应的额外滚动高度（vh）
  const mql = window.matchMedia(STATIC_MQ);
  let staticMode = mql.matches;
  let cur = -1;
  let st: ScrollTrigger | null = null;
  let raf = 0;

  const showStep = (i: number, force = false) => {
    i = Math.max(0, Math.min(steps - 1, i));
    if (!force && i === cur) return;
    cur = i;
    stepEls.forEach((el, idx) => el.classList.toggle('is-active', idx === i));
    onChange(i);
  };

  const applyStatic = (on: boolean) => {
    section.classList.toggle('is-static', on);
    if (on) {
      if (st) {
        st.kill();
        st = null;
      }
      section.style.removeProperty('--flow');
      stepEls.forEach((el) => el.classList.add('is-active'));
      cur = 0;
      onChange(0);
    } else {
      section.style.setProperty('--flow', `${(steps - 1) * per}vh`);
      if (!st) {
        st = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            showStep(p >= 0.999 ? steps - 1 : Math.floor(p * steps));
          },
          onEnter: () => showStep(0),
          onEnterBack: () => showStep(steps - 1),
        });
      }
      showStep(0, true);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  };

  const syncMode = () => {
    const on = mql.matches;
    if (on === staticMode && cur >= 0) return;
    staticMode = on;
    applyStatic(on);
  };

  applyStatic(staticMode);
  const onChangeMq = () => syncMode();
  if (mql.addEventListener) mql.addEventListener('change', onChangeMq);
  else (mql as any).addListener(onChangeMq);

  const onResize = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      syncMode();
      ScrollTrigger.refresh();
    });
  };
  window.addEventListener('resize', onResize);

  return {
    get static() {
      return staticMode;
    },
    goTo(i: number) {
      if (staticMode) {
        stepEls[i]?.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'center' });
        return;
      }
      const range = section.offsetHeight - window.innerHeight;
      const y = section.offsetTop + Math.max(0, range) * ((i + 0.35) / steps);
      scrollToY(y);
    },
    destroy() {
      if (st) st.kill();
      if (mql.removeEventListener) mql.removeEventListener('change', onChangeMq);
      else (mql as any).removeListener(onChangeMq);
      window.removeEventListener('resize', onResize);
    },
  };
}
