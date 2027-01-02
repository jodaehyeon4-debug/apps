# 째깍마을 배경음악: 여기 적힌 악보를 MIDI로 만들고, FluidR3 GM(MIT) 악기로 구워 이어 붙는 mp3로 만든다
# 쓰는 법: python3 bgm.py [곡 이름...]   필요한 것: fluidsynth, ffmpeg, fluid-soundfont-gm
import struct,subprocess,sys,random,re,os
import numpy as np
NN=dict(c=0,d=2,e=4,f=5,g=7,a=9,b=11)
def nn(s):
    m=re.match(r'([a-g])(#?)(\d)',s);return 12*(int(m[3])+1)+NN[m[1]]+(1 if m[2] else 0)
Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'M7':(0,4,7,11),'dim':(0,3,6,9),'sus':(0,5,7)}
def ch(s):
    m=re.match(r'([A-G])([#b]?)(.*)',s);r=NN[m[1].lower()]+{'#':1,'b':-1,'':0}[m[2]];return r%12,Q[m[3]]
def voice(c,lo=55):   # 가운데 음역에 모아 놓은 화음
    r,q=ch(c);return sorted(lo+((r+i-lo)%12) for i in q)
def mel(t):
    o=[];p=0
    for w in t.replace('|',' ').split():
        n,l=w.split('/');l=float(l)
        if n!='-':o.append((p,l,nn(n)))
        p+=l
    assert p==64,(p,t[:40]);return o
S={}
def song(n,**k):S[n]=k
# town과 night는 화음과 길이가 같다. 밤이 되면 같은 자리에서 악기만 바뀐다
song('title',b=104,sw=.24,A='F Am Bb C Dm Bb Gm7 C7,F',B='Bb C Am Dm Gm7 C F F7',lead=(10,73),harm=11,comp=(24,'x...x.x...x.x...',62,'arp'),comp2=(46,'x.x.x.x.x.x.x.x.',40,'arp'),bass=(32,'r.......5.......'),pad=(48,38),dr=dict(c='x...x...x...x...',l='..x...x...x...x.',s='x.x.x.x.x.x.x.x.'),
 a='c5/1 f5/1 a5/2 g5/1 f5/1 c5/2|e5/1 g5/1 c6/2 b5/1 a5/1 e5/2|d5/1 f5/1 a#5/2 a5/1 g5/1 f5/2|g5/3 e5/1 c5/4|f5/1 a5/1 d6/2 c6/1 a5/1 f5/2|a#5/2 a5/1 g5/1 f5/2 d5/2|g5/1 a5/1 a#5/1 d6/1 c6/2 a#5/2|e5/2 g5/2 f5/3 -/1',
 bb='d6/2 a#5/1 d6/1 f6/3 e6/1|e6/2 c6/1 g5/1 c6/4|c6/2 a5/1 c6/1 e6/3 d6/1|d6/2 a5/1 f5/1 a5/4|a#5/2 d6/2 c6/1 a#5/1 g5/2|a5/1 g5/1 e5/1 g5/1 c6/4|a5/2 c6/1 a5/1 f5/2 a5/2|a5/2 c6/2 d#6/2 c6/2')
