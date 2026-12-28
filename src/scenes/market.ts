import { $, $$ } from '../lib/dom';
import { scrollToY } from '../lib/scroll';
import { deviceView, initDevice, sample } from './market-devices';
import '../styles/market.css';
import { installTour, invitation } from './market-tour';

// Coordinates are measured on the original cutaway, not the browser viewport.
const devices = [
  { label:'进货登记', phase:0, x:253, y:117, zone:[172,152,343,271] },
  { label:'食品快检', phase:0, x:492, y:132, zone:[349,171,528,311] },
  { label:'智慧电子秤', phase:0, x:414, y:636, zone:[366,430,523,597] },
  { label:'智慧管理平台', phase:1, x:982, y:552, zone:[805,248,1199,499] },
  { label:'数字大屏', phase:2, x:1576, y:64, zone:[1394,78,1800,265] },
  { label:'电子价目表', phase:2, x:1642, y:451, zone:[1382,311,1880,399] },
];
const phases = [
  { title:'采集与录入', lead:'一批菜，两份记录，一笔交易', text:'进货时登记来源，快检后上传结果。商品上秤成交，重量和价格也有了记录。', action:'查看汇总' },
  { title:'汇总与分析', lead:'把一笔笔交易汇成市场行情', text:'管理平台按商品和批次关联进货、检测与交易记录，统计销量，分析价格变化。', action:'查看公示' },
  { title:'展示与查询', lead:'同一份数据，两种看法', text:'入口大屏展示全场行情，摊位价目表同步单价。买完菜，还有一张小票能回答“从哪儿来”。', action:'打印溯源小票' },
];

const routes = [
  'M270 242 V277 Q270 289 284 289 H626 Q655 289 674 308 L759 393 Q772 406 796 406 H899',
  'M409 245 V263 Q409 272 420 272 H656 Q682 272 700 291 L761 351 Q775 365 798 365 H899',
  'M489 520 H610 Q633 520 651 502 L692 458 Q710 440 735 440 H885 Q913 440 927 409',
  'M1058 333 H1249 Q1275 333 1291 306 L1341 205 Q1355 176 1397 176',
  'M1058 382 H1245 Q1264 382 1282 371 L1290 366 Q1307 357 1332 357 H1388',
];
const links = [0,1,2,4,5];
const svg = routes.map((d,i)=>`<g class="market-wire" data-link="${links[i]}">
  <path d="${d}" class="wire-edge"/><path d="${d}" class="wire-lit"/><path d="${d}" class="wire-pulse"/>
</g>`).join('');

const format = (n:number)=>String(n+1).padStart(2,'0');

