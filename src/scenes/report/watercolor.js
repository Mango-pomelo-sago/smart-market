export function initWatercolor(root, { $, all, line, box, tabs, tomato, textAt }) {
const block=(id,markup)=>{let d=box('scene report');d.id=id;d.innerHTML=markup;return d}
const pic='/assets/report/water-market.webp'
let link=block('online','<div class=tag>设备追踪　/　普陀区 · 8 家受扶持菜场</div><h2>大屏亮了，数据接上了吗？</h2><div class=duo><div><div class=heroNum>6 <small>/ 8 家未接入</small></div><p>普陀区绩效评价报告逐家记录了数据对接情况。报告调研时，只有桂巷和甘泉接入，真如高陵也在另外六家之中。</p><div class=outcome aria-live=polite></div></div><div class=plugs></div></div><small>绿灯表示已接入，虚线表示未接入。这里指报告中的数据对接情况，不能据此判断单台秤是否工作或食品检测是否开展。来源　<a href="https://www.shpt.gov.cn/zhengwu/ysjxgl-czjzdgz/2026/9/201179/9f39b6c4c8c94341864472f4c364a9c9.pdf">普陀区绩效评价报告 · C313</a></small>')
$('#s12').append(link)
;['桂巷市场','甘泉农贸市场','枫桥农贸市场','洪新泰集市','永昌集市蓝田店','永昌集市龙盛店','永昌集市泰山店','真如高陵集市'].forEach((name,i)=>{let b=line('','button');b.innerHTML='<i></i>'+name;b.className=i<2?'live':'unplug';b.onclick=b.onfocus=b.onmouseenter=()=>{$('.outcome').textContent=name+'　·　'+(i<2?'已接入':'未接入');all('.plugs button').forEach(x=>x.classList.toggle('selected',x===b))};$('.plugs').append(b)})
all('.plugs button')[7].click()
const spend=block('spend','<small>来源　按原项目附录 3 转录 · <a href="https://shcm.gov.cn/shcm/6dd8def6-c67f-43c9-aa95-c260f7cdcd5d/92e63668-391c-45d4-b4eb-476854436376/20230706%E4%B8%AD%E5%85%B4%E9%95%87%E8%8F%9C%E5%9C%BA%E6%A0%87%E5%87%86%E5%8C%96%E6%94%B9%E9%80%A0%E5%B7%A5%E5%8F%AF%E6%8A%A5%E5%91%8A.pdf">中兴镇菜场标准化改造工程可研报告</a>（2023 年 7 月，第 40—44 页）。这里比较的是项目预算，不代表四家走访菜场的实际采购额。</small>')
$('#s14').append(spend)
let safety=block('checkfood','<div class=tag>食品安全　/　从摊位到快检间</div><h2>买来的番茄，能当场查农残吗？</h2><div class=duo><div><div class=tomscan>'+tomato(0)+'<i></i></div><small>快检场景示意</small></div><div class=local><div class=tabs><button class=active>真如高陵</button><button>阳普国和</button></div><p></p><small></small></div></div><small>目前没有四家菜场同一时期、同一口径的快检台账。以下数据分别来自不同年份和范围，不能换算成各店合格率。</small>')
$('#s15').prepend(safety)
tabs('.local .tabs',i=>{$('.local p').textContent=i?'早在 2015 年，国和与鞍山菜市场就设立了快检室，每日定时自查。2021 年，国和改造后的大屏已能展示食品检测结果。':'2025 年夏天，真如高陵集市的“百姓点检日”上，一位居民拿着刚买的番茄来查农残。监管人员在一楼快检间操作，现场能看到检测过程和结果。报道没有披露这颗番茄的具体读数。';$('.local small').innerHTML=i?'<a href="https://dzb.whb.cn/images/2017-02/06/2/20206.pdf">文汇报 · 2017 年 2 月</a>　<a href="https://dt.sheitc.sh.gov.cn/cms/gqdt/927.jhtml">上海市经信委 · 2021 年 10 月</a>':'<a href="https://www.shpt.gov.cn/zhengwu/zfkfr/2025zfkfy/2025/219/197876.html">上海普陀 · 2025 年 8 月 3 日</a>'})
$('.local button').click()
const lab=block('lab','<div class=tag>检测记录　/　上海 · 2024 年</div><h2>快检发现了多少条风险线索？</h2><div class=duo><div><div class=heroNum>18.8 <small>万次</small></div><p>上海市场监管部门全年开展的食品安全快检中，<b>3,225 次</b>筛检呈阳性，报告公布的阳性率为 <b>1.71%</b>。</p><p>快检给出的是风险线索。要判断食品是否合格，还要看相应的检验结果。</p></div><div><div class=lens><div>1.71%<small>快检筛检阳性率</small></div></div></div></div><h3>同一年，三类不同的抽检与监测任务</h3><small>以下为上海市市场监管局按总局计划完成的任务，与上方快检分属不同统计，不能当作快检阳性样品的后续去向。</small><div class=labrows></div><div class=readout aria-live=polite></div><small>各行按本项批次归一至 100%，金色为不合格或发现问题的批次，绿色为其余批次。点击或悬浮查阅。<br>来源　<a href="https://www.shanghai.gov.cn/cmsres/15/153ea97e27cb458f838917afe1e6549a/808873d709bd9e69e959dd8ccd14de84.pdf#page=7">上海市市场监管局 · 指标 6、8</a>　<a href="https://www.samr.gov.cn/spcjs/xxfb/art/2023/art_7e0ffa2fe3d14a74b3bb6277c3131320.html">市场监管总局 · 食品快检使用意见</a></small>')
safety.after(lab)
let archive=block('archive','<div class=tag>历史记录　/　杨浦 · 2016 年</div><h2>那一年，哪些菜品被下架？</h2><div class=duo><div><div class=eight></div><div class=reason></div></div><div><p>据《文汇报》报道，阳普公司旗下三家市场当年共查出 8 次不合格菜品，相关食品被要求下架、销毁。报道没有列出国和单店的次数。</p><small>同期，杨浦区市场监管局 13 个所队共开展快检 8,706 件次，125 件次呈阳性并复查。区级快检与三家市场记录分别统计。<a href="https://dzb.whb.cn/images/2017-02/06/2/20206.pdf">查阅 2017 年 2 月 6 日原报</a></small></div></div>')
lab.after(archive)
for(let i=0;i<8;i++){let b=line('','button');$('.eight').append(b);b.innerHTML=i<6?tomato(1):'<svg viewBox="0 0 40 40"><path fill="#408585" d="M20 1Q-9 35 20 39Q49 35 20 1"/><path stroke="#ffffcb" stroke-width="3" fill="none" d="M12 22Q9 29 16 32"/></svg>';b.setAttribute('aria-label',i<6?'蔬菜农残超标':'水发产品过氧化氢超标');b.onmouseenter=b.onfocus=b.onclick=()=>{all('.eight button').forEach((x,j)=>x.style.opacity=(j<6)===(i<6)?1:.34);$('.reason').textContent=i<6?'6 次 · 蔬菜农药残留超标（75%）':'2 次 · 水发产品过氧化氢超标（25%）'};if(!i)b.click()}
$('.reason').after(line('每个图标代表一次记录。番茄代指蔬菜，水滴代指水发产品。','small'))
const close=block('returnmeat','<div class=tag>尾声　/　回到开头</div><div class=duo><div><h2>那块病猪肉，在哪一关该被拦下？</h2><p>开篇的哈尔滨病猪肉事件里，记者沿着运猪车的路线追到了定点屠宰厂。那条路从上游通向餐桌。我们手里的小票，能不能沿原路查回去？</p><p>在上海走访时，我们取得的肉类小票能追到屠宰场。可查到一个厂名，离弄清这批肉有没有经过检疫、出了问题谁来处置，还有多远？</p><small><a href="https://www.thepaper.cn/newsDetail_forward_34673610">澎湃新闻 · 追踪濒死病猪宰销产业链</a><br>哈尔滨事件是报道的起点，没有证据显示涉事猪肉流入这四家上海菜场。</small></div><div class=finalticket><img src="'+$('.ticket img').src+'" alt="溯源小票插画"><h3>从餐桌往回查</h3><div class=steps><button>摊位</button><button>批发市场</button><button>屠宰场</button></div><p></p></div></div><h3 class=lastline>买菜的人想知道的，归根到底就两件事：这块肉从哪儿来？出了问题，谁能把它找回来？</h3>')
$('.end').after(close)
tabs('.steps',i=>{$('.finalticket p').textContent=['小票能否对应到具体摊位和购买时间？','进货记录能否找到这一批肉的供应商？','追到屠宰场，还要核对这一批肉的检疫记录。'][i]});$('.steps button').click()
let reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
if(!reduced){let running=false;const move=()=>{if(running)return;running=true;requestAnimationFrame(()=>{running=false;for(let el of [close,safety]){let r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.style.setProperty('--travel',((innerHeight-r.top)/(innerHeight+r.height)-.5).toFixed(3))}})};addEventListener('scroll',move,{passive:true});move()}
const lead=$('#s11')
lead.className='film'
lead.innerHTML='<div class="frame"><div class="backdrop" style="background-image:url('+pic+')"></div><div class="nextpic"></div><div class="wash"></div><div class="titlepage"><div class="folio">第三章　　上海 · 四家菜场走访</div><h1>智慧菜场<br>存在哪些问题？</h1><p>'+textAt(1,2)+'</p><a href="#s12">往下读　↓</a></div><img class="visitor" src="/assets/report/water-visitor.webp" alt=""><div class="waypoint"><div class=folio>第一站　/　电子大屏</div><h2>走进菜场，先抬头。</h2><p>大屏上滚动着菜价和检测结果。<br>买菜的人会停下来看吗？</p><div class="landmarks"></div></div><div class="scrollrule"><i></i></div></div>'
$('.landmarks').append(...['价目屏','电子秤','溯源小票'].map((name,i)=>{let a=line(name,'a');a.href='#s'+(13+i);return a}))

const pack=spend, ending=close
let values=[23.2,5.4,5,2.52,1.5,.9,.5,.5,.5],names=['普通智慧电子秤','识别电子秤','大数据分析平台','智慧客流采集','弱电布线','农残检测','管理平台','公示大屏','农贸展示'],units=['58 套 × 4,000 元','12 套 × 4,500 元','1 套 × 50,000 元','12 套 × 2,100 元','1 项 × 15,000 元','1 套 × 9,000 元','1 套 × 5,000 元','1 套 × 5,000 元','1 套 × 5,000 元']
const source=pack.lastElementChild
pack.innerHTML='<div class="folio">图 01　/　中兴镇菜场　·　智慧管理系统预算</div><div class=atlas><div><h2>每花 100 元，<br>约 71 元用在秤上</h2><p>40.02 万元的预算里，光是 70 套电子秤就占了 28.6 万元。相比之下，农残检测设备只有一套。</p><div class=ledger aria-live=polite></div><div class=items></div></div><div><svg class=orbs viewBox="0 0 620 570"></svg><small>内圆面积按金额绘制，外圈表示分组。悬浮或点按查看明细。</small></div></div>'
pack.append(source)
let groups=[[215,225,202,'称重设备　/　28.60 万','#b5dfc5'],[469,419,142,'数据与展示　/　6.50 万','#d7c4f2'],[473,130,108,'其余设备及布线','#ffd18f']]
groups[2]=[512,123,105,'采集、布线与检测','#ffd18f']
let pos=[[178,226,0],[326,301,0],[437,411,1],[478,121,2],[544,156,2],[536,94,2],[521,379,1],[532,420,1],[510,457,1]]
let svg=$('.orbs')
svg.innerHTML=groups.map(([x,y,r,t,c],k)=>'<g class="cluster" style="--c:'+c+'"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" fill-opacity=".145" stroke="'+c+'" stroke-opacity=".65"/><path id="round'+k+'" fill="none" d="M'+(x-r+21)+' '+y+'a'+(r-21)+' '+(r-21)+' 0 0 1 '+(2*r-42)+' 0"/><text fill="'+c+'" font-size="16" letter-spacing="1"><textPath href="#round'+k+'" startOffset="50%" text-anchor="middle">'+t+'</textPath></text>'+pos.map(([a,b,j],i)=>j!==k?'':'<g class=orb data-idx="'+i+'" tabindex="0" role="button" aria-label="'+names[i]+' '+values[i]+'万元" transform="translate('+a+' '+b+')"><circle r="'+Math.sqrt(values[i])*22+'" fill="'+c+'"/><text text-anchor="middle" y="'+(i<3?-6:5)+'" font-size="'+(i?16:25)+'" font-weight="bold">'+(i<3?['普通智慧秤','识别秤','分析平台'][i]:'0'+(i+1))+'</text>'+(i<3?'<text text-anchor="middle" y="'+(i?19:34)+'" font-size="'+(i?17:30)+'">'+values[i]+' 万</text>':'')+'</g>').join('')+'</g>').join('')
const tip=line('','output');tip.className='floatnote';tip.hidden=true;root.querySelector('.paper').append(tip)
function hover(el,txt,fn){el.onpointermove=e=>{if(e.pointerType!=='mouse')return;tip.textContent=txt;tip.hidden=false;tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-10,e.clientX+14))+'px';tip.style.top=Math.max(5,e.clientY-tip.offsetHeight-15)+'px'};el.onpointerleave=()=>tip.hidden=true;el.onfocus=el.onmouseenter=el.onclick=fn;el.onkeydown=e=>{if(e.key==='Enter')fn()}}
addEventListener('scroll',()=>tip.hidden=true,{passive:true})
names.forEach((name,i)=>{let b=line('0'+(i+1)+' '+name,'button');$('.items').append(b);let v=values[i],pct=(100*v/40.02).toFixed(2)+'%',g=$('.orb[data-idx="'+i+'"]')
function pick(){all('.orb').forEach(el=>el.classList.toggle('chosenOrb',el===g));all('.items button').forEach(el=>el.classList.toggle('active',el===b));$('.ledger').innerHTML='<small>'+name+'　·　'+units[i]+'</small><div>'+v.toFixed(2)+' 万元<em>'+pct+'</em></div>'}
hover(g,name+'　'+v+' 万元　'+pct,pick);b.onclick=b.onmouseenter=b.onfocus=pick;if(i===0)pick()})
const stats=[['监督抽检',4101,121],['评价性抽检',1544,8],['风险监测',817,26]]
let chart=$('.labrows');chart.innerHTML=''
let controls=box('switcher');chart.before(controls)
controls.innerHTML='<button class=active>全部批次</button><button>放大前 4%</button><span>● 问题批次　 <i>● 其余批次</i></span>'
let axis=box('axis');chart.after(axis)
stats.forEach(([n,a,b],i)=>{let row=line('','button'),pct=(100*b/a).toFixed(2);row.innerHTML='<span>'+n+'</span><i><u></u></i><strong>'+pct+'%</strong>';chart.append(row)
hover(row,n+'　'+b+' / '+a.toLocaleString()+' 批次',()=>{all('.labrows button').forEach(x=>x.classList.toggle('hot',x===row));$('.readout').innerHTML='<strong>'+n+'</strong>　'+a.toLocaleString()+' 批次中，<b>'+b+'</b> 批次'+(i===2?'发现问题':'不合格')+'，均已处置。'})})
function zoom(z){all('.labrows u').forEach((u,i)=>u.style.width=stats[i][2]/stats[i][1]*(z?2500:100)+'%');axis.replaceChildren(...Array.from({length:5},(_,i)=>line(i*(z?1:25)+'%','span')))}
tabs('.switcher',zoom);zoom(0);$('.labrows button').click()
let lens=$('.lens');lens.outerHTML='<div class=radial><svg viewBox="0 0 300 300">'+Array.from({length:200},(_,i)=>'<path d="M150 12v'+(i%10?13:22)+'" transform="rotate('+i*1.8+' 150 150)" stroke="#9ac5b4" stroke-opacity=".55" stroke-width="1.5"/>').join('')+'<circle cx="150" cy="150" r="107" fill="none" stroke="#43675f" stroke-width="19"/><circle cx="150" cy="150" r="107" fill="none" stroke="#ffcd77" stroke-width="20" transform="rotate(-90 150 150)" pathLength="100" stroke-dasharray="1.71 100"/></svg><div><strong>1.71%</strong><br>快检筛检阳性率</div></div>'
let plugs=$('.plugs')
all('.plugs button').forEach((b,i)=>{b.querySelector('i').innerHTML='<svg viewBox="0 0 72 58"><rect x="8" y="5" width="56" height="38" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M36 43V51M23 52H49" stroke="currentColor" stroke-width="3"/><path d="'+(i<2?'M19 25h8l4-7 7 13 4-6h11':'M22 25h9m10 0h9')+'" stroke="currentColor" fill="none" stroke-width="3"/></svg>'})
$('.outcome').before(line('绿灯已接入　/　灰色未接入','small'))
link.lastElementChild.firstChild.textContent='报告记录的是数据对接情况，不能据此判断单台秤是否工作或食品检测是否开展。来源　'
$('.lastline').textContent='这块肉从哪儿来？出了问题，谁能把它找回来？'
ending.insertAdjacentHTML('afterbegin','<div class="road"><div>回到开篇　/　哈尔滨</div></div>')
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let ticking=false
function paint(){ticking=false;let h=innerHeight,r=lead.getBoundingClientRect(),p=Math.min(1,Math.max(0,(62-r.top)/Math.max(1,r.height-h+62))),fade=Math.min(1,Math.max(0,(p-.16)/.63));fade=fade*fade*(3-2*fade)
$('.waypoint').style.visibility=fade>.42?'visible':'hidden';$('.titlepage').style.visibility=fade<.64?'visible':'hidden';lead.style.setProperty('--pan',p);lead.style.setProperty('--mix',fade);lead.style.setProperty('--out',Math.max(0,1-fade*1.7));lead.style.setProperty('--in',Math.max(0,fade*1.8-.8))
if(!reduce){let y=ending.getBoundingClientRect().top;ending.style.setProperty('--sky',Math.min(1,Math.max(0,1-y/h)))}}
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(paint)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);paint()
}
