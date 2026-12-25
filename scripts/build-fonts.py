# -*- coding: utf-8 -*-
"""子集化并生成站内字体：
  - 标题：桃花源（HYJieLongTaoHuaYuanW-2.ttf，汉仪个人非商用授权）
  - 正文宋体：Noto Serif SC（SIL OFL 1.1）
  - 正文黑体：Source Han Sans CN（SIL OFL 1.1）
用法：
  python scripts/build-fonts.py          # 重新生成全部 woff2
  python scripts/build-fonts.py --check  # 只检查字符覆盖
需先运行 node scripts/collect-chars.mjs 生成 content/font-chars.json。
"""
import json
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "assets", "fonts")
CHARS_PATH = os.path.join(ROOT, "content", "font-chars.json")

HEADING_SRC = r"D:\浏览器下载\HanYiJieLongTaoHuaYuan-W\HYJieLongTaoHuaYuanW-2.ttf"
SERIF_SRC = r"C:\Windows\Fonts\NotoSerifSC-VF.ttf"
SANS_REGULAR = r"D:\project\.tools\pkgtest\temp\SourceHanSansCN-Regular.otf"
SANS_BOLD = r"D:\project\.tools\pkgtest\temp\SourceHanSansCN-Bold.otf"

TARGETS = [
    ("taohuayuan-heading.woff2", "heading"),
    ("noto-serif-sc-400.woff2", "body"),
    ("noto-serif-sc-700.woff2", "body"),
    ("source-han-sans-400.woff2", "body"),
    ("source-han-sans-700.woff2", "body"),
]


def load_chars():
    with open(CHARS_PATH, encoding="utf-8") as f:
        data = json.load(f)
    return data["heading"], data["body"]


def do_subset(src, text, out, weight=None):
    opts = subset.Options()
    opts.layout_features = ["*"]
    opts.notdef_outline = True
    opts.name_IDs = ["*"]
    opts.name_languages = ["*"]
    opts.drop_tables += ["FFTM"]
    opts.flavor = None if weight is not None else "woff2"
    font = subset.load_font(src, opts)
    sub = subset.Subsetter(options=opts)
    sub.populate(text=text)
    sub.subset(font)
    if weight is not None:
        font = instantiateVariableFont(font, {"wght": weight}, inplace=False, updateFontNames=True)
        out_opts = subset.Options()
        out_opts.flavor = "woff2"
        subset.save_font(font, out, out_opts)
    else:
        subset.save_font(font, out, opts)
    print(f"  built {os.path.basename(out)}: {os.path.getsize(out) // 1024} KB")


def build():
    heading, body = load_chars()
    print("chars: heading", len(heading), "| body", len(body))
    os.makedirs(OUT_DIR, exist_ok=True)
    print("heading <-", HEADING_SRC)
    do_subset(HEADING_SRC, heading, os.path.join(OUT_DIR, "taohuayuan-heading.woff2"))
    print("serif <-", SERIF_SRC)
    do_subset(SERIF_SRC, body, os.path.join(OUT_DIR, "noto-serif-sc-400.woff2"), weight=400)
    do_subset(SERIF_SRC, body, os.path.join(OUT_DIR, "noto-serif-sc-700.woff2"), weight=700)
    print("sans <-", SANS_REGULAR, "/", SANS_BOLD)
    do_subset(SANS_REGULAR, body, os.path.join(OUT_DIR, "source-han-sans-400.woff2"))
    do_subset(SANS_BOLD, body, os.path.join(OUT_DIR, "source-han-sans-700.woff2"))


def check():
    heading, body = load_chars()
    ok = True
    for fname, kind in TARGETS:
        path = os.path.join(OUT_DIR, fname)
        if not os.path.exists(path):
            print("MISSING FILE", fname)
            ok = False
            continue
        cmap = TTFont(path).getBestCmap()
        text = heading if kind == "heading" else body
        missing = [c for c in text if ord(c) not in cmap]
        print(f"{fname}: {len(cmap)} glyphs, missing {len(missing)}" + (f" -> {''.join(missing)}" if missing else ""))
        if missing:
            ok = False
    print("FONT CHECK", "PASS" if ok else "FAIL")
    return 0 if ok else 1


if __name__ == "__main__":
    if "--check" in sys.argv:
        sys.exit(check())
    build()
    sys.exit(check())
