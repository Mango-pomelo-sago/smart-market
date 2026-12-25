import fs from 'node:fs';
import path from 'node:path';
import XLSX from 'xlsx';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'content/source');
const out = path.join(root, 'src/data');
fs.mkdirSync(out, { recursive: true });

const write = (name, text) => fs.writeFileSync(path.join(out, name), text, 'utf8');
const json = (v) => JSON.stringify(v, null, 2);

/* ---------- 1. 复审名单 ---------- */
const wb1 = XLSX.readFile(path.join(src, '附录1. （补）上海菜场五批全名单.csv'));
const rows1 = XLSX.utils.sheet_to_json(wb1.Sheets[wb1.SheetNames[0]], { defval: '' });
const markets = rows1.map((r) => ({
  year: Number(r['批次年度']),
  project: r['项目'],
  district: r['区'],
  name: r['菜场名称'],
  address: r['原表地址'] || r['检索用地址（未核坐标）'] || '',
  addrKey: r['检索用地址（未核坐标）'] || r['原表地址'] || r['菜场名称'],
}));
const uniqueKeys = new Set(markets.map((m) => `${m.district}|${m.addrKey}`));
const byYear = {};
const byDistrict = {};
const uniqueByDistrict = {};
const seen = new Set();
for (const m of markets) {
  byYear[m.year] = (byYear[m.year] || 0) + 1;
  byDistrict[m.district] = (byDistrict[m.district] || 0) + 1;
  const k = `${m.district}|${m.addrKey}`;
  if (!seen.has(k)) {
    seen.add(k);
    uniqueByDistrict[m.district] = (uniqueByDistrict[m.district] || 0) + 1;
  }
}
write(
  'markets.ts',
  `// 数据来源：附录 1（2022—2026 五批名单，共 ${markets.length} 条，去重地址 ${uniqueKeys.size} 个）\n` +
    `export const MARKETS = ${json(markets)} as const;\n\n` +
    `export const MARKET_SUMMARY = ${json({
      totalRows: markets.length,
      uniqueAddresses: uniqueKeys.size,
      years: [2022, 2023, 2024, 2025, 2026],
      byYear,
      byDistrict,
      uniqueByDistrict,
    })};\n`
);

/* ---------- 2. 大众点评 ---------- */
const wb2 = XLSX.readFile(path.join(src, '附录2. 大众点评评价.xlsx'));
const rows2 = XLSX.utils.sheet_to_json(wb2.Sheets[wb2.SheetNames[0]], { defval: '' });
const reviews = rows2
  .filter((r) => r['评论原文'])
  .map((r) => ({
    market: String(r['菜场']).trim(),
    date: String(r['日期']).trim(),
    stars: Number(r['星级']),
    topics: String(r['涉及话题'])
      .split(/[、,，]/)
      .map((s) => s.trim())
      .filter(Boolean),
    text: String(r['评论原文']).trim(),
    platform: '大众点评',
  }));
write(
  'reviews.ts',
  `// 数据来源：附录 2（大众点评评价，${reviews.length} 条，2022.2—2026.9）\n` +
    `export const REVIEWS = ${json(reviews)};\n`
);

/* ---------- 3. 崇明中兴镇改造费用 ---------- */
const wb3 = XLSX.readFile(path.join(src, '附录3. 崇明改造费用.xlsx'));
const s3 = wb3.Sheets[wb3.SheetNames[0]];
const aoa = XLSX.utils.sheet_to_json(s3, { header: 1, defval: '' });
const costItems = [];
let inItems = false;
for (const row of aoa) {
  const c0 = String(row[0] || '').trim();
  if (c0 === '项目' && String(row[1] || '').trim() === '数量') {
    inItems = true;
    continue;
  }
  if (inItems && c0 && c0 !== '合计') {
    const qty = Number(row[1]) || 0;
    const unit = Number(row[2]) || 0;
    const total = Number(row[3]) || 0;
    costItems.push({ name: c0, qty, unit, total });
  }
  if (inItems && c0 === '合计') break;
}
const costTotal = costItems.reduce((s, x) => s + x.total, 0);
const cost = {
  grandTotal: 364.96,
  smartSystem: 40.02,
  other: 324.94,
  items: costItems,
  itemsTotal: costTotal,
  scales: costItems.filter((x) => x.name.includes('电子秤')),
};
write('costs.ts', `// 数据来源：附录 3（崇明区中兴镇 2023 年 7 月改造工程可行性研究报告，第 40—44 页）\nexport const COST = ${json(cost)};\n`);

