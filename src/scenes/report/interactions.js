import { initWatercolor } from './watercolor.js';
import { SCREEN_STOP, SCALE_ORIENTATION, RECEIPT_OBS, USE_LADDER, INTERVIEW_COUNTS, INTERVIEW_TOTAL, fmt } from '../../data/observations';
import { FOOD_SAFETY_2026Q3 } from '../../data/food-safety';
export function initReport(root) {
const $=x=>root.querySelector(x),all=x=>[...root.querySelectorAll(x)],reviews=[{"id":1,"market":"阳普国和","date":"2026.11.4","stars":0.5,"topics":["价格","服务"],"text":"里面卖半成品那个女的，恶意乱收费。现在小年轻不愿意去菜场，就是这种人恶意收费，欺负人看不懂称。"},{"id":2,"market":"阳普国和","date":"2026.11.6","stars":4,"topics":["环境","品类"],"text":"干干净净的菜场，面积挺大的，蔬菜水产熟食应有尽有"},{"id":3,"market":"阳普国和","date":"2026.8.7","stars":0.5,"topics":["价格","服务"],"text":"这家菜场是真的贵的离谱，堪称是抢钱，一个迷你小西瓜卖十元一斤，盒马也才5块多一斤，而且态度还差的要命。这都什么年代了还有商家强买强卖，真的是黑"},{"id":4,"market":"阳普国和","date":"2026.4.28","stars":4,"topics":["品类"],"text":"一家菜场，路边门面还有很多熟菜可以选"},{"id":5,"market":"阳普国和","date":"2025.12.2","stars":5,"topics":["品类"],"text":"国和路这家菜场外面有蛮多熟食店的，菜场里面的摊位也蛮多的，买菜还是蛮方便的"},{"id":6,"market":"阳普国和","date":"2025.11.1","stars":3.5,"topics":["环境","品类"],"text":"国和菜场环境挺干净的，摊位品类也很多"},{"id":7,"market":"阳普国和","date":"2025.5.16","stars":5,"topics":["环境","价格"],"text":"市场里面品种挺多的，价格还挺实惠的，环境比较喧嚣热闹，总体感觉还可以"},{"id":8,"market":"阳普国和","date":"2025.3.29","stars":0.5,"topics":["质量"],"text":"一小时前买了75元鱼，送的葱，到家烹调前洗了葱，手掌上留有的全是黑绿色的颜色，查询了才知道是有毒葱，太吓人了，咋有这样的摊位啊！"},{"id":9,"market":"阳普国和","date":"2025.2.5","stars":4,"topics":["环境"],"text":"也是一个样板菜场，今年春节期间新闻频道有几秒的报道，周边全是三十年以上的成熟小区，人口密度大，因此菜场生意非常好，菜场的管理也比较走在前面，干净整洁"},{"id":10,"market":"阳普国和","date":"2024.12.21","stars":4,"topics":["品类","价格","质量"],"text":"品类比较丰富，相比外面物价稍高，东西还是比较新鲜的"},{"id":11,"market":"阳普国和","date":"2024.8.28","stars":3,"topics":["环境","品类","价格"],"text":"印象中的国和路菜场管理一流，干净卫生，品种繁多。但是不得不说，家常菜的成本属于不便宜的，或许贵有贵的道理吧！"},{"id":12,"market":"阳普国和","date":"2024.3.15","stars":3.5,"topics":["价格"],"text":"算是个网红菜场了，一直上电视，菜价属于偏贵的"},{"id":13,"market":"阳普国和","date":"2024.3.15","stars":5,"topics":["价格","环境","品类","质量"],"text":"菜品质量很好，种类也是比较多的，环境卫生还不错，价格也还可以"},{"id":14,"market":"阳普国和","date":"2024.2.10","stars":0.5,"topics":["质量"],"text":"今天年初一想买点草莓，回到家准备清洗竟然有这么个大的已经腐烂的"},{"id":15,"market":"阳普国和","date":"2023.12.12","stars":3.5,"topics":[],"text":"每日新闻中有介绍集市的特点与产品，有空过来验证一下"},{"id":16,"market":"阳普国和","date":"2023.12.2","stars":0.5,"topics":["服务"],"text":"服务一塌糊涂，还搞什么外卖"},{"id":17,"market":"阳普国和","date":"2023.1.29","stars":4.5,"topics":["品类","环境","科技"],"text":"品种丰富，被市场入口内的显示屏震撼了，分布注明，环境卫生很好"},{"id":18,"market":"阳普国和","date":"2022.2.14","stars":4.5,"topics":["价格","质量","服务","环境"],"text":"市场价格有点高，但有品质保障，买放心，而且售后服务不错。环境不错、管理还蛮严格的"},{"id":19,"market":"阳普国和","date":"2022.2.1","stars":0.5,"topics":["价格","服务"],"text":"态度差不说，里面的价格是周边最贵的吧？"},{"id":21,"market":"花木樱花","date":"2026.7.21","stars":4,"topics":["价格","品类"],"text":"感觉摊位也不是很多，菜的价格也比外面稍微贵点，里面品种还是蛮多的"},{"id":22,"market":"花木樱花","date":"2026.6.25","stars":5,"topics":["价格","环境","品类"],"text":"比超市还要干净，环境整洁敞亮，分区清晰，一应俱全。价格是比超市贵的。"},{"id":23,"market":"花木樱花","date":"2026.10.30","stars":4,"topics":["价格","环境","品类"],"text":"整修以后环境整洁了不少，买菜还是舒适方便的，菜价水平也相对偏高。二楼以前还有粮油杂货缝纫铺等，现在被一家宁波餐厅整包了，好像有点单一了"},{"id":24,"market":"花木樱花","date":"2026.11.24","stars":3.5,"topics":[],"text":"有一个类似于平价的区域，虽然看上去不怎么热闹吧，但感觉弄得还可以"},{"id":25,"market":"花木樱花","date":"2026.11.16","stars":4.5,"topics":["价格","科技"],"text":"之前关了好久，重新开放的时候感觉整个feel都不一样了，很有现代化的感觉，就是价格也相对高一些"},{"id":26,"market":"花木樱花","date":"2026.10.20","stars":4.5,"topics":["品类","环境","价格"],"text":"改建了不少时间，现在业态更丰富了，环境改善了不少。最重要的是，项目家门口的生鲜超市，菜场价格还是有优势的"},{"id":27,"market":"花木樱花","date":"2026.9.20","stars":3.5,"topics":["价格","品类"],"text":"左手拐角海鲜贵不划算的，楼上开了个大酒楼奇奇怪怪的，以前上面卖针头线脑裁缝师傅维修布料多好可惜了。"},{"id":28,"market":"花木樱花","date":"2026.9.6","stars":4,"topics":["环境","品类"],"text":"一楼的摊位不算太多，但是品种还算挺全的，环境挺干净的。"},{"id":29,"market":"花木樱花","date":"2026.9.2","stars":3.5,"topics":["价格"],"text":"1楼进门右边一块是平价素菜，价格比较亲民。左边和原来一样，菜价比较高。"},{"id":30,"market":"花木樱花","date":"2026.8.1","stars":5,"topics":["价格","服务"],"text":"大门进去右边都是性价比很高的日常蔬菜，新鲜也便宜，所有摊位服务都很好，想怎么切就给你怎么切"},{"id":31,"market":"花木樱花","date":"2026.7.25","stars":4.5,"topics":["环境","价格","品类"],"text":"改造重开后成了花木片区的“网红菜场”，环境整洁明亮，最大亮点是平价菜区，菜价明显低于周边超市，是实打实的民生工程"},{"id":32,"market":"花木樱花","date":"2026.7.22","stars":3.5,"topics":["价格","科技","管理"],"text":"先行营业的菜市场有“真的”平价肉摊，但仅坚持了一星期就彻底歇业了，猜是街道安排来捧场的。有所谓的平价蔬菜，其实就是处理不那么新鲜的蔬菜，但明码标价做得很好。菜市场门口有公平秤，试了下不会操作，也无工作人员可查询。有市场统一制作的价格牌，可惜时间久了，有部分看不清楚了，市场管理者也不做检查督促，久而久之是不是会不再明码标价待观察。"},{"id":33,"market":"花木樱花","date":"2026.7.10","stars":0.5,"topics":["质量","价格"],"text":"避雷后面猪肉旁边的海鲜店，他家的虾都是死的，还贼贵"},{"id":34,"market":"花木樱花","date":"2026.7.2","stars":0.5,"topics":["品类","管理"],"text":"花木行政区，造了一个这个段位的城市新市集是我万万没想到的，面子工程大于实用性，门面一看都是关系户，市集里几乎没有什么可买，与改造前的烟火样差一个织女星距离。这里是浦东很富裕的街道，管理者和领导们多为居民考虑考虑"},{"id":35,"market":"花木樱花","date":"2026.4.20","stars":4,"topics":["价格","环境"],"text":"东西比以前的小贵一点，环境很好"},{"id":36,"market":"花木樱花","date":"2026.3.31","stars":3.5,"topics":["环境"],"text":"目前大致看了一下，改造不成功，环境变化及设计落后，串味的现象也很严重。对于招商情况看上去也不行，呵呵了"},{"id":38,"market":"真如高陵","date":"2026.11.14","stars":2,"topics":["环境","管理"],"text":"冷冷清清。开设的内容面面俱到，实际使用价值却不大，再看这次集市门面的设计，是为了漂亮还是为了砸钱？最简单的，去闻一下直达电梯里的味道，有人管理吗？"},{"id":39,"market":"真如高陵","date":"2026.12.5","stars":3.5,"topics":["品类","环境"],"text":"专门冲着网上的网红菜场来，到了还是挺失望的。因为要开新店，区域围着绿色施工围挡，空气也不好。不过烟火气还是有的，店都在。"},{"id":40,"market":"真如高陵","date":"2026.10.5","stars":5,"topics":["环境","品类"],"text":"不像普通菜场，更像一个干净又有氛围感的室内小镇，里面还有很多早餐小吃店"},{"id":41,"market":"真如高陵","date":"2026.10.21","stars":3.5,"topics":["价格","品类"],"text":"价格不便宜但是一次性能买到基本的海鲜蔬果肉食"},{"id":42,"market":"真如高陵","date":"2026.10.20","stars":3,"topics":["管理"],"text":"网红菜市场，硬件升级了，但软件还是没啥提升，既然品牌扩张了，就该管理起来"},{"id":43,"market":"真如高陵","date":"2026.10.11","stars":3.5,"topics":["价格"],"text":"这菜场价格偏贵，以后不去了，性价比没有"},{"id":44,"market":"真如高陵","date":"2026.8.4","stars":2.5,"topics":["价格"],"text":"这个菜市场的东西比门口路边的餐铺要贵1/5，冷冷清清，真的是市政门面工程，没啥人的和以前的高陵菜场人气差多了"},{"id":45,"market":"真如高陵","date":"2026.6.18","stars":3.5,"topics":["环境"],"text":"改建后还是挺有特色的，门口的商铺很冷落，没太多东西逛，弄得也不是特别干净地上有点滑的"},{"id":46,"market":"真如高陵","date":"2026.12.2","stars":3,"topics":["环境","管理"],"text":"网红市场过誉了，消费和维护都托不起高质量的网红菜场概念，产品和环境显得有点low"},{"id":47,"market":"真如高陵","date":"2026.11.24","stars":5,"topics":["品类","环境","价格","服务"],"text":"品类特别齐全，摊位排布整齐，大部分摊主都很实在，称重公道，菜价亲民"},{"id":48,"market":"真如高陵","date":"2026.11.14","stars":4.5,"topics":["品类"],"text":"品种丰富，早上9点来的，人不是很多"},{"id":49,"market":"真如高陵","date":"2026.11.2","stars":5,"topics":["环境","价格"],"text":"第一次路过来打卡网红集市！进去后发现装修很复古很有老上海的风格！别的感觉价格不是便宜对比外面"},{"id":50,"market":"真如高陵","date":"2026.10.25","stars":4.5,"topics":["品类"],"text":"菜比较多的，而且还是比较新鲜的，半成品菜蛮多的，买回来自己加工一下，比较方便的"},{"id":51,"market":"真如高陵","date":"2026.10.11","stars":3.5,"topics":["价格","环境","品类"],"text":"这里算是一个网红市场了，卫生很干净，里面有菜、肉、海鲜各种摊位，布局也很合理，东西种类很齐全，但是价格相较一般菜场感觉要贵不少"},{"id":52,"market":"真如高陵","date":"2026.10.9","stars":4.5,"topics":["价格","环境"],"text":"比较高规格的菜市场综合体，价格在真如属于偏高，优点环境不错，缺点整体性价比不高"},{"id":53,"market":"真如高陵","date":"2026.10.3","stars":4.5,"topics":["环境","服务","价格"],"text":"本来冲着热闹来的，环境比较好，地面也比较干净，服务方面更是热情。没什么特别惊艳的摊位，但性价比还是比较高"},{"id":55,"market":"乌中市集","date":"2026.12.19","stars":2,"topics":["环境","品类","价格"],"text":"超级小一个菜场，五到十分钟上下两层楼逛完，还没电梯。东西品种也不多，摆的挺好的，估计不便宜。"},{"id":56,"market":"乌中市集","date":"2026.7.25","stars":5,"topics":["质量","价格","服务"],"text":"东西都很新鲜，价格比家附近的菜场略贵一点点。老板们的外语很流利，时不时会有老外进来转转。"},{"id":57,"market":"乌中市集","date":"2026.12.7","stars":5,"topics":["环境","价格"],"text":"市场里很干净，蔬菜瓜果也摆得很整齐，价格比一般的菜市场要贵上一点，但卖相更好"},{"id":58,"market":"乌中市集","date":"2026.12.11","stars":4.5,"topics":["环境"],"text":"现在热度已经没有以前那么高了，但难能可贵的是依旧保持着开业以来的干净与整洁"},{"id":59,"market":"乌中市集","date":"2026.12.14","stars":4,"topics":["品类"],"text":"地方真的不大！虽然房子修得挺有特色，但真正体现菜市场功能的摊位并不是很多。网红打卡的不少，住在周边的老百姓真正来这里买菜的可能并不是很多。旁边要是有大型的菜市场，可能还是会更愿意去那种。"},{"id":60,"market":"乌中市集","date":"2026.12.11","stars":4.5,"topics":["价格"],"text":"其实价格也不算贵了，比起社区菜市场甚至还便宜，不知道节假日会不会涨价"},{"id":61,"market":"乌中市集","date":"2026.12.4","stars":0.5,"topics":["环境","管理","价格"],"text":"门头装修复古吸睛，适合拍照打卡。但菜场里面却落差巨大，纸箱、泡沫箱随意堆放，明显管理松散；且菜价偏高、菜品新鲜度一般。"},{"id":62,"market":"乌中市集","date":"2026.11.24","stars":5,"topics":["环境","品类","管理"],"text":"整体环境非常整洁，种类很齐全，菜场一看就是管理很严格，旁边还有一个投诉机制的公示"},{"id":63,"market":"乌中市集","date":"2026.11.13","stars":3,"topics":["环境","价格"],"text":"也就是一个非常普通的菜市场，莫名其妙带火了，现在算是比较干净卫生，里面的菜品和外面价格也差不多"},{"id":64,"market":"乌中市集","date":"2026.11.7","stars":3.5,"topics":["环境","品类"],"text":"网红菜场，外国人都来打卡，菜场是很干净，就是品种太少了，熟菜卖相也不灵"},{"id":65,"market":"乌中市集","date":"2026.11.3","stars":5,"topics":["环境","管理"],"text":"这家菜市场人很少，里面收拾的非常干净，能管理和经营的这么好，可见倾注了很大的精力"},{"id":66,"market":"乌中市集","date":"2026.10.30","stars":4.5,"topics":["品类","价格"],"text":"开在梧桐区的网红菜场，品种不多，价格偏贵"},{"id":67,"market":"乌中市集","date":"2026.10.8","stars":0.5,"topics":["服务"],"text":"花店老板非常拽，买个小菊花拍了几分钟照片，老板说你们别在这拍照，你们这样客人都不来了"},{"id":68,"market":"乌中市集","date":"2026.9.21","stars":3.5,"topics":["品类","环境"],"text":"地方很小，各个品类就一个卖家，没有竞争也称不上集市吧。网上一直捧，说是不像传统菜场脏乱。那大概率是逛的地方不对，现在热闹点的地方，菜市场都是很干净的。这个市集就是个噱头吧，高级地段的点缀。"},{"id":69,"market":"乌中市集","date":"2026.9.11","stars":3.5,"topics":["品类","价格"],"text":"市集里的蔬菜摊位很少，而且菜也有点焉焉的。花铺挺吸引人，看着花的品种也挺多，但是价格实在有点小贵。只是鲜花的话，叮咚和盒马的价格都比这里优惠。"}];
function tabs(sel,fn){const list=all(sel+' button');list.forEach((b,i)=>b.onclick=()=>{list.forEach(c=>c.classList.toggle('active',c===b));fn(i)})}
tabs('#s13 .tabs',i=>all('.screenwall img').forEach((e,j)=>e.style.opacity=i===0?'':(i===1)===(j<8)?1:.08))
const scaleGrid=$('.scales')
scaleGrid.innerHTML=Array.from({length:SCALE_ORIENTATION.total},(_,i)=>'<img class="'+(i<SCALE_ORIENTATION.side?'side':'')+'" src="/assets/observations/2.webp" alt="">').join('')
let turned=false
const turnText=()=>$('#turntext').textContent=turned?'转过来后，顾客就能看到读数':SCALE_ORIENTATION.sideRate+'% 的屏幕起初朝向一侧（'+SCALE_ORIENTATION.side+' / '+SCALE_ORIENTATION.total+' 台）'
turnText()
$('#turn').onclick=()=>{turned=!turned;all('.scales img').forEach((e,i)=>e.classList.toggle('side',!turned&&i<SCALE_ORIENTATION.side));turnText();$('#turn').textContent=turned?'还原现场 ↷':'请摊主转过来 ↶'}
const tomato=i=>'<svg data-i="'+i+'" viewBox="0 0 40 40" aria-hidden="true"><path fill="'+['#d65839','#81a04e','#efb24e'][i]+'" d="M19 9C2 3 -4 30 11 35Q22 41 32 33C45 18 32 4 19 9"/><path fill="#88311e" opacity=".17" d="M5 26Q24 42 36 18Q38 39 17 37Q7 36 5 26"/><path fill="#365d32" d="M20 9L17 2L21 1L22 8L32 6L25 11L29 15L20 12L14 17L16 11L8 8Z"/><path stroke="#ffedbf" stroke-linecap="round" stroke-width="3" d="M8 21Q8 18 11 16"/></svg>'
$('#farms').innerHTML=['真如高陵','阳普国和','乌中市集'].map((m,k)=>{let c=INTERVIEW_COUNTS[k];return '<div><h3>'+m+'<small>受访 '+c.n+' 人 · 提及 '+c.mentions+' 次</small></h3><div class=basket>'+c.items.map((d,i)=>tomato(i).repeat(d.rate)).join('')+'</div><div class=legend>'+c.items.map((d,i)=>'<span>'+tomato(i)+d.label+' '+(c.approx?'约 ':'')+d.rate+'% · '+d.count+' 次</span>').join('')+'</div></div>'}).join('')
function highlight(i){$('#farms').classList.toggle('fade',i>0);all('#farms svg').forEach(s=>s.classList.toggle('match',+s.dataset.i===i-1))}
let pinned=0;tabs('#filters',i=>highlight(pinned=i));all('#farms svg').forEach(s=>s.onmouseenter=()=>highlight(+s.dataset.i+1));$('#farms').onmouseleave=()=>highlight(pinned)
const row=(t,n,max,d='',tag='button')=>'<'+tag+' class=row><span>'+t+'</span><span class=bar><i style="width:'+100*n/max+'%"></i></span><strong>'+n+d+'</strong></'+tag+'>'

const markets=['全部菜场',...new Set(reviews.map(r=>r.market))],topics=['价格','环境','品类','服务','管理','质量','科技']
$('#markets').innerHTML=markets.map(m=>'<button>'+m+'</button>').join('')
let samples=[],index=0
function show(){let r=samples[index];$('#quote').replaceChildren();if(r){for(let [tag,v] of [['b',r.market],['p','“'+r.text+'”'],['small',r.date+'　'+r.stars+' 星　'+(index+1)+' / '+samples.length]]){let e=document.createElement(tag);e.textContent=v;$('#quote').append(e)} }else $('#quote').textContent='这家菜场的样本中没有这一话题。';$('#next').hidden=samples.length<2}
$('#next').onclick=()=>{index=(index+1)%samples.length;show()}
const shapes=[
['大白菜','#427339','M184 434 Q101 403 81 322 Q28 297 58 242 Q14 206 58 168 Q29 102 95 99 Q82 41 151 54 Q190 2 238 45 Q302 4 330 65 Q411 45 401 113 Q471 123 438 183 Q479 225 433 262 Q444 317 394 330 Q375 403 307 434Z','M183 430Q123 364 110 245Q168 368 226 406L244 185L265 402Q347 358 398 214Q387 355 305 432Z'],
['番茄','#eeb51d','M250 84 C84 2 -37 192 63 344 Q129 450 252 422 C412 469 519 265 434 142 Q375 45 250 84Z','M247 90Q231 50 252 15L272 21Q251 56 260 84Q308 45 373 66L289 96L341 133L256 110L196 146L220 103L122 82Q186 66 247 90'],
['茄子','#714575','M354 54 Q446 70 419 170 C379 362 243 461 119 418 C14 381 16 244 136 206 Q250 177 278 107 Q299 49 354 54Z','M350 70Q397 9 459 14L454 35Q401 31 376 74Q442 90 428 180L385 128L350 164L339 110L263 137Q278 58 350 70'],
['辣椒','#c44822','M411 94C513 207 369 372 211 395 Q98 421 17 362 C126 375 190 307 206 203 Q240 15 411 94Z','M358 85Q380 3 462 20L458 39Q388 33 386 95Q438 98 443 179L392 137L351 150L347 113L271 113Q301 66 358 85']]
const words='价格 环境 干净 网红 新鲜 摊位 品种 便宜 打卡 整洁 齐全 丰富 买菜 服务 平价 超市 熟食 菜品 品类 蔬菜 方便 管理 质量 装修 偏高 性价比 显示屏 海鲜 水产 电子秤 菜价 卫生 热闹 特色 复古 便民 种类 烟火气 生鲜 电梯 改造 品质 逛街 不贵 购物 实惠 半成品 拍照 明亮 改建 业态 设计 摆放 人气 一楼 肉类 小吃 熟菜 商户 水果 老板 方便 态度 路边 放心 标价 菜摊 集市 猪肉 公平 电子 商家 最贵 低于 收费 面积 小区 喧嚣 十元 西瓜 抢钱 乱收费 草莓 腐烂 不错 生意 春节 样板 烹调 一流 新闻 电视 物价 家常菜 成本 繁多 保障 外卖 产品 离谱 迷你 震撼 入口 查询 严格 便民 敞亮 分区 整修 改善 舒适 杂货 缝纫 餐厅 单一 二楼 开放 现代 门口 不划算 裁缝 维修 素菜 民生 营业 歇业 操作 统一 公示 检查 实用 落后 居民 花木 便捷 失望 冷冷清清 漂亮 空气 味道 氛围 早餐 小吃店 蔬果 肉食 硬件 升级 软件 品牌 商铺 偏贵 冷落 消费 维护 整齐 公道 上海 加工 布局 合理 高陵 地面 热情 热度 瓜果 外语 老外 开业 社区 涨价 门头 纸箱 堆放 松散 投诉 普通 外国人 经营 梧桐 花店 菊花 客人 竞争 传统 脏乱 高级 地段 鲜花 优惠 很小 不多 太少 两层楼 挺好 假日 吸睛 经营 地方'.split(' ')
let clouds=[]
function cloud(k){
if(clouds[k])return clouds[k]
let [name,color,d,leaf]=shapes[k],a=reviews.filter(r=>r.market===markets[k+1]),list=[...new Set(words)].map(w=>[w,a.filter(r=>r.text.includes(w)).length]).filter(x=>x[1]).sort((x,y)=>y[1]-x[1])
let ctx=document.createElement('canvas').getContext('2d'),path=new Path2D(d),cap=new Path2D(leaf),cells=new Uint8Array(125*115),pts=[]
for(let y=0;y<115;y++)for(let x=0;x<125;x++){let X=x*4,Y=y*4;if(!ctx.isPointInPath(path,X,Y)||k&&ctx.isPointInPath(cap,X,Y))cells[y*125+x]=1;else pts.push([x,y])}
let seed=794,rand=()=>((seed=seed*16807%2147483647)/2147483647)
let html='',angle=[-6,4,-9,-7][k],mid=[[248,216],[246,253],[215,270],[313,221]][k]
for(let [word,n] of list){
let f=15+[65,66,52,41][k]*Math.pow((n-1)/Math.max(1,list[0][1]-1),.8),best
if(n===1)f=k>=2?17:20
for(;f>=11&&!best;f-=3){
let W=Math.ceil((word.length*f+3)/4),H=Math.ceil((f+4)/4),score=Infinity
for(let j=0;j<2200;j++){let [x,y]=pts[Math.floor(rand()*pts.length)],x0=x-(W>>1),y0=y-(H>>1),s=(x*4-mid[0])**2+(y*4-mid[1])**2+rand()*20000
if(s>=score||x0<0||y0<0||x0+W>=125||y0+H>=115)continue
let ok=true
for(let l=y0;l<y0+H&&ok;l++)for(let t=x0;t<x0+W;t++)if(cells[l*125+t]){ok=false;break}
if(ok){score=s;best={x0,y0,W,H,f}}}}
if(!best)continue
let {x0,y0,W,H,f:size}=best
for(let l=y0;l<y0+H;l++)cells.fill(1,l*125+x0,l*125+x0+W)
html+='<text x="'+(x0*4+W*2-2)+'" y="'+(y0*4+H*2+size*.36-2)+'" font-size="'+size+'" opacity="'+(.66+.34*n/list[0][1])+'" data-word="'+word+'" data-n="'+n+'" tabindex="0" role="button" aria-label="'+word+'，'+n+'条">'+word+'</text>'}
return clouds[k]='<div class=fruit data-k="'+k+'" style="--juice:'+color+'"><svg viewBox="-10 -10 520 490"><g transform="rotate('+angle+' 250 240)"><path d="'+d+'" fill="currentColor" fill-opacity=".085" stroke="currentColor" stroke-opacity=".38" stroke-width="2"/><path d="'+leaf+'" fill="#54803e" opacity="'+(k?.94:.16)+'"/><g fill="currentColor" text-anchor="middle" font-weight="bold">'+html+'</g></g></svg><button class=label>'+markets[k+1]+' · '+a.length+' 条</button></div>'}
function draw(i){
let a=reviews.filter(r=>!i||r.market===markets[i]),groups=topics.map(t=>a.filter(r=>r.topics.includes(t)))
$('#count').textContent=markets[i]+'　'+a.length+' 条评价 · '+groups.flat().length+' 次话题提及'
$('#garden').className=i?'single':'four'
$('#garden').innerHTML=i?cloud(i-1):shapes.map((_,k)=>cloud(k)).join('')
$('#bars').innerHTML=groups.map((g,j)=>'<button>'+topics[j]+' '+g.length+'</button>').join('')
function select(arr,t){samples=arr;index=0;show();$('#picked').textContent=t+' · '+arr.length+' 条';let good=arr.filter(r=>r.stars>=4).length,bad=arr.filter(r=>r.stars<=2).length
$('#ct').textContent='这些评价中的其他话题'
$('#links').textContent=topics.filter(x=>!t.endsWith('标签「'+x+'」')).map(x=>[x,arr.filter(r=>r.topics.includes(x)).length]).filter(x=>x[1]).sort((x,y)=>y[1]-x[1]).map(x=>x.join(' × ')).join('　')||'无'
$('#rating').textContent='好评 '+good+'　中评 '+(arr.length-good-bad)+'　差评 '+bad}
tabs('#bars',j=>{all('.chosen').forEach(x=>x.classList.remove('chosen'));select(groups[j],'标签「'+topics[j]+'」')})
all('.fruit').forEach(el=>{let k=+el.dataset.k,m=markets[k+1];el.querySelector('button').onclick=()=>all('#markets button')[k+1].click()
el.querySelectorAll('text').forEach(t=>{let w=t.dataset.word;t.onclick=()=>{all('.chosen,#bars .active').forEach(x=>x.classList.remove('chosen','active'));t.classList.add('chosen');select(a.filter(r=>r.market===m&&r.text.includes(w)),m+'「'+w+'」')}
t.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();t.onclick()}}
t.onpointermove=e=>{let tip=$('#tip');tip.hidden=false;tip.textContent=m+' · '+w+' '+t.dataset.n+' 条';tip.style.left=Math.min(innerWidth-209,e.clientX+10)+'px';tip.style.top=Math.max(0,e.clientY-50)+'px'}
t.onpointerleave=()=>$('#tip').hidden=true;t.addEventListener('click',t.onpointerleave)})})
if(i)$('#garden text').dispatchEvent(new MouseEvent('click'));else all('#bars button')[0].click()}
tabs('#markets',draw);$('#markets button').click()