export const ch1Panorama = {
  id:'s05', chapter:'ch1', nav:'01', title:'一座菜场里，数据怎样流动？',
  html:`
  <section id="s05" class="spread market-map" data-screen="s05" data-chapter="ch1" data-frame="on">
    ${invitation}
    <div class="market-stage">
      <div class="market-inner">
        <header class="market-heading">
          <div><div class="market-kicker"></div>
          <h2>智慧菜场全景</h2></div>
          <div class="market-steps" aria-label="数据流动的三个环节">
            ${phases.map(({title},i)=>`<button data-phase="${i}"><b>${format(i)}</b>${title}</button>`).join('<span>→</span>')}
          </div>
        </header>
        <div class="pn__stage-frame market-model">
          <img class="market-building" src="/assets/img/art/market-cutaway.png" decoding="async" alt="菜场剖面示意。左侧进货、快检和称重设备向中央平台传输数据，右侧大屏和价目表接收信息。">
          <svg class="market-wires" aria-hidden="true" viewBox="0 0 1962 801">${svg}</svg>
          ${devices.map(({label,x,y,zone:[x1,y1,x2,y2]},i)=>`
            <button class="pn__hot market-hot" data-hot="${i}" aria-haspopup="dialog" style="left:${x/19.62}%;top:${y/8.01}%">${label}</button>
            <button class="market-hit" data-open="${i}" tabindex="-1" aria-hidden="true" style="left:${x1/19.62}%;top:${y1/8.01}%;width:${(x2-x1)/19.62}%;height:${(y2-y1)/8.01}%"></button>`).join('')}
        </div>
        <div class="market-key"><span>采集数据</span><span>公示数据</span><small>点击设备或 ＋ 查看详情</small><button data-tour>↻　重看数据流</button></div>
        <footer class="market-caption">
          <div aria-live="polite"></div>
          <button class="market-action" data-forward></button>
        </footer>
      </div>
    </div>
    <dialog class="market-dialog" aria-labelledby="device-title" data-lenis-prevent>
      <article>
        <header><span class="market-kicker"></span><button data-close aria-label="关闭并回到全景">×</button></header>
        <div class="market-body"></div>
        <footer><button data-close>←　回到全景</button><button class="market-action" data-next></button></footer>
      </article>
    </dialog>
  </section>`,
  init(root:ParentNode) {
    const section = $('#s05',root);
    const model = $('.market-model',section);
    const dialog = $<HTMLDialogElement>('dialog',section);
    const buttons = $$<HTMLButtonElement>('.market-hot',model);
    const wires = $$('.market-wire',model);
    const tabs = $$<HTMLButtonElement>('[data-phase]',section);
    const forward = $('[data-forward]',section);
    let active = -1;
    let selected = -1;
    let cleanup = () => {};
    const top = () => section.getBoundingClientRect().top + window.scrollY;
    function light(device = -1) {
      buttons.forEach((btn,i)=>btn.classList.toggle('lit', device < 0 ? devices[i].phase === active : i===device));
      wires.forEach((wire,i)=>{
        const on = device < 0 ? active===1 || devices[links[i]].phase === active : device===3 || links[i]===device || (device<2 && i<2);
        wire.classList.toggle('lit',on);
      });
    }
    function show(i:number) {
      if (active===i) return;
      active=i;
      tabs.forEach((tab,j)=>tab.setAttribute('aria-pressed',String(i===j)));
      const {lead,text,action}=phases[i];
      $('.market-caption div',section).innerHTML=i===0 ? '<h3></h3><p></p>' : `<h3>${lead}</h3><p>${text}</p>`;
      forward.textContent=action+'　→';
      light();
    }
    const endTour = installTour(section,show);
    function go(i:number) {
      if(i<3) show(i);
      else scrollToY(top()+section.offsetHeight);
    }
    show(0);
    tabs.forEach((tab,i)=>tab.onclick=()=>go(i));
    forward.onclick=()=>go(active+1);
    new IntersectionObserver(([e])=>model.classList.toggle('in-view',e.isIntersecting)).observe(model);

    function open(i:number) {
      endTour();
      cleanup();
      selected=i;
      show(devices[i].phase);
      light(i);
      const phase=devices[i].phase;
      const container=$('.market-body',dialog);
      container.innerHTML=deviceView(i);
      $('.market-kicker',dialog).textContent=`${format(phase)}　${phases[phase].title}　 /　 高陵万有集市`;
      $('[data-next]',dialog).textContent=(devices[i+1]?.label || '打印溯源小票')+'　→';
      if(!dialog.open) {
        scrollToY(window.scrollY,true);
        dialog.showModal();
      }
      container.scrollTop=0;
      cleanup=initDevice(container,i);
      $('header button',dialog).focus({preventScroll:true});
    }
    [...buttons,...$$('.market-hit',model)].forEach(btn=>{
      const i=Number(btn.dataset.hot ?? btn.dataset.open);
      btn.addEventListener('click',()=>open(i));
      btn.addEventListener('pointerenter',()=>light(i));
      btn.addEventListener('pointerleave',()=>{ if(!dialog.open)light(); });
      btn.addEventListener('focus',()=>light(i));
      btn.addEventListener('blur',()=>{ if(!dialog.open)light(); });
    });
    $$('[data-close]',dialog).forEach(b=>b.onclick=()=>dialog.close());
    dialog.onclick=e=>{ if(e.target===dialog)dialog.close(); };
    dialog.onclose=()=>{
      cleanup();
      light();
      if (selected<=1 || selected===2 && sample.traded) {
        const list=selected<=1 ? wires.slice(0,2) : [wires[2]];
        list.forEach(w=>w.classList.add('received'));
        setTimeout(()=>list.forEach(w=>w.classList.remove('received')),2200);
      }
    };
    $('[data-next]',dialog).onclick=()=>{
      if(selected<devices.length-1) open(selected+1);
      else {dialog.close(); go(3);}
    };
  }
};
