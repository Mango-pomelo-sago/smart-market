# 本地 vendor 库

本页所有动效库均已下载到本地，运行时**不访问 CDN**，双击 `index.html` 也能离线运行。

| 文件 | 版本 | 来源 | 许可 |
|---|---|---|---|
| `gsap/gsap.min.js` | 3.13.0 | https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ | GreenSock Standard License（3.13 起核心与插件免费商用） |
| `gsap/SplitText.min.js` | 3.13.0 | 同上 | 同上 |
| `gsap/Draggable.min.js` | 3.13.0 | 同上 | 同上 |
| `gsap/ScrollToPlugin.min.js` | 3.13.0 | 同上 | 同上 |
| `gsap/ScrollTrigger.min.js` | 3.13.0 | 同上 | 同上（已下载备查，当前页面未加载，滚动节奏由 `book.js` 的 rAF + 几何进度驱动） |
| `lenis/lenis.min.js` | 1.1.18 | https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/ | MIT |

降级：`book.js` 检测不到 `gsap` 时会给 `<html>` 加 `no-motion`，页面保持完整可读的纵向长卷；移动端与 `prefers-reduced-motion: reduce` 下不启用 Lenis、逐字、横向拖拽与 pin（CSS sticky）。
