# 站内字体

全部字体均为本地 woff2，按页面实际用到的字符子集化，运行时不请求外部服务，所有电脑（Windows / macOS / Linux）渲染一致。

| 文件 | 字体 | 用途 | 授权 |
|---|---|---|---|
| `taohuayuan-heading.woff2` | 汉仪捷龙桃花源 W（`HYJieLongTaoHuaYuanW-2.ttf` 子集，原字体位于 `D:\浏览器下载\HanYiJieLongTaoHuaYuan-W`） | 大标题、章号、小标题（`--font-heading`） | 汉仪个人非商用授权；商用需另行取得授权 |
| `noto-serif-sc-400.woff2` / `noto-serif-sc-700.woff2` | Noto Serif SC（Noto Serif SC VF，`C:\Windows\Fonts\NotoSerifSC-VF.ttf` 实例化 + 子集） | 正文、引语、结论句（`--font-editorial`） | SIL Open Font License 1.1 |
| `source-han-sans-400.woff2` / `source-han-sans-700.woff2` | Source Han Sans CN（思源黑体，Regular / Bold，子集） | 界面、标签、图注（`--font-sans`） | SIL Open Font License 1.1 |

## 重新生成

改动页面文案后若出现缺字，重新收集字符并子集化：

```bash
npm run build && npx vite preview --port 4173   # 先起 preview
npm run fonts                                    # 调 collect-chars.mjs + build-fonts.py，并自动做覆盖检查
npm run fonts:check                              # 只检查
```

- `scripts/collect-chars.mjs` 从渲染后的页面（含隐藏步骤、弹窗）收集 `heading` / `body` 字符集，写入 `content/font-chars.json`；
- `scripts/build-fonts.py` 用 fontTools + brotli 生成上述 5 个 woff2，并校验 cmap 覆盖（缺字会列出并失败）。
- 标题字体不含 `⇄ ≈ ✓` 等符号、正文字体不含 `▾ ✕`，界面改用 CSS 三角或 `×`，收集脚本会过滤控制字符与 emoji。
