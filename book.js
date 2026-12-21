/* ==========================================================================
   上海菜场变「智慧」的第十年 —— 绘本叙事交互层
   GSAP / ScrollTrigger / SplitText / Draggable / Lenis 均为本地 vendor；
   库失效、移动端或 prefers-reduced-motion 时自动降级为可读长卷。
   ========================================================================== */
(() => {
  'use strict';

  const MARKET_DATA = {"2022":{"杨浦区":["国和菜市场"],"嘉定区":["金郡集贸市场","丰赞农贸市场"],"静安区":["镇宁菜市场"],"普陀区":["桂巷菜市场","高陵菜市场"],"长宁区":["玉屏菜市场","新渔菜市场"],"松江区":["龙源菜市场"],"闵行区":["富国路菜市场","鑫都菜市场"],"徐汇区":["长桥菜市场"],"黄浦区":["马立斯菜市场"],"宝山区":["绿叶市集-同泰北路店"],"奉贤区":["南桥菜市场"],"浦东新区":["浦商邻里荟-孙桥店"],"虹口区":["虹湾菜市场"],"金山区":["蒙山路菜市场"],"崇明区":["天峰菜市场"],"青浦区":["华志菜市场"]},"2023":{"静安区":["平顺菜市场"],"长宁区":["美天天山菜市场"],"徐汇区":["桂东市集"],"黄浦区":["巨鹿唐家湾市集"],"杨浦区":["乐家福菜市场","国定菜市场"],"奉贤区":["正育嘉苑菜市场","易苑集贸市场"],"浦东新区":["浦商邻里荟南泉店","浦商邻里荟宣欣店","浦商邻里荟高东店","浦商邻里荟云莲店","浦商邻里荟金葵店"],"嘉定区":["嘉保菜市场","海波市集"],"崇明区":["建设菜市场"],"闵行区":["华银坊菜市场","兰坪菜市场"],"普陀区":["宜昌龙盛菜市场"],"宝山区":["绿叶市集团结店","场北菜市场"],"虹口区":["三角地邮电菜市场"],"松江区":["通波菜市场"],"金山区":["亭林菜市场"],"青浦区":["界泾港菜市场"]},"2024":{"浦东新区":["浦商邻里荟西营店","浦商邻里荟香山店","浦商生鲜绿洲店","浦商邻里荟金团店","浦商生鲜金地店","浦商邻里荟竹园店","浦商邻里荟兴村店","浦商菜市场红光店","浦商邻里荟航城市集","浦商邻里荟永泰店","浦商邻里荟浦城店","浦商生鲜环西店","浦商生鲜紫薇店","浦商生鲜南季店","浦商生鲜古棕店","浦商生鲜云绣店","浦商菜市场万祥店","浦商生鲜云荷店","浦商生鲜康楠店","浦商生鲜香楠店","浦商邻里荟益江店","浦商邻里荟川迪店","浦商邻里荟黄楼店","浦商邻里荟中港店","浦商生鲜航阳店","浦商菜市场王家宅店","浦商菜市场杨家渡店","浦商邻里荟顾东店","浦商菜市场万德店","浦商菜市场锦德店","浦商生鲜南门店","浦商邻里荟栖山店","浦商菜市场曹路店","江南山水菜市场","浦商邻里荟东港店"],"黄浦区":["巨鹿江南菜场","巨鹿马当菜场","巨鹿蒙西菜场","巨鹿泰康菜场"],"徐汇区":["广元市集","高安市集","复中市集","古泉市集","康缨市集","凌陇市集"],"长宁区":["我家菜场","美天三角场菜市场","美天程家桥菜市场","美天虹顺菜市场"],"静安区":["宝德菜场","武定菜场","余姚菜场","和宁菜场"],"普陀区":["甘泉市场","枫桥市场","洪新泰集市","真南市场","蓝田市场"],"虹口区":["三角地奎照菜场","三角地凉灵菜场"],"杨浦区":["四平同济市集","沙岗路菜市场"],"宝山区":["高跃菜市场","东林集市菜市场","月泉路菜市场","尚北路菜市场","菊泉菜市场","环北菜市场","大华二村菜市场"],"闵行区":["合中菜场","虹桥菜场","华友市集","七宝商城农贸市场（佳宝）","鲁浩市场","鲁永市场","敏众菜场","蔷薇菜场","银苑市场"],"嘉定区":["岗新集贸市场","静华集市","徐行嘉璞里市集","戬浜集贸市场"],"青浦区":["徐盈菜场"],"松江区":["嘉隆农贸市场"],"奉贤区":["百贤集贸市场","大贤农贸市场","海湾农贸市场","新贤农贸市场","青村农贸市场","泰日农贸市场","奉城集贸市场","肖塘农贸市场"],"金山区":["金山卫市场","山阳市场","枫湾路市场","城南市场"],"崇明区":["圆沙菜场","誉福菜场"]},"2025":{"浦东新区":["浦商菜市场沪东店","浦商邻里荟张桥店","浦商生鲜蔡路店","浦商菜市场康花河店","海鹏菜场","鹏海市场","公元集贸市场","周南集市","平安里市场","周浦集贸市场","周东市场","富民邻里荟三桥店","上钢菜场","富民邻里荟昌莲店","浦商生鲜高青店","兰陵集市","临沂菜场","浦商菜市场江镇店","潼港市场","思集荟菜场","秋岚市场","成真农贸","临书东生鲜农产品菜场","浦商生鲜冬融店","浦商菜市场航月店","万有菜市","吉家菜市场","浦商菜市场--福山店","浦商菜市场--瑞园店"],"黄浦区":["万有全普育菜市场"],"徐汇区":["古祥市集","嘉陵菜场","茶陵市集","双峰菜场"],"静安区":["跃康菜场","黄山菜场","康定菜场","兴泰菜场","芷江菜场","大沽菜场"],"长宁区":["虹康菜场","新遵义菜场","华山菜场","诸安浜菜场"],"普陀区":["李园市场","泰山市场","清涧市场","杏山市场","华丰市场"],"虹口区":["上海中广食集","三角地曲阳菜场","三角地大连菜场"],"杨浦区":["星杨永吉菜场","鞍山菜场","益理诚菜场"],"闵行区":["平阳集市","永通菜场","喜达多市集","珲农菜场"],"宝山区":["庙巷里市集","润通菜场","盛桥菜场"],"嘉定区":["清河菜场","马陆荣创市集","洪德集贸市场","惠嘉源集贸市场","菊胜集贸市场"],"青浦区":["绿晟农贸市场","白鹤菜场","大盈菜场","秀源路菜场","明珠路菜场","民惠菜场"],"松江区":["菜花泾农贸市场","望塔集市","富林市集","洸星菜场","车墩中心菜场"],"奉贤区":["如意市集","运河市集","鲜禾大嘴九华菜场","四团菜场","新美都菜场","胡桥菜场","优化菜场","钱桥菜场","平安菜场","鲜禾大嘴江海花园菜场","鲜禾大嘴正阳菜场"],"金山区":["万安市场","城河路市场"],"崇明区":["边玛市集","大新生态市集"]},"2026":{"浦东新区":["浦商邻里荟三林店","樱花菜场","浦乐生活浦兴店","品上生活中心菜场","浦商邻里荟江南山水店","浦乐生活玉盘市集","康叶集市","书房市集","浦商邻里荟莲溪店","浦商鲸选益江店","万有集市","浦商生鲜申城佳苑店","展凌菜场","星港菜场","浦商鲸选听民店","民生市集"],"黄浦区":["璟荟淞园市集","荟选露香园集"],"静安区":["曲沃菜场","兆基菜场","龙潭菜场"],"徐汇区":["悦申汇玖珑店","新罗秀菜场"],"长宁区":["安顺菜场","福全菜场"],"普陀区":["永昌万有新村路店","高陵集市"],"杨浦区":["心诚菜场","兴华市集"],"虹口区":["三角地车站北菜场","虹商好客广中菜场"],"闵行区":["繁兴菜食场","富国路菜场","爱博市场"],"宝山区":["绿叶菜市场月浦店","翼家菜场","春雷路菜场"],"嘉定区":["宝安农贸市场","书香嘉苑集贸市场","迎园荣创市集","裕民市集"],"青浦区":["南淀浦河菜场","赵屯菜场","凤坚塘菜场"],"奉贤区":["鲜禾大嘴育秀菜场","鲜禾大嘴新城菜场","亚川菜场"],"松江区":["泗泾北菜场"],"金山区":["金廊农贸市场"],"崇明区":["庙镇生态市集","横沙乡新岛生态市集"]}};
  const REVIEWS = [{"m":"阳普国和","d":"2026.11.4","s":"0.5","t":["价格","服务"],"x":"里面卖半成品那个女的，恶意乱收费。现在小年轻不愿意去菜场，就是这种人恶意收费，欺负人看不懂称。"},{"m":"阳普国和","d":"2026.11.6","s":"4","t":["环境","品类"],"x":"干干净净的菜场，面积挺大的，蔬菜水产熟食应有尽有"},{"m":"阳普国和","d":"2026.8.7","s":"0.5","t":["价格","服务"],"x":"这家菜场是真的贵的离谱，堪称是抢钱，一个迷你小西瓜卖十元一斤，盒马也才5块多一斤，而且态度还差的要命。这都什么年代了还有商家强买强卖，真的是黑"},{"m":"阳普国和","d":"2026.4.28","s":"4","t":["品类"],"x":"一家菜场，路边门面还有很多熟菜可以选"},{"m":"阳普国和","d":"2025.12.2","s":"5","t":["品类"],"x":"国和路这家菜场外面有蛮多熟食店的，菜场里面的摊位也蛮多的，买菜还是蛮方便的"},{"m":"阳普国和","d":"2025.11.1","s":"3.5","t":["环境","品类"],"x":"国和菜场环境挺干净的，摊位品类也很多"},{"m":"阳普国和","d":"2025.5.16","s":"5","t":["环境","价格"],"x":"市场里面品种挺多的，价格还挺实惠的，环境比较喧嚣热闹，总体感觉还可以"},{"m":"阳普国和","d":"2025.3.29","s":"0.5","t":["质量"],"x":"一小时前买了75元鱼，送的葱，到家烹调前洗了葱，手掌上留有的全是黑绿色的颜色，查询了才知道是有毒葱，太吓人了，咋有这样的摊位啊！"},{"m":"阳普国和","d":"2025.2.5","s":"4","t":["环境"],"x":"也是一个样板菜场，今年春节期间新闻频道有几秒的报道，周边全是三十年以上的成熟小区，人口密度大，因此菜场生意非常好，菜场的管理也比较走在前面，干净整洁"},{"m":"阳普国和","d":"2024.12.21","s":"4","t":["品类","价格","质量"],"x":"品类比较丰富，相比外面物价稍高，东西还是比较新鲜的"},{"m":"阳普国和","d":"2024.8.28","s":"3","t":["环境","品类","价格"],"x":"印象中的国和路菜场管理一流，干净卫生，品种繁多。但是不得不说，家常菜的成本属于不便宜的，或许贵有贵的道理吧！"},{"m":"阳普国和","d":"2024.3.15","s":"3.5","t":["价格"],"x":"算是个网红菜场了，一直上电视，菜价属于偏贵的"},{"m":"阳普国和","d":"2024.3.15","s":"5","t":["价格","环境","品类","质量"],"x":"菜品质量很好，种类也是比较多的，环境卫生还不错，价格也还可以"},{"m":"阳普国和","d":"2024.2.10","s":"0.5","t":["质量"],"x":"今天年初一想买点草莓，回到家准备清洗竟然有这么个大的已经腐烂的"},{"m":"阳普国和","d":"2023.12.12","s":"3.5","t":[],"x":"每日新闻中有介绍集市的特点与产品，有空过来验证一下"},{"m":"阳普国和","d":"2023.12.2","s":"0.5","t":["服务"],"x":"服务一塌糊涂，还搞什么外卖"},{"m":"阳普国和","d":"2023.1.29","s":"4.5","t":["品类","环境","科技"],"x":"品种丰富，被市场入口内的显示屏震撼了，分布注明，环境卫生很好"},{"m":"阳普国和","d":"2022.2.14","s":"4.5","t":["价格","质量","服务","环境"],"x":"市场价格有点高，但有品质保障，买放心，而且售后服务不错。环境不错、管理还蛮严格的"},{"m":"阳普国和","d":"2022.2.1","s":"0.5","t":["价格","服务"],"x":"态度差不说，里面的价格是周边最贵的吧？"},{"m":"花木樱花","d":"2026.7.21","s":"4","t":["价格","品类"],"x":"感觉摊位也不是很多，菜的价格也比外面稍微贵点，里面品种还是蛮多的"},{"m":"花木樱花","d":"2026.6.25","s":"5","t":["价格","环境","品类"],"x":"比超市还要干净，环境整洁敞亮，分区清晰，一应俱全。价格是比超市贵的。"},{"m":"花木樱花","d":"2026.10.30","s":"4","t":["价格","环境","品类"],"x":"整修以后环境整洁了不少，买菜还是舒适方便的，菜价水平也相对偏高。二楼以前还有粮油杂货缝纫铺等，现在被一家宁波餐厅整包了，好像有点单一了"},{"m":"花木樱花","d":"2026.11.24","s":"3.5","t":[],"x":"有一个类似于平价的区域，虽然看上去不怎么热闹吧，但感觉弄得还可以"},{"m":"花木樱花","d":"2026.11.16","s":"4.5","t":["价格","科技"],"x":"之前关了好久，重新开放的时候感觉整个feel都不一样了，很有现代化的感觉，就是价格也相对高一些"},{"m":"花木樱花","d":"2026.10.20","s":"4.5","t":["品类","环境","价格"],"x":"改建了不少时间，现在业态更丰富了，环境改善了不少。最重要的是，项目家门口的生鲜超市，菜场价格还是有优势的"},{"m":"花木樱花","d":"2026.9.20","s":"3.5","t":["价格","品类"],"x":"左手拐角海鲜贵不划算的，楼上开了个大酒楼奇奇怪怪的，以前上面卖针头线脑裁缝师傅维修布料多好可惜了。"},{"m":"花木樱花","d":"2026.9.6","s":"4","t":["环境","品类"],"x":"一楼的摊位不算太多，但是品种还算挺全的，环境挺干净的。"},{"m":"花木樱花","d":"2026.9.2","s":"3.5","t":["价格"],"x":"1楼进门右边一块是平价素菜，价格比较亲民。左边和原来一样，菜价比较高。"},{"m":"花木樱花","d":"2026.8.1","s":"5","t":["价格","服务"],"x":"大门进去右边都是性价比很高的日常蔬菜，新鲜也便宜，所有摊位服务都很好，想怎么切就给你怎么切"},{"m":"花木樱花","d":"2026.7.25","s":"4.5","t":["环境","价格","品类"],"x":"改造重开后成了花木片区的“网红菜场”，环境整洁明亮，最大亮点是平价菜区，菜价明显低于周边超市，是实打实的民生工程"},{"m":"花木樱花","d":"2026.7.22","s":"3.5","t":["价格","科技","管理"],"x":"先行营业的菜市场有“真的”平价肉摊，但仅坚持了一星期就彻底歇业了，猜是街道安排来捧场的。有所谓的平价蔬菜，其实就是处理不那么新鲜的蔬菜，但明码标价做得很好。菜市场门口有公平秤，试了下不会操作，也无工作人员可查询。有市场统一制作的价格牌，可惜时间久了，有部分看不清楚了，市场管理者也不做检查督促，久而久之是不是会不再明码标价待观察。"},{"m":"花木樱花","d":"2026.7.10","s":"0.5","t":["质量","价格"],"x":"避雷后面猪肉旁边的海鲜店，他家的虾都是死的，还贼贵"},{"m":"花木樱花","d":"2026.7.2","s":"0.5","t":["品类","管理"],"x":"花木行政区，造了一个这个段位的城市新市集是我万万没想到的，面子工程大于实用性，门面一看都是关系户，市集里几乎没有什么可买，与改造前的烟火样差一个织女星距离。这里是浦东很富裕的街道，管理者和领导们多为居民考虑考虑"},{"m":"花木樱花","d":"2026.4.20","s":"4","t":["价格","环境"],"x":"东西比以前的小贵一点，环境很好"},{"m":"花木樱花","d":"2026.3.31","s":"3.5","t":["环境"],"x":"目前大致看了一下，改造不成功，环境变化及设计落后，串味的现象也很严重。对于招商情况看上去也不行，呵呵了"},{"m":"真如高陵","d":"2026.11.14","s":"2","t":["环境","管理"],"x":"冷冷清清。开设的内容面面俱到，实际使用价值却不大，再看这次集市门面的设计，是为了漂亮还是为了砸钱？最简单的，去闻一下直达电梯里的味道，有人管理吗？"},{"m":"真如高陵","d":"2026.12.5","s":"3.5","t":["品类","环境"],"x":"专门冲着网上的网红菜场来，到了还是挺失望的。因为要开新店，区域围着绿色施工围挡，空气也不好。不过烟火气还是有的，店都在。"},{"m":"真如高陵","d":"2026.10.5","s":"5","t":["环境","品类"],"x":"不像普通菜场，更像一个干净又有氛围感的室内小镇，里面还有很多早餐小吃店"},{"m":"真如高陵","d":"2026.10.21","s":"3.5","t":["价格","品类"],"x":"价格不便宜但是一次性能买到基本的海鲜蔬果肉食"},{"m":"真如高陵","d":"2026.10.20","s":"3","t":["管理"],"x":"网红菜市场，硬件升级了，但软件还是没啥提升，既然品牌扩张了，就该管理起来"},{"m":"真如高陵","d":"2026.10.11","s":"3.5","t":["价格"],"x":"这菜场价格偏贵，以后不去了，性价比没有"},{"m":"真如高陵","d":"2026.8.4","s":"2.5","t":["价格"],"x":"这个菜市场的东西比门口路边的餐铺要贵1/5，冷冷清清，真的是市政门面工程，没啥人的和以前的高陵菜场人气差多了"},{"m":"真如高陵","d":"2026.6.18","s":"3.5","t":["环境"],"x":"改建后还是挺有特色的，门口的商铺很冷落，没太多东西逛，弄得也不是特别干净地上有点滑的"},{"m":"真如高陵","d":"2026.12.2","s":"3","t":["环境","管理"],"x":"网红市场过誉了，消费和维护都托不起高质量的网红菜场概念，产品和环境显得有点low"},{"m":"真如高陵","d":"2026.11.24","s":"5","t":["品类","环境","价格","服务"],"x":"品类特别齐全，摊位排布整齐，大部分摊主都很实在，称重公道，菜价亲民"},{"m":"真如高陵","d":"2026.11.14","s":"4.5","t":["品类"],"x":"品种丰富，早上9点来的，人不是很多"},{"m":"真如高陵","d":"2026.11.2","s":"5","t":["环境","价格"],"x":"第一次路过来打卡网红集市！进去后发现装修很复古很有老上海的风格！别的感觉价格不是便宜对比外面"},{"m":"真如高陵","d":"2026.10.25","s":"4.5","t":["品类"],"x":"菜比较多的，而且还是比较新鲜的，半成品菜蛮多的，买回来自己加工一下，比较方便的"},{"m":"真如高陵","d":"2026.10.11","s":"3.5","t":["价格","环境","品类"],"x":"这里算是一个网红市场了，卫生很干净，里面有菜、肉、海鲜各种摊位，布局也很合理，东西种类很齐全，但是价格相较一般菜场感觉要贵不少"},{"m":"真如高陵","d":"2026.10.9","s":"4.5","t":["价格","环境"],"x":"比较高规格的菜市场综合体，价格在真如属于偏高，优点环境不错，缺点整体性价比不高"},{"m":"真如高陵","d":"2026.10.3","s":"4.5","t":["环境","服务","价格"],"x":"本来冲着热闹来的，环境比较好，地面也比较干净，服务方面更是热情。没什么特别惊艳的摊位，但性价比还是比较高"},{"m":"乌中市集","d":"2026.12.19","s":"2","t":["环境","品类","价格"],"x":"超级小一个菜场，五到十分钟上下两层楼逛完，还没电梯。东西品种也不多，摆的挺好的，估计不便宜。"},{"m":"乌中市集","d":"2026.7.25","s":"5","t":["质量","价格","服务"],"x":"东西都很新鲜，价格比家附近的菜场略贵一点点。老板们的外语很流利，时不时会有老外进来转转。"},{"m":"乌中市集","d":"2026.12.7","s":"5","t":["环境","价格"],"x":"市场里很干净，蔬菜瓜果也摆得很整齐，价格比一般的菜市场要贵上一点，但卖相更好"},{"m":"乌中市集","d":"2026.12.11","s":"4.5","t":["环境"],"x":"现在热度已经没有以前那么高了，但难能可贵的是依旧保持着开业以来的干净与整洁"},{"m":"乌中市集","d":"2026.12.14","s":"4","t":["品类"],"x":"地方真的不大！虽然房子修得挺有特色，但真正体现菜市场功能的摊位并不是很多。网红打卡的不少，住在周边的老百姓真正来这里买菜的可能并不是很多。旁边要是有大型的菜市场，可能还是会更愿意去那种。"},{"m":"乌中市集","d":"2026.12.11","s":"4.5","t":["价格"],"x":"其实价格也不算贵了，比起社区菜市场甚至还便宜，不知道节假日会不会涨价"},{"m":"乌中市集","d":"2026.12.4","s":"0.5","t":["环境","管理","价格"],"x":"门头装修复古吸睛，适合拍照打卡。但菜场里面却落差巨大，纸箱、泡沫箱随意堆放，明显管理松散；且菜价偏高、菜品新鲜度一般。"},{"m":"乌中市集","d":"2026.11.24","s":"5","t":["环境","品类","管理"],"x":"整体环境非常整洁，种类很齐全，菜场一看就是管理很严格，旁边还有一个投诉机制的公示"},{"m":"乌中市集","d":"2026.11.13","s":"3","t":["环境","价格"],"x":"也就是一个非常普通的菜市场，莫名其妙带火了，现在算是比较干净卫生，里面的菜品和外面价格也差不多"},{"m":"乌中市集","d":"2026.11.7","s":"3.5","t":["环境","品类"],"x":"网红菜场，外国人都来打卡，菜场是很干净，就是品种太少了，熟菜卖相也不灵"},{"m":"乌中市集","d":"2026.11.3","s":"5","t":["环境","管理"],"x":"这家菜市场人很少，里面收拾的非常干净，能管理和经营的这么好，可见倾注了很大的精力"},{"m":"乌中市集","d":"2026.10.30","s":"4.5","t":["品类","价格"],"x":"开在梧桐区的网红菜场，品种不多，价格偏贵"},{"m":"乌中市集","d":"2026.10.8","s":"0.5","t":["服务"],"x":"花店老板非常拽，买个小菊花拍了几分钟照片，老板说你们别在这拍照，你们这样客人都不来了"},{"m":"乌中市集","d":"2026.9.21","s":"3.5","t":["品类","环境"],"x":"地方很小，各个品类就一个卖家，没有竞争也称不上集市吧。网上一直捧，说是不像传统菜场脏乱。那大概率是逛的地方不对，现在热闹点的地方，菜市场都是很干净的。这个市集就是个噱头吧，高级地段的点缀。"},{"m":"乌中市集","d":"2026.9.11","s":"3.5","t":["品类","价格"],"x":"市集里的蔬菜摊位很少，而且菜也有点焉焉的。花铺挺吸引人，看着花的品种也挺多，但是价格实在有点小贵。只是鲜花的话，叮咚和盒马的价格都比这里优惠。"}];

  const YEAR_INFO = {
    '2022': { total: 20, cap: '全市开展创建，20 家示范性智慧菜场' },
    '2023': { total: 25, cap: '纳入为民办实事项目，建成 25 家' },
    '2024': { total: 98, cap: '升级改造 98 家标准化菜市场' },
    '2025': { total: 93, cap: '升级改造 93 家标准化菜市场' },
    '2026': { total: 51, cap: '新一批 51 家升级改造菜市场名单公示' }
  };
  const YEARS = ['2022', '2023', '2024', '2025', '2026'];
  const CHAP_META = {
    intro: ['引子', '#v-leaf'],
    find: ['找价', '#v-carrot'],
    scale: ['过秤', '#v-potato'],
    account: ['算账', '#v-tomato'],
    home: ['回家', '#v-eggplant'],
    ending: ['尾声', '#v-corn']
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqDesktop = window.matchMedia('(min-width: 1100px)');
  const mqFine = window.matchMedia('(pointer: fine)');
  const reduced = () => mqReduce.matches;
  const clamp = (n) => Math.max(0, Math.min(1, n));

  /* ---------- 统一滚动帧：先集中读，再集中写 ---------- */
  const frame = (() => {
    const measures = [];
    const applies = [];
    let raf = 0;
    function run() {
      raf = 0;
      const h = window.innerHeight;
      const out = measures.map((fn) => fn(h));
      for (let i = 0; i < applies.length; i++) applies[i](out[i], h);
    }
    return {
      add(measure, apply) { measures.push(measure); applies.push(apply); },
      schedule() { if (!raf) raf = requestAnimationFrame(run); }
    };
  })();

  /* ---------- 图片兜底 ---------- */
  function imageFallback(img) {
    if (!(img instanceof HTMLImageElement) || img.dataset.failed) return;
    img.dataset.failed = 'true';
    const note = document.createElement('span');
    note.className = 'image-description';
    note.textContent = img.alt || '图片暂未载入';
    img.after(note);
  }
  document.addEventListener('error', (e) => imageFallback(e.target), true);
  $$('img').forEach((img) => { if (img.complete && !img.naturalWidth) imageFallback(img); });

  /* ---------- 弹层 ---------- */
  let lastFocus = null;
  function openModal(title, html) {
    const modal = $('#modal');
    if (!modal) return;
    lastFocus = document.activeElement;
    $('#modalTitle').textContent = title;
    $('#modalBody').innerHTML = html;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    const close = $('.modal__close', modal);
    if (close) close.focus();
  }
  function closeModal() {
    const modal = $('#modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function initModal() {
    document.addEventListener('click', (e) => {
      const closer = e.target.closest('[data-close]');
      if (closer) { closeModal(); return; }
      const zoom = e.target.closest('[data-zoom]');
      if (zoom) {
        const img = zoom.querySelector('img');
        if (img && img.naturalWidth) {
          const set = (img.getAttribute('srcset') || '').trim();
          const largest = set ? set.split(',')[set.split(',').length - 1].trim().split(/\s+/)[0] : '';
          openModal(zoom.dataset.caption || img.alt || '', `<figure class="modal-photo"><img src="${largest || img.currentSrc || img.src}" alt="${img.alt || ''}"><figcaption>${zoom.dataset.caption || ''}</figcaption></figure>`);
        }
        return;
      }
      const mb = e.target.closest('[data-modal-title]');
      if (mb) openModal(mb.dataset.modalTitle, mb.dataset.modalBody || '');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-zoom]')) {
        e.preventDefault();
        e.target.click();
      }
    });
  }

  /* ---------- 声音 ---------- */
  function initSound() {
    const audio = $('#ambience');
    const button = $('#soundToggle');
    if (!audio || !button) return;
    function sync() {
      const label = audio.paused ? '开启环境音' : '关闭环境音';
      button.classList.toggle('is-on', !audio.paused);
      button.setAttribute('aria-pressed', String(!audio.paused));
      button.setAttribute('aria-label', label);
      button.title = label;
    }
    window.__setAmbience = (on) => {
      if (!on) { audio.pause(); return Promise.resolve(); }
      audio.volume = .32;
      return audio.play().catch(() => {});
    };
    button.addEventListener('click', () => {
      if (audio.paused) window.__setAmbience(true);
      else window.__setAmbience(false);
    });
    audio.addEventListener('play', sync);
    audio.addEventListener('pause', sync);
    sync();
  }

  /* ---------- 开场页：加载门控 + 果蔬掉落 + 环境音选择 ---------- */
  function initLoader() {
    const loader = $('#loader');
    if (!loader) { document.body.classList.remove('is-loading'); return; }
    const fall = $('#loaderFall', loader);
    const soundBtn = $('#enterSound', loader);
    const muteBtn = $('#enterMute', loader);
    const note = $('#loaderNote', loader);
    const background = Array.from(document.querySelectorAll('.book, .skip, .rail, .chapbar, .sound-toggle, .note-btn'));
    background.forEach((el) => { el.inert = true; });
    const produce = ['tomato', 'carrot', 'bok-choy'];
    const MAX_DROPS = 16;
    let finished = false;
    let running = true;
    let rafId = 0;
    let items = [];
    let last = 0;
    let spawnAcc = 0;
    const rand = (a, b) => a + Math.random() * (b - a);

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const makeDrop = (x, y, size) => {
      const el = document.createElement('div');
      el.className = 'drop';
      el.style.setProperty('--s', `${size}px`);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      const img = document.createElement('img');
      img.src = 'assets/img/prints/' + produce[Math.floor(Math.random() * produce.length)] + '.webp';
      img.alt = '';
      el.append(img);
      fall.appendChild(el);
      return el;
    };

    if (reduced()) {
      const W = window.innerWidth;
      const H = window.innerHeight;
      for (let i = 0; i < 12; i++) {
        const size = rand(34, 60);
        makeDrop(rand(20, Math.max(40, W - size - 20)), H - size - rand(18, 40), size);
      }
    } else {
      const spawn = (initial = false) => {
        if (items.length >= MAX_DROPS) return;
        const size = rand(34, 76);
        const x = rand(8, Math.max(20, window.innerWidth - size - 8));
        const startY = initial ? rand(-size, window.innerHeight * 0.55) : -size - rand(0, 80);
        const el = makeDrop(x, startY, size);
        items.push({ el, x, y: startY, vy: rand(40, 160), vx: rand(-70, 70), rot: rand(-30, 30), vr: rand(-130, 130), size, rest: 0, fade: false, fadeT: 0 });
      };
      for (let i = 0; i < 8; i++) spawn(true);
      const frameStep = (ts) => {
        rafId = 0;
        if (!running || document.hidden) return;
        const dt = Math.min(.034, (ts - last) / 1000 || .016);
        last = ts;
        const W = window.innerWidth;
        const H = window.innerHeight;
        const floor = H - 22;
        spawnAcc += dt;
        while (spawnAcc > .24) { spawnAcc -= .24; spawn(); }
        for (const it of items) {
          if (it.fade) {
            it.fadeT += dt;
            if (it.fadeT > .55) { it.el.remove(); it.dead = true; }
            continue;
          }
          it.vy += 2100 * dt;
          it.x += it.vx * dt;
          it.y += it.vy * dt;
          it.rot += it.vr * dt;
          if (it.x < 6) { it.x = 6; it.vx = Math.abs(it.vx) * .6; }
          if (it.x + it.size > W - 6) { it.x = W - 6 - it.size; it.vx = -Math.abs(it.vx) * .6; }
          if (it.y + it.size >= floor) {
            it.y = floor - it.size;
            if (it.vy > 170) { it.vy = -it.vy * .56; it.vx *= .84; it.vr *= .58; }
            else {
              it.vy = 0; it.vx *= .8; it.vr *= .6;
              if (Math.abs(it.vx) < 6) it.vx = 0;
              it.rest += dt;
              if (it.rest > 1.5 && Math.abs(it.vx) < 20) { it.fade = true; it.el.classList.add('is-fading'); }
            }
          }
          it.el.style.transform = `translate3d(${it.x.toFixed(1)}px, ${it.y.toFixed(1)}px, 0) rotate(${it.rot.toFixed(1)}deg)`;
        }
        if (items.some((it) => it.dead)) items = items.filter((it) => !it.dead);
        rafId = requestAnimationFrame(frameStep);
      };
      rafId = requestAnimationFrame(frameStep);
      document.addEventListener('visibilitychange', () => {
        if (!running) return;
        if (document.hidden) { cancelAnimationFrame(rafId); rafId = 0; }
        else if (!rafId) { last = performance.now(); rafId = requestAnimationFrame(frameStep); }
      });
    }

    /* 加载门控：字体 + 首屏图就绪（或超时兜底）后开放按钮 */
    const coverImg = $('.basket-plate img');
    const decodeCover = coverImg && coverImg.decode ? coverImg.decode().catch(() => {}) : Promise.resolve();
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    const gate = new Promise((resolve) => {
      let done = false;
      const open = () => { if (done) return; done = true; resolve(); };
      Promise.all([fontsReady, decodeCover]).then(open);
      window.setTimeout(open, 1800);
    });
    gate.then(() => {
      if (finished) return;
      [soundBtn, muteBtn].forEach((b) => { if (b) b.disabled = false; });
      if (note) note.textContent = '准备好了。';
      if (muteBtn && document.activeElement === document.body) muteBtn.focus({ preventScroll: true });
    });

    const finish = (withSound) => {
      if (finished) return;
      finished = true;
      if (window.__setAmbience) window.__setAmbience(!!withSound);
      running = false;
      cancelAnimationFrame(rafId);
      if (window.__lenisStart) { window.__lenisStart(); window.__lenisStart = null; }
      loader.classList.add('is-leaving');
      document.body.classList.remove('is-loading');
      window.setTimeout(() => {
        loader.hidden = true;
        background.forEach((el) => { el.inert = false; });
        document.querySelector('.cover-enter')?.focus({ preventScroll: true });
        items.forEach((it) => it.el && it.el.remove());
        items = [];
      }, reduced() ? 0 : 700);
    };
    if (soundBtn) soundBtn.addEventListener('click', () => finish(true));
    if (muteBtn) muteBtn.addEventListener('click', () => finish(false));
  }

  /* ---------- 数据说明 ---------- */
  function initNotes() {
    const btn = $('#noteBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const notes = $('#notes .notes-inner');
      if (notes) openModal('数据与图片来源', notes.innerHTML);
    });
  }

  /* ---------- 书页绿框 / 进度 / 章节 / 小屏章节条 ---------- */
  function initDeck() {
    const spreads = $$('.spread');
    const acts = $$('.act');
    const railLinks = $$('.rail a');
    const rail = $('.rail');
    const tab = $('.rail-tab', rail);
    const gates = $$('.spread--market-game');
    const bar = $('#progressBar');
    const storageKey = 'shanghai-market-completed-v1';
    let completed = 0;
    try {
      const saved = Number(sessionStorage.getItem(storageKey));
      if (Number.isInteger(saved) && saved >= 0 && saved <= gates.length) completed = saved;
    } catch { /* Local files may have session storage disabled. */ }

    function railOpen(open) {
      if (!open) {
        $('#chapPanel').hidden = true;
        $('#chapBtn').setAttribute('aria-expanded', 'false');
      }
      rail.classList.toggle('is-open', open);
      tab.setAttribute('aria-expanded', String(open));
    }
    function syncLocks() {
      const boundary = gates[completed] ? spreads.indexOf(gates[completed]) : spreads.length;
      spreads.forEach((spread, i) => { spread.hidden = i > boundary; });
      acts.forEach((act) => { act.hidden = !act.querySelector('.spread:not([hidden])'); });
      gates.forEach((gate, i) => {
        const done = i < completed;
        gate.classList.toggle('game-done', done);
        $('.game-unlock', gate).disabled = !done;
        if (done) $('.game-message', gate).textContent = gate.dataset.result;
      });
      const stops = $$('.trip a');
      stops.forEach((stop,i) => {
        stop.setAttribute('aria-disabled', String(i > completed));
        $('small', stop).textContent = i < completed ? '✓ 已完成' : i === completed ? '去探索 →' : '待解锁';
      });
      const next = $('#nextStop');
      next.href = stops[completed]?.hash || '#ending-photo';
      next.textContent = '前往' + (stops[completed]?.querySelector('b').textContent || '尾声') + ' →';
      tab.disabled = completed === 0;
      tab.textContent = '目录';
      tab.title = completed ? '展开或收起章节目录' : '完成找价互动后开启目录';
      rail.classList.toggle('rail-locked', !completed);
      $$('#chapPanel [data-goto]').forEach(item => {
        const dest = document.getElementById(item.dataset.goto);
        const gateIndex = gates.findIndex(g => g.dataset.act === dest?.dataset.act);
        item.disabled = !dest || dest.hidden || (gateIndex >= completed && gateIndex >= 0);
      });
      const chapterUnlocked = key => key === 'intro' ? completed > 0 :
        key === 'ending' ? completed === gates.length : gates.findIndex(g => g.dataset.act === key) < completed;
      railLinks.forEach(link => {
        const locked = !chapterUnlocked(link.dataset.act);
        link.setAttribute('aria-disabled', String(locked));
        link.title = locked ? '完成对应互动后解锁' : link.querySelector('span').textContent;
        link.tabIndex = locked ? -1 : 0;
      });
      $$('.cover-index a').forEach(link => {
        const blocked = !!document.getElementById(link.hash.slice(1))?.hidden;
        link.setAttribute('aria-disabled', String(blocked));
        link.title = blocked ? '请先完成前一幕的互动' : '';
      });
      requestAnimationFrame(() => { window.__lenis?.resize(); frame.schedule(); });
    }
    tab.addEventListener('click', () => railOpen(!rail.classList.contains('is-open')));
    document.addEventListener('click', e => { if (!rail.contains(e.target)) railOpen(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && rail.classList.contains('is-open')) { railOpen(false); tab.focus(); }
    });
    gates.forEach((gate, i) => {
      const source = $('[data-role="source"]', gate);
      const target = $('[data-role="target"]', gate);
      const message = $('.game-message', gate);
      const next = $('.game-unlock', gate);
      let picked = false;
      function play(choice) {
        if (i !== completed) return;
        const role = choice.dataset.role;
        if (role === 'source') picked = true;
        if (role === 'target' && source && !picked) {
          message.textContent = '先选「' + source.textContent.trim() + '」，再点「' + target.textContent.trim() + '」。';
          return;
        }
        message.textContent = choice.dataset.hint;
        $$('.game-choice', gate).forEach(item => item.setAttribute('aria-pressed', String(item === choice)));
        if (role !== 'target') return;
        completed++;
        try { sessionStorage.setItem(storageKey, String(completed)); } catch { /* In-memory progress still works. */ }
        syncLocks();
        next.focus({ preventScroll: true });
      }
      $$('.game-choice', gate).forEach(choice => choice.addEventListener('click', () => play(choice)));
      if (source?.draggable) {
        source.addEventListener('dragstart', e => {
          e.dataTransfer.setData('text/plain', gate.id);
          e.dataTransfer.effectAllowed = 'move';
        });
        target.addEventListener('dragover', e => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; });
        target.addEventListener('drop', e => {
          e.preventDefault();
          if (e.dataTransfer.getData('text/plain') === gate.id) { picked = true; play(target); }
        });
      }
      next.addEventListener('click', () => {
        const dest = spreads[spreads.indexOf(gate) + 1];
        if (i < completed && dest) {
          dest.tabIndex = -1;
          dest.focus({ preventScroll: true });
          scrollToEl(dest);
        }
      });
    });
    syncLocks();

    const chapbar = { built: false, groups: [], navBtns: [] };
    function buildChapbar() {
      const panel = $('#chapPanel');
      if (!panel) return;
      acts.forEach((act) => {
        const items = $$('.spread', act).map((sp, i) => ({ id: sp.id, title: sp.dataset.title || sp.id, el: sp }));
        chapbar.groups.push({ act: act.dataset.act, el: act, items });
      });
      panel.innerHTML = chapbar.groups.map((g) => {
        const [name, icon] = CHAP_META[g.act] || [g.act, '#v-leaf'];
        return `<div class="chapgroup" data-ch="${g.act}"><button class="chapgroup__head" type="button" data-goto="${g.items[0].id}"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="${icon}"/></svg>${name}</button><ul>${g.items.map((it) => `<li><button type="button" data-goto="${it.id}">${it.title}</button></li>`).join('')}</ul></div>`;
      }).join('');
      const btn = $('#chapBtn');
      const close = () => { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
      btn.addEventListener('click', (e) => { e.stopPropagation(); panel.hidden ? (panel.hidden = false, btn.setAttribute('aria-expanded', 'true')) : close(); });
      panel.addEventListener('click', (e) => {
        const t = e.target.closest('[data-goto]');
        if (!t) return;
        const el = document.getElementById(t.dataset.goto);
        if (el) scrollToEl(el);
        close();
        railOpen(false);
      });
      document.addEventListener('click', (e) => { if (!chapbarWrap.contains(e.target)) close(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
      chapbar.navBtns = $$('[data-goto]', panel);
      chapbar.built = true;
    }
    const chapbarWrap = $('#chapbar');

    let activeSpread = null;
    function setActive(spread) {
      if (spread === activeSpread) return;
      activeSpread = spread;
      const act = spread.dataset.act;
      document.body.dataset.act = act;
      document.body.classList.toggle('is-framed', spread.dataset.frame === 'on');
      document.body.classList.toggle('is-photo', !!spread.closest('.spread--photo'));
      railLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.act === act));
    }
    function updateChapbar(act, spread) {
      if (!chapbar.built) return;
      const g = chapbar.groups.find((x) => x.act === act);
      if (!g) return;
      const [name, icon] = CHAP_META[act] || [act, '#v-leaf'];
      const idx = g.items.findIndex((it) => it.id === spread.id);
      const pad = (n) => String(n).padStart(2, '0');
      const iconEl = $('#chapIcon'); if (iconEl) iconEl.setAttribute('href', icon);
      const nameEl = $('#chapName'); if (nameEl) nameEl.textContent = name;
      const progEl = $('#chapProg'); if (progEl) progEl.textContent = `${pad(Math.max(1, idx + 1))}/${pad(g.items.length)}`;
      chapbar.navBtns.forEach((b) => b.classList.toggle('is-on', b.dataset.goto === spread.id));
    }

    function activate(spread) {
      if (!spread) return;
      setActive(spread);
      updateChapbar(spread.dataset.act, spread);
    }
    buildChapbar();
    syncLocks();
    activate(spreads[0]);

    /* 当前屏判定交给 IntersectionObserver，滚动时不再逐屏读 rect */
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        for (const en of entries) {
          if (en.isIntersecting) { activate(en.target); break; }
        }
      }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });
      spreads.forEach((sp) => io.observe(sp));
    } else {
      frame.add((h) => {
        const mid = h * .5 + 1;
        for (const sp of spreads) {
          const r = sp.getBoundingClientRect();
          if (r.top <= mid && r.bottom > mid) return sp;
        }
        return spreads[0];
      }, (sp) => activate(sp));
    }
    if (bar) {
      frame.add(() => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        return clamp(window.scrollY / max);
      }, (p) => { bar.style.transform = `scaleX(${p.toFixed(4)})`; });
    }

    function scrollToEl(el) {
      const destination = el.closest('[hidden]') ? gates[completed] : el;
      destination?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    }
    document.addEventListener('keydown', e => {
      if (!['ArrowDown','ArrowUp'].includes(e.key) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (!$('#loader').hidden || !$('#modal').hidden || e.target.closest('input,button,select,textarea,[role="tab"],[contenteditable]')) return;
      const direction = e.key === 'ArrowDown' ? 1 : -1;
      const current = spreads.find(sp => {
        const rect = sp.getBoundingClientRect();
        return rect.top <= innerHeight / 2 && rect.bottom > innerHeight / 2;
      });
      if (!current) return;
      const rect = current.getBoundingClientRect();
      if (direction > 0 ? rect.bottom > innerHeight + 2 : rect.top < -2) return;
      const dest = spreads[spreads.indexOf(current) + direction];
      if (!dest || dest.hidden) return;
      e.preventDefault();
      scrollToEl(dest);
    });
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      if (a.closest('.rail,.trip') && a.getAttribute('aria-disabled') === 'true') return;
      railOpen(false);
      scrollToEl(target);
    });
  }

  /* ---------- 引子 02：地图 ---------- */
  let mapManual = false;
  function initMap() {
    const box = $('[data-map]');
    if (!box) return;
    const paths = $$('.district', box);
    const nums = $$('.map-num', box);
    const slider = $('#yearRange', box);
    const ticks = $$('.map-ticks button', box);
    const playBtn = $('#mapPlay', box);
    const modeBtns = $$('.mode-btn', box);
    const pins = $$('.sample-pin', box);
    const namesList = $('#mapNames', box);
    const wrap = $('.map-wrap', box);
    const dName = $('#mapDName', box);
    const dCount = $('#mapDCount', box);
    const dUnit = $('#mapDUnit', box);
    let year = '2022';
    let picked = '浦东新区';
    let pickedPin = '阳普国和';
    let mode = 'years';
    let timer = null;

    const level = (n) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 10 ? 3 : n <= 20 ? 4 : 5);
    const timeline = ['2016','2021',...YEARS];
    const milestones = {2016:'初步探索，社区智慧微菜场兴起',2021:'正式启动智慧菜场建设试点'};
    const rankBox = $('#ranks');
    const tabButtons = $$('.map-tabs button');
    const tally = name => YEARS.reduce((sum,y) => sum + (MARKET_DATA[y][name]?.length || 0), 0);
    const ranking = paths.map(path => path.dataset.d).sort((a,b) => tally(b) - tally(a));
    function rankMode(active) {
      rankBox.hidden = !active;
      if (active) {
        touch();
        stopPlay();
      }
      box.classList.toggle('ranking',active);
      tabButtons.forEach((b,i) => b.setAttribute('aria-pressed', String(active === Boolean(i))));
    }
    tabButtons.forEach((b,i) => { b.onclick = () => rankMode(i === 1); });
    ranking.forEach(name => {
      const n = tally(name);
      const b = document.createElement('button');
      b.innerHTML = `<span>${name.replace(/区$/, '')}</span><i style="width:${100*n/tally(ranking[0])}%"></i><b>${n}</b>`;
      b.dataset.level = level(n);
      b.dataset.name = name;
      b.onpointerenter = b.onfocus = () => selectDistrict(name);
      b.onclick = () => {
        touch();
        stopPlay();
        selectDistrict(name);
        rankMode(false);
      };
      rankBox.append(b);
    });

    const combo = $('#combo');
    let cumulative = 0;
    const points = [];
    YEARS.forEach((y,i) => {
      const n = YEAR_INFO[y].total;
      cumulative += n;
      const total = cumulative;
      const b = document.createElement('button');
      b.innerHTML = `<i style="height:${n}%"><b>${n}</b></i><span>${y}</span>`;
      b.setAttribute('aria-label', `${y} 年 ${n} 家，累计 ${total} 家次`);
      b.onpointerenter = b.onfocus = () => { $('#yearRead').textContent = b.getAttribute('aria-label'); };
      b.onclick = () => {
        touch();
        if (mode === 'samples') setMode('years');
        selectYear(y);
        b.onfocus();
      };
      points.push([10+i*20,100-total/3]);
      combo.append(b);
    });
    combo.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <polyline points="${points.join(' ')}" fill="none" stroke="var(--tomato)" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
      ${points.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="var(--tomato)"/>`).join('')}</svg>`);
    $('#yearRead').textContent = '五批名单共 ' + cumulative + ' 家次';
    const fillList = (items, emptyText = '本批名单无该区菜场', more = null) => {
      namesList.innerHTML = '';
      if (!items.length) { const li = document.createElement('li'); li.className = 'is-empty'; li.textContent = emptyText; namesList.appendChild(li); return; }
      const LIMIT = 3;
      const shown = more && items.length > LIMIT ? items.slice(0, LIMIT) : items;
      shown.forEach((n) => { const li = document.createElement('li'); li.textContent = n; namesList.appendChild(li); });
      if (more && items.length > LIMIT) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'map-names-more';
        btn.textContent = `查看全部 ${items.length} 家`;
        btn.addEventListener('click', () => openModal(`${more.name} · ${more.year} 年名单`, `<ul class="modal-list">${items.map((n) => `<li>${n}</li>`).join('')}</ul>`));
        namesList.appendChild(btn);
      }
    };
    const selectPin = (name) => {
      pickedPin = name;
      pins.forEach((p) => p.classList.toggle('is-picked', p.dataset.m === name));
      const pin = pins.find((p) => p.dataset.m === name);
      if (!pin) return;
      dName.textContent = pin.dataset.m;
      dCount.textContent = pin.dataset.n;
      dUnit.textContent = '条评价';
      fillList([`${pin.dataset.district} · ${pin.dataset.note}`]);
      namesList.classList.add('map-names--note');
    };
    const selectDistrict = (name) => {
      if (mode !== 'years' || milestones[year]) return;
      $$('#ranks button').forEach(b => b.classList.toggle('selected', b.dataset.name === name));
      picked = name;
      const list = (MARKET_DATA[year] && MARKET_DATA[year][name]) || [];
      paths.forEach((p) => p.classList.toggle('is-picked', p.dataset.d === name));
      dName.textContent = name;
      dCount.textContent = String(list.length);
      dUnit.textContent = '家';
      namesList.classList.remove('map-names--note');
      fillList(list, undefined, { name, year });
      const rows = $('#annualRows', box);
      rows.replaceChildren(...YEARS.map((y) => {
        const total = YEAR_INFO[y].total;
        const district = ((MARKET_DATA[y] || {})[name] || []).length;
        const row = document.createElement('div');
        row.className = 'annual-row';
        row.classList.toggle('current', y === year);
        row.innerHTML = `<span>${y}</span><i style="--total:${total}%;--local:${district}%"></i><b>${total} / ${district}</b>`;
        row.setAttribute('aria-label', `${y} 年，全市 ${total} 家，${name} ${district} 家`);
        return row;
      }));
      const cap = $('.year-compare figcaption', box);
      if (cap) cap.textContent = `五批名单 · 全市 / ${name}（家）`;
    };
    const stopPlay = () => {
      if (timer) { clearInterval(timer); timer = null; }
      if (playBtn) { playBtn.setAttribute('aria-pressed', 'false'); playBtn.textContent = '▶ 播放 2016 → 2026'; }
    };
    const selectYear = (y, fromPlay = false) => {
      year = timeline.includes(String(y)) ? String(y) : year;
      if (!fromPlay) stopPlay();
      slider.value = timeline.indexOf(year);
      slider.setAttribute('aria-valuetext', year + ' 年');
      const early = Boolean(milestones[year]);
      box.classList.toggle('early',early);
      if (early) rankMode(false);
      paths.forEach(path => path.setAttribute('tabindex', early ? '-1' : '0'));
      ticks.forEach((t) => { const on = t.dataset.year === year; t.classList.toggle('is-on', on); t.setAttribute('aria-pressed', String(on)); });
      $('#mapYear', box).textContent = year;
      if (early) {
        $('#mapYearSuffix').textContent = '年 · 全市';
        $('#mapTotal').textContent = year === '2016' ? '探索' : '试点';
        $('#mapTotalUnit').textContent = '';
        $('#mapCap').textContent = milestones[year];
        return;
      }
      $('#mapYearSuffix', box).textContent = '年 · 全市当批';
      $('#mapTotal', box).textContent = String(YEAR_INFO[year].total);
      $('#mapTotalUnit', box).textContent = '家';
      $('#mapCap', box).textContent = YEAR_INFO[year].cap;
      paths.forEach((p) => {
        const n = ((MARKET_DATA[year] || {})[p.dataset.d] || []).length;
        p.dataset.level = String(level(n));
        p.setAttribute('aria-label', `${p.dataset.d} ${n} 家`);
      });
      nums.forEach((t) => {
        const n = ((MARKET_DATA[year] || {})[t.dataset.countFor] || []).length;
        t.textContent = String(n);
        t.dataset.level = String(level(n));
      });
      selectDistrict(picked);
    };
    const setMode = (m) => {
      if (m === 'samples') {
        stopPlay();
        rankMode(false);
        box.classList.remove('early');
      }
      mode = m;
      box.dataset.mode = m;
      modeBtns.forEach((b) => { const on = b.dataset.mode === m; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
      wrap.classList.toggle('is-samples', m === 'samples');
      if (m === 'samples') {
        paths.forEach(path => path.setAttribute('tabindex','-1'));
        $('#mapYear', box).textContent = '四家';
        $('#mapYearSuffix', box).textContent = '走访菜场';
        $('#mapTotal', box).textContent = '4';
        $('#mapTotalUnit', box).textContent = '家';
        $('#mapCap', box).textContent = '共 66 条大众点评评价 · 点按定位针查看';
        selectPin(pickedPin);
      } else selectYear(year, true);
    };
    const touch = () => { mapManual = true; };
    paths.forEach((p) => {
      p.setAttribute('tabindex', '0');
      p.addEventListener('click', () => { touch(); selectDistrict(p.dataset.d); });
      p.addEventListener('focus', () => selectDistrict(p.dataset.d));
      p.addEventListener('pointerenter', () => selectDistrict(p.dataset.d));
      p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); touch(); selectDistrict(p.dataset.d); } });
    });
    ticks.forEach((t) => t.addEventListener('click', () => { touch(); selectYear(t.dataset.year); }));
    if (slider) {
      slider.addEventListener('input', () => { touch(); selectYear(timeline[slider.value]); });
      slider.addEventListener('change', () => { touch(); selectYear(timeline[slider.value]); });
    }
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        touch();
        if (timer) { stopPlay(); return; }
        let i = timeline.indexOf(year);
        if (i >= timeline.length - 1) { selectYear('2016'); i = 0; }
        playBtn.setAttribute('aria-pressed', 'true');
        playBtn.textContent = '❚❚ 暂停';
        timer = setInterval(() => {
          i += 1;
          if (i >= timeline.length - 1) { selectYear(timeline[timeline.length - 1], true); stopPlay(); }
          else selectYear(timeline[i], true);
        }, 1300);
      });
    }
    modeBtns.forEach((b) => b.addEventListener('click', () => { touch(); setMode(b.dataset.mode); }));
    pins.forEach((pin) => {
      pin.addEventListener('click', () => { if (mode === 'samples') selectPin(pin.dataset.m); });
      pin.addEventListener('focus', () => { if (mode === 'samples') selectPin(pin.dataset.m); });
    });
    window.__mapScrollYear = (p) => {
      if (mapManual || mode !== 'years' || timer) return;
      if (!rankBox.hidden) return;
      const idx = Math.min(timeline.length - 1, Math.floor(clamp(p) * timeline.length));
      if (timeline[idx] !== year) selectYear(timeline[idx], true);
    };
    setMode('years');
  }

  /* ---------- 引子 03：66 条评价 ---------- */
  const TOPIC_QUOTES = {
    '价格': { s: '3.5', x: '1楼进门右边一块是平价素菜，价格比较亲民。左边和原来一样，菜价比较高。', foot: '花木樱花 · 2026.9.2 · 大众点评' },
    '环境': { s: '5', x: '比超市还要干净，环境整洁敞亮，分区清晰，一应俱全。价格是比超市贵的。', foot: '花木樱花 · 2026.6.25 · 大众点评' },
    '商品种类': { s: '5', x: '品类特别齐全，摊位排布整齐，大部分摊主都很实在，称重公道，菜价亲民。', foot: '真如高陵 · 2026.11.24 · 大众点评' },
    '服务': { s: '5', x: '大门进去右边都是性价比很高的日常蔬菜，新鲜也便宜，所有摊位服务都很好，想怎么切就给你怎么切。', foot: '花木樱花 · 2026.8.1 · 大众点评' },
    '管理': { s: '3', x: '网红菜市场，硬件升级了，但软件还是没啥提升，既然品牌扩张了，就该管理起来。', foot: '真如高陵 · 2026.10.20 · 大众点评' },
    '质量': { s: '5', x: '东西都很新鲜，价格比家附近的菜场略贵一点点。老板们的外语很流利，时不时会有老外进来转转。', foot: '乌中市集 · 2026.7.25 · 大众点评' },
    '智慧化设备': { s: '4.5', x: '品种丰富，被市场入口内的显示屏震撼了，分布注明，环境卫生很好。', foot: '阳普国和 · 2023.1.29 · 大众点评' }
  };
  const TOPIC_COUNT = { '价格': 37, '环境': 34, '商品种类': 30, '服务': 10, '管理': 8, '质量': 7, '智慧化设备': 3 };
  function matchTopic(review, topic) {
    if (review.t.includes(topic)) return true;
    if (topic === '商品种类') return review.t.includes('品类');
    if (topic === '智慧化设备') return review.t.includes('科技') || review.t.includes('智慧化设备');
    return false;
  }
  let reviewDraggable = null;
  function initReviews() {
    const box = $('[data-reviews]');
    if (!box) return;
    const tabs = $$('.topic-bars [role="tab"]', box);
    const dotsBox = $('#reviewDots', box);
    const dots = [];
    const MARKET_COLOR = { '阳普国和': '#B85236', '花木樱花': '#7F9050', '真如高陵': '#C7A34D', '乌中市集': '#6C4B8E' };
    REVIEWS.forEach((r, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'r-dot'; b.dataset.i = String(i);
      b.style.setProperty('--c', MARKET_COLOR[r.m] || '#B85236');
      b.setAttribute('aria-label', `${r.m} ${r.d} ${r.s} 星`);
      b.title = `${r.m} · ${r.d} · ${r.s} 星`;
      dotsBox.appendChild(b); dots.push(b);
    });
    const showReview = (i) => {
      const r = REVIEWS[i]; if (!r) return;
      dots.forEach((d, k) => { d.classList.toggle('is-on', k === i); });
      const topic = r.t.length ? (r.t.includes('科技') ? '智慧化设备' : r.t[0]) : '未分类';
      $('#rdTopic').textContent = `${topic}${TOPIC_COUNT[topic] ? ' · ' + TOPIC_COUNT[topic] + ' 次' : ''}`;
      $('#rdStars').textContent = `★ ${r.s}`;
      $('#rdText').textContent = `“${r.x}”`;
      $('#rdFoot').textContent = `${r.m} · ${r.d} · 大众点评`;
    };
    const select = (topic, focus = false) => {
      tabs.forEach((t) => {
        const on = t.dataset.topic === topic;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      const q = TOPIC_QUOTES[topic];
      if (q) {
        $('#rdTopic').textContent = `${topic} · ${TOPIC_COUNT[topic]} 次`;
        $('#rdStars').textContent = `★ ${q.s}`;
        $('#rdText').textContent = `“${q.x}”`;
        $('#rdFoot').textContent = q.foot;
      }
      dots.forEach((d, k) => {
        d.classList.toggle('is-dim', !matchTopic(REVIEWS[k], topic));
        d.classList.remove('is-on');
      });
    };
    dots.forEach((d) => d.addEventListener('click', () => showReview(Number(d.dataset.i))));
    const largestTopic = Math.max(...Object.values(TOPIC_COUNT));
    tabs.forEach((tab, i) => {
      tab.style.setProperty('--w', TOPIC_COUNT[tab.dataset.topic] / largestTopic);
      tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
      tab.addEventListener('click', () => select(tab.dataset.topic));
      tab.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        select(tabs[next].dataset.topic, true);
      });
    });
    const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[tabs.length - 1];
    select(current.dataset.topic);
    window.__initReviewDrag = () => {
      if (!window.Draggable || !mqDesktop.matches || reviewDraggable) return;
      const vp = $('.dots-viewport', box);
      const max = dotsBox.scrollWidth - vp.clientWidth;
      if (max <= 4) return;
      reviewDraggable = Draggable.create(dotsBox, {
        type: 'x', bounds: { minX: -max, maxX: 0 }, edgeResistance: .75,
        allowNativeTouchScrolling: true, dragClickables: true,
        onPress() { vp.style.cursor = 'grabbing'; },
        onRelease() { vp.style.cursor = 'grab'; }
      })[0];
      window.__resetReviewDrag = () => {
        if (!reviewDraggable) return;
        reviewDraggable.applyBounds({ minX: -(dotsBox.scrollWidth - vp.clientWidth), maxX: 0 });
      };
    };
  }

  /* ---------- 第一幕 大屏四栏目 ---------- */
  const COLS = [
    { name: '实时交易统计', kind: '滚动表格', facts: [['数据内容', '单价、交易时间'], ['覆盖范围', '所有摊位'], ['更新机制', '按购买情况实时滚动更新，同步率高度依赖电子秤与网络稳定度']], verdict: '低', why: '更新机制决定了较难找到特定菜品。' },
    { name: '蔬菜价格走势', kind: '折线图', facts: [['数据内容', '历史走势参考价'], ['覆盖范围', '特定品类数据（以采样为主）'], ['更新机制', '按周更新']], verdict: '低', why: '只可判断涨跌大方向。' },
    { name: '最新菜价', kind: '滚动表格', facts: [['价格性质', '当天菜品采集价 / 上报价'], ['覆盖范围', '部分菜场为全部摊位，部分菜场为市场方划定的部分特定摊位'], ['更新机制', '滚动展示']], verdict: '中', why: '部分菜场未必包含目标摊位。' },
    { name: '平价菜公示', kind: '滚动表格', facts: [['价格性质', '平价区菜品采集价（平价专柜指导价或政策公示口径）'], ['覆盖范围', '平价区特定摊位'], ['更新机制', '滚动展示']], verdict: '低', why: '未必包含目标摊位。' }
  ];
  function initRenovation() {
    const page = $('#renovate');
    const pieces = $$('[data-piece]', page);
    const slots = $$('[data-slot]', page);
    const message = $('#buildStatus');
    const start = $('#buildStart');
    let selected;
    function choose(piece) {
      selected = piece;
      pieces.forEach(b => b.setAttribute('aria-pressed', String(b === piece)));
    }
    function reset() {
      choose(null);
      page.classList.remove('built');
      page.classList.add('building');
      start.textContent = '重新摆放';
      pieces.forEach(b => { b.disabled = false; });
      slots.forEach(b => {
        b.textContent = b.getAttribute('aria-label');
        b.disabled = false;
      });
      message.textContent = '改造升级中 · 将设备拖到虚线框里，也可以先点设备再点位置。';
    }
    start.onclick = reset;
    pieces.forEach(piece => {
      function pick() {
        if (!page.classList.contains('building')) reset();
        choose(piece);
        message.textContent = '已选中' + piece.textContent + '，请选择安装位置。';
      }
      piece.onclick = pick;
      piece.ondragstart = e => {
        pick();
        e.dataTransfer.setData('text/plain', piece.dataset.piece);
      };
    });
    slots.forEach(slot => {
      function put() {
        if (!selected || slot.disabled) return;
        if (slot.dataset.slot !== selected.dataset.piece) {
          message.textContent = '这里是' + slot.getAttribute('aria-label') + '，再找找' + selected.textContent + '的位置。';
          return;
        }
        slot.replaceChildren($('img', selected).cloneNode());
        slot.disabled = selected.disabled = true;
        choose(null);
        const count = slots.filter(b => b.disabled).length;
        message.textContent = '已安装 ' + count + ' / 4 · 继续摆放下一件设备。';
        if (count === slots.length) {
          page.classList.add('built');
          start.textContent = '再玩一次';
          message.textContent = '改造完成 · 花木幸福里樱花市集实拍（改造前为插画示意）';
        }
      }
      slot.onclick = put;
      slot.ondragover = e => e.preventDefault();
      slot.ondrop = e => {
        e.preventDefault();
        if (e.dataTransfer.getData('text/plain') === selected?.dataset.piece) put();
      };
    });
  }

  function initScreen() {
    const read = $('#boardRead');
    const zones = $$('.mock-zone');
    zones.forEach((zone) => {
      const act = () => {
        zones.forEach((item) => item.classList.toggle('lit', item === zone));
        if (read) read.innerHTML = `<b>${zone.dataset.name}</b>${zone.dataset.desc || ''}`;
      };
      zone.addEventListener('click', act);
      zone.addEventListener('focus', act);
      zone.addEventListener('pointerenter', act);
    });
    const grid = $('.mock-grid');
    if (grid) grid.addEventListener('pointerleave', () => {
      if (!grid.matches(':focus-within')) $('.lit', grid)?.classList.remove('lit');
    });
    const receipt = $('.shop-receipt');
    if (receipt) {
      const boxes = $$('input[type="checkbox"]', receipt);
      const count = $('#receiptCount', receipt);
      const syncCount = () => { if (count) count.textContent = `${boxes.filter((b) => !b.checked).length} 项`; };
      boxes.forEach((b) => b.addEventListener('change', syncCount));
      syncCount();
    }
    COLS.forEach((col, i) => {
      const btn = document.createElement('button');
      btn.setAttribute('aria-pressed','false');
      const minis = [
        '<span class="mini mini--rows" aria-hidden="true"><u></u><u></u><u></u><u></u></span>',
        '<span class="mini mini--line" aria-hidden="true"><svg viewBox="0 0 100 36"><polyline points="2,29 18,22 34,25 50,13 66,17 82,7 98,10"/><circle cx="98" cy="10" r="2.6"/></svg></span>',
        '<span class="mini mini--ticker" aria-hidden="true"><u>品名 —— 元</u><u>品名 —— 元</u><u>品名 —— 元</u></span>',
        '<span class="mini mini--fair" aria-hidden="true"><u></u><u></u><u></u></span>'
      ];
      btn.innerHTML = `<span class="front"><b>${col.name}</b>${minis[i] || minis[0]}<span class="front__kind">${col.kind} ↻</span></span>
        <span class="back"><b>${col.name} · 参考度${col.verdict}</b>
        ${col.facts.map(([k,v]) => `<span><strong>${k}</strong> ${v}</span>`).join('')}
        <em>${col.why}</em></span>`;
      const front = $('.front', btn);
      const back = $('.back', btn);
      back.setAttribute('aria-hidden', 'true');
      btn.onclick = () => {
        const flipped = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(flipped));
        front.setAttribute('aria-hidden', String(flipped));
        back.setAttribute('aria-hidden', String(!flipped));
      };
      $('.flip-grid').append(btn);
    });
    const panels = $$('.tag-panel');
    const steps = $$('[data-steps="tags"] button');
    function showTag(i) {
      panels.forEach((panel,k) => { panel.hidden = k !== i; });
      steps.forEach((b,k) => {
        b.classList.toggle('is-on', k === i);
        b.setAttribute('aria-pressed', String(k === i));
      });
    }
    steps.forEach((b,i) => { b.onclick = () => showTag(i); });
    showTag(0);
    $('.screen-dots').innerHTML = '<i></i>'.repeat(52);
    $$('.recap-notes li').forEach((li,i) => {
      const link = document.createElement('a');
      link.href = '#' + ['find-screen','find-under','find-route','find-tags'][i];
      link.append(...li.childNodes);
      li.append(link);
    });
  }

  /* ---------- 第二幕 识别流程 / 朝向 / 账单 ---------- */
  const STEPS = ['摄像头', '菜品放到摄像头前', '机器识别品类', '屏幕显示细分产地与价格', '人工选择', '结合重量计算', '最终结果'];
  let flowUserAt = 0;
  function initFlow() {
    const box = $('[data-flow]');
    if (!box) return;
    const steps = $$('.flow7 button', box);
    const count = $('#flowCount');
    const text = $('#flowText');
    const next = $('#flowNext', box);
    const prev = $('#flowPrev', box);
    let cur = 0;
    const select = (i) => {
      cur = (i + steps.length) % steps.length;
      steps.forEach((b, k) => b.classList.toggle('is-on', k === cur));
      count.textContent = `第 ${cur + 1} 步 / ${steps.length}`;
      text.textContent = STEPS[cur];
    };
    steps.forEach((b, i) => {
      b.tabIndex = i === 0 ? 0 : -1;
      b.addEventListener('click', () => { flowUserAt = Date.now(); select(i); });
      b.addEventListener('keydown', (e) => {
        let n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % steps.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + steps.length) % steps.length;
        if (n === null) return;
        e.preventDefault(); flowUserAt = Date.now(); select(n); steps[n].focus();
      });
    });
    if (next) next.addEventListener('click', () => { flowUserAt = Date.now(); select(cur + 1); steps[cur].focus(); });
    if (prev) prev.addEventListener('click', () => { flowUserAt = Date.now(); select(cur - 1); steps[cur].focus(); });
    select(0);
    window.__flowScroll = (p) => {
      if (Date.now() - flowUserAt < 2400) return;
      select(Math.min(STEPS.length - 1, Math.floor(clamp(p) * STEPS.length)));
    };
  }
  function initFacing() {
    const grid = $('[data-facing]');
    if (!grid) return;
    const btns = $$('.ratio-toggle');
    const set = (r) => {
      grid.classList.toggle('focus-30', r === '30');
      grid.classList.toggle('focus-70', r === '70');
      btns.forEach((b) => { const on = b.dataset.ratio === r; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    };
    btns.forEach((b) => b.addEventListener('click', () => set(b.dataset.ratio)));
    set('70');
  }
  const COST_STAGES = [
    ['整体改造工程', '364.96', '其中 40.02 万元用于智慧管理系统，约占工程投资的 11%。'],
    ['整体工程中的智慧管理系统', '40.02', '其中 28.6 万元用于电子秤，占智慧管理系统费用的 71.46%。'],
    ['智慧管理系统中的电子秤', '28.6', '普通智慧电子秤 23.2 万元，带识别功能电子秤 5.4 万元。']
  ];
  const LEDGER = [
    ['普通智慧电子秤', '23.2 万', '58 套 × 4000 元 = 23.2 万元 · 57.97%（电子秤合计 28.6 万元 · 71.46%）'],
    ['带识别功能电子秤', '5.4 万', '12 套 × 4500 元 = 5.4 万元 · 13.49%'],
    ['大数据分析平台', '5 万', '1 套 × 50000 元 = 5 万元 · 12.49%'],
    ['智慧客流采集系统', '2.52 万', '12 套 × 2100 元 = 2.52 万元 · 6.3%'],
    ['弱电布线', '1.5 万', '1 项 × 15000 元 = 1.5 万元 · 3.75%'],
    ['智慧农残检测', '0.9 万', '1 套 × 9000 元 = 0.9 万元 · 2.25%'],
    ['信息化管理平台', '0.5 万', '1 套 × 5000 元 = 0.5 万元 · 1.25%'],
    ['市场信息公示大屏', '0.5 万', '1 套 × 5000 元 = 0.5 万元 · 1.25%'],
    ['放心农贸展示系统', '0.5 万', '1 套 × 5000 元 = 0.5 万元 · 1.25%']
  ];
  function initCost() {
    const tree = $('#tree');
    const select = $('#purchase');
    const detail = $('#tmDetail');
    const tabs = $$('.cost-stages button');
    const amounts = LEDGER.map(item => parseFloat(item[1]));
    function inspect(i) {
      select.value = i;
      detail.innerHTML = `<b>${LEDGER[i][0]}</b>${LEDGER[i][2]}`;
      $$('button', tree).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.item === String(i))));
    }
    select.onchange = () => inspect(Number(select.value));
    function show(stage) {
      const [scope,amount,caption] = COST_STAGES[stage];
      $('#costScope').textContent = scope;
      $('#costAmount').textContent = amount;
      $('#costCaption').textContent = caption;
      tabs.forEach((b,i) => b.setAttribute('aria-pressed', String(i === stage)));
      tree.replaceChildren();
      select.hidden = stage === 0;
      if (!stage) {
        tree.innerHTML = '<div>其余改造及相关费用<b>324.94 万元</b></div><button>智慧管理系统 <b>40.02 万元 ↗</b></button>';
        $('button', tree).onclick = () => {
          show(1);
          $('button', tree).focus({ preventScroll:true });
        };
        detail.textContent = '点选智慧管理系统，查看 9 项采购费用。';
        return;
      }
      const items = stage === 1 ? LEDGER : LEDGER.slice(0,2);
      select.replaceChildren(...items.map(([name,price],i) => new Option(name + ' · ' + price, i)));
      // Each column takes its share of total cost, each cell its share of that column.
      const columns = stage === 1 ? [[0],[1,2],[3,4,5,6,7,8]] : [[0],[1]];
      columns.forEach(group => {
        const column = document.createElement('section');
        column.style.flexGrow = group.reduce((sum,i) => sum + amounts[i], 0);
        group.forEach(i => {
          const [name,price] = LEDGER[i];
          const cell = document.createElement('button');
          cell.style.flexGrow = amounts[i];
          cell.dataset.item = i;
          cell.title = name + ' · ' + price;
          cell.setAttribute('aria-label', cell.title);
          cell.innerHTML = i < 3 ? `${name}<b>${price}</b>` : ['客流','布线','农残','平台','大屏','展示'][i-3];
          cell.onclick = cell.onfocus = () => inspect(i);
          column.append(cell);
        });
        tree.append(column);
      });
      inspect(0);
    }
    tabs.forEach((b,i) => { b.onclick = () => show(i); });
    show(0);
  }

  /* ---------- 识别秤放大镜 ---------- */
  function initLens() {
    const wrap = $('[data-lens-wrap]');
    if (!wrap) return;
    const fig = $('.real-photo', wrap);
    const lens = $('[data-lens]', wrap);
    if (!fig || !lens) return;
    const move = (e) => {
      if (!mqFine.matches || reduced()) return;
      const r = fig.getBoundingClientRect();
      const x = clamp((e.clientX - r.left) / r.width);
      const y = clamp((e.clientY - r.top) / r.height);
      lens.style.left = `${(x * 100).toFixed(1)}%`;
      lens.style.top = `${(y * 100).toFixed(1)}%`;
      lens.style.transform = 'translate(-50%, -50%)';
      lens.style.backgroundPosition = `${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%`;
    };
    fig.addEventListener('pointermove', move);
    const hint = $('.lens-hint', wrap);
    if (hint && (!mqFine.matches || window.matchMedia('(hover: none)').matches)) hint.textContent = '实拍 · 点击看原图';
  }

  /* ---------- 第四幕 溯源链 ---------- */
  function initChain() {
    const chain = $('[data-chain]');
    if (!chain) return;
    const nodes = $$('.chain-node', chain);
    const lightTo = (from) => nodes.forEach((n, i) => n.classList.toggle('is-lit', i >= Math.max(1, from)));
    nodes.forEach((n, i) => n.addEventListener('click', () => lightTo(i)));
    lightTo(3);
  }

  /* ======================================================================
     动效：仅在桌面 + 允许动效 + 库可用时初始化
     ====================================================================== */
  function initMotion() {
    if (!window.gsap || reduced() || !mqDesktop.matches) return false;
    const gsap = window.gsap;
    if (window.SplitText) gsap.registerPlugin(window.SplitText);
    if (window.Draggable) gsap.registerPlugin(window.Draggable);

    let lenis = null;
    if (window.Lenis && mqFine.matches) {
      lenis = new window.Lenis({ lerp: .12, wheelMultiplier: .95, smoothWheel: true });
      window.__lenis = lenis;
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
      if (document.body.classList.contains('is-loading')) {
        lenis.stop();
        window.__lenisStart = () => lenis.start();
      }
    }

    const pOf = (r, h) => {
      const span = r.height - h;
      return span > 0 ? clamp(-r.top / span) : (r.top <= h * .5 ? 1 : 0);
    };

    /* 每个滚动联动元素：measure 里只读 rect，apply 里只写样式；视口外不参与计算 */
    function follow(el, apply, willEl) {
      if (!el) return;
      frame.add((h) => {
        const r = el.getBoundingClientRect();
        const near = r.bottom > -h && r.top < h * 2;
        return near ? { r, h } : null;
      }, (m) => {
        if (willEl) willEl.classList.toggle('is-animating', !!m);
        if (m) apply(m.r, m.h);
      });
    }

    /* 一次性进入动效 */
    function revealOnce(el, vars = {}, threshold = .86, delay = 0) {
      if (!el) return;
      let done = false;
      const from = { y: vars.y ?? 22, opacity: 0 };
      if (vars.x !== undefined) from.x = vars.x;
      if (vars.scale !== undefined) from.scale = vars.scale;
      if (vars.rotate !== undefined) from.rotate = vars.rotate;
      gsap.set(el, from);
      frame.add(
        (h) => !done && !el.closest('[hidden]') && el.getBoundingClientRect().top < h * threshold,
        (hit) => {
          if (!hit || done) return;
          done = true;
          gsap.to(el, { y: 0, x: 0, scale: 1, rotate: vars.toRotate ?? 0, opacity: 1, duration: vars.duration ?? .8, ease: vars.ease || 'power3.out', delay, overwrite: 'auto' });
        }
      );
    }
    function revealBatch(els, vars = {}, threshold = .84, stagger = .1) {
      const list = Array.from(els).filter(Boolean);
      if (!list.length) return;
      const from = { y: vars.y ?? 22, opacity: 0 };
      if (vars.x !== undefined) from.x = vars.x;
      if (vars.scale !== undefined) from.scale = vars.scale;
      gsap.set(list, from);
      let done = false;
      frame.add(
        (h) => !done && !list[0].closest('[hidden]') && list[0].getBoundingClientRect().top < h * threshold,
        (hit) => {
          if (!hit || done) return;
          done = true;
          gsap.to(list, { y: 0, x: 0, scale: 1, opacity: 1, duration: vars.duration ?? .6, ease: vars.ease || 'power2.out', stagger, overwrite: 'auto' });
        }
      );
    }

    /* 逐字 / 逐行揭示（SplitText） */
    function splitReveal(el, opts = {}) {
      if (!window.SplitText || !el || el.closest('[hidden]')) return;
      let chars;
      try { chars = new window.SplitText(el, { type: 'lines,chars', linesClass: 'split-line' }).chars; }
      catch (e) { return; }
      gsap.set(chars, { yPercent: 112, opacity: 0 });
      let done = false;
      frame.add(
        (h) => !done && !el.closest('[hidden]') && el.getBoundingClientRect().top < h * .9,
        (hit) => {
          if (!hit || done) return;
          done = true;
          gsap.to(chars, { yPercent: 0, opacity: 1, duration: .85, ease: 'power3.out', stagger: opts.stagger ?? .022 });
        }
      );
    }
    $$('[data-split]').forEach((el) => splitReveal(el, { stagger: el.closest('.spread--cover') ? .035 : .02 }));

    /* 通用：安静跨页元素进入 */
    $$('.spread--quiet .narration, .spread--quiet .recap-end, .spread--quiet .footnote, .after-branches').forEach((el) => revealOnce(el, { y: 20, threshold: .9, duration: .8 }));

    /* 幕名始终可读，照片仅在原位轻微移动。 */
    $$('.spread--act-cover').forEach((sp) => {
      const img = sp.querySelector('.photo-bg img');
      if (!img) return;
      follow(sp, (r, h) => {
        const progress = clamp((h - r.top) / (h + r.height));
        img.style.transform = `translateY(${((progress - .5) * -4).toFixed(2)}%) scale(1.05)`;
      });
    });

    /* 引子 1：设备浮出 */
    const intro1 = $('.spread--intro1');
    if (intro1) {
      const devices = $$('.device', intro1);
      follow(intro1, (rect,h) => {
        const progress = clamp((h * .85 - rect.top) / (h * .82));
        devices.forEach((device,i) => {
          const amount = clamp(progress * 5 - i + 1);
          device.style.opacity = amount;
          device.style.translate = (1 - amount) * (i % 2 ? 70 : -70) + 'px 0';
        });
      });
      revealOnce($('.intro1-line'), { y: 18, threshold: .86, duration: .7 });
    }

    /* 引子 2 地图：pin + 滚动切年 */
    const mapSpread = $('#map');
    if (mapSpread) {
      const mapSvg = $('.map-svg');
      follow(mapSpread, (r, h) => {
        const p = pOf(r, h);
        if (mapSvg) mapSvg.style.transform = `scale(${(.93 + p * .07).toFixed(4)}) translateY(${((1 - p) * 14).toFixed(1)}px)`;
        if (window.__mapScrollYear) window.__mapScrollYear(p);
      });
      revealOnce($('.map-side'), { x: 26, y: 0, threshold: .88, duration: .7 });
    }

    /* 引子 3 评价点阵 */
    const reviews = $('#reviews');
    if (reviews) {
      const dots = $$('#reviewDots .r-dot');
      if (dots.length) {
        gsap.set(dots, { scale: 0, opacity: 0 });
        let done = false;
        frame.add((h) => {
          if (done) return false;
          const r = reviews.getBoundingClientRect();
          return r.top < h * .55 && r.bottom > 0;
        }, (hit) => {
          if (!hit || done) return;
          done = true;
          gsap.to(dots, { scale: 1, opacity: 1, duration: .35, ease: 'back.out(1.6)', stagger: { each: .006, from: 'random' } });
        });
      }
    }

    /* 1-2 屏幕前 */
    const under = $('#find-under');
    if (under) {
      revealBatch(under.querySelectorAll('.mark'), { y: 36, scale: .8, duration: .6, ease: 'back.out(1.5)' }, .86, .14);
      revealOnce($('.big-empty'), { x: -40, y: 0, threshold: .86, duration: .9 });
    }

    /* 1-3 熟客路线 */
    const route = $('#find-route');
    if (route) {
      const line = route.querySelector('.route-line');
      if (line && line.getTotalLength) {
        const len = line.getTotalLength();
        line.style.strokeDasharray = String(len);
        line.style.strokeDashoffset = String(len);
        follow(route, (r, h) => {
          const p = clamp((h * .72 - r.top) / (h * .72 + r.height * .1));
          line.style.strokeDashoffset = String(len * (1 - p));
        });
      }
      revealBatch(route.querySelectorAll('svg circle'), { scale: 0, y: 0, duration: .45, ease: 'back.out(2)' }, .86, .08);
    }

    /* 第二幕 过秤：落盘 + 推近 + 步骤推进 */
    const weigh = $('#scale-weigh');
    if (weigh) {
      const leaf = $('[data-weigh-leaf]', weigh);
      const box = $('.scale-box', weigh);
      follow(weigh, (r, h) => {
        const p = pOf(r, h);
        if (leaf) {
          const t = clamp(p / .45);
          leaf.style.transform = `translate(${((1 - t) * 24).toFixed(1)}px, ${((1 - t) * -130).toFixed(1)}px) rotate(${(-34 + t * 28).toFixed(1)}deg)`;
          leaf.style.opacity = String(Math.min(1, t * 2.2));
        }
        if (box) box.style.transform = `translateY(${((1 - p) * 24).toFixed(1)}px) scale(${(.9 + p * .1).toFixed(4)})`;
        if (window.__flowScroll) window.__flowScroll(p);
      });
      revealBatch(weigh.querySelectorAll('.hundred-row span'), { y: 18, threshold: .86, duration: .6 }, .86, .12);
    }

    /* 2-2 秤的另一面 */
    const facing = $('#scale-facing');
    if (facing) {
      revealBatch(facing.querySelectorAll('.safe-note'), { y: 28, rotate: 0, duration: .6 }, .86, .16);
      revealOnce($('.fold-photo'), { y: 22, threshold: .88, duration: .6 });
    }

    /* 2-4 收据 */
    const whopays = $('#scale-cost');
    if (whopays) {
      revealBatch(whopays.querySelectorAll('.receipt-type p'), { y: 20, threshold: .86, duration: .6 }, .86, .14);
      revealBatch(whopays.querySelectorAll('.maintain-words i'), { y: 10, threshold: .86, duration: .5 }, .86, .12);
    }

    /* 3-1 销售记录横向纸带 + 可点击步骤 */
    const record = $('#account-record');
    if (record) {
      const track = $('[data-tape]', record);
      const win = $('.tape-window', record);
      const beats = $$('.tape-beat', record);
      const stepsBox = $('[data-steps="record"]');
      const stepBtns = stepsBox ? $$('button', stepsBox) : [];
      let lastIdx = -1;
      stepBtns.forEach((b, i) => b.addEventListener('click', () => {
        const top = record.getBoundingClientRect().top + window.scrollY;
        const span = Math.max(0, record.offsetHeight - window.innerHeight);
        const y = Math.round(top + span * (i / Math.max(1, beats.length - 1)));
        if (window.__lenis) window.__lenis.scrollTo(y, { duration: reduced() ? 0 : 1 });
        else window.scrollTo({ top: y, behavior: reduced() ? 'auto' : 'smooth' });
      }));
      frame.add((h) => {
        const r = record.getBoundingClientRect();
        if (r.bottom <= -h || r.top >= h * 2) return null;
        const p = pOf(r, h);
        const vw = win ? win.clientWidth : 0;
        const total = track ? track.scrollWidth : 0;
        const max = Math.max(0, total - vw);
        const stops = beats.map((el) => Math.min(max, Math.max(0, el.offsetLeft + el.offsetWidth / 2 - vw / 2)));
        const pos = clamp(p) * (beats.length - 1);
        const i0 = Math.min(beats.length - 1, Math.floor(pos));
        const i1 = Math.min(beats.length - 1, i0 + 1);
        const tx = stops[i0] + (stops[i1] - stops[i0]) * (pos - i0);
        return { tx, idx: Math.round(pos) };
      }, (m) => {
        if (track) track.classList.toggle('is-animating', !!m);
        if (!m) return;
        if (track) track.style.transform = `translateX(${(-m.tx).toFixed(1)}px)`;
        if (m.idx !== lastIdx) {
          lastIdx = m.idx;
          beats.forEach((el, k) => el.classList.toggle('is-focus', k === m.idx));
          stepBtns.forEach((b, k) => { b.classList.toggle('is-on', k === m.idx); b.setAttribute('aria-current', k === m.idx ? 'step' : 'false'); });
        }
      });
    }

    /* 3-2 平价菜柜 */
    const fair = $('#account-fair');
    if (fair) {
      revealBatch(fair.querySelectorAll('.balance-side'), { y: 26, threshold: .86, duration: .7 }, .86, .15);
    }

    /* 3-3 数据对接 */
    const access = $('#account-access');
    if (access) revealBatch(access.querySelectorAll('.acc-dot'), { scale: 0, y: 0, duration: .5, ease: 'back.out(1.5)' }, .86, .12);

    /* 3-4 审计 */
    const audit = $('#account-audit');
    if (audit) {
      revealBatch(audit.querySelectorAll('.audit-num'), { y: 30, threshold: .86, duration: .7 }, .86, .18);
    }

    /* 3-5 小票撕页 */
    const ticket = $('#account-ticket');
    if (ticket) {
      const sheet = $('.ticket-sheet');
      follow(ticket, (r, h) => {
        const p = pOf(r, h);
        if (sheet) sheet.style.transform = `translateY(${(70 - p * 96).toFixed(1)}px) rotate(${(-6 + p * 4.8).toFixed(2)}deg)`;
      });
      revealBatch(ticket.querySelectorAll('.ticket-roles li'), { x: 22, y: 0, threshold: .86, duration: .5 }, .86, .12);
    }

    /* 第四幕 小票与溯源 */
    const trace = $('#home-trace');
    if (trace) {
      const receipt = $('.trace-paper--receipt');
      const scan = $('.trace-paper--scan');
      follow(trace, (r, h) => {
        const p = pOf(r, h);
        const q = clamp(p / .55);
        if (receipt) receipt.style.transform = `translate(${((1 - q) * -70).toFixed(1)}px, ${((1 - q) * 46).toFixed(1)}px) rotate(${(-10 + q * 6).toFixed(2)}deg)`;
        if (scan) scan.style.transform = `translate(${((1 - q) * 70).toFixed(1)}px, ${((1 - q) * 56).toFixed(1)}px) rotate(${(10 - q * 6.6).toFixed(2)}deg)`;
      });
      revealBatch(trace.querySelectorAll('.chain-node'), { x: -18, y: 0, threshold: .86, duration: .45 }, .86, .12);
    }

    /* 4-2 追溯难点 */
    const hard = $('#home-hard');
    if (hard) {
      revealBatch(hard.querySelectorAll('.reasons li'), { x: -26, y: 0, threshold: .86, duration: .6 }, .86, .12);

    }

    /* 4-3 客诉本 */
    const complaint = $('#home-complaint');
    if (complaint) {
      const photo = $('.complaint-photo');
      follow(complaint, (r, h) => {
        const p = clamp((h - r.top) / (h + r.height));
        if (photo) photo.style.transform = `translateY(${((p - .5) * -36).toFixed(1)}px) rotate(1deg)`;
      });
      revealBatch(complaint.querySelectorAll('.complaint-mark'), { x: 26, y: 0, threshold: .86, duration: .6 }, .86, .18);
    }

    /* 尾声 */
    const ending = $('.spread--ending');
    if (ending) {
      const img = ending.querySelector('.photo-bg img');
      follow(ending, (r, h) => {
        const p = clamp((h - r.top) / (h + r.height));
        if (img) img.style.transform = `scale(${(1.12 - p * .08).toFixed(4)})`;
      });
      revealBatch(ending.querySelectorAll('.years-marks span'), { y: 20, threshold: .86, duration: .6 }, .86, .15);
      revealOnce($('.ending-line'), { y: 18, threshold: .84, duration: .8, delay: .2 });
    }

    if (lenis) lenis.on('scroll', frame.schedule);
    else window.addEventListener('scroll', frame.schedule, { passive: true });
    window.addEventListener('resize', frame.schedule);
    frame.schedule();
    return true;
  }

  function boot() {
    initLoader();
    initModal();
    initSound();
    initNotes();
    initDeck();
    initMap();
    initReviews();
    initRenovation();
    initScreen();
    initFlow();
    initFacing();
    initCost();
    initLens();
    initChain();
    const motion = initMotion();
    if (!motion) document.documentElement.classList.add('no-motion');
    if (!window.__lenis) {
      window.addEventListener('scroll', frame.schedule, { passive: true });
      window.addEventListener('resize', frame.schedule);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
