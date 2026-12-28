import { gsap } from 'gsap';

const wheel=(x:number)=>`<g transform="translate(${x} 290)"><circle r="23" fill="#193c35"/><circle r="13" fill="#ded7bd"/><circle r="6" fill="#739283"/></g>`;
function person(shop:boolean){
  const shirt=shop?'#f3cc87':'#ba512e';
  return `<g fill="#ecad78">
    <g class="leg06"><path d="M-26 54L-33 159H-10L5 54Z" fill="#334c49"/><path d="M-32 154l-16 8v6h39v-14" fill="#142f2d"/></g>
    <g class="leg06"><path d="M-5 54L14 159H36L27 53Z" fill="#334c49"/><path d="M14 154v14h36q0-10-18-14" fill="#142f2d"/></g>
    <path d="M-8-61v20h16v-22"/>
    <path d="M-32 63L-31-20Q-31-44-10-45Q0-30 10-45Q30-42 31-21L35 63Z" fill="${shirt}"/>
    ${shop?'<path fill="#357864" d="M-20-43h6v25h29v-25h6l10 110h-60Z"/><path fill="#83a18a" d="M-15 18h31v21h-31Z"/>':''}
    <path d="M-23-29Q-43-3-32 22L-7 40" fill="none" stroke="${shirt}" stroke-width="17" stroke-linecap="round"/>
    <circle cx="-6" cy="40" r="9"/>
    <g data-arm style="transform-origin:22px -29px"><path d="M22-29L39 4L65 4" fill="none" stroke="${shirt}" stroke-width="17" stroke-linecap="round"/><circle cx="70" cy="4" r="9"/></g>
    <ellipse cy="-72" rx="24" ry="29"/><path d="M-24-64Q-36-110 5-104Q34-99 25-73L8-89Q-1-76-24-64" fill="#263e38"/>
    <circle cx="10" cy="-70" r="2.6" fill="#183831"/><path d="M6-57q6 4 11-2" stroke="#933c2e" fill="none" stroke-width="2"/>
    ${shop?'<path d="M-27-85Q-25-119 18-103L27-88H44L42-82Z" fill="#34705c"/>':'<circle cx="-21" cy="-98" r="16" fill="#263e38"/>'}
  </g>`;
}

export const belt=`<svg class="food-belt" viewBox="0 0 1020 480" aria-hidden="true">
 <defs>
  <pattern id="awning06" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#ffe5af"/><rect width="24" height="48" fill="#477d67"/></pattern>
  <linearGradient id="metal06" x2="0" y2="1"><stop stop-color="#cddcc8"/><stop offset="1" stop-color="#769488"/></linearGradient>
 </defs>
 <path d="M10 390H1000" stroke="#d4cbb1" stroke-width="3"/>
 <g fill="#efead7"><path d="M14 330V127l92-65 95 65V98l92-62 90 62v232Z"/><rect x="406" y="80" width="576" height="250" rx="22"/></g>
 <g fill="#faf5ea">${Array.from({length:12},(_,i)=>`<rect x="${40+i*36}" y="144" width="23" height="53"/>`).join('')}</g>
 <g class="lorry">
  <path fill="#bd512d" d="M8 275v-65l30-50h52v115Z"/><path d="M19 210l25-40h32v40Z" fill="#bfe2d4"/>
  <rect x="89" y="123" width="150" height="144" rx="6" fill="#285a49"/>
  <path d="M100 136H195V256H100Z" fill="#51826a"/><path d="M202 136H239V258H202Z" fill="#183731"/>
  <path d="M12 268H245V286H12Z" fill="#173d34"/><path d="M8 244h18v14H8Z" fill="#ffdc83"/>
  <text x="146" y="205" font-size="24" text-anchor="middle" fill="white">冷链</text>${wheel(52)}${wheel(183)}
  <path class="ramp" d="M237 260L313 314" stroke="#c28f4a" stroke-width="9"/>
 </g>
 <g stroke="#506952" stroke-width="6"><path d="M558 96V321M794 96V321"/></g>
 <path d="M551 60H801L826 114H525Z" fill="url(#awning06)"/>
 <path d="M525 114H826" stroke="#244a40" stroke-width="6"/>
 <g class="seller"><g transform="translate(611 221) scale(.85)">${person(true)}</g></g>
 <g class="buyer"><g transform="translate(940 245) scale(-.85 .85)">${person(false)}</g></g>
 <g fill="#476c60"><path d="M279 329v61h19v-61M774 329v61h19v-61"/><rect x="229" y="310" width="612" height="40" rx="20"/></g>
 <path class="rollers" d="M247 330H828" stroke="#deceb0" stroke-width="21" stroke-linecap="round" stroke-dasharray="1 40"/>
 <g fill="url(#metal06)"><path d="M440 310V200q0-12 12-12h92v24h-76v98Z"/><rect x="476" y="209" width="57" height="16" rx="4"/>
 <rect x="695" y="233" width="10" height="77"/><rect x="642" y="301" width="120" height="10"/></g>
 <rect x="640" y="210" width="132" height="47" rx="7" fill="#193f39"/>
 <text class="price06" x="706" y="242" text-anchor="middle" font-size="25" fill="#dafa93">¥ 28.00</text>
 <g transform="translate(825 345)" class="bag-back"><path d="M0 0H100L90 87H10Z" fill="#aacaba"/></g>
 <g class="ribs06">
  <rect x="-44" y="-43" width="88" height="43" rx="10" fill="#fff9e8" stroke="#a57955" stroke-width="3"/>
  <path d="M-36-9V-31Q-15-41 3-33T36-31V-8Z" fill="#c56851"/>
  <path d="M-25-28l3 14M-11-29l3 15M4-26l3 13M19-25l3 12" stroke="#ffdfc1" stroke-width="6" stroke-linecap="round"/>
  <g class="tag06"><rect x="9" y="-47" width="33" height="26" fill="#ffdc84"/><path d="M15-41v14m4-14v14m6-14v14m3-14v14m6-14v14" stroke="#2c4535" stroke-width="2"/></g>
 </g>
 <path class="beam06" d="M480 227H530L559 310H451Z" fill="#4ae4a0" opacity=".5"/>
 <g class="pass06"><circle cx="510" cy="165" r="23" fill="#2e8663"/><path d="M498 164l9 10 15-19" stroke="white" stroke-width="5" fill="none"/></g>
 <g class="bag-front"><path d="M825 345Q874 362 925 345L915 432Q875 445 835 432Z" fill="#b1d5c8" fill-opacity=".69" stroke="#488d7c" stroke-width="3"/>
 <path d="M840 353Q874 234 910 353" stroke="#488d7c" fill="none" stroke-width="6"/></g>
</svg>`;

