# 파티섬 배경음악: 여기 적힌 악보를 MIDI로 만들고, FluidR3 GM(MIT) 악기로 구워 이어 붙는 mp3로 만든다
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
L1='x...x...x...x...'
song('lobby',b=116,sw=.3,A='C Am7 Dm7 G7 C E7 F G7,C',B='F G Em Am F D7 G G7',lead=(78,71),harm=11,comp=(24,'..x...x...x...xx',62),comp2=(12,'x..x..x.x..x..x.',50),bass=(32,'r.....r.5.....5.'),pad=(48,34),dr=dict(k='x.......x.....x.',r='....x.......x...',h='x.x.x.x.x.x.x.x.',c='............x...',s='x.xxx.xxx.xxx.xx'),
 a='e5/1 g5/1 g5/2 a5/1 g5/1 e5/2|c5/1 e5/1 e5/2 d5/1 c5/1 a4/2|d5/1 f5/1 f5/2 e5/1 f5/1 a5/2|g5/3 -/1 b4/1 c5/1 d5/2|e5/1 g5/1 g5/2 a5/1 g5/1 c6/2|b5/1 g#5/1 e5/2 g#5/1 b5/1 d6/2|c6/1 a5/1 f5/2 a5/1 g5/1 f5/1 d5/1|g5/2 b5/2 c6/3 -/1',
 bb='a5/2 c6/2 a5/1 c6/3|b5/2 d6/2 b5/1 g5/3|g5/2 b5/2 g5/1 e5/3|a5/4 e5/1 a5/1 c6/2|a5/2 c6/2 d6/1 c6/1 a5/2|f#5/2 a5/2 c6/1 a5/1 f#5/2|g5/1 a5/1 b5/1 c6/1 d6/2 b5/2|g5/2 -/1 g5/1 a5/1 b5/1 d6/2')
song('board1',b=122,sw=.28,A='F F Bb C F Dm Gm7 C7,F',B='Bb F Gm Dm Bb F G7 C7',lead=(71,73),harm=12,comp=(45,'..x...x...x...x.',70),comp2=(12,'x.x..x.xx.x..x.x',46),bass=(32,'r...5...o...5...'),pad=(48,38),dr=dict(k='x.......x.......',r='....x.......x..x',h='..x...x...x...x.',t='....x.......x...',s='x.x.x.x.x.x.x.x.'),
 a='a5/2 f5/1 g5/1 a5/2 c6/2|f5/1 g5/1 a5/1 f5/1 c5/4|d5/1 f5/1 a#5/2 a5/1 g5/1 f5/2|e5/1 g5/1 c6/2 a#5/1 g5/1 e5/2|a5/2 f5/1 g5/1 a5/2 c6/2|d6/2 a5/1 f5/1 a5/4|g5/1 a5/1 a#5/1 d6/1 c6/1 a#5/1 g5/2|e5/2 g5/2 f5/3 -/1',
 bb='d6/3 c6/1 a#5/2 d6/2|c6/6 a5/2|a#5/3 a5/1 g5/2 a#5/2|a5/6 f5/2|g5/2 a#5/2 d6/2 f6/2|f6/2 c6/2 a5/4|b5/2 d6/2 g6/2 f6/2|e6/4 c6/1 d6/1 e6/1 g6/1')
song('board2',b=102,sw=0,A='D A Bm F#m G D Em7 A',B='G A F#m Bm G A D D7',lead=(8,68),harm=9,comp=(46,'x.x.x.x.x.x.x.x.',52,'arp'),comp2=(10,'....x.......x...',44),bass=(43,'r.......5.......'),pad=(49,54),dr=dict(j='x...x...x...x...',s='x.x.x.x.x.x.x.x.',w='............x...',k='x...............'),
 a='f#5/3 e5/1 d5/2 a5/2|e5/6 c#5/2|d5/3 c#5/1 b4/2 f#5/2|c#5/6 a4/2|b4/2 d5/2 g5/2 b5/2|a5/3 f#5/1 d5/4|g5/2 f#5/2 e5/2 b5/2|a5/6 -/2',
 bb='b5/3 a5/1 g5/2 b5/2|c#6/3 b5/1 a5/2 c#6/2|a5/2 c#6/2 f#6/4|d6/2 c#6/2 b5/4|b5/2 d6/2 g6/3 f#6/1|e6/2 c#6/2 a5/2 e6/2|d6/6 a5/2|f#5/2 a5/2 c6/2 d6/2')
