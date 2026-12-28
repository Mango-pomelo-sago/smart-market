import type { Review } from './charts';

/** 第四章词云：按原文字面匹配计数（每条最多计一次），在蔬果轮廓内做确定性排布。 */
export const CLOUD_MARKETS = ['阳普国和', '花木樱花', '真如高陵', '乌中市集'];

const SHAPES = [
  {
    name: '大白菜',
    color: '#586447',
    d: 'M184 434 Q101 403 81 322 Q28 297 58 242 Q14 206 58 168 Q29 102 95 99 Q82 41 151 54 Q190 2 238 45 Q302 4 330 65 Q411 45 401 113 Q471 123 438 183 Q479 225 433 262 Q444 317 394 330 Q375 403 307 434Z',
    leaf: 'M183 430Q123 364 110 245Q168 368 226 406L244 185L265 402Q347 358 398 214Q387 355 305 432Z',
    angle: -6,
    mid: [248, 216],
    scale: 65,
  },
  {
    name: '番茄',
    color: '#C7A34D',
    d: 'M250 84 C84 2 -37 192 63 344 Q129 450 252 422 C412 469 519 265 434 142 Q375 45 250 84Z',
    leaf: 'M247 90Q231 50 252 15L272 21Q251 56 260 84Q308 45 373 66L289 96L341 133L256 110L196 146L220 103L122 82Q186 66 247 90',
    angle: 4,
    mid: [246, 253],
    scale: 66,
  },
  {
    name: '茄子',
    color: '#7A5468',
    d: 'M354 54 Q446 70 419 170 C379 362 243 461 119 418 C14 381 16 244 136 206 Q250 177 278 107 Q299 49 354 54Z',
    leaf: 'M350 70Q397 9 459 14L454 35Q401 31 376 74Q442 90 428 180L385 128L350 164L339 110L263 137Q278 58 350 70',
    angle: -9,
    mid: [215, 270],
    scale: 52,
  },
  {
    name: '辣椒',
    color: '#B85236',
    d: 'M411 94C513 207 369 372 211 395 Q98 421 17 362 C126 375 190 307 206 203 Q240 15 411 94Z',
    leaf: 'M358 85Q380 3 462 20L458 39Q388 33 386 95Q438 98 443 179L392 137L351 150L347 113L271 113Q301 66 358 85',
    angle: -7,
    mid: [313, 221],
    scale: 41,
  },
];

const WORDS = `价格 环境 干净 网红 新鲜 摊位 品种 便宜 打卡 整洁 齐全 丰富 买菜 服务 平价 超市 熟食 菜品 品类 蔬菜 方便 管理 质量 装修 偏高 性价比 显示屏 海鲜 水产 电子秤 菜价 卫生 热闹 特色 复古 便民 种类 烟火气 生鲜 电梯 改造 品质 逛街 不贵 购物 实惠 半成品 拍照 明亮 改建 业态 设计 摆放 人气 一楼 肉类 小吃 熟菜 商户 水果 老板 态度 路边 放心 标价 菜摊 集市 猪肉 公平 电子 商家 最贵 低于 收费 面积 小区 喧嚣 十元 西瓜 抢钱 乱收费 草莓 腐烂 不错 生意 春节 样板 烹调 一流 新闻 电视 物价 家常菜 成本 繁多 保障 外卖 产品 离谱 迷你 震撼 入口 查询 严格 敞亮 分区 整修 改善 舒适 杂货 缝纫 餐厅 单一 二楼 开放 现代 门口 不划算 裁缝 维修 素菜 民生 营业 歇业 操作 统一 公示 检查 实用 落后 居民 花木 便捷 失望 冷冷清清 漂亮 空气 味道 氛围 早餐 小吃店 蔬果 肉食 硬件 升级 软件 品牌 商铺 偏贵 冷落 消费 维护 整齐 公道 上海 加工 布局 合理 高陵 地面 热情 热度 瓜果 外语 老外 开业 社区 涨价 门头 纸箱 堆放 松散 投诉 普通 外国人 经营 梧桐 花店 菊花 客人 竞争 传统 脏乱 高级 地段 鲜花 优惠 很小 不多 太少 两层楼 挺好 假日 吸睛 地方`.split(' ');

