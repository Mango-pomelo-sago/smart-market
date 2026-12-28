import { $ } from '../lib/dom';
import { scrollToY, prefersReduced } from '../lib/scroll';

export const invitation=`<div class="flight-intro">
  <div class="flight-question">
    <h2>一座菜场里，数据怎样流动？</h2>
    <button data-play>跟随数据的视角，一起探索菜场吧　<span>→</span></button>
  </div>
</div>`;

export function installTour(section:HTMLElement,show:(phase:number)=>void){
  const model=$('.market-model',section);
  const packet=document.createElement('span');
  packet.className='flow-packet';
  packet.hidden=true;
  model.append(packet);
  const paths=Array.from(model.querySelectorAll<SVGPathElement>('.wire-lit'));
  const spots=Array.from(model.querySelectorAll<HTMLElement>('.market-hit')).map(hit=>{
    const spot=document.createElement('i');
    spot.className='device-halo';
    spot.style.cssText=hit.style.cssText;
    model.insertBefore(spot,model.querySelector('svg'));
    return spot;
  });
  const buttons=model.querySelectorAll('.market-hot');
  const lengths=paths.map(path=>path.getTotalLength());
  const labels=['进货批次 V-0526','快检合格','成交 0.750 kg','销量排行','同步单价'];
  const replay=$('[data-tour]',section);
  let frame=0, ran=false;
  function stop(){
    cancelAnimationFrame(frame);
    packet.hidden=true;
    model.classList.remove('following');
    model.querySelectorAll('.tracked').forEach(el=>el.classList.remove('tracked'));
    replay.textContent='↻　重看数据流';
  }
  function play(){
    stop();ran=true;
    if(prefersReduced()){show(0);return}
    replay.textContent='Ⅱ　停止演示';
    model.classList.add('following');
    let previous=-1,route=-1;
    const start=performance.now();
    function move(now:number){
      const t=Math.max(0,now-start)/1000;
      const beat=2.6;
      if(t>=beat*6){stop();return}
      const step=Math.floor(t/beat);
      const hub=step===3;
      const i=step>3?step-1:step;
      const fraction=Math.min(1,Math.max(0,(t-step*beat-.55)/1.42));
      const progress=fraction*fraction*(3-2*fraction);
      const focus=hub?3:step<3?(progress<.7?step:3):(progress<.62?3:step);
      if(route!==step){
        route=step;
        show(step<3?0:hub?1:2);
        paths.forEach((path,j)=>path.parentElement!.classList.toggle('tracked',!hub&&i===j));
        packet.hidden=false;
        packet.textContent=hub?'关联批次 · 汇总交易':labels[i];
        model.style.setProperty('--shine',step>3?'#60ffcf':'#ffdc60');
      }
      if(previous!==focus){
        previous=focus;
        spots.forEach((spot,j)=>{
          spot.classList.toggle('tracked',j===focus);
          buttons[j].classList.toggle('tracked',j===focus);
        });
      }
      const pos=hub?{x:978,y:352}:paths[i].getPointAtLength(lengths[i]*progress);
      packet.style.left=pos.x/19.62+'%';
      packet.style.top=pos.y/8.01+'%';
      packet.style.background='var(--shine)';
      frame=requestAnimationFrame(move);
    }
    frame=requestAnimationFrame(move);
  }
  $('[data-play]',section).onclick=()=>{
    scrollToY($('.market-stage',section).getBoundingClientRect().top+scrollY,true);
    play();
  };
  replay.onclick=()=>packet.hidden?play():stop();
  section.querySelectorAll('[data-phase],[data-forward]').forEach(b=>b.addEventListener('click',stop));
  new IntersectionObserver(([e])=>{
    if(e.intersectionRatio>.93&&!ran)play();
    if(!e.isIntersecting)stop();
  },{threshold:[0,.94]}).observe(model);
  return stop;
}
