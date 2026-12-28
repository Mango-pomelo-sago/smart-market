import { $, $$ } from '../lib/dom';
import { COST } from '../data/costs';
import { prefersReduced } from '../lib/pin';

// One browser-local scenario. Never submit a sample trade to a real endpoint.
export const sample = { traded:false, price:4.8, paidPrice:4.8 };
const money = (n:number)=>n.toFixed(2);
const kg=.75;
const sales=()=>12836+(sample.traded ? sample.paidPrice*kg : 0);
const heading=(title:string,copy:string)=>`<h2 id="device-title">${title}</h2><p class="device-intro">${copy}</p>`;
const stamp='<span class="demo-stamp">模拟数据</span>';
const photo='/assets/img/';
const goods = [
  ['采购登记','一批韭菜从哪里来？','入场时，集市用农贸 ERP 系统登记供应商、商品、产地和进货批次。同一批菜分到不同摊位，仍能凭批次号查到供货记录。','供应商','浦东蔬菜合作社（示例）','产地','上海浦东','采购批次','V-0526','销售摊位','蔬菜 05 摊'],
  ['食品快检','这批菜检测过吗？','鱼、肉、蔬菜和水果进场后，工作人员抽样快检。设备通过物联网自动上传检测数据，监管平台可以按批次核对结果。','检测对象','韭菜 · V-0526','检测项目','农药残留快检','快检结果','本次抽样合格','上传状态','已同步至监管平台'],
];
function source(which:number) {
  const [tag,title,copy,...info]=goods[which];
  return heading(title,copy)+`
    <div class="source-strip">
      <div class="source-illustration">
        <img src="${photo}art/art-chive.webp" alt="一束韭菜"><span>V-0526</span>
      </div>
      <div class="source-file"><h3>${tag}${stamp}</h3>
      ${info.map((v,i)=>i%2?'':`<div style="--i:${i/2}"><span>${v}</span><b>${info[i+1]}</b></div>`).join('')}</div>
    </div>
    <div class="source-route">${['进货登记','抽样快检','上架销售'].map((v,i)=>`<span class="${i===which?'current':''}">${v}</span>`).join('<i></i>')}</div>
    <p class="device-note">供货记录和检测记录通过批次号关联。两条数据线会一起亮起。</p>`;
}

const scaleCost = COST.scales.reduce((sum,r)=>sum+r.total,0)/10000;
function scaleView(){
  return heading('一把韭菜，怎样变成一笔交易？','智能电子秤连接收银系统。把韭菜拖到秤盘上，看看商品信息和实时重量如何变成一条交易记录。')+`
    <div class="weigh-demo">
      <div class="scale-bench">
        <div class="weigh-machine"><div class="weigh-screen"><small>净重　kg</small><b>0.000</b></div>
          <div class="weigh-post"></div><div class="weigh-pan">放到这里</div><div class="weigh-base"></div>
        </div>
        <button class="chives" aria-label="把韭菜放上秤"><img draggable="false" src="${photo}art/art-chive.webp" alt="">拖到秤盘上 ↗</button>
        <span class="weigh-status" aria-live="polite">等待上秤</span>
      </div>
      <div class="weigh-record"><h3>蔬菜 05 摊　·　收银台${stamp}</h3>
        <div class="weigh-fields"></div>
        <div class="weigh-buttons"><button class="market-action" data-weigh>把韭菜放上秤</button><button data-reset>重置</button></div>
      </div>
    </div>
    <div class="trade-log" aria-live="polite"></div>
    <details class="weigh-cost"><summary>为什么关注电子秤？　看一笔改造预算</summary>
      崇明区中兴镇的改造可研报告中，电子秤预算为 ${scaleCost} 万元，占智慧管理系统预算 ${COST.smartSystem} 万元的
      ${money(scaleCost/COST.smartSystem*100)}%。其中称重收银秤 58 台，识别电子秤 12 台。这是单个项目的预算，不能代表全市平均水平。
    </details>`;
}

