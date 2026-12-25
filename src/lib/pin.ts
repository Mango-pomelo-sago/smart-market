import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';

gsap.registerPlugin(ScrollTrigger);

export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isNarrow = () => window.innerWidth < 900;

export interface PinHandle {
  static: boolean;
  goTo: (i: number) => void;
  destroy: () => void;
}

/** 固定场景：沿用旧站「sticky 舞台 + 滚动进度驱动」；移动端与减少动效直接改为纵向静态步 */
export function setupPin(section: HTMLElement, steps: number, onChange: (i: number) => void): PinHandle {
  const stepEls = Array.from(section.querySelectorAll<HTMLElement>('[data-step]'));
  const staticMode = prefersReduced() || isNarrow();
  if (staticMode) {
    section.classList.add('is-static');
    stepEls.forEach((el) => el.classList.add('is-active'));
    onChange(0);
    return {
      static: true,
      goTo(i: number) {
        stepEls[i]?.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'center' });
      },
      destroy() {},
    };
  }
  const per = 85; // 每步对应的额外滚动高度（vh）
  section.style.setProperty('--flow', `${(steps - 1) * per}vh`);
  let cur = -1;
  const set = (i: number) => {
    i = Math.max(0, Math.min(steps - 1, i));
    if (i === cur) return;
    cur = i;
    stepEls.forEach((el, idx) => el.classList.toggle('is-active', idx === i));
    onChange(i);
  };
  const st = ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const p = self.progress;
      set(p >= 0.999 ? steps - 1 : Math.floor(p * steps));
    },
    onEnter: () => set(0),
    onEnterBack: () => set(steps - 1),
  });
  set(0);
  return {
    static: false,
    goTo(i: number) {
      const top = section.offsetTop;
      const range = section.offsetHeight - window.innerHeight;
      const y = top + range * ((i + 0.35) / steps);
      window.scrollTo({ top: y, behavior: prefersReduced() ? 'auto' : 'smooth' });
    },
    destroy() {
      st.kill();
    },
  };
}
