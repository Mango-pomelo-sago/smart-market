import { animateBelt, belt } from './trace-belt';
import qr from 'qrcode-generator';
import { $ } from '../lib/dom';
import { prefersReduced } from '../lib/pin';
import { scrollToY } from '../lib/scroll';

// Encode the public fields, not a private lookup URL or a simulated payment.
const code=qr(0,'M');
const fields='商品溯源示意｜肋排｜售卖店铺：高陵-五丰上食｜生产商/屠宰场：上海五丰上食食品有限公司';
code.addData(String.fromCharCode(...new TextEncoder().encode(fields)));
code.make();

const steps=[
  ['到货','肋排 · 高陵万有集市'],
  ['标记来源','上海五丰上食食品有限公司'],
  ['入场快检','检测合格'],
  ['称重成交','高陵-五丰上食<br>08:36　0.500 kg　¥28.00'],
  ['装袋带走','交易记录已关联小票'],
];

export const ch1Trace = {
  id:'s06', chapter:'ch1', nav:'01', title:'这块从智慧菜场卖出的猪肉从哪里来？',
  html:`
  <section class="spread market-trace" id="s06" data-screen="s06" data-chapter="ch1" data-frame="on">
    <div class="ticket-page">
      <h2>这块从智慧菜场卖出的猪肉从哪里来？</h2>
      <button class="print06" type="button">
        <svg width="44" height="44" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M8 11V3H24V11M8 23H3V11H29V23H24M8 18H24V29H8Z M12 22H20M12 25H19M23 14H26"/></svg>
        点击打印小票
      </button>
        <div class="ticket-printer">
          <div class="ticket-paper">
            <h3>高陵万有集市</h3>
            <small>购物小票</small>
            <div>商户 <b>高陵-五丰上食</b></div>
            <div>商品 <b>肋排</b></div>
            <div>时间 <b>08:36</b></div>
            <div>重量 <b>0.500 kg</b></div>
            <div>单价 <b>¥ 56.00 / kg</b></div>
            <div>合计 <b>¥ 28.00</b></div>
            <button type="button" data-scan disabled>${code.createSvgTag({cellSize:3,margin:12,scalable:true})}<span>扫一扫，食物溯源</span><small>点击二维码，查看食物溯源</small></button>
          </div>
        </div>
    </div>
    <div class="trace-result">
      <div class="phone06">
        <h3>肋排 · 溯源记录</h3>
        <ol>${steps.map(([title,detail])=>`<li><b>${title}</b><div>${detail}</div></li>`).join('')}</ol>
      </div>
      <div class="route06">
        <h2>一份肋排的来路</h2>
        ${belt}
        <div class="steps06">${steps.map(([title])=>`<span>${title}</span>`).join('')}</div>
        <button type="button" data-replay>↻　重新播放</button>
      </div>
      <p class="next06">而这样的数字化探索，在上海已经持续了十年。</p>
    </div>
  </section>`,
  init(root:ParentNode) {
    const section=$('#s06',root);
    const ticket=$('.ticket-page',section);
    const result=$('.trace-result',section);
    const print=ticket.querySelector<HTMLButtonElement>('.print06')!;
    const scan=ticket.querySelector<HTMLButtonElement>('[data-scan]')!;
    function ready(){
      ticket.classList.add('printed');
      scan.disabled=false;
      if(document.activeElement===print || document.activeElement===document.body)scan.focus({preventScroll:true});
    }
    print.onclick=()=>{
      ticket.classList.add('printing');
      if(prefersReduced())ready();
    };
    $('.ticket-paper',ticket).addEventListener('animationend',event=>{
      if(event.animationName==='ticket-feed')ready();
    });
    scan.onclick=()=>scrollToY(window.scrollY+result.getBoundingClientRect().top,prefersReduced());

    let tour:ReturnType<typeof animateBelt>|undefined;
    const rows=result.querySelectorAll('.phone06 li');
    const labels=result.querySelectorAll('.steps06 span');
    function step(active:number){
      rows.forEach((row,i)=>{
        row.classList.toggle('known',i<=active);
        row.classList.toggle('now',i===active);
        labels[i].classList.toggle('known',i<=active);
      });
      result.classList.toggle('finished',active===steps.length-1);
    }
    function play(){
      tour?.revert();
      step(0);
      tour=animateBelt(result,step);
      if(prefersReduced())tour.progress(1);
    }
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries){
        if(e.intersectionRatio>=.75&&!tour)play();
        else if(!e.isIntersecting && tour){tour.revert();tour=undefined;step(0);}
      }
    },{threshold:[0,.75]});
    observer.observe(result);
    $('[data-replay]',section).onclick=play;
  }
};