function initScale(el:HTMLElement) {
  const stage=$('.scale-bench',el);
  const bunch=$<HTMLButtonElement>('.chives',el);
  const pan=$('.weigh-pan',el);
  const action=$<HTMLButtonElement>('[data-weigh]',el);
  let state: 'empty'|'scanning'|'ready'|'paid' = sample.traded?'paid':'empty';
  let timer=0;
  function draw(){
    const ready=state==='ready'||state==='paid';
    const paid=state==='paid';
    const price=paid?sample.paidPrice:sample.price;
    stage.dataset.state=state;
    bunch.disabled=state!=='empty';
    $('.weigh-screen b',el).textContent=ready?kg.toFixed(3):'0.000';
    $('.weigh-status',el).textContent={empty:'等待上秤',scanning:'摄像头识别中…',ready:'识别成功 · 已匹配批次 V-0526',paid:'交易记录已传入模拟后台'}[state];
    const fields=[['商品 / 产地','韭菜 · 上海浦东'],['单价','¥'+money(price)+' / kg'],['重量',kg.toFixed(3)+' kg'],['应收金额','¥'+money(price*kg)]];
    $('.weigh-fields',el).innerHTML=fields.map(([n,v])=>`<div><span>${n}</span><b>${ready?v:'—'}</b></div>`).join('');
    action.disabled=state==='scanning'||paid;
    action.textContent={empty:'把韭菜放上秤',scanning:'识别中…',ready:'完成交易',paid:'已入账 ✓'}[state];
    $('.trade-log',el).textContent=paid?`12:09　蔬菜 05 摊　韭菜　${kg.toFixed(3)} kg × ¥${money(price)}/kg = ¥${money(kg*price)}　批次 V-0526　→　后台已接收`:'识别品种后，系统从进货记录读取产地，按预设单价计费。';
  }
  function place(){
    if(state!=='empty')return;
    state='scanning'; draw();
    timer=window.setTimeout(()=>{state='ready';draw()},prefersReduced()?0:1150);
  }
  action.onclick=()=>{
    if(state==='ready'){
      sample.traded=true; sample.paidPrice=sample.price;
      state='paid';draw();
    }else place();
  };
  $('[data-reset]',el).onclick=()=>{
    clearTimeout(timer); sample.traded=false; state='empty'; draw();
  };
  let start: {x:number,y:number}|null=null;
  bunch.onpointerdown=e=>{
    if(state!=='empty')return;
    start={x:e.clientX,y:e.clientY};
    bunch.setPointerCapture(e.pointerId);
    bunch.classList.add('dragging');
  };
  bunch.onpointermove=e=>{
    if(!start)return;
    bunch.style.transform=`translate(${e.clientX-start.x}px,${e.clientY-start.y}px)`;
  };
  function end(e:PointerEvent){
    if(!start)return;
    const r=pan.getBoundingClientRect();
    const tap=Math.hypot(e.clientX-start.x,e.clientY-start.y)<6;
    const hit=e.clientX>r.left-15 && e.clientX<r.right+15 && e.clientY>r.top-50 && e.clientY<r.bottom+15;
    start=null; bunch.style.transform=''; bunch.classList.remove('dragging');
    if(e.type==='pointerup' && (hit||tap))place();
  }
  bunch.onpointerup=bunch.onpointercancel=end;
  bunch.onclick=e=>{if(e.detail===0)place()};
  draw();
  return ()=>clearTimeout(timer);
}

