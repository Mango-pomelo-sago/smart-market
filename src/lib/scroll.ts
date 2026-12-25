// 统一滚动入口：优先交给 Lenis，减少动效 / 无 Lenis 时用原生滚动
let scroller: ((y: number) => void) | null = null;

export function setScroller(fn: ((y: number) => void) | null) {
  scroller = fn;
}

export function prefersReduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToY(y: number, immediate = false) {
  const top = Math.max(0, Math.round(y));
  if (immediate || prefersReduced()) {
    window.scrollTo(0, top);
    return;
  }
  if (scroller) scroller(top);
  else window.scrollTo({ top, behavior: 'smooth' });
}

export function scrollToEl(el: Element, offset = 0, immediate = false) {
  const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY + offset;
  scrollToY(top, immediate);
}
