import { VISITED_MARKETS } from '../data/story';
import { DISTRICTS } from '../data/shanghai';
import '../styles/market-visits.css';

import { longitudeScale } from './district-map';
const visits=[
  {key:'gaoling',point:[282,334],label:[111,238],type:'社区服务',name:'真如高陵集市',
   copy:'一楼买菜，二楼是社区客厅。居民买完菜，还能上楼参加邻里活动。',
   source:'普陀文明办',url:'https://wenming.shpt.gov.cn/jjpt/20260717/971507.html',image:'gaoling.png'},
  {key:'guohe',point:[375,311],label:[505,221],type:'信息公示',name:'阳普国和菜市场',
   copy:'进门先看大屏。今天的菜价、食品检测结果和销售情况，都能在这里查到。',
   source:'上海市商务委员会',url:'https://sww.sh.gov.cn/swdt/20221012/76fa145cc62745bd9ca4bb423e32af0b.html',image:'guohe.png'},
  {key:'wuzhong',point:[320,376],label:[121,452],type:'街区更新',name:'乌中市集',
   copy:'老菜场换上绿色拱窗。这里办过时尚品牌快闪活动，也是街坊每天买菜的地方。',
   source:'上观新闻 · 徐汇城发集团供图',url:'https://www.jfdaily.com/sgh/detail?id=4070092',image:'wuzhong.jpg'},
  {key:'huamu',point:[400,381],label:[506,455],type:'平价直供',name:'花木幸福里·樱花市集',
   copy:'批发市场把蔬果直接送进平价专区。街坊在这里能挑到八十多种平价菜。',
   source:'上观新闻',url:'https://m.jfdaily.com/wx/detail.do?id=1108826',image:'huamu.jpg'}
].map(v=>{
  const market=VISITED_MARKETS.find(m=>m.key===v.key)!;
  return {...market,...v,address:v.key==='huamu'?'樱花路 291 号':market.address};
});

const title='我们走进了四家菜场';
export const ch2Markets={
 id:'s10',chapter:'ch2',nav:'02',title,
 html:`<section id="s10" class="spread visits" data-screen="s10" data-chapter="ch2" data-frame="on">
   <div class="visit-copy">
     <div class="visit-top"><b>10</b> 上海市　/　实地走访</div>
     <h2>${title}</h2>
     <div class="visit-photo">
       ${visits.map((v,i)=>`<img class="visit-door" alt="${v.name}入口" src="/assets/img/visits/${v.image}" loading="lazy" decoding="async" data-photo="${i}"/>
         <img class="visit-proof" alt="${v.alt}" src="${v.photo}" loading="lazy" data-photo="${i}"/>`).join('')}
       <button class="visit-toggle" type="button">走访细节 ↗</button>
     </div>
     <div class="visit-by"><span></span><a target="_blank" rel="noopener noreferrer"></a></div>
     <div aria-live="polite">
       <h3></h3><strong></strong>
       <p class="visit-desc"></p>
     </div>
   </div>
   <div class="visit-map">
    <svg viewBox="-14 -8 680 685" aria-label="上海四家走访菜场区位示意">
     <g transform="scale(${longitudeScale} 1)">${Object.entries(DISTRICTS).map(([name,v])=>`<path data-district="${name}" d="${v.d}"/>`).join('')}</g>
     ${visits.map(({point:[x,y],label:[lx,ly],name,short,type},i)=>`
      <g class="visit-pin" data-visit="${i}" role="button" tabindex="0" aria-label="${name}，${type}">
       <path class="visit-line" d="M${x*longitudeScale} ${y} L${lx} ${ly}"/>
       <circle class="visit-ring" cx="${x*longitudeScale}" cy="${y}" r="14"/>
       <circle class="visit-point" cx="${x*longitudeScale}" cy="${y}" r="9"/>
       <g transform="translate(${lx} ${ly})">
        <rect class="visit-label" x="-89" y="-32" width="178" height="64" rx="10"/>
        <g transform="translate(-78 -20)">
         <circle cx="20" cy="20" r="21" fill="#bb442e"/>
         <path fill="#fff8e4" d="M7 19v12h26V19h-4v8h-7v-7h-6v11h-5V19ZM6 14l4-7h20l4 7q-2 7-7 2-4 5-7 0-4 5-7 0-5 5-7-2"/>
         <path stroke="#bb442e" stroke-width="1.6" d="M13 15l2-8m5 8V7m7 8-2-8"/>
        </g>
        <text x="-25" y="-3">${i===3? '樱花市集':short}</text>
        <text x="-25" y="19">${type}</text>
       </g>
      </g>`).join('')}
    </svg>
    <p>悬停或点击红色标志，看看菜场正门</p>
   </div>
 </section>`,
 init(root:ParentNode){
   const el=root.querySelector<HTMLElement>('#s10')!;
   const find=(s:string)=>el.querySelector<HTMLElement>(s)!;
   const toggle=find('.visit-toggle');
   const credit=el.querySelector('a')!;
   let active=0,details=false;
   function display(){
     const v=visits[active];
     el.querySelectorAll('img').forEach(img=>img.classList.toggle('current',
       Number(img.dataset.photo)===active&&img.classList.contains('visit-proof')===details));
     el.querySelectorAll('[data-district]').forEach(p=>p.classList.toggle('active',p.getAttribute('data-district')===v.district));
     el.querySelectorAll('[data-visit]').forEach(p=>p.setAttribute('aria-pressed',String(Number(p.getAttribute('data-visit'))===active)));
     find('h3').textContent=v.name;
     find('strong').textContent=v.type;
     find('.visit-by span').textContent=v.district+' · '+v.address;
     credit.href=v.url;
     credit.textContent='图源：'+v.source+' ↗';
     credit.hidden=details;
     find('.visit-desc').textContent=details?v.line:v.copy;
     toggle.textContent=details?'返回正门 ↩':'走访细节 ↗';
   }
   for(const b of el.querySelectorAll<HTMLElement>('[data-visit]')){
     const select=()=>{active=Number(b.dataset.visit);details=false;display();};
     b.onpointerenter=select;
     b.onfocus=select;
     b.onclick=select;
     b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select();}};
   }
   toggle.onclick=()=>{details=!details;display();};
   display();
   const atlas=root.querySelector<HTMLElement>('.atlas-map')!;
   const map=find('.visit-map');
   const controls=root.querySelector<HTMLElement>('.atlas-controls')!;
   const reduced=matchMedia('(prefers-reduced-motion:reduce)');
   // Move only the map layers. The document keeps its normal scroll distance.
   function transition(){
     const top=el.getBoundingClientRect().top;
     const height=atlas.closest("section")!.offsetHeight;
     const active=top>0 && top<height && !reduced.matches && !atlas.classList.contains('zoomed');
     const progress=Math.min(1,Math.max(0,(1-top/height-.12)/.76));
     if(active||controls.style.opacity){
       controls.style.opacity=active?String(Math.max(0,1-progress*5)):'';
       controls.style.pointerEvents=active&&progress>.15?'none':'';
     }
     for(const [node,offset,fade] of [[atlas,height-top,1-progress],[map,-top,progress]] as const){
       if(!active&&!node.style.transform)continue;
       node.style.transform=active?'translateY('+offset+'px)':'';
       node.style.opacity=active?String(fade):'';
       node.style.pointerEvents=active&&fade<.6?'none':'';
     }
   }
   window.addEventListener('scroll',transition,{passive:true});
   transition();
 }
};
