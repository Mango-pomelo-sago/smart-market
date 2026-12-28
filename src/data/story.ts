// 叙事数据与核查台账；每条均标注来源，文案主体以 12.29 脚本为准
export const TIMELINE = [
  {
    year: '2016',
    stage: '初创期',
    text: '开启社区智慧微菜场等探索，引入自助售菜柜、网订柜取。',
    policy: '沪商运行〔2016〕46 号：新建改建 100 家标准化菜市场、建设 500 家社区智慧微菜场',
    slot: 'tl-2016',
    fallback: '/assets/img/prints/old-stall.webp',
    credit: '氛围示意',
  },
  {
    year: '2021',
    stage: '探索期',
    text: '首批市级智慧菜场试点：智能秤、溯源大屏、交易数字化成为标配。',
    policy: '沪商运行〔2021〕78 号：4—11 月试点，原则上每区至少 1 家',
    slot: 'tl-2021',
    fallback: '/assets/img/supplied/smart-scale.webp',
    credit: '素材示意',
  },
  {
    year: '2023',
    stage: '示范期',
    text: '全市常态化创建，升级为示范性智慧菜场。',
    policy: '沪商运行〔2023〕21 号：全市 25 家获评示范性智慧菜场',
    slot: 'tl-2023',
    fallback: '/assets/img/supplied/data-screen.webp',
    credit: '素材示意',
  },
  {
    year: '2026',
    stage: '深化期',
    text: '电子结算、智能称重、多渠道电子支付与溯源管理，普及智能收银、电子价签。',
    policy: '沪商运行〔2026〕44 号：升级改造 50 家；2026 建设要点 100 分制、90 分合格',
    slot: 'tl-2026',
    fallback: '/assets/img/supplied/price-screen.webp',
    credit: '素材示意',
  },
];

export const VISITED_MARKETS = [
  {
    key: 'gaoling',
    name: '真如高陵集市',
    short: '真如高陵',
    district: '普陀区',
    address: '高陵路 268 号',
    photo: '/assets/img/new/trace-pork-gaoling.webp',
    alt: '高陵-五丰上食肋排溯源页：售卖店铺与生产商信息',
    fit: 'contain',
    mat: 'paper',
    pos: '50% 50%',
    line: '高陵万有集市：农贸 ERP 统一管理供应商、采购与溯源，快检数据自动上传。',
  },
  {
    key: 'guohe',
    name: '阳普国和菜市场',
    short: '阳普国和',
    district: '杨浦区',
    address: '中原路 209 号',
    photo: '/assets/img/new/bigscreen-yangpu-masked.webp',
    alt: '上海阳普国和菜市场数据大屏（商户姓名已打码）',
    fit: 'contain',
    mat: 'dark',
    pos: '50% 50%',
    line: '入口大屏与 AI 识别秤：电子秤与收银系统相连，交易数据实时上传。',
  },
  {
    key: 'wuzhong',
    name: '乌中市集',
    short: '乌中市集',
    district: '徐汇区',
    address: '乌鲁木齐中路 318—328 号',
    photo: '/assets/img/real/receipt-wuzhong.webp',
    alt: '乌中市集溯源小票：品项、应收与实收金额',
    fit: 'contain',
    mat: 'paper',
    pos: '50% 50%',
    line: '小票与扫码：蔬果扫码可查到批发市场、摊位与商户信息。',
  },
  {
    key: 'huamu',
    name: '花木幸福里·樱花市集',
    short: '花木樱花',
    district: '浦东新区',
    address: '花木街道',
    photo: '/assets/img/real/operator.webp',
    alt: '花木商户操作 AI 识别电子秤',
    fit: 'cover',
    mat: 'paper',
    pos: '50% 38%',
    line: '电子价签、大屏与 AI 识别秤集中部署的浦东样本。',
  },
];

export const HUAMU_KEY = '花木樱花';