song('board3',b=138,sw=.1,A='Cm Cm Fm Cm Ab Eb D7 G7',B='Eb Bb Cm Gm Ab Eb Fm G',lead=(21,56),harm=71,comp=(21,'....x.......x...',58),comp2=(28,'..x...x...x...x.',50),bass=(58,'r.......5.......'),pad=(48,30),dr=dict(k='x.......x.......',r='....x.......x.x.',h='x.x.x.x.x.x.x.x.',t='....x.......x...',w='......x.......x.'),
 a='c5/1 d#5/1 g5/1 d#5/1 c6/2 g5/2|g#5/1 g5/1 f#5/1 g5/1 d#5/2 c5/2|f5/1 g#5/1 c6/1 g#5/1 f6/2 c6/2|d#6/1 d6/1 b5/1 d6/1 c6/2 g5/2|c6/2 g#5/1 d#5/1 g#5/2 c6/2|a#5/2 g5/1 d#5/1 g5/2 a#5/2|a5/1 f#5/1 d5/1 f#5/1 a5/1 c6/1 a5/2|b5/1 g5/1 b5/1 d6/1 g6/2 -/2',
 bb='g5/3 g5/1 a#5/2 d#6/2|d6/3 c6/1 a#5/4|c6/3 c6/1 d#6/2 g6/2|d6/3 c6/1 a#5/2 g5/2|g#5/2 c6/2 d#6/2 c6/2|a#5/2 g5/2 d#5/4|f5/1 g5/1 g#5/1 a#5/1 c6/1 d6/1 d#6/1 f6/1|d6/2 b5/2 g5/2 g6/2')
song('game1',b=164,sw=0,A='C C F G Am Em F G',B='F G C Am F G C C7',lead=(56,66),harm=57,comp=(27,'..x...x...x...x.',74),comp2=(16,'..x...x...x...x.',46),bass=(33,'r.3.5.6.o.6.5.3.'),pad=(61,30),dr=dict(k='x.......x.x.....',n='....x.......x...',h='x.x.x.x.x.x.x.x.',o='..............x.'),
 a='g5/1 g5/1 c6/2 b5/1 c6/1 e6/2|d6/1 c6/1 g5/2 e5/1 g5/3|a5/1 a5/1 c6/2 a5/1 c6/1 f6/2|e6/1 d6/1 b5/2 g5/1 b5/3|c6/1 c6/1 e6/2 d6/1 c6/1 a5/2|b5/1 g5/1 e5/2 g5/1 b5/3|a5/1 c6/1 f6/1 e6/1 d6/1 c6/1 a5/1 c6/1|d6/2 g5/1 b5/1 d6/1 g6/3',
 bb='f6/3 e6/1 f6/2 c6/2|d6/3 c6/1 b5/2 g5/2|e6/3 d6/1 c6/2 g5/2|a5/2 c6/2 e6/2 a6/2|a6/2 g6/1 f6/1 c6/2 f6/2|g6/2 f6/1 d6/1 b5/2 d6/2|e6/1 g6/1 e6/1 c6/1 g5/1 c6/1 e6/1 g6/1|c6/2 a#5/2 c6/2 -/2')
song('game2',b=152,sw=0,A='Am Am F G Am C Dm E',B='F G Em Am F G Am E',lead=(81,30),harm=80,comp=(30,'x.xxx.xxx.xxx.xx',50,'pow'),comp2=(18,'x...x...x...x...',44),bass=(34,'r.rrr.rrr.rrr.rr'),pad=(48,48),dr=dict(k='x..x..x.x..x..x.',n='....x.......x...',h='x.x.x.x.x.x.x.x.',o='......x.......x.'),
 a='a5/1 e5/1 a5/1 c6/1 b5/1 a5/1 e6/2|d6/1 c6/1 b5/1 c6/1 a5/4|c6/1 a5/1 f5/1 a5/1 c6/1 f6/1 e6/2|d6/1 b5/1 g5/1 b5/1 d6/4|e6/1 a5/1 e6/1 a5/1 e6/1 g6/1 e6/2|e6/1 d6/1 c6/1 g5/1 c6/4|d6/1 f6/1 a6/1 f6/1 d6/1 c6/1 a5/2|g#5/1 b5/1 e6/1 b5/1 g#6/2 e6/2',
 bb='a5/4 c6/2 f6/2|g6/3 f6/1 d6/4|e6/4 b5/2 g6/2|a6/3 g6/1 e6/4|f6/2 e6/2 c6/2 a5/2|b5/2 d6/2 g6/2 b6/2|a6/3 e6/1 c6/2 a5/2|b5/2 g#5/2 e6/4')
