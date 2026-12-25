import { sankey, sankeyLinkHorizontal } from 'd3-sankey';
import { chord, ribbon } from 'd3-chord';
import { arc } from 'd3-shape';
import { scaleLinear } from 'd3-scale';
import { max } from 'd3-array';

export interface Review {
  market: string;
  date: string;
  stars: number;
  topics: string[];
  text: string;
  platform?: string;
}

export const CAT_COLORS: Record<string, string> = {
  价格: '#B85236',
  环境: '#586447',
  商品: '#7F9050',
  服务: '#C7A34D',
  管理: '#8a7f60',
  技术: '#293B2D',
};

export const KEYWORDS: Record<string, string[]> = {
  价格: ['价格', '贵', '便宜', '性价比', '收费', '乱收费', '缺斤少两', '涨价', '实惠', '划算', '单价', '称重', '称'],
  环境: ['环境', '干净', '卫生', '整洁', '气味', '味道', '灯光', '明亮', '拥挤', '地面', '停车', '空调', '通风', '装修'],
  商品: ['新鲜', '品种', '品类', '齐全', '种类', '丰富', '质量', '品质', '蔬菜', '水果', '水产', '熟食', '半成品', '海鲜', '菜品'],
  服务: ['服务', '态度', '热情', '老板', '摊主', '客气', '耐心', '强买强卖'],
  管理: ['管理', '秩序', '摊位', '规范', '投诉', '公告'],
  技术: ['智慧', '电子秤', '扫码', '溯源', '大屏', '价签', '智能', 'AI', '小程序', '积分', '科技', '数字化', '电子'],
};

/** 把评论文本中命中的关键词包成 <b> */
export function highlight(text: string) {
  const words = Object.values(KEYWORDS).flat().sort((a, b) => b.length - a.length);
  let out = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const w of words) {
    const safe = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(safe, 'g'), (m) => `\u0001${m}\u0002`);
  }
  return out.replace(/\u0001([^\u0002]+)\u0002/g, '<b>$1</b>');
}

export function wordFreq(reviews: Review[]) {
  const counts: Record<string, { word: string; count: number; cat: string }> = {};
  for (const r of reviews) {
    for (const [cat, words] of Object.entries(KEYWORDS)) {
      for (const w of words) {
        let idx = 0;
        let n = 0;
        while ((idx = r.text.indexOf(w, idx)) !== -1) {
          n++;
          idx += w.length;
        }
        if (!n) continue;
        const key = `${cat}|${w}`;
        counts[key] = counts[key] || { word: w, count: 0, cat };
        counts[key].count += n;
      }
    }
  }
  // 合并同类近义词，避免同一含义重复占位
  const merged: Record<string, { word: string; count: number; cat: string }> = {};
  for (const v of Object.values(counts)) {
    const k = `${v.cat}|${v.word}`;
    merged[k] = merged[k] || { ...v };
  }
  return Object.values(merged)
    .filter((d) => d.count >= 2 || d.cat === '技术')
    .sort((a, b) => b.count - a.count)
    .slice(0, 22);
}