// 第三章：走访发现（4 家菜场走访样本）
export const FIELD = {
  sampleNote: '4 家走访菜场样本，非全量',
  screen: {
    status: [
      { label: '2 家', text: '需要维修或正在更新', tone: 'warn' },
      { label: '1 家', text: '数据更新存在延迟或错误', tone: 'warn' },
      { label: '1 家', text: '正常使用，但放在内部办公室', tone: 'ok' },
    ],
    report: '2025 年，普陀区 1 家菜场（甘泉农贸菜场）电子大屏故障未及时修复，占该区受扶持菜场的 12.5%（1/8）。',
    readerRate: 5,
    readerNote:
      '注：比例来自现场抽样测算，小组成员在四家菜场各自的高峰时段（2h）内，随机选取3个10分钟时段，统计经过大屏的人流，并以“驻足超过5秒”作为观看判定，据此计算观看人数占经过人流的比例。',
    mismatch: {
      assumed: '大屏预设的读者：想比价、查行情的人',
      actual: '实际经过的人：周边熟客，有固定摊位，熟悉菜价',
    },
    rollingNote: '部分菜场“最新菜价”滚动栏仅展示市场方划定的特定摊位，未覆盖场内所有摊位。',
  },
  priceTag: {
    deployed: 100,
    totalScreens: 52,
    workingScreens: 8,
    rate: 15.4,
    wholesalerShare: 80,
    note: '数据来源于现场走访计算；消费者身份、目的、询价方式来源于消费者与管理者的现场访谈。',
    rateText: '抬头者以批发商为主（约 80%）；普通消费者占比很低，多数抬头只为核实价格，询价仍以口头提问为主。',
  },
  scale: {
    equipped: 100,
    intact: 100,
    used: 100,
    sideFacing: 30,
    note: '以屏幕正面与大多数顾客面向的夹角判定，由两人交叉逐台计数。',
    sideText: '一家菜场中，30% 的电子秤屏幕初始并未朝向消费者，而是侧放在两个摊位之间；需顾客开口要求后，摊主才会把秤转过来。',
    polar: '1 家仅将电子秤用于称重，未启用其他任何智慧功能；另有 2 家几乎所有摊位都在使用 AI 识别功能辅助销售。',
  },
  receipt: {
    cannotPrint: 1,
    passive: 3,
    askRate: 0,
    note: '每家菜场高峰时段各停留 1—2 小时，记录现场小票提供与索要情况；必要时自行购买菜品并尝试获取小票、向管理方核实。',
    depth: [
      { label: '蔬菜、水果', end: '批发市场', steps: ['摊位', '批发市场'] },
      { label: '肉类', end: '屠宰场', steps: ['摊位', '批发市场', '屠宰场'] },
    ],
    blockers: ['生产端追溯系统尚未建成', '蔬菜品种多', '摊位多、来源广', '市场人手不足'],
  },
  supply: {
    merchantSat: 2.26,
    customerSat: 2.27,
    merchantN: 15,
    customerN: 14,
    occupancy: '90% → 95%',
    training: '40% → 85%',
    items: [
      { label: '商户', value: '2.26 / 3', note: '满意度（n=15）' },
      { label: '顾客', value: '2.27 / 3', note: '满意度（n=14）' },
      { label: '客流', value: '未显著提升', note: '普陀区绩效报告' },
      { label: '长宁', value: '40% → 85%', note: '培训 + 补贴后设备使用率' },
    ],
  },
};

export const INTERVIEWS = [
  {
    key: 'gaoling',
    name: '真如高陵',
    data: [
      { label: '菜品', value: 60, note: '价格或品质' },
      { label: '环境', value: 30, note: '如抽烟、宠物' },
      { label: '其他', value: 10, note: '如菜场整体灯光' },
    ],
    line: '菜品 > 环境 > 其他',
    source: '线下访谈',
  },
  {
    key: 'guohe',
    name: '阳普国和',
    data: [
      { label: '菜品', value: 74, note: '' },
      { label: '环境', value: 15, note: '' },
      { label: '其他', value: 11, note: '' },
    ],
    line: '菜品 > 环境 > 其他',
    source: '线下访谈',
  },
  {
    key: 'wuzhong',
    name: '乌中市集',
    data: [
      { label: '菜品', value: 50, note: '品类等' },
      { label: '环境', value: 50, note: '' },
    ],
    line: '菜品 = 环境',
    source: '线下访谈',
  },
];