const VOCAB = Array.from(new Set(WORDS));
let measureCtx: CanvasRenderingContext2D | null = null;
const cache = new Map<string, string>();

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function cloudWords(reviews: Review[], market: string) {
  const list = reviews.filter((r) => r.market === market);
  const words = VOCAB.map((w) => [w, list.filter((r) => r.text.includes(w)).length] as const)
    .filter((x) => x[1] > 0)
    .sort((a, b) => b[1] - a[1]);
  return { list, words };
}

export function cloudSvg(reviews: Review[], market: string): string {
  const cached = cache.get(market);
  if (cached) return cached;
  const k = CLOUD_MARKETS.indexOf(market);
  if (k < 0) return '';
  const shape = SHAPES[k];
  const { list, words } = cloudWords(reviews, market);
  if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d')!;
  const path = new Path2D(shape.d);
  const cap = new Path2D(shape.leaf);
  const CW = 125;
  const CH = 115;
  const cells = new Uint8Array(CW * CH);
  const pts: [number, number][] = [];
  for (let y = 0; y < CH; y++) {
    for (let x = 0; x < CW; x++) {
      const X = x * 4;
      const Y = y * 4;
      if (!measureCtx.isPointInPath(path, X, Y) || (k !== 0 && measureCtx.isPointInPath(cap, X, Y))) cells[y * CW + x] = 1;
      else pts.push([x, y]);
    }
  }
  let seed = 794;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const top = Math.max(1, words[0]?.[1] || 1);
  let html = '';
  for (const [word, n] of words) {
    let f = 15 + shape.scale * Math.pow((n - 1) / Math.max(1, top - 1), 0.8);
    if (n === 1) f = k >= 2 ? 17 : 20;
    let best: { x0: number; y0: number; W: number; H: number; f: number } | null = null;
    for (; f >= 11 && !best; f -= 3) {
      const W = Math.ceil((word.length * f + 3) / 4);
      const H = Math.ceil((f + 4) / 4);
      let score = Infinity;
      for (let j = 0; j < 2200; j++) {
        const [x, y] = pts[Math.floor(rand() * pts.length)];
        const x0 = x - (W >> 1);
        const y0 = y - (H >> 1);
        const s = (x * 4 - shape.mid[0]) ** 2 + (y * 4 - shape.mid[1]) ** 2 + rand() * 20000;
        if (s >= score || x0 < 0 || y0 < 0 || x0 + W >= CW || y0 + H >= CH) continue;
        let ok = true;
        for (let l = y0; l < y0 + H && ok; l++) {
          for (let t = x0; t < x0 + W; t++) {
            if (cells[l * CW + t]) {
              ok = false;
              break;
            }
          }
        }
        if (ok) {
          score = s;
          best = { x0, y0, W, H, f };
        }
      }
    }
    if (!best) continue;
    const { x0, y0, W, H, f: size } = best;
    for (let l = y0; l < y0 + H; l++) cells.fill(1, l * CW + x0, l * CW + x0 + W);
    const x = x0 * 4 + W * 2 - 2;
    const y = y0 * 4 + H * 2 + size * 0.36 - 2;
    const op = (0.66 + (0.34 * n) / top).toFixed(2);
    html += `<text x="${x}" y="${y}" font-size="${size}" opacity="${op}" data-word="${esc(word)}" data-n="${n}" tabindex="0" role="button" aria-label="${esc(word)}，${n}条">${esc(word)}</text>`;
  }
  const out = `<div class="wc" data-market="${esc(market)}" style="color:${shape.color}">
    <svg viewBox="-10 -10 520 490" role="group" aria-label="${esc(market)} ${list.length} 条评价的词云：${esc(words.slice(0, 5).map((w) => w[0]).join('、'))}等">
      <g transform="rotate(${shape.angle} 250 240)">
        <path d="${shape.d}" fill="currentColor" fill-opacity=".085" stroke="currentColor" stroke-opacity=".38" stroke-width="2"/>
        <path d="${shape.leaf}" fill="#54803e" opacity="${k ? 0.94 : 0.16}"/>
        <g fill="currentColor" text-anchor="middle" font-weight="bold">${html}</g>
      </g>
    </svg>
    <button class="wc__label" type="button" data-market="${esc(market)}">${esc(market)} · ${list.length} 条</button>
  </div>`;
  cache.set(market, out);
  return out;
}