const frame=$('iframe');function fit(){let el=frame.contentDocument?.querySelector('.shell');if(el){let resize=()=>frame.style.height=el.offsetHeight+10+'px';new ResizeObserver(resize).observe(el);resize()}}frame.onload=fit;fit()
function box(cls,...nodes){let d=document.createElement('div');d.className=cls;d.append(...nodes);return d}
function line(t,tag='p'){let x=document.createElement(tag);x.textContent=t;return x}
function stage(id,...groups){let s=$('#s'+id);s.replaceChildren(...groups.map(g=>box('scene',...g)))}
function heading(n){return all('#s'+n+'>.tag,#s'+n+'>h2')}
$('#s11 div').append($('#s12>p'))
$('#s17 div').append(line('从摊前的交谈，到手机里的一条条评价，我们想知道，买菜的人最在意什么。'))
for(let n of [11,17]){let a=document.createElement('a');a.className='down';a.href='#s'+(n+1);a.textContent='往下读　↓';$('#s'+n+' div').append(a)}
let [screen,look]=all('#s12 .grid>div')
stage(12,[...heading(12),box('pair',$('#s12>p'),screen)],[box('pair',box('number',look.firstElementChild,look.children[1]),look),$('#s12 details')])
let [price,wall]=all('#s13 .grid>div')
stage(13,[...heading(13),box('pair',price.firstElementChild,price.lastElementChild)],[line('这一家菜场，52 块屏亮了几块？','h2'),wall])
let [info,turn]=all('#s14 .grid>div'),[first,second]=info.querySelectorAll('p'),parts=first.innerHTML.split('可在其中一家，')
first.innerHTML=parts[0];let side=line('');side.innerHTML='可在其中一家，'+parts[1]
stage(14,[...heading(14),first,info.firstElementChild,second],[box('pair',box('reading',line('秤在用，屏幕却侧着','h2'),side),turn)])
let [ticket,slip]=all('#s15 .grid>div'),note=slip.lastElementChild,last=note.previousElementSibling
stage(15,[...heading(15),box('pair',slip.firstElementChild,slip)],[box('pair',ticket,box('reading',line('这棵菜，长在哪里？','h2'),last,note))])
stage(16,[...$('#s16').children])
stage(18,[...heading(18),$('#s18>p')],[line('三家菜场，三篮番茄','h2'),$('#filters'),$('#farms'),$('#s18 .note'),$('#s18 details')])
let [question,answer]=all('#s19>p'),intro=box('contrast',...['价格','科技'].map((x,i)=>box('number',line(i?'3 次':'37 次','b'),line(x+'话题','span'))))
answer.textContent='四家菜场的 66 条评价，共有 129 次话题提及。价格、环境和品类合计 101 次，占 78.3%。'
stage(19,[...heading(19),question,intro,answer],[line('听听四家菜场的声音','h2'),$('#markets'),$('#count'),$('#s19>small'),$('.cloudgrid'),$('#tip'),$('#s19 details')])
$('.scene:last-child .sidecol')?.classList.add('storyside')
let notes=$('.sidecol>small');$('#s19 details summary').after(notes)
let el=$('.end');el.append(box('scene',...el.children))
const draft=["第三章 智慧菜场存在哪些问题","在这张铺展了十年的数字版图之下，纸面上的覆盖率却并没有完全变成落地的使用率。","这些设备究竟是否被充分使用？真正有多少人会用？","（1）电子大屏","首先，是否能用？","在我们走访的4家菜场里：","2家的大屏需要维修或正在更新；","1家的数据更新存在延迟或错误；","1家的屏幕可正常使用，但放置在菜场内部的办公室里","与此同时，《菜场智慧化改造补贴政策支出绩效评价报告》中也指出：2025年，普陀区也存在1家菜场（甘泉农贸菜场）的电子大屏故障未及时修复，其数量占该区受扶持菜场的12.5%（1/8）","","其次，是否有人用？","不同于我们的预期，尽管电子大屏的信息量丰富，但普通消费者的使用率却极低。","即便是在高峰时段内：","停下来阅读电子大屏内容的人 / 经过大屏的总人流 = 3.5%（四家 4 台大屏，86 / 2,480）","注：比例来自现场抽样测算，小组成员在四家菜场各自的高峰时段（2h）内，随机选取3个10分钟时段，统计经过大屏的人流，并以“驻足超过5秒”作为观看判定，据此计算观看人数占经过人流的比例。","","对此，不同菜场的管理人员给出了几乎一致的回答：买行为高度依赖稳定的熟人关系与日常习惯。","具体来说，菜市场通常与周边区域存在强绑定关系，日常客流基本上都是熟客。常来的居民大多都有固定的光顾摊位，对菜价也比较熟悉，因此在大部分情况下并不需要获取大屏幕上显示的信息。","","最后，真的有用吗？","在部分菜场，大屏幕上“最新菜价”的滚动栏仅展示市场方划定的特定摊位，并未覆盖场内所有摊位；","这就意味着，有时无论站在屏幕前等多久，可能也看不到自己想了解的品类价格。","","（2）电子价目表","首先，是否能用？","电子价目表是配备最整齐的一类设备：走访的四家菜场均已部署，配备率达100%。","但硬件齐全不等于实际可用：","在其中一家菜场安装的52块屏幕中，","现场仅8块正常显示，","可用率约为15.4%，","其余屏幕均未处于正常显示状态。","","其次，是否有人用？","根据实地走访观察，我们发现，抬头查看价目表的现象整体极为少见：","在少量抬头者中，以批发商为主，约占80%；","普通消费者占比很低，且大多数人抬头的目的以核实价格为主；","一般来说，他们询价仍以口头提问为主。","","（3）电子秤","首先，是否能用？","作为投入最高的电子设备之一，电子秤的普及范围与使用情况确实表现优异：","配备率100%","完好率100%","使用率100%","部分以双语标注退换货、切块等商户能提供的服务及适用范围","不过，值得注意的是，电子秤的使用率在部分菜场内存在明显折损：","在我们走访的一家菜场中，","30%的电子秤屏幕初始并未朝向消费者，","而是侧放在两个摊位之间，顾客视线处于中断状态；","需顾客开口要求后，摊主才会把秤转过来。","注：以屏幕正面与大多数顾客面向的夹角判定，由两人交叉逐台计数","","其次，是否有人用？","在我们走访的四家菜场中，智慧功能的使用呈现出明显两极分化：","有1家仅将电子秤用于称重，未启用其他任何智慧功能；","另有2家则几乎所有摊位都在使用AI识别功能辅助菜品销售。","同一座城市、同一轮改造之下：一端是0%，另一端是100%","","（4）溯源小票","首先，是否有人用？","在我们走访的4家菜场中，小票服务呈现出明显的缺位：","1家菜场无法打印小票","3家菜场不会主动向顾客提供小票，仅在顾客明确提出要求时才会给出；四家共观察160笔交易，主动提供0笔，索要后取得1笔（0.6%）","注：观察方式为在每家菜场高峰时段各停留1—2小时，记录现场小票提供与索要情况；必要时自行购买菜品并尝试获取小票、向管理方核实小票提供情况","","其次，在多大程度上有用？","不同品类农产品的溯源深度存在明显差异：","蔬菜、水果的溯源链条大多止步于批发市场，","肉类则可依据实际取得的小票追溯至屠宰场环节。","","","","而针对蔬菜溯源止步于批发市场的原因，结合走访与政府报告可知：","目前生产端追溯系统尚未建设完成，","加上蔬菜品种多、摊位多、来源广、市场人手不足，","因此，无法完成蔬菜信息追溯，至多追溯至批发市场。","","没法用、不想用——这是智慧菜场几乎所有设备品类共同面对的问题。","前者或许可以依赖投入与运维进行整改，","但要想解决后者，就需要追问：消费者到底需要什么呢？","","第四章 消费者真正需要什么","结合大众点评评价数据与消费者访谈数据","","（1）线下访谈&资料收集","首先，对于不同的菜场来说，客户更看重的维度会天然地有所差异：","真如高陵：菜品60%（价格或品质）、环境30%（如抽烟、宠物）、其他10%（如菜场整体灯光）","阳普国和：菜品74%、环境15%、其他11%","乌中市集：菜品50%（品类等）、环境50%","","价格、品质、种类、环境——","在线下的菜场中，消费者们真实的诉求大多集中于这些板块。","如果再把目光放宽，将线上线下的消费者均纳入考量，","那么智慧化改造五年来的变化，在买菜的人那里，究竟留下了多少痕迹？","","（2）线上数据分析","对于买菜的人来说，“技术”并不是任何时刻关注的首选项；","他们更关心价格、环境与商品本身，","只有当技术真正对这些领域起到了作用，才能真正进入大家的视野。","","“它们（智慧设备）是挺好的，要找的话也都可以找到”","“但是现在说实话没感觉到什么区别，如果要我们更多用的话，那肯定再实在一点会更好”","在线下走访中，消费者们曾这么说；","他们并不排斥技术，只是希望它能够在一个服务的位置上，","真正让“买菜”这件事，有越来越好、越来越方便的变化。"]
const textAt=(a,b=a)=>draft.slice(a,b+1).join('').replace('买行为','购买行为')
const para=(a,b)=>line(textAt(a,b)),titleAt=i=>line(textAt(i),'h2'),sub=i=>line(textAt(i),'h3')
function notesAt(...indices){let d=document.createElement('details');d.append(line('数据与观察说明','summary'),...indices.map(i=>para(i)));return d}
for(let [id,k] of [[11,0],[17,82]]){
let h=$('#s'+id+' div');h.querySelector('b').textContent=draft[k].split(' ')[0];h.querySelector('p').textContent=k?draft[83]:textAt(1,2)}
let tag=n=>$('#s'+n+' .tag')
stage(12,[tag(12),titleAt(4),para(5),screen],
[titleAt(11),box('pair',box('number',$('#s12 .big'),line('四家 · 4 台大屏 · 高峰 3 个 10 分钟时段 · 2,480 人经过 / 86 人驻足','small')),box('reading',para(12),para(17,18))),sub(20),para(21,22),notesAt(15,9)])
wall.querySelector('small').remove()
let pie13=$('#s13 .donut')
stage(13,[tag(13),titleAt(25),box('pair',box('reading',para(26),para(27,31)),wall)],
[titleAt(33),box('pair',$('#s13 .art'),box('reading',pie13,para(34,37)))])
$('#s14 .note').textContent='其中一家菜场逐台计数 60 台：18 台侧放、42 台朝向顾客。两名观察员根据屏幕与顾客的朝向逐台交叉计数。'
stage(14,[tag(14),titleAt(40),para(41),$('#s14 .stats'),para(45),box('pair',box('reading',para(46,50)),turn)],
[titleAt(53),para(54),box('pair',para(55),para(56)),para(57)])
stage(15,[tag(15),titleAt(60),box('pair',$('#s15 .pieLine'),box('reading',para(61),para(62),para(63))),notesAt(64)],
[titleAt(66),box('pair',ticket,box('reading',para(67,69),para(73,76)))])
stage(16,[tag(16),line('没法用、不想用','h2'),para(78),para(79,80),$('#s16 details')])
$('#s18 .tag').lastChild.textContent='线下访谈与资料收集'
stage(18,[tag(18),line('价格、品质、种类、环境','h2'),para(86),$('#filters'),$('#farms'),$('#s18 .note'),notesAt(87,88,89)],[para(91,92),para(93,94)])
$('#s19 .tag').lastChild.textContent='线上数据分析'
stage(19,[tag(19),line('价格、环境与商品本身','h2'),para(97,99),answer],[$('#markets'),$('#count'),$('#s19> .scene>small'),$('.cloudgrid'),$('#tip'),$('#s19 details')])
$('.end .scene').replaceChildren($('.end .tag'),$('blockquote'),para(103,105))