export function animateBelt(root:HTMLElement,step:(i:number)=>void){
  const q=gsap.utils.selector(root);
  const tl=gsap.timeline({defaults:{ease:'power2.inOut'}});
  const food=q('.ribs06');
  tl.set(food,{x:220,y:256,opacity:0})
    .set(q('.tag06,.beam06,.pass06,.price06,.bag-front,.bag-back,.seller,.buyer,.ramp'),{opacity:0})
    .fromTo(q('.lorry'),{x:-265},{x:0,duration:1})
    .to(q('.ramp'),{opacity:1,duration:.25})
    .to(food,{opacity:1,x:307,y:310,duration:.8})
    .call(()=>step(1))
    .to(food,{x:365,duration:.45})
    .fromTo(q('.tag06'),{y:-95},{y:0,opacity:1,duration:.55})
    .to(food,{x:505,duration:.85},'+=.55')
    .call(()=>step(2))
    .to(q('.beam06'),{opacity:.66,duration:.32,yoyo:true,repeat:3})
    .to(q('.pass06'),{opacity:1,duration:.28})
    .set(q('.buyer [data-arm]'),{rotation:32})
    .fromTo(q('.seller,.buyer'),{x:45},{x:0,opacity:1,duration:.65,stagger:.22})
    .to(food,{x:700,duration:1},'<')
    .call(()=>step(3))
    .to(q('.seller [data-arm]'),{rotation:32,duration:.45,yoyo:true,repeat:1})
    .to(q('.price06'),{opacity:1,duration:.3},'<.4')
    .to(q('.bag-front,.bag-back'),{opacity:1,duration:.5},'+=.35')
    .to(food,{x:852,duration:.88})
    .to(food,{x:875,y:416,scale:.76,ease:'power2.in',duration:.45})
    .call(()=>step(4))
    .to(q('.buyer [data-arm]'),{rotation:0,duration:.36})
    .to(q('.bag-front,.bag-back,.ribs06'),{y:'-=49',x:'+=5',duration:.48})
    .to(q('.buyer,.bag-front,.bag-back,.ribs06'),{x:'+=233',duration:1.55,ease:'power1.in'})
    .to(q('.buyer .leg06'),{rotation:(i:number)=>i?16:-16,svgOrigin:'0 54',duration:.24,yoyo:true,repeat:5},'<')
    .to(q('.rollers'),{strokeDashoffset:-410,duration:8.5,ease:'none'},1);
  return tl;
}