export function bubbleSvg(reviews: Review[], w = 900, h = 440) {
  const items = wordFreq(reviews);
  if (!items.length) return '';
  const maxC = max(items, (d) => d.count) || 1;
  const R = scaleLinear().domain([1, maxC]).range([16, Math.min(62, h * 0.135)]).clamp(true);
  const nodes = items.map((d, i) => ({
    ...d,
    r: R(d.count),
    x: w / 2 + Math.cos((i / items.length) * Math.PI * 2) * (60 + (i % 3) * 70),
    y: h / 2 + Math.sin((i / items.length) * Math.PI * 2) * (40 + (i % 3) * 46),
  }));
  // 简单碰撞松弛
  for (let it = 0; it < 260; it++) {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        let dx = b.x - a.x, dy = b.y - a.y;
        let dist = Math.hypot(dx, dy) || 0.01;
        const min = a.r + b.r + 8;
        if (dist < min) {
          const push = (min - dist) / 2;
          dx /= dist; dy /= dist;
          a.x -= dx * push; a.y -= dy * push;
          b.x += dx * push; b.y += dy * push;
        }
      }
    }
    for (const n of nodes) {
      n.x = Math.max(n.r + 8, Math.min(w - n.r - 8, n.x));
      n.y = Math.max(n.r + 8, Math.min(h - n.r - 8, n.y));
    }
  }
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="评价高频词气泡图">
    ${nodes
      .map((n) => {
        const fs = Math.max(11, Math.min(26, n.r * 0.52 + Math.sqrt(n.count)));
        return `<g class="bub"><circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r.toFixed(1)}" fill="${CAT_COLORS[n.cat] || '#586447'}" fill-opacity="${n.cat === '技术' ? 0.92 : 0.72}"><title>${n.word}：${n.count} 次（${n.cat}）</title></circle><text x="${n.x.toFixed(1)}" y="${(n.y + fs * 0.34).toFixed(1)}" font-size="${fs.toFixed(1)}" fill="${n.cat === '技术' || n.cat === '价格' ? '#F4EEDD' : '#293B2D'}">${n.word}</text></g>`;
      })
      .join('')}
  </svg>`;
}

export function sankeySvg(reviews: Review[], w = 900, h = 440) {
  const markets = Array.from(new Set(reviews.map((r) => r.market)));
  const topicCount: Record<string, number> = {};
  for (const r of reviews) for (const t of r.topics) if (t !== 'N/A') topicCount[t] = (topicCount[t] || 0) + 1;
  const topics = Object.keys(topicCount).sort((a, b) => topicCount[b] - topicCount[a]);
  const att = ['好评（≥4★）', '中评（2.5—3.5★）', '差评（≤2★）'];
  const nodes = [
    ...markets.map((m) => ({ id: `m|${m}`, name: m, kind: 'market' })),
    ...topics.map((t) => ({ id: `t|${t}`, name: t, kind: 'topic' })),
    ...att.map((a) => ({ id: `a|${a}`, name: a, kind: 'att' })),
  ];
  const linkMap: Record<string, number> = {};
  const add = (s: string, t: string, v = 1) => {
    const k = `${s}=>${t}`;
    linkMap[k] = (linkMap[k] || 0) + v;
  };
  for (const r of reviews) {
    const a = r.stars >= 4 ? att[0] : r.stars <= 2 ? att[2] : att[1];
    for (const t of r.topics) {
      if (t === 'N/A') continue;
      add(`m|${r.market}`, `t|${t}`);
      add(`t|${t}`, `a|${a}`);
    }
  }
  const links = Object.entries(linkMap).map(([k, value]) => {
    const [source, target] = k.split('=>');
    return { source, target, value };
  });
  const layout = sankey()
    .nodeId((d: any) => d.id)
    .nodeWidth(13)
    .nodePadding(11)
    .nodeAlign((n: any) => (n.kind === 'market' ? 0 : n.kind === 'topic' ? 1 : 2))
    .extent([[76, 14], [w - 128, h - 14]]);
  const g = layout({ nodes: nodes.map((d) => ({ ...d })), links: links.map((d) => ({ ...d })) } as any);
  const linkPath = sankeyLinkHorizontal();
  const col = (kind: string, name: string) =>
    kind === 'topic' ? CAT_COLORS[name === '品类' ? '商品' : name] || '#586447' : kind === 'market' ? '#C7A34D' : name.startsWith('好评') ? '#7F9050' : name.startsWith('差评') ? '#B85236' : '#a9a290';
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="菜场 → 话题 → 态度 桑基图">
    <g fill="none" stroke-opacity=".42">
      ${g.links
        .map((l: any) => `<path d="${linkPath(l)}" stroke="${col(l.source.kind, l.source.name)}" stroke-width="${Math.max(1, l.width)}"><title>${l.source.name} → ${l.target.name}：${l.value}</title></path>`)
        .join('')}
    </g>
    ${g.nodes
      .map(
        (n: any) =>
          `<rect x="${n.x0}" y="${n.y0}" width="${n.x1 - n.x0}" height="${Math.max(2, n.y1 - n.y0)}" fill="${col(n.kind, n.name)}" stroke="#293B2D" stroke-width=".8"><title>${n.name}：${n.value}</title></rect>` +
          `<text x="${n.kind === 'att' ? n.x1 + 6 : n.x0 - 6}" y="${(n.y0 + n.y1) / 2 + 4}" text-anchor="${n.kind === 'att' ? 'start' : 'end'}" font-size="11.5" fill="#293B2D">${n.name}</text>`
      )
      .join('')}
  </svg>`;
}

export function chordSvg(reviews: Review[], w = 900, h = 440) {
  const topics = ['价格', '环境', '品类', '服务', '管理', '质量', '科技'];
  const n = topics.length;
  const m = Array.from({ length: n }, () => Array(n).fill(0));
  for (const r of reviews) {
    const idx = r.topics.map((t) => topics.indexOf(t)).filter((i) => i >= 0);
    for (const i of idx) {
      m[i][i] += 1;
      for (const j of idx) if (i !== j) m[i][j] += 0.5;
    }
  }
  const layout = chord().padAngle(0.04).sortSubgroups((a: number, b: number) => b - a);
  const chords = layout(m as any);
  const outer = arc().innerRadius(170).outerRadius(190);
  const inner = arc().innerRadius(166).outerRadius(166);
  const rib = ribbon().radius(166);
  const col = (i: number) => CAT_COLORS[topics[i] === '品类' ? '商品' : topics[i]] || '#586447';
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="话题共现和弦图">
    <g transform="translate(${w / 2},${h / 2})">
      ${chords.groups
        .map((g: any, i: number) => {
          const ang = (g.startAngle + g.endAngle) / 2;
          const r = 214;
          return `<g><path d="${outer(g)}" fill="${col(i)}" stroke="#293B2D" stroke-width="1"><title>${topics[i]}：${g.value}</title></path>
            <text x="${Math.sin(ang) * r}" y="${-Math.cos(ang) * r + 4}" text-anchor="${Math.sin(ang) > 0.15 ? 'start' : Math.sin(ang) < -0.15 ? 'end' : 'middle'}" font-size="13" font-weight="700" fill="#293B2D">${topics[i]}</text></g>`;
        })
        .join('')}
      ${chords
        .map((c: any) => `<path d="${rib(c)}" fill="${col(c.source.index)}" fill-opacity=".42" stroke="${col(c.source.index)}" stroke-opacity=".55"><title>${topics[c.source.index]} × ${topics[c.target.index]}：${c.source.value}</title></path>`)
        .join('')}
      <circle r="166" fill="none" stroke="rgba(41,59,45,.15)" />
    </g>
  </svg>`;
}