/* ---------- 4. 2026 建设要点评分表 ---------- */
const wb4 = XLSX.readFile(path.join(src, '2026-construction-points.xlsx'));
const aoa4 = XLSX.utils.sheet_to_json(wb4.Sheets[wb4.SheetNames[0]], { header: 1, defval: '' });
const rubricItems = [];
let l1 = '';
for (const row of aoa4) {
  const seq = Number(row[0]);
  if (!Number.isFinite(seq) || seq < 1) continue;
  const a = String(row[1] || '').trim();
  if (a) l1 = a.replace(/[（(].*?[)）]/, '').trim();
  const l1Score = Number((String(row[1] || '').match(/（(\d+)分）/) || [])[1]) || null;
  const l2 = String(row[2] || '').trim().replace(/[（(].*?[)）]/g, '').trim();
  const l2Score = Number((String(row[2] || '').match(/[（(](\d+)分[)）]/) || [])[1]) || 0;
  const standard = String(row[3] || '').trim();
  rubricItems.push({ seq, l1, l1Score, l2, score: l2Score, standard });
}
const l1Weights = {};
const l1Order = [];
for (const it of rubricItems) {
  if (!(it.l1 in l1Weights)) {
    l1Weights[it.l1] = 0;
    l1Order.push(it.l1);
  }
  l1Weights[it.l1] += it.score;
}
// 用一级要素在表头标注的分值校正
for (const row of aoa4) {
  const a = String(row[1] || '').trim();
  const m = a.match(/^(.+?)（(\d+)分）$/);
  if (m) {
    const key = m[1].trim();
    if (key in l1Weights) l1Weights[key] = Number(m[2]);
  }
}
const rubric = {
  title: '2026年我市标准化菜市场升级改造建设要点',
  total: 100,
  pass: 90,
  weights: l1Order.map((k) => ({ name: k, score: l1Weights[k] })),
  items: rubricItems,
};
write('rubric.ts', `// 数据来源：沪商运行〔2026〕44 号附件 2（满分 100 分，90 分合格）\nexport const RUBRIC = ${json(rubric)};\n`);

/* ---------- 5. 上海 16 区边界（沿用旧站 SVG 路径） ---------- */
const oldHtml = fs.readFileSync(path.join(root, 'legacy/index.html'), 'utf8');
const mapBlock = oldHtml.slice(oldHtml.indexOf('class="map-svg"'), oldHtml.indexOf('</svg>', oldHtml.indexOf('class="map-svg"')));
const paths = [...mapBlock.matchAll(/<path\s+class="district"\s+data-d="([^"]+)"\s+d="([^"]+)"/g)];
const districts = {};
for (const [, name, d] of paths) {
  if (districts[name]) continue;
  const nums = d.match(/-?\d+(?:\.\d+)?/g).map(Number);
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i + 1 < nums.length; i += 2) {
    minX = Math.min(minX, nums[i]); maxX = Math.max(maxX, nums[i]);
    minY = Math.min(minY, nums[i + 1]); maxY = Math.max(maxY, nums[i + 1]);
  }
  districts[name] = { d, cx: +((minX + maxX) / 2).toFixed(1), cy: +((minY + maxY) / 2).toFixed(1), bbox: [minX, minY, maxX, maxY] };
}
// 覆盖率分母：官方新口径 + 2015-10 商务委名录（截至 2014 年底，827 家）
const denominators = {
  浦东新区: { total: 196, year: 2025, source: '浦东新区商务委对区政协七届四次会议第 243 号提案的答复（2025-03）', fresh: true },
  普陀区: { total: 29, year: 2026, source: '上观新闻/上海普陀《高陵集市不闭店改造》（2026-08）', fresh: true },
  徐汇区: { total: 36, year: 2024, source: '徐汇区标准化菜场布局选址规划（现状保留 36 家）', fresh: true },
  黄浦区: { total: 17, year: 2025, source: '黄浦区标准化菜场改造报道（2025-12）', fresh: true },
  崇明区: { total: 52, year: 2025, source: '崇明区菜场改造报道（2025）', fresh: true },
  长宁区: { total: 25, year: 2014, source: '上海市标准化菜市场名录（2015-10 发布，截至 2014 年底）', fresh: false },
  杨浦区: { total: 50, year: 2014, source: '上海市标准化菜市场名录（2015-10 发布，截至 2014 年底）', fresh: false },
  静安区: { total: 36, year: 2014, source: '上海市标准化菜市场名录（2015-10 发布；静安 9 + 闸北 27）', fresh: false },
  虹口区: { total: 34, year: 2014, source: '上海市标准化菜市场名录（2015-10 发布，截至 2014 年底）', fresh: false },
  闵行区: { total: 79, year: 2014, source: '上海市标准化菜市场名录（2015-10 发布，截至 2014 年底）', fresh: false },
  宝山区: { total: 62, year: 2014, source: '上海市标准化菜市场名录（2015-10 发布，截至 2014 年底）', fresh: false },
  嘉定区: { total: 63, year: 2014, source: '上海市标准化菜市场名录（2015-10 发布，截至 2014 年底）', fresh: false },
  金山区: { total: 29, year: 2014, source: '上海市标准化菜市场名录（2015-10 发布，截至 2014 年底）', fresh: false },
  松江区: { total: 57, year: 2014, source: '上海市标准化菜市场名录（2015-10 发布，截至 2014 年底）', fresh: false },
  青浦区: { total: 32, year: 2014, source: '上海市标准化菜市场名录（2015-10 发布，截至 2014 年底）', fresh: false },
  奉贤区: { total: 39, year: 2014, source: '上海市标准化菜市场名录（2015-10 发布，截至 2014 年底）', fresh: false },
};
write(
  'shanghai.ts',
  `// 上海 16 区边界路径沿用旧站 SVG（viewBox 0 0 800 660）；分母口径见各条 source\n` +
    `export const DISTRICTS = ${json(districts)};\n\n` +
    `export const DENOMINATORS = ${json(denominators)};\n\n` +
    `export const CITY = ${json({
      marketsAll: '800+',
      marketsAllAlt: '850+',
      eligible: '500+',
      goal: '2027',
      cumulative2025Aug: 203,
      listTotal: markets.length,
      uniqueAddresses: uniqueKeys.size,
    })};\n`
);

console.log('markets', markets.length, 'unique', uniqueKeys.size);
console.log('reviews', reviews.length);
console.log('cost items', costItems.length, 'total', costTotal);
console.log('rubric items', rubricItems.length, 'weights', l1Weights);
console.log('districts', Object.keys(districts).length);
