import { scrollToEl } from '../lib/scroll';
import { DISTRICTS, DENOMINATORS } from '../data/shanghai';
import { MARKETS } from '../data/markets';
import '../styles/district-map.css';

const years:number[] = [...new Set(MARKETS.map(m=>m.year))].sort();
const last = years[years.length-1];
const names = Object.keys(DISTRICTS) as (keyof typeof DISTRICTS)[];
const unique = new Map<string,typeof MARKETS[number]>();
for (const m of [...MARKETS].sort((a,b)=>a.year-b.year)) {
  const key=m.district+'|'+m.addrKey;
  if(!unique.has(key))unique.set(key,m);
}
const places=[...unique.values()].reverse();
// The source paths use longitude and latitude units. Scale longitude at Shanghai's latitude.
export const longitudeScale=Math.cos(31.2*Math.PI/180);
const sx=longitudeScale;
const anchors:Record<string,number[]>={
  崇明区:[407,121],闵行区:[303,446],浦东新区:[490,418],虹口区:[348,329],
  静安区:[323,328],杨浦区:[375,314],普陀区:[289,335],长宁区:[286,365],
  青浦区:[121,406],宝山区:[310,262],黄浦区:[346,361]
};
const zones=names.map(name=>{
  const d=DISTRICTS[name];
  const [x,y]=anchors[name]||[d.cx,d.cy];
  return {name,x:x*sx,y,d:d.d,rows:places.filter(m=>m.district===name)};
});
const title='十年间，智慧菜场铺到了哪里？';
export const ch2Map={
 id:'s09',chapter:'ch2',nav:'02',title,
 html:`<section id="s09" class="spread atlas" data-screen="s09" data-chapter="ch2" data-frame="on">
  <div class="atlas-copy">
    <div class="atlas-top"><b>09</b> 上海市　/　16 个区</div>
    <h2>十年间，智慧菜场<br>铺到了哪里？</h2>
    <p>点击您所在的区，看看有几家菜场入选。</p>
    <div class="atlas-tabs"><button data-mode="area">按区域</button><button data-mode="time">按时间</button></div>
    <div class="atlas-stat"><span></span><strong></strong> 家<button class="atlas-back">← 全市</button></div>
    <div class="atlas-index">${zones.map(({name},i)=>`<button data-zone="${i}">${name}<b></b></button>`).join('')}</div>
    <div class="atlas-detail" hidden><div class="atlas-rate"></div><ol tabindex="0" aria-label="入选菜场名单" data-lenis-prevent></ol></div>
  </div>
  <div class="atlas-map">
    <svg viewBox="-14 -8 680 685" aria-label="上海各区入选菜场数量">
      <g transform="scale(${sx} 1)">${zones.map(({d},i)=>`<path d="${d}" data-zone="${i}"/>`).join('')}</g>
      ${zones.map(({x,y,name},i)=>`<g class="atlas-dot" data-zone="${i}" transform="translate(${x} ${y})">
        <circle r="0"/><text y="1">${name}</text></g>`).join('')}
    </svg>
    <div class="atlas-tip" hidden></div>
    <button class="atlas-zoom">＋ 放大中心城区</button>
    <div class="atlas-key" aria-label="累计入选家数，颜色越深数量越多"><span>累计入选家数</span><div class="atlas-key-scale"><span><i></i>0</span><span><i></i>1–4</span><span><i></i>5–9</span><span><i></i>10–19</span><span><i></i>20–39</span><span><i></i>40+</span></div></div>
  </div>
  <div class="atlas-controls">
    <button class="atlas-play" aria-label="按年播放">▶</button>
    <div class="atlas-track">${years.map(year=>`<button data-year="${year}">${year}</button>`).join('')}</div>
    <div><p>2022—2026 年五批示范及升级改造名单，按地址去重</p><button class="atlas-visit">走进我们实地探访的四家菜场　↓</button></div>
  </div>
 </section>`,
 init(root:ParentNode){
  const el=root.querySelector<HTMLElement>('#s09')!;
  const get=(s:string)=>el.querySelector<HTMLElement>(s)!;
  const all=(s:string)=>Array.from(el.querySelectorAll<HTMLElement>(s));
  const map=get('.atlas-map'),svg=map.querySelector('svg')!,tip=get('.atlas-tip');
  const play=get('.atlas-play'),list=get('.atlas-detail ol');
  const paths=all('.atlas-map path[data-zone]');
  const dots=all('.atlas-dot'),buttons=all('.atlas-index button'),targets=all('[data-zone]');
  let year:number=last,selected=-1,hover=-1,timer=0,zoom=false,timeMode=false;
  const count=(i:number)=>zones[i].rows.filter(m=>m.year<=year).length;
  function highlight(){
    for(const t of targets){
      const i=Number(t.dataset.zone);
      t.classList.toggle('chosen',i===selected);
      t.classList.toggle('over',i===hover);
    }
    tip.hidden=hover<0;
    if(hover>=0)tip.textContent=zones[hover].name+'　'+count(hover)+' 家';
  }
  function render(){
    const rows=(selected<0?places:zones[selected].rows).filter(m=>m.year<=year);
    get('.atlas-stat span').textContent=(selected<0?'全市':zones[selected].name)+' · 截至 '+year+' 年';
    get('.atlas-stat strong').textContent=String(rows.length);
    get('.atlas-index').hidden=selected>=0;
    get('.atlas-detail').hidden=get('.atlas-back').hidden=selected<0;
    if(selected>=0){
      const den=DENOMINATORS[zones[selected].name];
      get('.atlas-rate').textContent=den?'参考覆盖率 '+(100*rows.length/den.total).toFixed(1)+'%（按 '+den.year+' 年名录 '+den.total+' 家估算）':'';
      list.innerHTML=rows.map(m=>`<li><b>${m.name}</b><time>${m.year}</time><div>${m.address}</div></li>`).join('')||'<li>截至该年，该区暂无入选记录</li>';
      list.scrollTop=0;
    }
    zones.forEach(({name},i)=>{
      const n=count(i);
      buttons[i].querySelector('b')!.textContent=String(n);
      paths[i].style.fill = n === 0 ? '#d6ded6' : n < 5 ? '#f4d9cb' : n < 10 ? '#e9b19d'
        : n < 20 ? '#d77e65' : n < 40 ? '#b85236' : '#87392e';
      const radius=Math.sqrt(n)*2.6;
      dots[i].querySelector('circle')!.setAttribute('r',String(radius));
      const label=dots[i].querySelector('text')!;
      label.textContent=name;
      const above=zoom&&[3,4,5,6,7].includes(i);
      label.setAttribute('y',String(zoom?(above?-15:19):radius+17));
      dots[i].style.display=zoom&&i>7?'none':'';
      label.style.display=i<7&&!zoom?'none':'';
    });
    for(const t of all('[data-mode]'))t.setAttribute('aria-pressed',String(timeMode===(t.dataset.mode==='time')));
    for(const t of all('[data-year]'))t.setAttribute('aria-pressed',String(Number(t.dataset.year)===year));
    get('.atlas-track').style.setProperty('--progress',100*years.indexOf(year)/(years.length-1)+'%');
    play.textContent=timer?'Ⅱ':'▶';
    play.setAttribute('aria-label',timer?'暂停播放':'按年播放');
    highlight();
  }
  function stop(){window.clearInterval(timer);timer=0;}
  function start(restart=false){
    stop(); timeMode=true;
    if(restart||year===last)year=years[0];
    timer=window.setInterval(()=>{
      year=years[years.indexOf(year)+1];
      if(year===last)stop();
      render();
    },1900);
    render();
  }
  get('.atlas-visit').onclick=()=>{stop();render();scrollToEl(document.getElementById('s10')!);};
  play.onclick=()=>{if(timer){stop();render();}else start();};
  get('[data-mode="time"]').onclick=()=>start(true);
  get('[data-mode="area"]').onclick=()=>{stop();timeMode=false;year=last;render();};
  for(const t of all('[data-year]'))t.onclick=()=>{stop();timeMode=true;year=Number(t.dataset.year);render();};
  get('.atlas-back').onclick=()=>{selected=-1;setZoom(false);render();};
  for(const t of targets){
    const i=Number(t.dataset.zone);
    t.onclick=()=>{
      stop();selected=i;hover=-1;
      if(zoom&&i>7)setZoom(false);
      render();
    };
    t.onpointermove=e=>{
      if(e.pointerType==='touch')return;
      if(hover!==i){hover=i;highlight();}
      const box=map.getBoundingClientRect();
      const x=e.clientX-box.left, y=e.clientY-box.top;
      if(t.tagName==='BUTTON'){tip.hidden=true;return;}
      tip.style.left=Math.max(5,Math.min(x+17,box.width-198))+'px';
      tip.style.top=Math.max(0,y-62)+'px';
    };
    t.onpointerleave=()=>{hover=-1;highlight();};
  }
  function setZoom(value:boolean){
    zoom=value;
    svg.setAttribute('viewBox',zoom?'203 288 174 176':'-14 -8 680 685');
    map.classList.toggle('zoomed',zoom);
    get('.atlas-zoom').textContent=zoom?'－ 返回全市':'＋ 放大中心城区';
  }
  get('.atlas-zoom').onclick=()=>{setZoom(!zoom);render();};
  new IntersectionObserver(entries=>{if(!entries[0].isIntersecting&&timer){stop();render();}}).observe(el);
  render();
 }
};
