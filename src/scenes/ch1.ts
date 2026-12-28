import { actCover } from './common';
export { ch1Panorama } from './market';
export { ch1Trace } from './market-trace';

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
