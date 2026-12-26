# 첫 화면 제목의 글자 윤곽을 뽑아 3D 찰흙 글자의 본으로 쓴다
import json
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
D='/mnt/project-files/anti-slop/fonts/'
fs=[TTFont(D+'bagel-fat-one.woff2'),TTFont(D+'bagel-fat-one-latin.woff2')];out={}
for ch in '이몸으로갈수있을까?':
    for f in fs:
        g=f.getBestCmap().get(ord(ch))
        if not g: continue
        gs=f.getGlyphSet();p=DecomposingRecordingPen(gs);gs[g].draw(p);u=f['head'].unitsPerEm
        cmd=[]
        for op,a in p.value:
            if op=='qCurveTo':
                pts=list(a)
                for i in range(len(pts)-1):
                    c=pts[i];e=pts[i+1] if i==len(pts)-2 else ((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2)
                    cmd.append(['Q']+[round(v/u,4) for v in (*c,*e)])
            elif op!='closePath' and op!='endPath': cmd.append([{'moveTo':'M','lineTo':'L','curveTo':'C'}[op]]+[round(v/u,4) for q in a for v in q])
        out[ch]=[round(gs[g].width/u,4),cmd];break
    else: print('없음',ch)
json.dump(out,open('src/title.json','w'),ensure_ascii=False,separators=(',',':'));print(len(out),{k:v[0] for k,v in out.items()})