song('game3',b=118,sw=.12,A='Dm7 G7 Dm7 G7 BbM7 C Dm7 A7',B='Gm7 C7 FM7 Bb Gm7 A7 Dm7 D7',lead=(66,4),harm=61,comp=(7,'x..x..x...xx..x.',58),comp2=(28,'..xx..xx..xx..xx',46),bass=(36,'r..r..o.r..5..o.'),pad=(48,34),dr=dict(k='x.....x...x.....',n='....x..x.x..x...',c='....x.......x...',h='xxxxxxxxxxxxxxxx',o='..............x.'),
 a='-/1 a5/1 c6/1 d6/2 c6/1 a5/2|g5/1 f5/1 d5/1 f5/2 g5/3|-/1 a5/1 c6/1 d6/2 f6/1 d6/2|c6/1 d6/1 b5/1 g5/5|a#5/2 d6/1 f6/2 d6/1 a#5/2|c6/2 e6/1 g6/2 e6/1 c6/2|d6/1 c6/1 a5/1 f5/1 a5/2 d6/2|c#6/2 a5/1 g5/1 e5/2 -/2',
 bb='d6/3 a#5/1 g5/2 a#5/2|c6/3 a#5/1 g5/2 e5/2|a5/3 c6/1 e6/2 c6/2|d6/6 f6/2|g6/2 f6/1 d6/2 a#5/1 d6/2|e6/2 c#6/1 a5/2 g5/1 a5/2|d6/2 d6/1 f6/2 a6/3|f#6/2 d6/2 c6/2 a5/2')
song('sneak',b=108,sw=.2,A='Gm Gm Cm D Gm Eb A7 D7',B='Eb Bb Cm Gm Cm Gm A7 D7',lead=(70,68),harm=13,comp=(45,'....x.......x...',72),comp2=(45,'..x...x...x...x.',48),bass=(45,'r...r...5...r.7.'),pad=(44,38),dr=dict(k='x...............',t='........x.......',l='x..x..x...x.x...',r='....x.......x...'),
 a='g4/1 -/1 a#4/1 -/1 d5/1 c#5/1 d5/2|a#4/1 -/1 g4/1 -/1 d4/2 -/2|c5/1 -/1 d#5/1 -/1 g5/1 f#5/1 g5/2|f#5/1 d5/1 a4/1 c5/1 d5/2 -/2|g5/1 -/1 a#5/1 -/1 a5/1 g5/1 d5/2|d#5/1 -/1 g5/1 -/1 a#5/2 g5/2|a5/1 g5/1 e5/1 c#5/1 e5/2 a5/2|f#5/2 a5/1 c6/1 d6/2 -/2',
 bb='a#5/3 g5/1 d#5/4|f5/3 d5/1 a#4/4|d#5/2 g5/2 c6/2 g5/2|d5/6 -/2|c6/2 a#5/2 g5/2 d#5/2|a#5/2 a5/2 g5/2 d5/2|c#5/1 e5/1 g5/1 a5/1 a#5/1 a5/1 g5/1 e5/1|d5/2 f#5/2 a5/2 c6/2')
song('brain',b=128,sw=.18,A='G Em C D G B7 C D,G',B='C D Bm Em C A7 D D7',lead=(13,79),harm=12,comp=(0,'..x...x...x...x.',58),comp2=(45,'x...x...x...x...',56),bass=(32,'r...5...r...5.7.'),pad=(89,30),dr=dict(k='x.......x.......',c='....x.......x...',h='..x...x...x...x.',l='x..x..x.....x...'),
 a='d5/1 g5/1 b5/2 a5/1 g5/1 d5/2|e5/1 g5/1 b5/2 a5/1 g5/1 e5/2|c5/1 e5/1 g5/2 c6/1 b5/1 a5/2|a5/1 b5/1 a5/1 f#5/1 d5/4|d5/1 g5/1 b5/2 d6/1 b5/1 g5/2|f#5/1 b5/1 d#6/2 b5/1 a5/1 f#5/2|g5/1 e5/1 c5/1 e5/1 g5/1 c6/1 b5/1 a5/1|b5/2 a5/2 g5/2 -/2',
 bb='e5/2 g5/2 c6/3 b5/1|a5/2 f#5/2 d5/4|d5/2 f#5/2 b5/3 a5/1|g5/2 e5/2 b4/4|c5/1 e5/1 g5/1 e5/1 c6/2 e6/2|c#6/1 a5/1 e5/1 a5/1 c#6/2 e6/2|d6/2 a5/2 f#5/2 a5/2|d6/1 c6/1 b5/1 a5/1 f#5/1 e5/1 d5/2')