TA='g5/2 e5/1 g5/1 c6/2 b5/1 a5/1|g5/2 e5/1 c5/1 e5/3 -/1|a5/2 f5/1 a5/1 c6/2 a5/2|g5/1 a5/1 b5/1 d6/1 g5/4|g5/2 e5/1 g5/1 c6/2 d6/1 e6/1|c6/2 a5/1 e5/1 a5/4|f5/1 a5/1 d6/1 c6/1 a5/2 f5/2|e5/2 d5/2 c5/3 -/1'
TB='c6/2 a5/1 c6/1 f6/3 e6/1|d6/2 b5/1 g5/1 b5/4|b5/2 g5/1 b5/1 e6/3 d6/1|c6/2 a5/1 e5/1 c6/4|a5/2 f5/1 a5/1 d6/2 c6/2|b5/1 a5/1 g5/1 b5/1 d6/4|e6/2 c6/1 g5/1 e5/2 g5/2|a5/2 b5/2 d6/2 b5/2'
TP=dict(A='C Em F G C Am Dm7 G7,C',B='F G Em Am Dm7 G C G7')
song('town',b=112,sw=.3,**TP,lead=(12,78),harm=11,comp=(25,'..x...x...x...x.',68),comp2=(45,'x..x..x.x..x..x.',50),bass=(32,'r...5...r...5.6.'),pad=(48,34),dr=dict(k='x.......x.......',r='....x.......x...',h='..x...x...x...x.',c='x...x...x...x...',l='..x...x...x...x.'),a=TA,bb=TB)
song('night',b=112,sw=.3,**TP,lead=(10,79),harm=88,comp=(46,'x...x...x...x...',50,'arp'),comp2=(11,'....x.......x...',36),bass=(35,'r.......5.......'),pad=(89,46),dr=dict(l='x...x...x...x...',s='..x...x...x...x.'),a=TA,bb=TB)
song('chase',b=168,sw=0,A='Am Am Dm E Am F G E',B='F G C Am Dm G E E7',lead=(71,72),harm=68,comp=(45,'x.x.x.x.x.x.x.x.',66),comp2=(28,'..x...x...x...x.',58),bass=(32,'r.5.r.5.r.5.o.5.'),pad=(48,40),dr=dict(k='x...x...x...x...',n='....x.......x..x',h='x.x.x.x.x.x.x.x.',l='x...x...x...x...'),
 a='a5/1 b5/1 c6/1 a5/1 e5/2 a5/2|c6/1 b5/1 a5/1 b5/1 e5/4|d5/1 f5/1 a5/1 d6/1 c6/1 a5/1 f5/2|e5/1 g#5/1 b5/1 e6/1 d6/2 b5/2|a5/1 b5/1 c6/1 a5/1 e6/2 a5/2|f6/1 e6/1 c6/1 a5/1 f5/2 a5/2|g5/1 b5/1 d6/1 g6/1 f6/1 d6/1 b5/2|e6/2 b5/1 g#5/1 e5/2 -/2',
 bb='f6/3 c6/1 a5/2 c6/2|g6/3 d6/1 b5/2 d6/2|e6/1 g6/1 e6/1 c6/1 g5/2 c6/2|a5/1 c6/1 e6/1 c6/1 a5/4|d6/1 f6/1 a6/1 f6/1 d6/2 a5/2|b5/1 d6/1 g6/1 d6/1 b5/2 g5/2|g#5/2 b5/2 e6/2 g#6/2|b6/2 g#6/1 e6/1 d6/2 b5/2')
song('arena',b=148,sw=0,A='Dm Dm Bb C Dm Gm A A7',B='F C Gm Dm Bb C A A7',lead=(61,56),harm=60,comp=(48,'x.xxx.xxx.xxx.xx',58,'ost'),comp2=(9,'x...x...x...x...',46),bass=(38,'r.r.r.o.r.r.r.5.'),pad=(52,44),dr=dict(k='x.....x.x.......',n='....x.......x...',h='x.x.x.x.x.x.x.x.',c='x...x...x...x...',l='..x...x...x...x.'),
 a='d5/2 f5/1 a5/1 d6/3 c6/1|a5/2 f5/1 a5/1 d5/4|a#5/2 a5/1 a#5/1 d6/2 f6/2|e6/3 d6/1 c6/2 g5/2|f6/2 d6/1 a5/1 f5/2 a5/2|g5/1 a5/1 a#5/1 d6/1 g6/2 d6/2|c#6/2 e6/1 c#6/1 a5/2 e6/2|c#6/2 a5/1 g5/1 e5/2 a5/2',
 bb='a5/3 c6/1 f6/3 e6/1|g6/3 e6/1 c6/4|d6/2 a#5/1 d6/1 g6/2 f6/2|f6/2 d6/1 a5/1 d6/4|a#5/1 d6/1 f6/1 a#6/1 a6/2 f6/2|g6/2 e6/2 c6/2 e6/2|e6/3 c#6/1 a5/2 c#6/2|e6/2 g6/2 a6/2 -/2')
