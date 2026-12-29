import style from './counter.css?raw';
import { SCALE_ORIENTATION as sample } from '../../data/observations';

export function installCounter(root) {
  const sheet = document.createElement('style');
  sheet.textContent = style;
  root.append(sheet);
  const main = root.querySelector('#s14');
  const old = main.firstElementChild;
  const unit = document.createElement('div');
  unit.className = 'counter-story';
  unit.innerHTML = `
    <div class="counter-art" aria-label="旋转电子秤，体验不同朝向">
      <div class="counter-wood"></div>
      <div class="counter-shadow"></div>
      <div class="counter-model" tabindex="0" role="slider" aria-label="电子秤转向，左右拖动或按方向键" aria-valuemin="-180" aria-valuemax="180" aria-valuenow="-50">
        <img src="/assets/observations/2.webp" alt="电子秤">
      </div>
      <svg class="counter-tags" viewBox="0 0 1280 1192" aria-hidden="true" hidden>
        <path d="" fill="none" stroke="#24483f" stroke-width="2.5"/>
        <circle r="13" fill="#f5ad46" stroke="#fff9e6" stroke-width="6"/>
        <g><rect width="232" height="66" rx="8" fill="#183d35"/>
        <text x="116" y="44" text-anchor="middle" font-size="30" fill="#ffe2a0"></text></g>
      </svg>
      <div class="counter-dial"><span>↔　左右拖动，转一转秤</span><button type="button" data-angle="-50">↺ 复位</button></div>
    </div>
    <div class="counter-copy">
      <div class="counter-kicker">14　／　电子秤　 ·　 摊前观察</div>
      <h2>秤在用，<br>读数看得见吗？</h2>
      <p>在一家菜场，我们数了 ${sample.total} 台电子秤。<br>其中 <b>${sample.side} 台</b> 夹在两个摊位之间，屏幕朝向一侧。</p>
      <div class="counter-tally" role="img" aria-label="${sample.side} 台侧放，${sample.toward} 台朝向顾客">
        ${Array.from({length:sample.total},(_,i)=>`<i style="--i:${i%20}" class="${i<sample.side?'edge':''}"></i>`).join('')}
      </div>
      <div class="counter-key"><span>侧放　<b>${sample.sideRate}%</b></span><span>朝向顾客　<b>${100-sample.sideRate}%</b></span></div>
      <div class="counter-choices"><button data-angle="-96">侧放</button><button data-angle="0">转向顾客</button><button data-angle="180">摊主视角</button></div>
      <div class="counter-caption" aria-live="polite"></div>
      <small>单店走访记录　·　秤面商品、重量及金额为演示值</small>
    </div>`;
  const details=document.createElement('details');
  details.className='counter-records';
  details.innerHTML='<summary>查看四家菜场配备情况与单店逐台记录</summary>';
  main.prepend(unit,details);
  details.append(old);
  // Preserve the old chart and its controls without replaying the introductory copy.
  old.querySelectorAll(':scope > .tag,:scope > h2,:scope > p').forEach(el=>el.remove());
  const area=unit.querySelector('.counter-model');
  const reset=unit.querySelector('.counter-dial button');
  const choices=Array.from(unit.querySelectorAll('.counter-choices button'));
  const caption=unit.querySelector('.counter-caption');
  const fallback=area.querySelector('img');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let target=-50, angle=target, last='', drag=null, render, frame=0;
  function update() {
    frame=0;
    const diff=target-angle;
    angle=reduced || Math.abs(diff)<.15 ? target : angle+diff*(drag ? .48 : .16);
    const deg=((angle+540)%360+360)%360-180;
    const yaw=Math.abs(deg);
    const mode=yaw<29?1:yaw>136?2:yaw>75&&yaw<116?0:3;
    if(last!==mode){
      last=mode;
      caption.textContent=['站在摊前，只看得见屏幕的侧边。','转过来，重量、单价和总价一眼就能核对。','换到摊主这边，按键和计价屏就在手边。','试着把秤转到正面，核对这份番茄的总价。'][mode];
      choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)));
    }
    area.setAttribute('aria-valuenow',String(Math.round(deg)));
    if(render)render(angle,mode);else fallback.style.transform='perspective(600px) rotateY('+angle+'deg)';
    if(angle!==target) request();
  }
  function request(){if(!frame)frame=requestAnimationFrame(update)}
  function go(to){target=angle+((to-angle+540)%360+360)%360-180;request()}
  for(const b of [...choices,reset]) b.onclick=()=>go(Number(b.dataset.angle));
  area.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='Home'||e.key==='End')go(e.key==='Home'?0:180);
    else {target+=e.key==='ArrowLeft'?-12:12; request()}
  };
  area.onpointerdown=e=>{
    if(e.button!==0)return;
    area.setPointerCapture(e.pointerId);
    drag={x:e.clientX,angle};
  };
  area.onpointermove=e=>{
    if(!drag||!area.hasPointerCapture(e.pointerId))return;
    target=drag.angle+(e.clientX-drag.x)*.48;
    request();
  };
  area.onlostpointercapture=()=>{drag=null};
  update();
  const load=new IntersectionObserver(entries=>{
    if(!entries.some(e=>e.isIntersecting))return;
    load.disconnect();
    import('./scale-model.js').then(({makeScale})=>{
      render=makeScale(area);
      fallback.hidden=true;
      request();
    }).catch(()=>{choices[2].hidden=true;caption.textContent='当前浏览器使用电子秤平面示意。'});
  },{rootMargin:'1300px'});
  load.observe(unit);
  if (!reduced && CSS.supports('animation-timeline: view()')) unit.classList.add('parallax');
  const enter=new IntersectionObserver(entries=>{
    if(!entries.some(e=>e.intersectionRatio>=.25))return;
    enter.disconnect();
    unit.classList.add('entered');
  },{threshold:.25});
  enter.observe(unit);
}
