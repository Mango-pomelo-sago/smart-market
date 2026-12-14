# 鲜市 · 智慧菜场（演示页）

「智慧菜场」概念的数据可视化单页：实时客流趋势、品类销售额与结构、热销品种动态排行、菜价涨跌、时段客流热力、农残检测合格率；指标卡与图表每 3 秒模拟刷新，支持深浅色模式、悬停提示与表格视图。

## 技术

- 纯静态：`index.html` + `styles.css` + `app.js`
- 图表：[Apache ECharts 5.6.0](https://github.com/apache/echarts)（Apache-2.0），已内置于 `vendor/echarts.min.js`，无外网依赖
- 配色：经过色觉无障碍（CVD）校验的分类 / 顺序 / 发散色板，浅色与深色各自独立取值

## 本地预览

直接双击 `index.html`，或：

```bash
npx serve .
```

## 文件

| 文件 | 说明 |
|---|---|
| `index.html` | 页面结构与文案 |
| `styles.css` | 主题令牌（CSS 变量）、布局与组件样式 |
| `app.js` | 演示数据、7 个 ECharts 配置、实时刷新、主题切换、表格视图 |
| `vendor/echarts.min.js` | ECharts 5.6.0 本地副本 |

> 所有数字均由前端脚本模拟生成，仅作演示，不代表任何真实市场。
