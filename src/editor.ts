export {};
const key = 'smart-market.layout.v1';
type Layout = Record<string, {x:number,y:number,s:number,text?:string,format?:Record<string,string>}>;
let layout:Layout = JSON.parse(localStorage.getItem(key) || '{}');
const future:string[]=[];
const history: string[] = [];
const host = document.createElement('div');
document.body.append(host);
const root = host.attachShadow({mode:'open'});
root.innerHTML = `<style>
aside{position:fixed;right:14px;top:64px;z-index:2147483647;background:#203c32;color:#fff9df;border-radius:16px;padding:6px;box-shadow:0 4px 22px #0003;font:14px system-ui;max-width:calc(100vw - 40px)}
button{border:none;background:#ffffff16;color:inherit;font:inherit;padding:8px 11px;border-radius:10px;cursor:pointer}
button:hover,#toggle{background:#ffe09a;color:#203c32}
section{padding:7px;width:225px;max-width:calc(100vw - 68px)}
p{margin:5px 0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
input{width:115px;vertical-align:middle;accent-color:#ffe09a}
footer{margin-top:10px;display:flex;gap:4px}
small{display:block;margin-top:9px;color:#c8dccd}
div{position:fixed;pointer-events:none;outline:2px solid #17b9ff;z-index:2147483646}
i{position:absolute;right:-7px;bottom:-7px;border:2px solid white;background:#008cd6;width:13px;height:13px;border-radius:50%;pointer-events:auto;cursor:nwse-resize;touch-action:none}
fieldset{border:none;border-top:1px solid #ffffff30;margin:12px 0 0;padding:8px 0}
label{display:flex;align-items:center;justify-content:space-between;margin:6px 0}
select,label input{box-sizing:border-box;width:146px;border:0;background:#fff9df;color:#203c32;border-radius:6px;height:30px;padding:3px 7px;font-size:14px}
footer button{padding:7px 8px}
</style><aside><button id="toggle">✎ 编辑页面</button>
<section hidden><p></p><button id="minus">−</button><input aria-label="缩放" type="range" min="10" max="400"><button id="plus">＋</button>
<footer><button id="parent">选上层</button><button id="reset">还原</button><button id="undo">撤销</button><button id="redo">重做</button></footer>
<fieldset hidden>
<button id="edit">双击文字或点此修改</button>
<label>字体<select id="font-family"><option value="">原字体</option><option value="PingFang SC, Microsoft YaHei, sans-serif">黑体</option><option value="Songti SC, SimSun, serif">宋体</option><option value="Kaiti SC, KaiTi, serif">楷体</option><option value="HYJieLongTaoHuaYuan, serif">桃花源</option><option value="NotoSerifSC, serif">思源宋体</option><option value="SourceHanSansCN, sans-serif">思源黑体</option></select></label>
<label>字号 px<input type="number" min="6" max="400" id="font-size"></label>
<label>颜色<input type="color" id="color"></label>
<label>粗细<select id="font-weight"><option value="">默认</option><option value="300">细体</option><option value="400">常规</option><option value="600">半粗</option><option value="700">粗体</option><option value="900">特粗</option></select></label>
<label>行距倍数<input type="number" min="0.5" max="5" step="0.1" id="line-height"></label>
<label>对齐<select id="text-align"><option value="">默认</option><option value="left">左对齐</option><option value="center">居中</option><option value="right">右对齐</option><option value="justify">两端对齐</option></select></label>
<button id="clear">恢复原格式</button></fieldset>
<small>拖动移位 · 拉蓝点缩放 · 本机自动保存</small>
<footer><button id="save">导出样式</button><button id="backup">备份</button><button id="dock">换边</button></footer></section></aside><div hidden><i></i></div>`;
const panel = root.querySelector('section')!;
const box = root.querySelector('div')!;
const slider = root.querySelector('input')!;
const toggle = root.querySelector('button')!;
const style = document.head.appendChild(document.createElement('style'));
let selected:Element|null = null, id = '';
const current = ():Layout[string] => layout[id] || {x:0,y:0,s:100};
const fields=root.querySelector('fieldset')!;
const controls=fields.querySelectorAll<HTMLInputElement|HTMLSelectElement>('input,select');
const originals=new Map<HTMLElement,Node[]>();
let editing:HTMLElement|null=null;
function editable(el:Element|null):el is HTMLElement {
  return el instanceof HTMLElement && !el.querySelector('img,svg,canvas,button,input,a,video,iframe,div,p,section,ul,table') &&
    (!!el.textContent?.trim() || current().text!==undefined);
}
function sync(){
  fields.hidden=!editable(selected);
  if(fields.hidden || !selected)return;
  const css=getComputedStyle(selected);
  const size=parseFloat(css.fontSize);
  const rgb=css.color.match(/\d+/g);
  const defaults:Record<string,string>={
    'font-size':String(Math.round(size)),
    'line-height':String(+(parseFloat(css.lineHeight)/size || 1.2).toFixed(2)),
    color:'#'+rgb?.slice(0,3).map(v=>Number(v).toString(16).padStart(2,'0')).join('')
  };
  controls.forEach(c=>c.value=defaults[c.id] || current().format?.[c.id] || '');
}
function render(){
  for(const [el,nodes] of originals){
    if(el===editing)continue;
    if(el.isConnected && [...Object.entries(layout)].some(([path,row])=>
      row.text!==undefined && el.matches(path) && el.textContent===row.text))continue;
    el.replaceChildren(...nodes);
    originals.delete(el);
  }
  style.textContent = Object.entries(layout).map(([selector,{x,y,s,format,text}]) =>{
    const el=document.querySelector(selector);
    if(text!==undefined && el instanceof HTMLElement && el!==editing){
      if(!originals.has(el)){
        originals.set(el,Array.from(el.childNodes));
        if(el.matches('.cover__title')){
          el.replaceChildren(...text.split(/([智惠])/).map(part=>{
            if(part!=='智' && part!=='惠')return part;
            const em=document.createElement('em');
            em.appendChild(document.createElement('span')).textContent=part;
            return em;
          }));
        }else el.textContent=text;
      }
    }
    const rules=Object.entries(format||{}).map(([k,v])=>k+':'+v+' !important;').join('');
    const pose=x||y||s!==100?'translate:'+x+'px '+y+'px !important;scale:'+s+'% !important;':'';
    return selector+'{'+pose+(text!==undefined?'white-space:pre-wrap!important;min-height:1em;':'')+'}'+
      (rules?selector+', '+selector+' :is(em,strong,b,i,span,small):not(.cover__title em > span){'+rules+'}':'');
  }).join('\n');
  slider.value = String(current().s);
  root.querySelector('p')!.textContent = selected ?
    current().s+'% · '+(selected.classList[0] || selected.tagName) : '点击文字、插图或图表';
}
function select(el:Element|null){
  editing?.blur();
  selected = el;
  id = '';
  while(el && !el.matches('[data-screen]')){
    id = ' > '+el.localName+':nth-child('+(Array.from(el.parentElement!.children).indexOf(el)+1)+')'+id;
    el = el.parentElement;
  }
  if(el) id = '#'+CSS.escape(el.id)+id;
  render();sync();
}
function frame(){
  if(panel.hidden) return;
  box.hidden = !selected?.isConnected;
  if(selected){
    const {left,top,width,height} = selected.getBoundingClientRect();
    Object.assign(box.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'});
  }
  requestAnimationFrame(frame);
}
function remember(){
  future.length=0;
  history.push(JSON.stringify(layout));
  if(history.length>100)history.shift();
}
function restore(from:string[],to:string[]){
  if(!from.length)return;
  to.push(JSON.stringify(layout));
  layout=JSON.parse(from.pop()!);
  save();sync();
}
function save(){
  render();
  localStorage.setItem(key,JSON.stringify(layout));
}
function zoom(s:number){
  if(!selected) return;
  layout[id] = {...current(),s:Math.max(10,Math.min(400,Math.round(s)))};
  save();
}
slider.onpointerdown = remember;
slider.onkeydown = remember;
slider.oninput = () => zoom(+slider.value);
toggle.onclick = () => {
  panel.hidden = !panel.hidden;
  toggle.textContent = panel.hidden ? '✎ 编辑页面' : '完成 · 预览';
  document.body.classList.toggle('market-editing',!panel.hidden);
  box.hidden = true;
  frame();
};
document.head.appendChild(document.createElement('style')).textContent =
  '.market-editing [data-screen] :is(img,svg,h1,h2,h3,p,figure,canvas){pointer-events:auto!important}.market-editing [data-screen] *{cursor:move!important;user-select:none!important}.market-editing [data-screen] [contenteditable],.market-editing [data-screen] [contenteditable] *{cursor:text!important;user-select:text!important;-webkit-user-select:text!important}';
root.querySelector('aside')!.onclick = e => {
  switch((e.target as Element).id){
    case 'plus': remember(); zoom(current().s+5); break;
    case 'minus': remember(); zoom(current().s-5); break;
    case 'reset': remember(); delete layout[id]; save();sync(); break;
    case 'undo': restore(history,future); break;
    case "redo": restore(future,history); break;
    case "edit": begin(); break;
    case "clear": remember();delete current().format;save();sync(); break;
    case "backup": {const a=document.createElement("a");a.download="market-edits.json";a.href=URL.createObjectURL(new Blob([JSON.stringify(layout,null,2)]));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}  break;
    case 'parent': if(selected?.parentElement?.closest('[data-screen]') && !selected.parentElement.matches('[data-screen]')) select(selected.parentElement); break;
    case 'dock': {
      const a=root.querySelector('aside')!;
      a.style.left=a.style.left?'':'14px'; a.style.right=a.style.left?'auto':'14px'; break;
    }
    case 'save': {
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([style.textContent || ''],{type:'text/css'}));
      link.download='market-layout.css'; link.click(); setTimeout(()=>URL.revokeObjectURL(link.href),1000);
    }
  }
};
function target(e:Event){
  const t=e.target as Element;
  return t.closest('[data-screen]') && !panel.hidden;
}
window.addEventListener('click',e=>{
  if(editing?.contains(e.target as Node))return;
  if(target(e)){e.stopImmediatePropagation();e.preventDefault()}
},true);
window.addEventListener('pointerdown',e=>{
  if(editing?.contains(e.target as Node))return;
  const resize=e.composedPath()[0]===root.querySelector('i');
  if(e.button || (!resize && !target(e))) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if(!resize){
    const t=e.target as Element;
    const block=t.closest('svg,h1,h2,h3,h4,h5,h6,p,button');
    const candidate=block && (block.matches('svg') || editable(block)) ? block : t;
    select(t.matches('[data-screen]')?null:candidate);
  }
  if(!selected) return;
  const {x,y,s}=current();
  const rect=selected.getBoundingClientRect();
  let moved=false;
  function move(p:PointerEvent){
    const dx=p.clientX-e.clientX, dy=p.clientY-e.clientY;
    if(!moved){if(Math.hypot(dx,dy)<3)return; remember(); moved=true}
    if(resize) zoom(s*(1+2*(dx*rect.width+dy*rect.height)/Math.max(1,rect.width**2+rect.height**2)));
    else {layout[id]={...current(),x:x+dx,y:y+dy,s};render()}
  }
  function end(){
    window.removeEventListener('pointermove',move);
    window.removeEventListener('pointerup',end);
    window.removeEventListener('pointercancel',end);
    if(moved)save();
  }
  window.addEventListener('pointermove',move);
  window.addEventListener('pointerup',end);
  window.addEventListener('pointercancel',end);
},true);

