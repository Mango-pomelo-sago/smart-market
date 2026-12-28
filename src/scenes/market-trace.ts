import qr from 'qrcode-generator';
import { $ } from '../lib/dom';
import { prefersReduced } from '../lib/pin';
import { scrollToY } from '../lib/scroll';

// Encode the public fields, not a private lookup URL or a simulated payment.
const code=qr(0,'M');
const fields='商品溯源示意｜肋排｜售卖店铺：高陵-五丰上食｜生产商/屠宰场：上海五丰上食食品有限公司';
code.addData(String.fromCharCode(...new TextEncoder().encode(fields)));
code.make();

export const ch1Trace = {
  id:'s06', chapter:'ch1', nav:'01', title:'扫一扫，看看这块猪肉从哪里来',
  html:`
  <section class="spread market-trace" id="s06" data-screen="s06" data-chapter="ch1" data-frame="on">
    <div class="ticket-page">
      <div class="market-kicker">高陵万有集市　/　溯源小票</div>
      <h2>一张小票，能往回查多远？</h2>
      <div class="ticket-layout">
        <p>至此，从商品进入菜场，到一笔交易完成，相关信息已经被转化为一条条数据记录。<br><br>而这些数据，还可以通过一张小小的购物小票被完整追溯。</p>
        <div class="ticket-printer">
          <div class="ticket-paper">
            <h3>高陵万有集市</h3>
            <small>购物小票　·　交易示意</small>
            <div>商户 <b>高陵-五丰上食</b></div>
            <div>商品 <b>肋排</b></div>
            <div>重量 <b>0.500 kg</b></div>
            <div>单价 <b>¥ 56.00 / kg</b></div>
            <div>合计 <b>¥ 28.00</b></div>
            <button type="button" data-scan aria-label="扫描小票二维码">${code.createSvgTag({cellSize:3,margin:12,scalable:true})}</button>
            <small>商品溯源</small>
          </div>
        </div>
        <div class="ticket-invite">
          <h3>这块猪肉从哪里来？</h3>
          <p>这一次，跟着一份肋排的交易记录，从摊位往回查。</p>
          <button class="market-action" id="trPlay" data-scan>扫一扫</button>
          <small>也可以继续下滑，自动播放查询过程 ↓</small>
        </div>
      </div>
    </div>
    <div class="trace-result">
      <figure>
        <div class="trace-screen"><img src="/assets/img/new/trace-pork.webp" alt="小组扫码得到的肋排溯源页，显示售卖店铺、生产商和屠宰场信息" loading="lazy"><i></i></div>
        <figcaption>小组实地扫码截图 · 联系方式已打码</figcaption>
      </figure>
      <div class="trace-findings">
        <div class="market-kicker">商品溯源　/　肋排</div>
        <h2>沿着记录，找到屠宰场</h2>
        <ol aria-live="polite">
          <li>商品 <b>肋排</b></li>
          <li>售卖店铺 <b>高陵-五丰上食</b></li>
          <li>生产商 / 屠宰场 <b>上海五丰上食食品有限公司</b></li>
        </ol>
        <button type="button" data-replay>↻　重新播放</button>
        <details><summary>每张小票都能查这么远吗？</summary>
          <img src="/assets/img/new/trace-fruit.webp" alt="乌中市集水果溯源实测截图" loading="lazy">
          小组在乌中市集 102 摊位购买的水果，仅查到批发供应商。不同摊位、品类能查到的环节并不相同。</details>
        <p>数字化让食物的每一个关键环节都有据可查，那么，一块来路不明的猪肉就不再那么容易混上我们的餐桌。</p>
        <strong>而这样的数字化探索，在上海已经持续了十年。</strong>
      </div>
    </div>
  </section>`,
  init(root:ParentNode) {
    const section=$('#s06',root);
    const ticket=$('.ticket-page',section);
    const result=$('.trace-result',section);
    function play(){
      result.classList.remove('queried');
      void result.offsetWidth;
      result.classList.add('queried');
    }
    const controls=ticket.querySelectorAll<HTMLButtonElement>('[data-scan]');
    function ready(done:boolean){
      ticket.classList.toggle('printed',done);
      controls.forEach(button=>button.disabled=!done);
    }
    ready(prefersReduced());
    $('.ticket-paper',ticket).addEventListener('animationend',event=>{
      if(event.animationName==='ticket-feed') ready(true);
    });
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries){
        if(e.intersectionRatio>=(e.target === ticket ? .68 : .35)) {
          if(e.target===ticket) ticket.classList.add('printing');
          else play();
        } else if(!e.isIntersecting) {
          e.target.classList.remove('printing','queried');
          if(e.target===ticket)ready(prefersReduced());
        }
      }
    },{threshold:[0,.35,.68]});
    observer.observe(ticket); observer.observe(result);
    section.querySelectorAll<HTMLButtonElement>('[data-scan]').forEach(button=>{
      button.onclick=()=>scrollToY(window.scrollY+result.getBoundingClientRect().top,prefersReduced());
    });
    $('[data-replay]',section).onclick=play;
  }
};
