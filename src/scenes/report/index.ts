import { installCounter } from './counter.js';
import watercolor from './watercolor.css?raw';
import pages from './pages.html?raw';
import layout from './layout.css?raw';
import { initReport } from './interactions.js';
import { scrollToY } from '../../lib/scroll';

let report: ShadowRoot;
export function reportTarget(selector: string) {
  return /^#s(1[1-9]|20)$/.test(selector) ? report?.querySelector<HTMLElement>(selector) : null;
}

const titles = ['智慧菜场存在哪些问题？','电子大屏','电子价目表','电子秤','溯源小票','走访小结',
  '消费者真正需要什么？','线下访谈与资料收集','线上数据分析','回到摊前'];

function mount() {
  report = document.getElementById('market-report')!.attachShadow({mode:'open'});
  report.innerHTML = `<style>:host{display:block;isolation:isolate} .paper{letter-spacing:normal;text-align:start}${layout}
${watercolor}</style><div class="paper">${pages}</div>`;
  initReport(report);
  installCounter(report);
  report.querySelector('.end')!.id = 's20';
  reportScenes.forEach(({id,chapter}) => {
    const target = reportTarget('#' + id)!;
    target.dataset.chapter = chapter;
    target.dataset.frame = 'on';
  });
  report.addEventListener('click', event => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const target = reportTarget(link.hash);
    if (!target) return;
    event.preventDefault();
    history.replaceState(null, '', link.hash);
    scrollToY(target.getBoundingClientRect().top + window.scrollY - 68);
  });
}

export const reportScenes = titles.map((title,i) => ({
  id:'s' + (11+i), chapter:i<6?'ch3':'ch4', title,
  html:i===0?'<div id="market-report"></div>':'',
  init:i===0?mount:undefined,
}));