function trend(){
  const values=[5.2,5,5.1,4.6,4.7,4.9,sample.price];
  const point=(v:number,i:number)=>[38+i*57,136-(v-4.2)*95];
  const path=values.map((v,i)=>point(v,i).join(',')).join(' ');
  return `<div class="market-chart"><h4>韭菜近七日单价 <small>元 / kg</small></h4>
    <svg viewBox="0 0 418 172" role="img" aria-label="韭菜近七日每公斤价格 ${values.join('、')} 元">
    ${[41,88,136].map(y=>`<path d="M20 ${y} H404" stroke="currentColor" opacity=".15"/>`).join('')}
    <polyline points="${path}" pathLength="1" fill="none" stroke="currentColor" stroke-width="3"/>
    ${values.map((v,i)=>{ const [x,y]=point(v,i);return `<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>
      <text x="${x}" y="${y-12}">${v.toFixed(1)}</text><text x="${x}" y="162">${i===6?'今天':(6-i)+'天前'}</text>`}).join('')}</svg></div>`;
}
function ranking(){
  const ranks:[string,number][]=[['青菜',132],['番茄',107],['韭菜',86+(sample.traded?kg:0)],['黄瓜',63]];
  return `<div class="market-chart"><h4>今日蔬菜销量 <small>kg</small></h4>${ranks.map(([n,v],i)=>`
    <div class="market-bar"><span>${n}</span><i style="width:${v/2}%;--i:${i}"></i><b>${v}</b></div>`).join('')}</div>`;
}
function central(){
  const inputs=[
    ['进货登记','韭菜 · 上海浦东 · V-0526','供货方 → 蔬菜 05 摊'],
    ['食品快检','韭菜 · V-0526 · 农残快检','抽样合格 → 检测公示'],
    ['价格记录',`韭菜 · ¥${money(sample.price)}/kg · 今日`,'近七日菜价走势'],
    ['交易明细',sample.traded?'12:09 · 韭菜 · 0.750 kg':'12:08 · 青菜 · 0.500 kg','按商品汇总销量'],
  ];
  return heading('分散的记录，怎样汇成一张图？','管理平台用批次号连接进货与快检，再按商品、时间汇总价格和销量。每一笔交易都能改变当天的统计结果。')+`
    <div class="data-machine">
      <div><h3>设备传入的记录${stamp}</h3>
      ${inputs.map(([tag,v,out],i)=>`<div class="feed-row" style="--i:${i}"><b>${tag}</b>　${v}<small>↳　${out}</small></div>`).join('')}</div>
      <div class="feed-conduit" aria-hidden="true">→</div>
      <div class="feed-charts">${trend()}${ranking()}</div>
    </div>`;
}
function screen(){
  return heading('走进菜场，先看今天的行情','入口大屏接收管理平台的汇总结果。买菜的人能看到价格变化，也能查到今天哪些商品做过检测。')+`
    <div class="public-display">
      <header><b>高陵万有集市　/　今日公示</b>${stamp}</header>
      <div class="screen-total"><span>交易额　¥ <b>${money(sales())}</b></span><span>交易笔数　<b>${618+Number(sample.traded)}</b></span><span>快检公示　<b>韭菜 · 合格</b></span></div>
      <div class="display-charts">${trend()}${ranking()}</div>
      <div class="display-message">${sample.traded?'最新入账　12:09　韭菜 0.750 kg　+ ¥'+money(kg*sample.paidPrice):'最新入账　12:08　青菜 0.500 kg　+ ¥1.80'}</div>
    </div>`;
}
function prices(){
  return heading('摊位的价格，谁来更新？','后台修改商品单价后，摊位价目表同步更新。试着调整韭菜的单价，再回到电子秤称一把。')+`
    <div class="price-demo"><div class="price-control"><h3>后台调价${stamp}</h3>
      <p>韭菜　/　每公斤</p>
      <div><button data-dec aria-label="降低单价">−</button><output></output><button data-inc aria-label="提高单价">＋</button></div>
      <button class="market-action" data-sync>同步到价目表　→</button>
      <small aria-live="polite"></small></div>
      <div class="market-prices"><h3>蔬菜 05 摊　·　今日菜价 <small>元 / kg</small></h3>
      ${[['韭菜','art/art-chive',money(sample.price)],['青菜','prints/bok-choy','3.60'],['番茄','prints/tomatoes','6.80']].map(([n,url,value])=>`<div><img src="${photo}${url}.webp" alt="">${n}<b>¥${value}</b></div>`).join('')}</div>
    </div>`;
}
export function deviceView(i:number){
  return i<2 ? source(i) : [scaleView,central,screen,prices][i-2]();
}
export function initDevice(el:HTMLElement,i:number){
  if(i===2)return initScale(el);
  if(i===5){
    let cents=sample.price===4.8?460:480;
    const display=()=> {
      $('output',el).textContent='¥'+money(cents/100);
      $<HTMLButtonElement>('[data-dec]',el).disabled=cents<=430;
      $<HTMLButtonElement>('[data-inc]',el).disabled=cents>=520;
      $('.price-control small',el).textContent=cents===Math.round(sample.price*100)?'已同步 · 新交易使用此单价':'待同步 · 已成交的价格不变';
    };
    $('[data-dec]',el).onclick=()=>{cents-=10;display()};
    $('[data-inc]',el).onclick=()=>{cents+=10;display()};
    $('[data-sync]',el).onclick=()=>{
      sample.price=cents/100;
      const value=$('.market-prices div b',el);
      value.textContent='¥'+money(sample.price);
      if(!prefersReduced())value.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:450});
      display();
    };
    display();
  }
  return ()=>{};
}