controls.forEach(c=>{
  let started=false;
  c.oninput=()=>{
    if(!selected || !c.validity.valid || (c instanceof HTMLInputElement && !c.value))return;
    if(!started){remember();started=true}
    const format={...current().format};
    if(c.value)format[c.id]=c.value+(c.id==='font-size'?'px':'');
    else delete format[c.id];
    layout[id]={...current(),format};
    save();
  };
  c.onchange=c.onblur=()=>{started=false};
});
function begin(){
  if(editing || !editable(selected))return;
  const el=selected, selector=id;
  // Keep the original inline elements for reset, without cloning event handlers.
  if(!originals.has(el)){
    const nodes=Array.from(el.childNodes);
    originals.set(el,nodes);
    el.replaceChildren(...nodes.map(n=>n.cloneNode(true)));
  }
  editing=el;
  el.contentEditable='plaintext-only';
  el.focus({preventScroll:true});
  window.getSelection()?.selectAllChildren(el);
  let changed=false;
  function input(){
    if(!changed){remember();changed=true}
    layout[selector]={...current(),text:el.innerText};
    localStorage.setItem(key,JSON.stringify(layout));
  }
  el.addEventListener('input',input);
  el.addEventListener('blur',()=>{
    el.removeEventListener('input',input);
    el.removeAttribute('contenteditable');
    editing=null;
    render();sync();
  },{once:true});
}
window.addEventListener('dblclick',e=>{
  if(!target(e) || editing)return;
  e.preventDefault();e.stopImmediatePropagation();begin();
},true);
window.addEventListener('keydown',e=>{
  if(panel.hidden || e.isComposing)return;
  if(editing){
    e.stopImmediatePropagation();
    if(e.key==='Escape'||(e.key==='Enter'&&(e.metaKey||e.ctrlKey))){
      e.preventDefault();editing.blur();
    }
  }else if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z' && !root.activeElement?.matches('input')){
    e.preventDefault();
    if(e.shiftKey)restore(future,history);else restore(history,future);
  }
},true);
render();
