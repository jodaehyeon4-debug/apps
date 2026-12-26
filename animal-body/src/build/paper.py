# 화면 상자에 까는 종이 결. 이어 붙여도 티가 나지 않게 가장자리를 돌려 만든다
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
def tile(name,base,seed,fib,amp,S=320):
    r=np.random.default_rng(seed);n=r.normal(0,1,(S,S))
    f=np.fft.fft2(n);k=np.hypot(*np.meshgrid(np.fft.fftfreq(S),np.fft.fftfreq(S)))
    def band(lo,hi): 
        q=np.real(np.fft.ifft2(f*((k>lo)&(k<hi))));return q/q.std()
    g=band(.004,.03)*.45+band(.05,.2)*.5+band(.2,.5)*.35
    im=Image.new('L',(S*3,S*3),128);d=ImageDraw.Draw(im)
    for _ in range(fib):
        x,y=r.uniform(0,S,2);a=r.uniform(0,6.28);l=r.uniform(6,26);b=r.uniform(-.5,.5);v=int(128+r.choice([-1,1])*r.uniform(20,70))
        for ox in range(3):
            for oy in range(3):
                pts=[(x+S*ox+np.cos(a+b*t)*l*t,y+S*oy+np.sin(a+b*t)*l*t) for t in (0,.33,.66,1)];d.line(pts,fill=v,width=1)
    fb=(np.asarray(im.filter(ImageFilter.GaussianBlur(.6)))[S:2*S,S:2*S].astype(float)-128)/12
    v=(g+fb*.6)*amp;c=np.clip(np.array(base)[None,None]+v[...,None]*np.array([1,.97,.9]),0,255).astype('uint8')
    Image.fromarray(c).save(f'dist/{name}.webp',quality=82);
tile('paper',(247,239,220),3,420,3.4);tile('kraft',(196,154,104),5,900,6.5)