MIX={}
DR=dict(k=(36,104),n=(38,98),r=(37,70),h=(42,52),o=(46,62),c=(39,76),t=(54,56),s=(70,42),j=(83,64),w=(51,46),m=(47,96),l=(77,62))
TQ=480;T16=TQ//4
def build(n,rep=2):
    s=S[n];R=random.Random(7);ev=[];sw=s['sw']
    def tm(x):  # x: 16분음표 단위. 짝지은 8분의 뒤를 밀어 흔들림을 준다
        b=int(x//4);r=x-b*4;r=r*(2+2*sw)/2 if r<2 else (2+2*sw)+(r-2)*(2-2*sw)/2;return int(round((b*4+r)*T16))
    def note(c,p,x,l,v,off=0):
        a=tm(x)+off;b=max(a+20,tm(x+l)+off-6);v=max(1,min(127,int(v+R.uniform(-4,4))));ev.append((a,1,bytes([0x90|c,p,v])));ev.append((b,0,bytes([0x80|c,p,0])))
    prog=[(0,s['lead'][0],64,100),(1,s['lead'][1],64,98),(2,s['harm'],40,78),(3,s['comp'][0],88,88),(4,s['comp2'][0],34,80),(5,s['bass'][0],64,104),(6,s['pad'][0],64,80),(9,0,64,100)]
    rv={0:60,1:62,2:60,3:44,4:55,5:12,6:75,9:26}
    g=MIX.get(n,[0,1.5,1,1.5]);gd=[g[0],g[0],g[1],g[1]-1.5,g[1]-1.5,g[2],g[1]-1.5,0,0,g[3]]
    for c,p,pan,vol in prog:
        vol=max(1,min(127,round((86 if c<2 or c in(5,9) else vol)*10**(gd[c]/40))))
        for m in ([0xC0|c,p],[0xB0|c,10,pan],[0xB0|c,7,vol],[0xB0|c,91,rv[c]],[0xB0|c,93,20 if c in(3,4,6) else 0]):ev.append((0,-1,bytes(m)))
    form='AABA'
    for k in range(rep):
        for si,sec in enumerate(form):
            base=(k*4+si)*8*16;cs=s[sec].split();m=mel(s['a' if sec=='A' else 'bb']);full=si in(1,3);L=0 if sec=='A' else 1
            for p,l,q in m:
                note(L,q,base+p*2,l*2*.93,100 if sec=='A' else 98)
                b=int(p//8);c=cs[b].split(',');c=c[-1 if p%8>=4 else 0];r,qq=ch(c)
                if full:
                    h=max((x for x in range(q-10,q-2) if (x-r)%12 in qq),default=q-12);note(2,h,base+p*2,l*2*.9,74)
                if si==3 and s['lead'][1]!=s['lead'][0]:note(1,q-(12 if q>74 else 0),base+p*2,l*2*.9,62)
            for b in range(8):
                x0=base+b*16;c2=cs[b].split(',')
                for h,c in enumerate(c2):
                    ln=16//len(c2);x1=x0+h*ln;V=voice(c);r,qq=ch(c)
                    for q in voice(c,53):note(6,q,x1,ln*.98,58+(8 if sec=='B' else 0))
                    B=36+((r-36)%12) if r>=4 else 36+r
                    if s['bass'][0] in(45,):B+=12
                    for i in range(ln):
                        z=s['bass'][1][(h*ln+i)%16]
                        if z!='.':
                            d=dict(r=0,o=12,**{'3':qq[1],'5':qq[2],'6':9,'7':10}).get(z,0);nx=next((j for j in range(1,17) if s['bass'][1][(h*ln+i+j)%16]!='.'),4);note(5,B+d,x1+i,min(nx,4)*.88,96)
                        for ci,(cc,first) in enumerate(((s['comp'],3),(s['comp2'],4))):
                            if ci==1 and si==0:continue
                            if cc[1][(h*ln+i)%16]=='.':continue
                            md=cc[3] if len(cc)>3 else '';v=cc[2]+(6 if i%4==0 else 0)
                            if md=='arp':
                                a=V+[q+12 for q in V];note(first,a[[0,1,2,3,4,3,2,1][((h*ln+i)//2)%8]%len(a)]+(12 if s['b']<110 else 0),x1+i,2.6,v)
                            elif md=='ost':
                                a=[V[0],V[1],V[2],V[1]];note(first,a[(i)%4]+(12 if (b%2) else 0),x1+i,.8,v+(14 if i%4==0 else 0))
                            elif md=='pow':
                                rr=40+((r-40)%12);acc=i%8 in(0,6);[note(first,q,x1+i,1.7 if acc else .7,v+(18 if acc else 0)) for q in(rr,rr+7,rr+12)]
                            else:
                                for j,q in enumerate(V):note(first,q+(0 if ci==0 else 12),x1+i,1.1 if s['b']>110 else 1.6,v,off=j*(5 if cc[0] in(24,27) else 1))
                fill=b==7;half=b==3
                for t,pt in s['dr'].items():
                    p,v=DR[t]
                    for i in range(16):
                        if pt[i]=='.':continue
                        if fill and i>=8 and t in'nrchos' :continue
                        note(9,p,x0+i,.5,v*(1 if i%4==0 or t not in'hsj' else .72)*(.9 if si==0 else 1))
                if fill:
                    soft=s['b']<112;P=[(8,38),(10,38),(11,38),(12,50),(13,47),(14,45),(15,43)] if not soft else [(8,37),(12,81),(14,81)]
                    for i,p in P:note(9,p,x0+i,.5,(66 if soft else 80)+i*2)
                if b==0 and s['b']>=112:note(9,49,x0,2,70 if si else 84)
                if half and s['b']>=112:note(9,46,x0+14,1,66)
    ev.sort(key=lambda e:(e[0],e[1]));out=b'';pt=0
    def vl(v):
        o=[v&127];v>>=7
        while v:o.append((v&127)|128);v>>=7
        return bytes(o[::-1])
    us=int(6e7/s['b']);out+=vl(0)+b'\xff\x51\x03'+us.to_bytes(3,'big')
    for t,_,d in ev:out+=vl(t-pt)+d;pt=t
    out+=vl(TQ*8)+b'\xff\x2f\x00';open(f'{n}.mid','wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,TQ)+b'MTrk'+struct.pack('>I',len(out))+out);return 32*4*60/s['b']
def bake(n):
    L=build(n);run=lambda *a:subprocess.run(a,check=True,capture_output=True,text=True).stderr
    run('fluidsynth','-ni','-q','-g','.22','-r','44100','-o','synth.reverb.room-size=.62','-o','synth.reverb.level=.7','-o','synth.reverb.width=.8','-F',f'{n}.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',f'{n}.mid')
    f=f'atrim={L:.6f}:{2*L+1.5:.6f},asetpts=PTS-STARTPTS,highpass=f=32,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=3200:t=q:w=.8:g=1.5,treble=g=2:f=9000,acompressor=threshold=-18dB:ratio=2.2:attack=12:release=160:makeup=1.5'
    e=run('ffmpeg','-hide_banner','-i',f'{n}.wav','-af',f+',ebur128','-f','null','-');I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]);g=-15.5-I
    run('ffmpeg','-y','-i',f'{n}.wav','-af',f+f',volume={g:.2f}dB,alimiter=limit=.89:level=0','-ar','44100','-f','s16le','-ac','2',f'{n}.raw')
    # 끝과 처음을 0.06초 겹쳐 이음매를 없앤다. 뒤에는 처음 부분을 조금 더 붙여 둔다
    x=np.fromfile(f'{n}.raw',np.int16).reshape(-1,2).astype(np.float32);k=round(L*44100);h=2646;w=np.linspace(0,1,h,dtype=np.float32)[:,None];y=x[:k].copy();y[:h]=x[:h]*np.sqrt(w)+x[k:k+h]*np.sqrt(1-w);np.clip(np.vstack([y,y[:44100]]),-32700,32700).astype(np.int16).tofile(f'{n}.raw')
    run('ffmpeg','-y','-f','s16le','-ar','44100','-ac','2','-i',f'{n}.raw','-b:a','112k',f'out/{n}.mp3');print(n,round(L,4),'s',f'{I} LUFS',os.path.getsize(f'out/{n}.mp3')//1024,'KB',flush=True)
os.makedirs('out',exist_ok=True)
if __name__=="__main__":
  for n in sys.argv[1:] or S:bake(n)
