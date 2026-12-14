(() => {
  'use strict';

  const FONT = 'system-ui, -apple-system, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nfInt = new Intl.NumberFormat('zh-CN');
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  /* ---------- 主题 ---------- */

  const THEMES = {
    light: {
      surface: '#ffffff',
      text: '#191919',
      text2: '#666666',
      grid: '#e7e7e7',
      axis: '#c2c2c2',
      border: 'rgba(127,127,127,0.28)',
      series: ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'],
      seq: ['#cce3fd', '#9dc8f7', '#6aabf1', '#338ced', '#2370cd', '#1757ac', '#0e3d7e'],
      pos: '#ec4647',
      neg: '#257de0',
    },
    dark: {
      surface: '#191919',
      text: '#efefef',
      text2: '#9c9c9c',
      grid: '#303030',
      axis: '#474747',
      border: 'rgba(156,156,156,0.32)',
      series: ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23', '#9887ef', '#eb6263'],
      seq: ['#0e3d7e', '#1757ac', '#2370cd', '#338ced', '#6aabf1', '#9dc8f7', '#cce3fd'],
      pos: '#eb6263',
      neg: '#338ced',
    },
  };

  try {
    const saved = localStorage.getItem('market-dashboard-theme');
    if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
  } catch (e) { /* 忽略存储不可用 */ }

  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const currentMode = () => document.documentElement.dataset.theme || (mq.matches ? 'dark' : 'light');
  const theme = () => THEMES[currentMode()];

  /* ---------- 状态（演示数据） ---------- */

  const HOURS = ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
  const NOW = 10; // 16:00 为当前时段

  const state = {
    today: [180, 420, 760, 980, 1120, 1180, 1140, 860, 720, 880, 1040, null, null, null, null],
    yesterday: [150, 380, 700, 910, 1020, 1150, 1090, 800, 680, 820, 980, 1080, 760, 320, 120],
    kpi: { visitors: 8642, revenue: 186400, basket: 21.57 },
    spark: [310, 380, 360, 470, 520, 500, 590, 660, 640, 730, 800, 860],
    categories: [
      { name: '蔬菜', value: 5.24 },
      { name: '水果', value: 3.86 },
      { name: '肉禽', value: 3.42 },
      { name: '水产', value: 2.89 },
      { name: '粮油', value: 1.84 },
      { name: '蛋奶', value: 1.39 },
    ],
    hot: [
      { name: '西红柿', value: 126 },
      { name: '土豆', value: 118 },
      { name: '黄瓜', value: 109 },
      { name: '鸡蛋', value: 96 },
      { name: '五花肉', value: 88 },
      { name: '鲫鱼', value: 76 },
      { name: '苹果', value: 71 },
      { name: '青菜', value: 64 },
    ],
    prices: [
      { name: '黄瓜', pct: 9.2 },
      { name: '西红柿', pct: 6.8 },
      { name: '鲫鱼', pct: 2.4 },
      { name: '苹果', pct: 1.2 },
      { name: '五花肉', pct: -0.8 },
      { name: '土豆', pct: -1.5 },
      { name: '鸡蛋', pct: -3.1 },
      { name: '白菜', pct: -4.2 },
    ],
    heat: {
      cats: ['蔬菜', '水果', '肉禽', '水产', '粮油', '蛋奶'],
      slots: ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
      rows: [
        [86, 128, 152, 140, 118, 96, 74, 62, 80, 112, 138, 120, 72],
        [42, 66, 88, 94, 82, 70, 56, 48, 58, 76, 92, 84, 50],
        [48, 82, 110, 118, 102, 86, 64, 52, 66, 88, 106, 92, 58],
        [36, 60, 84, 90, 78, 66, 50, 42, 54, 72, 86, 74, 44],
        [24, 36, 48, 54, 46, 40, 34, 28, 36, 46, 54, 46, 30],
        [20, 32, 44, 50, 42, 36, 30, 26, 32, 42, 50, 44, 28],
      ],
    },
    inspect: {
      days: ['12-09', '12-10', '12-11', '12-12', '12-13', '12-14', '12-15'],
      values: [99.2, 100, 99.6, 99.8, 99.4, 100, 99.6],
    },
  };

  /* ---------- 图表配置 ---------- */

  function base() {
    return {
      animation: !REDUCED,
      animationDuration: REDUCED ? 0 : 700,
      animationDurationUpdate: REDUCED ? 0 : 500,
      animationEasingUpdate: 'cubicOut',
      textStyle: { fontFamily: FONT },
    };
  }

  function tip(extra) {
    const t = theme();
    return Object.assign(
      {
        backgroundColor: t.surface,
        borderColor: t.border,
        borderWidth: 1,
        padding: [8, 12],
        textStyle: { color: t.text, fontSize: 12, fontFamily: FONT },
        extraCssText: 'border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.14);',
        confine: true,
      },
      extra
    );
  }

  function optFlow() {
    const t = theme();
    return {
      ...base(),
      grid: { top: 34, right: 62, bottom: 26, left: 46 },
      legend: {
        top: 0,
        right: 0,
        itemWidth: 16,
        itemHeight: 2,
        itemGap: 18,
        icon: 'rect',
        textStyle: { color: t.text2, fontSize: 12, fontFamily: FONT },
        data: ['今日', '昨日'],
      },
      tooltip: tip({
        trigger: 'axis',
        axisPointer: { type: 'line', lineStyle: { color: t.axis, width: 1, type: 'solid' } },
        formatter(params) {
          const idx = params[0].dataIndex;
          const rows = params
            .filter((p) => p.value != null)
            .map((p) => {
              const color = p.seriesName === '今日' ? t.series[0] : t.series[1];
              return `<div class="tt-row"><span class="tt-key" style="background:${color}"></span><span class="tt-val">${nfInt.format(p.value)}</span><span class="tt-name">${p.seriesName}</span></div>`;
            })
            .join('');
          return `<div class="tt-title">${HOURS[idx]}</div>${rows}`;
        },
      }),
      xAxis: {
        type: 'category',
        data: HOURS,
        boundaryGap: false,
        axisLine: { lineStyle: { color: t.axis } },
        axisTick: { show: false },
        axisLabel: { color: t.text2, fontSize: 11, fontFamily: FONT, margin: 12 },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 1200,
        interval: 400,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.text2, fontSize: 11, fontFamily: FONT },
        splitLine: { lineStyle: { color: t.grid, width: 1, type: 'solid' } },
      },
      series: [
        {
          name: '昨日',
          type: 'line',
          data: state.yesterday,
          smooth: false,
          symbol: 'none',
          lineStyle: { width: 2, color: t.series[1] },
          itemStyle: { color: t.series[1] },
          emphasis: { disabled: true },
          z: 2,
        },
        {
          name: '今日',
          type: 'line',
          data: state.today.slice(0, NOW + 1),
          smooth: false,
          symbol: 'circle',
          symbolSize: 8,
          showSymbol: false,
          lineStyle: { width: 2, color: t.series[0] },
          itemStyle: { color: t.series[0], borderColor: t.surface, borderWidth: 2 },
          areaStyle: { color: t.series[0], opacity: 0.1 },
          emphasis: { scale: false },
          endLabel: {
            show: true,
            distance: 8,
            color: t.text,
            fontSize: 12,
            fontWeight: 600,
            fontFamily: FONT,
            formatter: (p) => nfInt.format(p.value),
          },
          z: 3,
        },
      ],
    };
  }

  function optCategories() {
    const t = theme();
    const items = [...state.categories].sort((a, b) => a.value - b.value);
    return {
      ...base(),
      grid: { top: 6, right: 58, bottom: 6, left: 46 },
      tooltip: tip({
        trigger: 'item',
        formatter: (p) =>
          `<div class="tt-title">${p.name}</div><div class="tt-row"><span class="tt-key" style="background:${t.series[0]}"></span><span class="tt-val">${p.value.toFixed(2)}</span><span class="tt-name">万元</span></div>`,
      }),
      xAxis: { type: 'value', show: false, max: 'dataMax' },
      yAxis: {
        type: 'category',
        data: items.map((d) => d.name),
        inverse: true,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.text, fontSize: 13, fontFamily: FONT, margin: 12 },
      },
      series: [
        {
          type: 'bar',
          data: items.map((d) => d.value),
          barWidth: 16,
          itemStyle: { color: t.series[0], borderRadius: [0, 4, 4, 0] },
          label: {
            show: true,
            position: 'right',
            distance: 8,
            color: t.text2,
            fontSize: 12,
            fontFamily: FONT,
            formatter: (p) => p.value.toFixed(2) + ' 万',
          },
          emphasis: { itemStyle: { opacity: 0.82 } },
        },
      ],
    };
  }

  function optStructure() {
    const t = theme();
    const total = state.categories.reduce((s, d) => s + d.value, 0);
    const series = state.categories.map((d, i) => {
      const share = d.value / total;
      const first = i === 0;
      const last = i === state.categories.length - 1;
      return {
        name: d.name,
        type: 'bar',
        stack: 'total',
        barWidth: 28,
        data: [d.value],
        itemStyle: {
          color: t.series[i],
          borderColor: t.surface,
          borderWidth: 1,
          borderRadius: first ? [4, 0, 0, 4] : last ? [0, 4, 4, 0] : 0,
        },
        label: {
          show: share >= 0.09,
          position: 'inside',
          formatter: () => Math.round(share * 100) + '%',
          color: i === 3 ? '#0b0b0b' : '#ffffff',
          fontSize: 12,
          fontWeight: 600,
          fontFamily: FONT,
        },
        emphasis: { itemStyle: { opacity: 0.85 } },
      };
    });
    return {
      ...base(),
      grid: { top: 0, right: 0, bottom: 0, left: 0 },
      tooltip: tip({
        trigger: 'item',
        formatter: (p) => {
          const share = (p.value / total) * 100;
          return `<div class="tt-title">${p.seriesName}</div><div class="tt-row"><span class="tt-key" style="background:${t.series[p.seriesIndex]}"></span><span class="tt-val">${p.value.toFixed(2)} 万元</span><span class="tt-name">占比 ${share.toFixed(1)}%</span></div>`;
        },
      }),
      xAxis: { type: 'value', show: false },
      yAxis: { type: 'category', data: ['销售结构'], show: false },
      series,
    };
  }

  function optHot() {
    const t = theme();
    const items = state.hot;
    return {
      animation: !REDUCED,
      animationDuration: 0,
      animationDurationUpdate: REDUCED ? 0 : 700,
      animationEasing: 'linear',
      animationEasingUpdate: 'cubicOut',
      textStyle: { fontFamily: FONT },
      grid: { top: 4, right: 66, bottom: 4, left: 54 },
      tooltip: tip({
        trigger: 'item',
        formatter: (p) =>
          `<div class="tt-title">${p.name}</div><div class="tt-row"><span class="tt-key" style="background:${t.series[0]}"></span><span class="tt-val">${p.value}</span><span class="tt-name">kg · 今日销量</span></div>`,
      }),
      xAxis: { type: 'value', max: 'dataMax', show: false },
      yAxis: {
        type: 'category',
        inverse: true,
        data: items.map((d) => d.name),
        max: items.length - 1,
        animationDuration: REDUCED ? 0 : 300,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.text, fontSize: 13, fontFamily: FONT, margin: 12 },
      },
      series: [
        {
          type: 'bar',
          realtimeSort: true,
          data: items.map((d) => d.value),
          barWidth: 14,
          itemStyle: { color: t.series[0], borderRadius: [0, 4, 4, 0] },
          label: {
            show: true,
            position: 'right',
            distance: 8,
            valueAnimation: true,
            color: t.text2,
            fontSize: 12,
            fontFamily: FONT,
            formatter: (p) => p.value + ' kg',
          },
          emphasis: { itemStyle: { opacity: 0.82 } },
        },
      ],
    };
  }

  function optPrices() {
    const t = theme();
    const items = state.prices;
    const data = items.map((d) => ({
      value: d.pct,
      itemStyle: {
        color: d.pct >= 0 ? t.pos : t.neg,
        borderRadius: d.pct >= 0 ? [0, 4, 4, 0] : [4, 0, 0, 4],
      },
      label: {
        position: d.pct >= 0 ? 'right' : 'left',
        formatter: (d.pct > 0 ? '+' : '') + d.pct.toFixed(1) + '%',
      },
    }));
    return {
      ...base(),
      grid: { top: 6, right: 48, bottom: 24, left: 46 },
      tooltip: tip({
        trigger: 'item',
        formatter: (p) =>
          `<div class="tt-title">${p.name}</div><div class="tt-row"><span class="tt-key" style="background:${p.value >= 0 ? t.pos : t.neg}"></span><span class="tt-val">${p.value > 0 ? '+' : ''}${p.value.toFixed(1)}%</span><span class="tt-name">较昨日均价</span></div>`,
      }),
      xAxis: {
        type: 'value',
        min: -8,
        max: 12,
        interval: 4,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.text2, fontSize: 11, fontFamily: FONT, formatter: '{value}%' },
        splitLine: { show: false },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: items.map((d) => d.name),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.text, fontSize: 13, fontFamily: FONT, margin: 12 },
      },
      series: [
        {
          type: 'bar',
          data,
          barWidth: 12,
          label: { show: true, distance: 6, color: t.text2, fontSize: 12, fontWeight: 500, fontFamily: FONT },
          markLine: {
            silent: true,
            symbol: 'none',
            animation: false,
            label: { show: false },
            lineStyle: { color: t.axis, width: 1, type: 'solid' },
            data: [{ xAxis: 0 }],
          },
          emphasis: { itemStyle: { opacity: 0.82 } },
        },
      ],
    };
  }

  function optHeat() {
    const t = theme();
    const { cats, slots, rows } = state.heat;
    const data = [];
    rows.forEach((row, y) => row.forEach((v, x) => data.push([x, y, v])));
    return {
      ...base(),
      grid: { top: 8, right: 58, bottom: 28, left: 44 },
      tooltip: tip({
        trigger: 'item',
        formatter: (p) => {
          const [x, y, v] = p.value;
          return `<div class="tt-title">${cats[y]} · ${slots[x]}</div><div class="tt-row"><span class="tt-val">${v}</span><span class="tt-name">人次</span></div>`;
        },
      }),
      xAxis: {
        type: 'category',
        data: slots,
        splitArea: { show: false },
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.text2, fontSize: 11, fontFamily: FONT, interval: 1 },
      },
      yAxis: {
        type: 'category',
        data: cats,
        inverse: true,
        splitArea: { show: false },
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.text, fontSize: 12, fontFamily: FONT },
      },
      visualMap: {
        min: 0,
        max: 160,
        calculable: false,
        orient: 'vertical',
        right: 0,
        top: 'center',
        itemWidth: 10,
        itemHeight: 110,
        itemGap: 8,
        text: ['多', '少'],
        textStyle: { color: t.text2, fontSize: 11, fontFamily: FONT },
        inRange: { color: t.seq },
      },
      series: [
        {
          type: 'heatmap',
          data,
          itemStyle: { borderRadius: 3, borderColor: t.surface, borderWidth: 1 },
          emphasis: { itemStyle: { borderColor: t.text, borderWidth: 1.5 } },
        },
      ],
    };
  }

  function optInspect() {
    const t = theme();
    return {
      ...base(),
      grid: { top: 24, right: 58, bottom: 28, left: 46 },
      tooltip: tip({
        trigger: 'axis',
        axisPointer: { type: 'line', lineStyle: { color: t.axis, width: 1, type: 'solid' } },
        formatter: (params) => {
          const p = params[0];
          return `<div class="tt-title">${p.name}</div><div class="tt-row"><span class="tt-key" style="background:${t.series[0]}"></span><span class="tt-val">${p.value.toFixed(1)}%</span><span class="tt-name">农残检测合格率</span></div>`;
        },
      }),
      xAxis: {
        type: 'category',
        data: state.inspect.days,
        boundaryGap: false,
        axisLine: { lineStyle: { color: t.axis } },
        axisTick: { show: false },
        axisLabel: { color: t.text2, fontSize: 11, fontFamily: FONT, margin: 12 },
      },
      yAxis: {
        type: 'value',
        min: 98,
        max: 100,
        interval: 0.5,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: t.text2, fontSize: 11, fontFamily: FONT, formatter: '{value}%' },
        splitLine: { lineStyle: { color: t.grid, width: 1, type: 'solid' } },
      },
      series: [
        {
          name: '合格率',
          type: 'line',
          data: state.inspect.values,
          smooth: false,
          symbol: 'circle',
          symbolSize: 8,
          showSymbol: true,
          lineStyle: { width: 2, color: t.series[0] },
          itemStyle: { color: t.series[0], borderColor: t.surface, borderWidth: 2 },
          areaStyle: { color: t.series[0], opacity: 0.1 },
          endLabel: {
            show: true,
            distance: 8,
            color: t.text,
            fontSize: 12,
            fontWeight: 600,
            fontFamily: FONT,
            formatter: (p) => p.value.toFixed(1) + '%',
          },
          markLine: {
            silent: true,
            symbol: 'none',
            animation: false,
            precision: 1,
            label: {
              show: true,
              position: 'insideStartTop',
              formatter: '目标 99.5%',
              color: t.text2,
              fontSize: 11,
              fontFamily: FONT,
            },
            lineStyle: { color: t.text2, width: 1.5, type: [6, 4] },
            data: [{ yAxis: 99.5 }],
          },
        },
      ],
    };
  }

  /* ---------- 表格视图 ---------- */

  const TABLE_SPECS = {
    flow: () => ({
      head: ['时段', '今日（人次）', '昨日（人次）'],
      rows: HOURS.map((h, i) => [
        h,
        state.today[i] == null ? '—' : nfInt.format(state.today[i]),
        nfInt.format(state.yesterday[i]),
      ]),
    }),
    categories: () => {
      const items = [...state.categories].sort((a, b) => b.value - a.value);
      return { head: ['品类', '今日销售额（万元）'], rows: items.map((d) => [d.name, d.value.toFixed(2)]) };
    },
    structure: () => {
      const total = state.categories.reduce((s, d) => s + d.value, 0);
      return {
        head: ['品类', '今日销售额（万元）', '占比'],
        rows: state.categories.map((d) => [d.name, d.value.toFixed(2), ((d.value / total) * 100).toFixed(1) + '%']),
      };
    },
    hot: () => ({
      head: ['排名', '品种', '今日销量（kg）'],
      rows: state.hot.map((d, i) => [String(i + 1), d.name, String(d.value)]),
    }),
    prices: () => ({
      head: ['品种', '较昨日均价'],
      rows: state.prices.map((d) => [d.name, (d.pct > 0 ? '+' : '') + d.pct.toFixed(1) + '%']),
    }),
    heat: () => ({
      head: ['时段', ...state.heat.cats],
      rows: state.heat.slots.map((s, x) => [s, ...state.heat.rows.map((row) => String(row[x]))]),
    }),
    inspect: () => ({
      head: ['日期', '农残检测合格率'],
      rows: state.inspect.days.map((d, i) => [d, state.inspect.values[i].toFixed(1) + '%']),
    }),
  };

  function cardFor(key) {
    return document.querySelector(`.card[data-chart="${key}"]`);
  }

  function renderTable(key) {
    const card = cardFor(key);
    if (!card) return;
    const holder = card.querySelector('.table-view');
    const spec = TABLE_SPECS[key]();
    const table = document.createElement('table');
    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    spec.head.forEach((h) => {
      const th = document.createElement('th');
      th.scope = 'col';
      th.textContent = h;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    const tbody = document.createElement('tbody');
    spec.rows.forEach((row) => {
      const tr = document.createElement('tr');
      row.forEach((cell, i) => {
        const el = document.createElement(i === 0 ? 'th' : 'td');
        if (i === 0) el.scope = 'row';
        el.textContent = cell;
        tr.appendChild(el);
      });
      tbody.appendChild(tr);
    });
    table.append(thead, tbody);
    holder.replaceChildren(table);
  }

  function refreshTable(key) {
    const card = cardFor(key);
    if (card && card.classList.contains('show-table')) renderTable(key);
  }

  /* ---------- 图表实例 ---------- */

  const charts = {};
  const CHART_DEFS = {
    flow: { id: 'chart-flow', build: optFlow },
    categories: { id: 'chart-categories', build: optCategories },
    structure: { id: 'chart-structure', build: optStructure },
    hot: { id: 'chart-hot', build: optHot },
    prices: { id: 'chart-prices', build: optPrices },
    heat: { id: 'chart-heat', build: optHeat },
    inspect: { id: 'chart-inspect', build: optInspect },
  };

  /* ---------- 动态更新 ---------- */

  let paused = false;

  function setNumber(el, to, fmt) {
    const from = el._numValue != null ? el._numValue : Number(el.dataset.value || 0);
    el.dataset.value = String(to);
    if (el._raf) cancelAnimationFrame(el._raf);
    if (REDUCED || !Number.isFinite(from) || Math.abs(to - from) < 1e-9) {
      el.textContent = fmt(to);
      el._numValue = to;
      return;
    }
    const t0 = performance.now();
    const dur = 450;
    function step(now) {
      const k = Math.max(0, Math.min(1, (now - t0) / dur));
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (k < 1) {
        el._raf = requestAnimationFrame(step);
      } else {
        el._numValue = to;
        el._raf = 0;
      }
    }
    el._raf = requestAnimationFrame(step);
  }

  const sparkSvg = document.getElementById('spark');

  function drawSpark() {
    const vals = state.spark;
    const W = 140;
    const H = 40;
    const P = 4;
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const span = max - min || 1;
    const pts = vals.map((v, i) => [
      P + (i / (vals.length - 1)) * (W - P * 2),
      H - P - ((v - min) / span) * (H - P * 2),
    ]);
    sparkSvg.querySelector('polyline').setAttribute(
      'points',
      pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')
    );
    const last = pts[pts.length - 1];
    const dot = sparkSvg.querySelector('circle');
    dot.setAttribute('cx', last[0].toFixed(1));
    dot.setAttribute('cy', last[1].toFixed(1));
  }

  function buildStructureLegend() {
    const ul = document.getElementById('structure-legend');
    if (!ul) return;
    const items = state.categories.map((d, i) => {
      const li = document.createElement('li');
      const sw = document.createElement('span');
      sw.className = 'swatch';
      sw.style.background = `var(--s${i + 1})`;
      const label = document.createElement('span');
      label.textContent = d.name;
      li.append(sw, label);
      return li;
    });
    ul.replaceChildren(...items);
  }

  const elVisitors = document.getElementById('kpiVisitors');
  const elRevenue = document.getElementById('kpiRevenue');
  const elBasket = document.getElementById('kpiBasket');
  const updatedPill = document.getElementById('updatedPill');

  function tickFlow() {
    state.today[NOW] = clamp(state.today[NOW] + rand(0, 24), 900, 1180);

    const added = rand(4, 22);
    state.kpi.visitors += added;
    state.kpi.revenue += Math.round(added * (19 + Math.random() * 6));
    state.kpi.basket = state.kpi.revenue / state.kpi.visitors;

    state.spark.shift();
    state.spark.push(clamp(state.today[NOW] + rand(-110, 110), 620, 1180));

    setNumber(elVisitors, state.kpi.visitors, (v) => nfInt.format(Math.round(v)));
    setNumber(elRevenue, state.kpi.revenue, (v) => '¥' + nfInt.format(Math.round(v)));
    setNumber(elBasket, state.kpi.basket, (v) => '¥' + v.toFixed(2));
    drawSpark();

    if (charts.flow) {
      charts.flow.setOption({
        series: [
          { name: '昨日', data: state.yesterday },
          { name: '今日', data: state.today.slice(0, NOW + 1) },
        ],
      });
    }
    refreshTable('flow');
    if (updatedPill) updatedPill.textContent = '刚刚更新';
  }

  function updateHot() {
    state.hot.forEach((d) => {
      d.value = clamp(d.value + rand(-9, 14), 34, 220);
    });
    state.hot.sort((a, b) => b.value - a.value);
    if (charts.hot) {
      charts.hot.setOption({
        yAxis: { data: state.hot.map((d) => d.name) },
        series: [{ data: state.hot.map((d) => d.value) }],
      });
    }
    refreshTable('hot');
  }

  /* ---------- 主题切换 / 重绘 ---------- */

  function renderAll() {
    Object.entries(CHART_DEFS).forEach(([key, def]) => {
      if (charts[key]) charts[key].setOption(def.build(), true);
    });
  }

  const themeBtn = document.getElementById('themeToggle');

  function syncThemeButton() {
    if (!themeBtn) return;
    const dark = currentMode() === 'dark';
    themeBtn.textContent = dark ? '浅色模式' : '深色模式';
    themeBtn.setAttribute('aria-label', dark ? '切换到浅色模式' : '切换到深色模式');
  }

  function bindThemeToggle() {
    if (!themeBtn) return;
    themeBtn.addEventListener('click', () => {
      const next = currentMode() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('market-dashboard-theme', next);
      } catch (e) { /* 忽略 */ }
      syncThemeButton();
      renderAll();
    });
    mq.addEventListener('change', () => {
      if (!document.documentElement.dataset.theme) {
        syncThemeButton();
        renderAll();
      }
    });
  }

  /* ---------- 时钟 / 暂停 ---------- */

  const clockEl = document.getElementById('clock');
  const WEEK = ['日', '一', '二', '三', '四', '五', '六'];
  const pad2 = (n) => String(n).padStart(2, '0');

  function tickClock() {
    if (!clockEl) return;
    const d = new Date();
    clockEl.textContent = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} 周${WEEK[d.getDay()]} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
  }

  function bindPause() {
    const btn = document.getElementById('pauseBtn');
    const pill = document.getElementById('livePill');
    const text = document.getElementById('liveText');
    if (!btn) return;
    btn.addEventListener('click', () => {
      paused = !paused;
      btn.textContent = paused ? '继续刷新' : '暂停刷新';
      btn.setAttribute('aria-pressed', String(paused));
      if (pill) pill.classList.toggle('paused', paused);
      if (text) text.textContent = paused ? '已暂停模拟刷新' : '实时模拟数据';
    });
  }

  /* ---------- 启动 ---------- */

  function boot() {
    if (!window.echarts) {
      document.querySelectorAll('.chart').forEach((el) => {
        el.textContent = '图表库加载失败：请确认 vendor/echarts.min.js 存在。';
      });
      return;
    }

    buildStructureLegend();
    drawSpark();
    syncThemeButton();
    bindThemeToggle();
    bindPause();
    tickClock();
    setInterval(tickClock, 1000);

    Object.entries(CHART_DEFS).forEach(([key, def]) => {
      const el = document.getElementById(def.id);
      if (!el) return;
      charts[key] = echarts.init(el);
      charts[key].setOption(def.build(), true);
    });

    document.querySelectorAll('[data-table-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.tableToggle;
        const card = cardFor(key);
        if (!card) return;
        const showTable = !card.classList.contains('show-table');
        card.classList.toggle('show-table', showTable);
        btn.setAttribute('aria-pressed', String(showTable));
        btn.textContent = showTable ? '图表' : '表格';
        card.querySelectorAll('.chart, .structure-legend').forEach((el) => {
          el.hidden = showTable;
        });
        const holder = card.querySelector('.table-view');
        if (holder) holder.hidden = !showTable;
        if (showTable) {
          renderTable(key);
        } else if (charts[key]) {
          charts[key].resize();
        }
      });
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        Object.values(charts).forEach((c) => c.resize());
      }, 150);
    });

    setInterval(() => {
      if (!paused && !document.hidden) tickFlow();
    }, 3000);
    setInterval(() => {
      if (!paused && !document.hidden) updateHot();
    }, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
