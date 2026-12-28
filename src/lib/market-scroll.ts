import type Lenis from 'lenis';

// Finish a short gesture at the next scene boundary without locking the wheel.
export function assistMarketScroll(scroll:Lenis, navigating:()=>boolean) {
  const pages = Array.from(document.querySelectorAll<HTMLElement>(
    '.neighbor-end, #s03, #s04, .flight-intro, .market-stage, .ticket-page, .trace-result, #s07'
  ));
  let idle=0;
  const cancel=()=>clearTimeout(idle);
  window.addEventListener('pointerdown',cancel,true);
  window.addEventListener('keydown',cancel,true);
  const ticket=document.querySelector<HTMLElement>('.ticket-page')!;
  const pending=()=>!ticket.classList.contains('printed') && !navigating() &&
    !document.body.classList.contains('market-editing');
  let previousY=scrollY;
  window.addEventListener('scroll',()=>{
    const limit=Math.round(ticket.getBoundingClientRect().top+scrollY);
    if(previousY<=limit && scrollY>limit && pending()){
      cancel();
      ticket.classList.add('printing');
      scroll.scrollTo(limit,{immediate:true,force:true});
      previousY=limit;
      return;
    }
    previousY=scrollY;
  },{capture:true,passive:true});
  window.addEventListener('wheel',event=>{
    if(event.deltaY>0 && !event.ctrlKey && pending() && Math.abs(ticket.getBoundingClientRect().top)<1){
      cancel();
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },{capture:true,passive:false});
  function assist(delta:number) {
    cancel();
    if (!delta || document.querySelector('dialog[open], .market-editing, .scroll-lock')) return;
    const y=scrollY;
    const positions=pages.map(el=>el.getBoundingClientRect().top+y);
    if(y<positions[0]-1 || y>positions[positions.length-1]+1)return;
    idle=window.setTimeout(()=>{
      if(document.querySelector('dialog[open], .market-editing, .scroll-lock'))return;
      const target=scroll.targetScroll;
      const direction=Math.sign(delta);
      for(let i=1;i<positions.length;i++){
        const a=positions[i-1],b=positions[i];
        if(target<=a || target>=b || b-a>innerHeight*1.1)continue;
        const distance=direction>0?target-a:b-target;
        const nearIntro = i <= 3;
        if(distance<(nearIntro ? 42 : 72) || b-a-distance<8)return;
        scroll.scrollTo(direction>0?b:a,{duration:nearIntro ? .4 : .55,lerp:0,easing:t=>1-(1-t)**3});
        break;
      }
    },y<positions[3] ? 65 : 105);
  }
  scroll.on('virtual-scroll',({deltaY,event})=>{
    if(event.type==='wheel'&&!event.ctrlKey)assist(deltaY);
  });
  const frame=document.querySelector<HTMLIFrameElement>('.hx__frame');
  frame?.addEventListener('load',()=>{
    frame.contentWindow?.addEventListener('wheel',e=>{
      if(e.ctrlKey || !e.deltaY)return;
      e.preventDefault();
      window.dispatchEvent(new WheelEvent('wheel',{deltaY:e.deltaY,deltaMode:e.deltaMode,cancelable:true}));
    },{passive:false});
  });
}
