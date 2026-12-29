import { actCover } from './common';
import '../styles/observations.css';
import s12 from './observations/s12.html?raw';
import s13 from './observations/s13.html?raw';
import s14 from './observations/s14.html?raw';
import s15 from './observations/s15.html?raw';
import s16 from './observations/s16.html?raw';
/* ---------------- 11 第三章封面 ---------------- */
export const ch3Cover = {
  id: 's11',
  chapter: 'ch3',
  nav: '03',
  title: '智慧菜场存在哪些问题？',
  html: actCover({
    id: 's11',
    no: '03',
    kicker: '第三章',
    title: '智慧菜场存在哪些问题？',
    img: '/assets/img/resp/stall-2000.webp',
    tone: 'act-cover--dim',
    imgPos: '50% 68%',
    credit: '氛围示意 · Unsplash',
    chapter: 'ch3',
  }),
  init() {},
};

function observation(id: string, title: string, content: string) {
  return {
    id, title, chapter: 'ch3', nav: '03',
    html: `<section class="spread observations" id="${id}" data-screen="${id}" data-chapter="ch3" data-frame="on">
      <div class="observation-content">${content}</div>
    </section>`,
    init(root: ParentNode) {
      const section = root.querySelector('#' + id)!;
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('read');
          observer.unobserve(entry.target);
        }
      });
      section.querySelectorAll('.scene > :not(.pair), .pair > *').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
      });
      const tabs = section.querySelectorAll<HTMLButtonElement>('.tabs button');
      tabs.forEach((tab, i) => tab.onclick = () => {
        tabs.forEach(t => t.classList.toggle('active', t === tab));
        section.querySelectorAll<HTMLElement>('.screenwall img').forEach(img => {
          img.style.opacity = !i || img.classList.contains(i === 1 ? 'lit' : 'off') ? '' : '0.08';
        });
      });
      const turn = section.querySelector('#turn');
      const scales = section.querySelectorAll('.scales .side');
      let turned = false;
      turn?.addEventListener('click', () => {
        turned = !turned;
        scales.forEach(el => el.classList.toggle('side', !turned));
        section.querySelector('#turntext')!.textContent = turned ? '转过来后，顾客就能看到读数' : '30% 的屏幕起初朝向一侧';
        turn.textContent = turned ? '还原现场 ↷' : '请摊主转过来 ↶';
      });
    },
  };
}

export const ch3Screen = observation('s12', '电子大屏', s12);
export const ch3Price = observation('s13', '电子价目表', s13);
export const ch3Scale = observation('s14', '电子秤', s14);
export const ch3Receipt = observation('s15', '溯源小票', s15);
export const ch3Supply = observation('s16', '没法用、不想用', s16);