export const ADVICE = [
  { title: '纳入日常考核', text: '把可用率、使用率纳入日常考核：电子秤屏幕默认朝向消费者、价目表与电子屏保障常态显示等。' },
  { title: '基础服务', text: '把小票与明码标价作为基础服务：固定询问是否需要小票，在需要时稳定提供；滚动价目覆盖场内所有摊位，而不是只展示少数特定摊位。' },
  { title: '溯源务实落地', text: '让溯源按品类务实落地：肉类继续做到可查屠宰场等关键节点；蔬菜水果至少保证批次、摊位与批发市场信息一致可读。' },
  { title: '回到基础体验', text: '优先改善价格、环境与商品本身：智慧改造应进一步服务于价格透明、通风照明、卫生与摊位秩序等基础体验。' },
];

export const INCIDENT = [
  { date: '12月11日', title: '记者调查发现监管漏洞', text: '澎湃新闻记者在哈尔滨调查发现，有人给濒死病猪打上假耳标。病猪被送进定点屠宰场，猪肉竟拿到了检验合格证。', art: '工作人员检查猪肉' },
  { date: '12月17日', title: '国务院食安办挂牌督办', text: '国务院食安办责成黑龙江省彻查。农业农村部和市场监管总局组成工作组，赶赴当地督促指导。', art: '屠宰场内的分割与加工环节' },
  { date: '12月19日', title: '四部门约谈，要求严肃追责', text: '国务院食安办等四部门约谈哈尔滨市政府主要负责人，要求彻查事件，严惩违法犯罪行为，追究相关人员责任。', art: '成排悬挂的猪肉' },
];

