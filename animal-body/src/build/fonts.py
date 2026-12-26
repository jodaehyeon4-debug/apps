import glob,re,subprocess,os
from fontTools.merge import Merger
t=set("".join(open(f,encoding="utf8").read() for f in ["src/main.js","src/data.js","index.html"]))|set(map(chr,range(32,127)))|set("←→↑↓·「」…")
from fontTools.ttLib import TTFont
from fontTools import subset
sig="".join(sorted(t));m="build/.fonts.txt"
if os.path.exists(m) and open(m).read()==sig and os.path.exists("dist/fonts/bold.woff2"): raise SystemExit
B="node_modules/@fontsource/ibm-plex-sans-kr/files/ibm-plex-sans-kr-%s-"
for name,pat in(("title","/mnt/project-files/anti-slop/fonts/bagel-fat-one%s.woff2"),("body",B+"500-normal.woff2"),("bold",B+"700-normal.woff2")):
    parts=[];left=set(map(ord,t))
    for i in list(range(0,125))+["latin","korean","","-latin"]:
        f=pat%i
        if not os.path.exists(f):continue
        ft=TTFont(f);have=set(ft.getBestCmap())&left
        if not have:continue
        left-=have;o=subset.Options();o.layout_features=[];o.hinting=False;o.notdef_outline=True;s=subset.Subsetter(o);s.populate(unicodes=have);s.subset(ft);ft.flavor=None;p=f"/tmp/f_{name}_{i}.ttf";ft.save(p);parts.append(p)
    mm=Merger().merge(parts) if len(parts)>1 else TTFont(parts[0]);mm.flavor="woff2";mm.save(f"dist/fonts/{name}.woff2");print(name,len(parts),"missing",[chr(c) for c in left if c>127],os.path.getsize(f"dist/fonts/{name}.woff2"))
open(m,"w").write(sig)
