# 달토끼 콩떡집 배경음악 세 곡. 굽는 틀은 와글와글 파티섬의 test/music/bgm.py(base.py)
import sys,base
from base import song,S,MIX,bake
S.clear()
song('shop',b=112,sw=.24,A='G Em C D G Em Am7 D',B='C G Am Em C G A7 D7',lead=(107,73),harm=75,comp=(12,'..x...x...x..xx.',58),comp2=(107,'x..x..x.x..x..x.',44,'arp'),bass=(32,'r.....r.5.....5.'),pad=(48,30),dr=dict(k='x.......x..x....',w='..x..x....x..x..',s='x.x.x.x.x.x.x.x.',t='x.....x.........'),
 a='g5/2 a5/1 b5/1 d6/2 b5/2|a5/1 b5/1 a5/1 g5/1 e5/4|g5/2 e5/1 g5/1 a5/2 g5/1 e5/1|d5/2 e5/1 g5/1 a5/4|b5/2 b5/1 a5/1 g5/2 b5/2|d6/2 e6/1 d6/1 b5/4|a5/1 b5/1 a5/1 g5/1 e5/2 g5/2|a5/3 b5/1 a5/2 -/2',
 bb='e6/2 d6/1 e6/1 g6/2 e6/2|d6/1 e6/1 d6/1 b5/1 g5/4|a5/2 b5/1 d6/1 e6/2 d6/2|b5/3 a5/1 g5/2 e5/2|g5/1 a5/1 b5/1 d6/1 e6/2 g6/2|d6/2 b5/2 g5/2 b5/2|a5/2 b5/1 a5/1 e5/2 a5/2|d6/2 b5/1 a5/1 d5/2 -/2')
song('tiger',b=146,sw=0,A='Em Em C D Em G Am B7',B='Am Em D G Am Em C B7',lead=(77,107),harm=61,comp=(45,'x..x..x.x..x..x.',66),comp2=(107,'..x...x...x...x.',52,'arp'),bass=(43,'r..r..r.r..r..5.'),pad=(48,40),dr=dict(k='x..x..x.x.......',m='....x.......x.xx',w='x.x.x.x.x.x.x.x.',t='x..x..x.........'),
 a='e5/2 g5/1 a5/1 b5/2 a5/1 g5/1|a5/1 b5/1 a5/1 g5/1 e5/4|g5/2 g5/1 a5/1 g5/1 e5/1 d5/2|a5/2 f#5/1 a5/1 d6/4|e6/2 d6/1 b5/1 e6/2 d6/1 b5/1|d6/1 b5/1 a5/1 g5/1 b5/4|a5/2 e5/1 a5/1 c6/2 a5/2|b5/2 f#5/2 d#6/2 b5/2',
 bb='a5/1 a5/1 e6/2 d6/1 c6/1 a5/2|b5/1 b5/1 e6/2 d6/1 b5/1 g5/2|a5/1 a5/1 d6/2 f#6/2 d6/2|b5/2 d6/2 g6/4|e6/1 d6/1 c6/1 a5/1 e6/2 c6/2|b5/1 a5/1 g5/1 e5/1 b5/2 g5/2|g5/2 c6/2 e6/2 g6/2|f#6/2 d#6/2 b5/2 -/2')
song('goblin',b=126,sw=.26,A='Am Am Dm E Am F Dm E7',B='F C Dm Am F C E E7',lead=(107,68),harm=71,comp=(45,'..x...x...x...x.',62),comp2=(12,'x...x..x..x.x...',46),bass=(32,'r...5...r.5.7...'),pad=(44,32),dr=dict(k='x.......x.......',t='......x.......x.',w='x..x..x...x.x...',l='....x.......x...'),
 a='a5/1 -/1 c6/1 a5/1 e5/2 a5/2|g5/1 a5/1 e5/1 d5/1 e5/2 -/2|d5/1 -/1 f5/1 d5/1 a5/2 f5/2|e5/1 g#5/1 b5/1 g#5/1 e5/2 -/2|a5/1 -/1 c6/1 a5/1 e6/2 c6/2|a5/1 c6/1 a5/1 g5/1 f5/2 a5/2|d6/1 c6/1 a5/1 f5/1 d5/2 f5/2|e5/2 g#5/1 b5/1 e5/2 -/2',
 bb='c6/2 a5/1 c6/1 f6/2 c6/2|e6/2 c6/1 g5/1 e5/4|f5/1 a5/1 d6/1 a5/1 f5/2 a5/2|e6/2 c6/1 b5/1 a5/4|a5/2 c6/1 a5/1 f5/2 a5/2|g5/2 c6/1 g5/1 e5/2 g5/2|b5/1 b5/1 g#5/1 b5/1 e6/2 d6/2|b5/2 g#5/2 e5/2 -/2')
for n in S: MIX[n]=[0,1,0,2.5]
bake(sys.argv[1])