{
const make=(cls,html)=>{let e=box('viz '+cls);e.innerHTML=html;return e}
const person='<svg viewBox="0 0 24 36"><circle cx="10" cy="5" r="4"/><path d="M3 13Q9 7 16 13L20 21L17 22L14 17L15 34H11L9 24L8 34H4L5 17L2 23L0 21Z"/><path d="M16 24h8l-1 8h-6Z"/><path d="M18 25Q20 18 22 25" stroke="currentColor" fill="none"/></svg>'
const big12=$('#s12 .big');if(big12)big12.innerHTML='3.5<span>%</span>'
let crowd=make('crowd','<div class=people aria-label="100 人比例示意，前 3 个实心人形和第 4 个半个人形表示 3.5%，前五个虚线为 5% 参照">'+Array.from({length:100},(_,i)=>'<i class="'+(i<3?'lit':i===3?'half':'')+'" style="--i:'+i+'">'+person+'</i>').join('')+'</div><small>每 100 人中约 3.5 人驻足（超过 5 秒）。<br>虚线标出 5% 的参照范围。</small>')
$('#s12 .number').append(crowd)
const barRow=(id,stopped,passed,rate,total)=>'<div class="obs-bar'+(total?' total':'')+'"><span>'+id+'</span><i><b style="width:'+((rate/5)*100).toFixed(1)+'%"></b></i><em>'+stopped+' / '+fmt(passed)+' · '+rate+'%</em></div>'
$('#s12 .number').append(make('screen-bars','<div class=obs-bars-head>四家菜场 · 4 台大屏</div>'+SCREEN_STOP.markets.map(m=>barRow(m.id,m.stopped,m.passed,m.rate)).join('')+barRow('合计',SCREEN_STOP.total.stopped,SCREEN_STOP.total.passed,SCREEN_STOP.total.rate,true)+'<div class=obs-bar-axis><span>0</span><span>驻足率 5%</span></div>'))
let stalls=make('stalls','<div class=shops>'+['只称重','AI 识别','AI 识别','未说明'].map((t,i)=>'<div tabindex="0" class="shop type'+i+'"><div class=awning></div><div class=monitor>'+t+'</div><div class=counter>'+(i===3?'？':tomato(0)+tomato(1)+tomato(2))+'</div></div>').join('')+'</div><small>每个摊棚代表一家菜场。两家几乎所有摊位都使用 AI 识别，另有一家仅称重，走访稿未说明第四家的使用情况。</small>')
$('#s14 .scene:last-child .pair').before(stalls)
$('#s14 .scene:last-child>p:last-child').remove()
let trace=make('traces','<div class=trailhead>小票上的溯源路径</div>'+['蔬果','肉类'].map((name,i)=>'<div tabindex=0 class=trail><strong>'+name+'</strong><span>摊位</span><span>批发市场</span><span class="'+(i?'':'stop')+'">'+(i?'屠宰场':'大多止步')+'</span></div>').join(''))
$('.ticket .group').replaceWith(trace)

// 公开资料：计量监管与验收分值（s14）
const pub14=make('public-data','<h3>公开资料｜计量监管与验收分值</h3><div class=obs-stats><div><b>7,328</b><span>家场所检查</span></div><div><b>45,062</b><span>台电子秤检查</span></div><div><b>392</b><span>起案件查处</span></div></div><p>2024 年 6—12 月电子计价秤专项整治；2024—2026 年验收表“应用智能电子秤”均为 7 分，2026 年“采集交易数据”另设 5 分。</p><small>来源：<a href="https://scjgj.sh.gov.cn/cmsres/71/71b3dd222d2d4f5bb9943a3762d9c01e/4f5e6da1f0833594ede198691451f6ce.pdf" target="_blank" rel="noopener">《2025 年上海市食品安全状况报告》</a> · <a href="https://mzj.sh.gov.cn/lnb-xw/20250324/8ffbe4726dd44fe09f71afa765c3dd62.html" target="_blank" rel="noopener">《集贸市场计量监督管理办法》</a> · <a href="https://sww.sh.gov.cn/cmsres/cc/ccadcfd359da494fb7860143046f08a2/83f73d1b41b9465ad29e38bd4152e241.xlsx" target="_blank" rel="noopener">2026 年建设要点</a></small>')
$('#s14 .scene:last-child').append(pub14)

// 公开资料：价目屏分值变化与官方案例（s13）
const pub13=make('public-data','<h3>公开资料｜价目屏分值在退，合格线在升</h3><div class=obs-pairbars><div><span>2024 年</span><i><b style="width:100%"></b></i><strong>11 分</strong></div><div><span>2026 年</span><i><b style="width:63.6%"></b></i><strong>7 分</strong></div><p>与价目/信息屏直接相关的验收分值从 11 分降到 7 分，合格线由 85 分提高到 90 分。</p></div><div class=obs-stats><div><b>180 ㎡</b><span>樱花市集平价专区</span></div><div><b>80 余种</b><span>每日平价蔬菜</span></div><div><b>近两成</b><span>菜价低于周边</span></div></div><small>来源：<a href="https://sww.sh.gov.cn/cmsres/05/058fd759a872473e9a7489649e7544eb/3921607569d2ceadb93d2d0501e18d0e.xls" target="_blank" rel="noopener">2024 年建设要点</a> · <a href="https://sww.sh.gov.cn/cmsres/cc/ccadcfd359da494fb7860143046f08a2/83f73d1b41b9465ad29e38bd4152e241.xlsx" target="_blank" rel="noopener">2026 年建设要点</a> · <a href="https://sww.sh.gov.cn/swdt/20261203/6b8ef7934b32448e9c02f296af0a0a73.html" target="_blank" rel="noopener">市商务委 2026-12-03</a></small>')
$('#s13 .scene:last-child').append(pub13)

// 四家交易观察与公开追溯数据（s15）
const txCell=(m,i)=>m.id==='D'?'<i class=na></i>':(m.id==='A'&&i===0?'<i class=on></i>':'<i></i>')
const txBoard='<div class=obs-tx>'+RECEIPT_OBS.markets.map(m=>'<div class=obs-tx-g><div class=obs-tx-h><b>'+m.id+'</b><span>'+(m.id==='D'?'无法打印':'索要才给')+'</span></div><div class=obs-tx-cells>'+Array.from({length:RECEIPT_OBS.perMarket},(_,i)=>txCell(m,i)).join('')+'</div><div class=obs-tx-s>'+(m.id==='D'?'无法打印 40 笔':m.id==='A'?'1 索要后提供 · 39 未索取':'未索取 40 笔')+'</div></div>').join('')+'</div>'
$('#s15 .scene:first-child').append(make('tx','<h3>每家 40 笔，四家共 160 笔</h3>'+txBoard+'<p class=obs-tx-sum><b>0.6%</b> 索要后取得（1 / 160）· 0 主动提供 · 159 未取得</p>'))

const pub15=make('public-data','<h3>公开资料｜追溯覆盖率与小票触达</h3><div class=obs-compare><div><b>100%</b><span>追溯信息覆盖率与上传率<br>11 大类 44 个品种</span></div><div class=hot><b>0.6%</b><span>四家现场：小票索要后取得<br>1 / 160 笔</span></div></div><div class=obs-stats><div><b>44,147</b><span>追溯二维码品规（2025）</span></div><div><b>956 家</b><span>建成智能化追溯系统<br>覆盖 69.0% 在产企业</span></div><div><b>1,011.44 万</b><span>承诺达标合格证</span></div></div><div class=obs-flow><div><b>1,071 万吨</b><span>2025 年主要批发市场交易</span></div><i><b style="width:31.4%">蔬菜 336.2</b><b style="width:3.8%">猪肉</b><b style="width:64.8%">其他 694.1</b></i><div class=obs-flow-note>蔬菜 336.2 万吨 · 猪肉 40.7 万吨 · 其他 694.1 万吨</div></div><div class=obs-safety><b>2.72%</b><span>2026 年第三季度上海食品安全监督抽检不合格率：52,081 批次中 1,417 批次不合格；主要问题为食用农产品镉超标，噻虫胺、噻虫嗪、恩诺沙星等农药、兽药残留。</span></div><small>来源：<a href="https://www.shanghai.gov.cn/gwk/search/content/2c984a728a15e02c018a16c1363f12d9" target="_blank" rel="noopener">上海市食品安全信息追溯行动方案（2023—2025）</a> · <a href="https://scjgj.sh.gov.cn/cmsres/71/71b3dd222d2d4f5bb9943a3762d9c01e/4f5e6da1f0833594ede198691451f6ce.pdf" target="_blank" rel="noopener">2025 年上海市食品安全状况报告</a> · <a href="https://scjgj.sh.gov.cn/922/20261012/2c984a72a0c9d5ff01a12e578e3a336c.html" target="_blank" rel="noopener">2026 年第三季度食品安全监督抽检</a></small>')
$('#s15 .scene:last-child').append(pub15)

// 四家走访阶梯（s16）
const ladder='<div class=obs-ladder>'+USE_LADDER.map(s=>'<div class=obs-lrow><div class=obs-lname><b>'+s.label+'</b><span>'+s.scope+' · '+s.evidence+' · '+s.source+'</span></div><div class=obs-ltrack><i style="width:'+s.rate+'%;background:'+s.color+'"></i><em style="left:'+s.rate+'%"></em></div><strong>'+s.rate+'%</strong></div>').join('')+'<div class=obs-laxis><span></span><div><span>0</span><span>50%</span><span>100%</span></div><span></span></div></div>'
$('#s16 details').before(make('ladder-wrap','<h3>四家走访 · 使用率折损阶梯</h3>'+ladder+'<p class=obs-lnote>各环节来自四家走访中的不同子样本，仅作量级对照；与下方公开报告数据不合并计算。</p>'))

// 三家访谈合计（s18）
const ivtotal=make('iv-total','<span>三家合计（四家走访中的 3 家）：'+INTERVIEW_TOTAL.people+' 位受访者 · '+INTERVIEW_TOTAL.mentions+' 次提及（菜品 '+INTERVIEW_TOTAL.items.菜品+' / 环境 '+INTERVIEW_TOTAL.items.环境+' / 其他 '+INTERVIEW_TOTAL.items.其他+'）</span>')
$('#farms').after(ivtotal)
}
initWatercolor(root, { $, all, line, box, tabs, tomato, textAt })
const partsToShow=all('header:not(.film)>*,.scene>*,.pair>*,#farms>div,.cloudgrid>*,iframe').filter(x=>!x.matches('.pair,#farms,.cloudgrid,#tip,.sidecol'))
const io=new IntersectionObserver(items=>items.forEach(({target:t,isIntersecting:on})=>{if(on){t.classList.add('read');io.unobserve(t)}}),{rootMargin:'0px 0px -9% 0px'})
partsToShow.forEach((t,i)=>{t.classList.add('reveal');t.style.setProperty('--lag',Math.min(3,[...t.parentElement.children].indexOf(t))*85+'ms');io.observe(t)})
let progress=document.createElement('div');progress.className='progress';$('nav').append(progress)
function spy(){for(const t of partsToShow){if(!t.classList.contains("read")&&t.getBoundingClientRect().top<innerHeight*.91){t.classList.add("read");io.unobserve(t)}}let id=all('header,section[id]').filter(e=>e.getBoundingClientRect().top<innerHeight*.45).at(-1)?.id;all('nav a').forEach(e=>e.classList.toggle('on',e.hash==='#'+id));progress.style.transform='scaleX('+Math.max(0, Math.min(1,-root.host.getBoundingClientRect().top/Math.max(1,root.host.offsetHeight-innerHeight)))+')'}
addEventListener('resize',spy);addEventListener('scroll',spy,{passive:true});spy()
}