song('boss',b=144,sw=0,A='Cm Ab Fm G Cm Ab Db G',B='Ab Bb Eb Cm Ab Bb G G7',lead=(60,56),harm=61,comp=(48,'xxxxxxxxxxxxxxxx',60,'ost'),comp2=(55,'x...............',40),bass=(43,'r.r.r.r.r.r.r.r.'),pad=(52,56),dr=dict(k='x.....x.x.....x.',n='....x.......x...',m='x.x...x.x.x.x...',h='x...x...x...x...'),
 a='c5/3 d5/1 d#5/2 g5/2|g#5/3 g5/1 d#5/4|f5/3 g5/1 g#5/2 c6/2|b5/4 g5/4|c6/3 b5/1 c6/2 d#6/2|d#6/3 d6/1 c6/2 g#5/2|c#6/2 g#5/2 f5/2 c#6/2|d6/4 b5/2 g5/2',
 bb='c6/4 d#6/4|d6/4 f6/4|g6/4 d#6/2 a#5/2|c6/4 g5/4|g#5/2 c6/2 d#6/2 g#6/2|a#5/2 d6/2 f6/2 a#6/2|g6/6 f6/1 d#6/1|d6/4 g5/4')
song('dance',b=126,sw=0,A='Am F C G Am F C G',B='F G Am Am F G C E',lead=(81,80),harm=80,comp=(90,'..x...x...x...x.',58),comp2=(81,'x.xx.xx.x.xx.xx.',34,'arp'),bass=(38,'..r...r...r...r.'),pad=(89,60),dr=dict(k=L1,c='....x.......x...',n='....x.......x...',o='..x...x...x...x.',h='xxxxxxxxxxxxxxxx'),
 a='a5/1 a5/1 e6/1 a5/1 d6/1 c6/1 b5/1 c6/1|a5/1 a5/1 e6/1 a5/1 f6/1 e6/1 c6/2|g5/1 g5/1 e6/1 g5/1 d6/1 c6/1 b5/1 c6/1|d6/1 b5/1 g5/1 b5/1 d6/2 g6/2|a5/1 a5/1 e6/1 a5/1 d6/1 c6/1 b5/1 c6/1|a5/1 a5/1 e6/1 a5/1 f6/1 e6/1 c6/2|g5/1 g5/1 e6/1 g5/1 d6/1 c6/1 b5/1 c6/1|b5/1 c6/1 d6/1 e6/1 g6/2 -/2',
 bb='c6/3 a5/3 f6/2|d6/3 b5/3 g6/2|e6/3 c6/3 a6/2|g6/1 e6/1 c6/1 e6/1 a5/4|c6/3 a5/3 f6/2|d6/3 b5/3 g6/2|g6/3 e6/3 c6/2|b5/2 e6/2 g#6/2 b6/2')
song('final',b=112,sw=0,A='C G Am F C F Gsus G',B='F G Em Am Dm G F,G C',lead=(56,60),harm=61,comp=(48,'x..x..x.x..x..x.',54),comp2=(46,'x.x.x.x.x.x.x.x.',46,'arp'),bass=(58,'r...r...5...r...'),pad=(52,50),dr=dict(k='x.......x.......',n='....x..x.x..x.xx',m='x...........x.x.',w='x...............',h='x.x.x.x.x.x.x.x.'),
 a='g5/1 g5/1 c6/3 d6/1 e6/2|d6/3 c6/1 b5/2 g5/2|c6/1 c6/1 e6/3 d6/1 c6/2|a5/3 b5/1 c6/2 a5/2|g5/1 g5/1 e6/3 f6/1 g6/2|f6/3 e6/1 d6/2 c6/2|d6/2 c6/2 d6/2 e6/2|d6/6 -/2',
 bb='a5/2 c6/2 f6/3 e6/1|d6/2 b5/2 g5/4|g5/2 b5/2 e6/3 d6/1|c6/2 a5/2 e5/4|f5/2 a5/2 d6/2 f6/2|e6/2 d6/2 b5/2 d6/2|c6/4 d6/4|c6/2 c6/1 c6/1 c6/2 -/2')
# 가락, 반주, 베이스, 북의 크기 맞춤(dB). bal.py로 잰 값에서 정함
MIX={'board3': [0.6, 0.9, -0.8, 3.5], 'game3': [-1.5, 0.8, 3.5, 2.5], 'boss': [-0.8, 3.5, 2.9, 0.2], 'lobby': [-2.0, 3.4, 0.7, 3.5], 'game1': [0.5, -1.9, -1.9, 3.5], 'board1': [-2.1, 0.2, 0.0, 3.5], 'sneak': [-0.2, 0.6, -1.9, 3.5], 'dance': [-16.0, -6.7, -2.7, 3.5], 'game2': [-15.4, -3.2, 1.0, 3.5], 'brain': [3.5, 1.0, -1.9, 2.4], 'board2': [1.4, 2.8, 2.5, 3.5], 'final': [0.2, 3.5, -2.8, 0.6]}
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
    g=MIX[n];gd=[g[0],g[0],g[1],g[1]-1.5,g[1]-1.5,g[2],g[1]-1.5,0,0,g[3]]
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