export const SOURCES = [
  {
    group: '政策与评分标准',
    items: [
      { name: '沪商运行〔2016〕46 号《2016 年标准化菜市场和社区智慧微菜场建设工作方案》', url: 'https://sww.sh.gov.cn/gnmy/20160323/0023-240098.html' },
      { name: '沪商运行〔2021〕78 号《关于开展智慧菜场试点建设工作的通知》', url: 'https://sww.sh.gov.cn/zwgkgfqtzcwj/20210406/0d0fd2e697b3464dab47429f70170a76.html' },
      { name: '《2023 年上海市示范性智慧菜场建设工作方案》相关发布', url: 'https://www.shanghai.gov.cn/nw48305/20230307/06f33c3bd5ee42b08d0bd4122eb48d13.html' },
      { name: '《2025 年上海市标准化菜市场升级改造工作方案》', url: 'https://sww.sh.gov.cn/zwgkgfqtzcwj/20250224/459d1edc79634ae6b9d4aa69f5d90210.html' },
      { name: '《2026 年上海市标准化菜市场升级改造工作方案》（沪商运行〔2026〕44 号）', url: 'https://sww.sh.gov.cn/zwgkgfqtzcwj/20260414/86429506ed7e45dfb5bc51e8ea1e360c.html' },
      { name: '《2026 年我市标准化菜市场升级改造建设要点》（附件 2，满分 100 分、90 分合格）', url: 'https://sww.sh.gov.cn/cmsres/cc/ccadcfd359da494fb7860143046f08a2/83f73d1b41b9465ad29e38bd4152e241.xlsx' },
      { name: '2026 年标准化菜市场升级改造名单公示（51 家）', url: 'https://sww.sh.gov.cn/zxxxgk/20261112/c4d7c33ff3194371a84f20a92afcf0ff.html' },
    ],
  },
  {
    group: '报道与事件',
    items: [
      { name: '人民日报再评宰销濒死猪肉事件（澎湃）', url: 'https://www.thepaper.cn/newsDetail_forward_34758775' },
      { name: '哈尔滨濒死病猪事件提级调查，已批捕 15 人（腾讯新闻）', url: 'https://news.qq.com/rain/a/20261221A0904K00' },
      { name: '哈尔滨市濒死病猪非法屠宰销售事件最新通报（新浪财经）', url: 'https://finance.sina.cn/2026-12-19/detail-inkerwcs0258603.d.html' },
      { name: '智慧菜场创建｜普陀：高陵万有集市，数字化打造智慧网红菜场（市商务委）', url: 'https://sww.sh.gov.cn/swdt/20221018/d6367d95d35a4ce59843b73de6387c25.html' },
      { name: '上海升级改造 203 家标准化菜市场（中新网）', url: 'https://www.chinanews.com.cn/life/2025/08-29/10473267.shtml' },
      { name: '高陵集市不闭店改造，预计 10 月底完工（上观/上海普陀）', url: 'https://www.shobserver.com/staticsg/res/html/web/sgh/sghNewsDetail.html?id=4046977' },
      { name: '菜市场智慧化的赋能和加压：经营主体运维负担需分摊（澎湃研究所）', url: 'https://thepaper.cn/newsDetail_forward_30574903' },
      { name: '南淀浦河菜场：电子价签晚 6 点半自动调价（2026-04）', url: 'https://news.qq.com/rain/a/20260424A05YIH00' },
    ],
  },
  {
    group: '报告与数据',
    items: [
      { name: '普陀区《菜场智慧化改造补贴政策支出绩效评价报告》', url: 'https://www.shpt.gov.cn/zhengwu/ysjxgl-czjzdgz/2026/9/201179/9f39b6c4c8c94341864472f4c364a9c9.pdf' },
      { name: '崇明区中兴镇菜场标准化改造工程可行性研究报告（2023-07，改造费用）', url: 'https://shcm.gov.cn/shcm/6dd8def6-c67f-43c9-aa95-c260f7cdcd5d/92e63668-391c-45d4-b4eb-476854436376/20230706%E4%B8%AD%E5%85%B4%E9%95%87%E8%8F%9C%E5%9C%BA%E6%A0%87%E5%87%86%E5%8C%96%E6%94%B9%E9%80%A0%E5%B7%A5%E5%8F%AF%E6%8A%A5%E5%91%8A.pdf' },
      { name: '上海市商务委员会《上海市标准化菜市场名录》（2015-10 发布，截至 2014 年底）', url: 'https://sww.sh.gov.cn/zxxxgk/20151023/0023-239004.html' },
      { name: '浦东新区商务委对区政协七届四次会议第 243 号提案的答复（浦东 196 家）', url: 'https://www.pudong.gov.cn/zwgk/zwgk_zfxxgkml_atc_tg/2025/90/339709.html' },
      { name: '徐汇区「15 分钟社区生活圈」五大专项行动工作方案（徐汇 36 家）', url: 'https://www.xuhui.gov.cn/xxgk/portal/article/detail?id=8a4c0c069010d7ca019101854f120670' },
      { name: '上海市黄浦区探索中心城区食用农产品全链条治理样本（黄浦 17 家）', url: 'https://cfsn.cn/news/detail/517/322996.html' },
      { name: '中国日报：菜市场数字化转型报道（长宁 40%→85%）', url: 'https://column.chinadaily.com.cn/a/202507/25/WS68830006a310028a84abfac4.html' },
      { name: '附录 1：上海菜场改造历年进展与五批全名单；附录 2：大众点评评价 66 条；附录 3：崇明改造费用', url: '' },
    ],
  },
  {
    group: '图片与素材',
    items: [
      { name: '小组走访实拍（乌中市集、花木市集、真如高陵，已打码裁切）', url: '' },
      { name: '水彩设备素材（电子秤、智慧大屏、今日菜价、小票、扫码页、纸质价目表、双语秤、菜摊老板、蔬菜素材）', url: '' },
      { name: '溯源截图：高陵-五丰上食肋排页、乌中水果页（已打码）', url: '' },
      { name: '氛围照片（Unsplash）与木刻蔬果插画：详见 assets/img/CREDITS.md', url: '' },
    ],
  },
];

export const UPDATED = '2026-12-25';
