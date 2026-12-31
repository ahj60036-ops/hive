"""Builds dist/fonts.css: tiny OFL subsets holding only the glyphs the film uses.
usage: python3 tools/fonts.py <node_modules>   (needs @fontsource/shippori-mincho, @fontsource/noto-sans-jp, fonttools, brotli)"""
import base64, glob, io, os, re, sys
from fontTools import subset, merge
from fontTools.ttLib import TTFont
nm, root = sys.argv[1], os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
signs = "".join(re.findall(r"[\u3000-\u9fffー｜]", open(f"{root}/src/world/signs.js", encoding="utf8").read())) + "NEONHOTEL｜"
latin = "".join(map(chr, range(32, 127))) + "…"
def build(pkg, weight, chars, fam):
    parts, left = [], set(map(ord, chars))
    for f in sorted(glob.glob(f"{nm}/@fontsource/{pkg}/files/*-{weight}-normal*.woff2")):
        font = TTFont(f); hit = left & set(font.getBestCmap())
        if not hit: continue
        left -= hit; o = subset.Options(); o.layout_features = []; o.hinting = False; o.notdef_outline = True; o.drop_tables += ["vhea", "vmtx", "GSUB", "GPOS", "BASE", "VORG"]
        s = subset.Subsetter(o); s.populate(unicodes=hit); s.subset(font); p = f"/tmp/zh_{len(parts)}.ttf"; font.flavor = None; font.save(p); parts.append(p)
    font = merge.Merger().merge(parts) if len(parts) > 1 else TTFont(parts[0]); font.flavor = "woff2"; b = io.BytesIO(); font.save(b); [os.remove(p) for p in parts]
    print(fam, len(b.getvalue()), "missing:", "".join(map(chr, left)))
    return f'@font-face{{font-family:"{fam}";font-weight:800 900;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2")}}\n'
css = build("shippori-mincho", 800, "零時灰蓮紅裂蒼崩" + latin, "ZH Mincho") + build("noto-sans-jp", 900, signs, "ZH Gothic")
open(f"{root}/dist/fonts.css", "w").write(css)
