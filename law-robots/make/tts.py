# lines.json의 글을 Supertonic으로 읽어 wav/에 둔다. 로봇 소리는 뒤에 pack.py가 입힌다.
import json,os,sys,numpy as np,soundfile as sf
from supertonic import TTS
V={'n':('F1',1.0),'h':('F5',1.05),'k':('M2',.98),'r':('M4',1.12),'w':('M4',.92)}
def trim(x,r):
    e=np.convolve(np.abs(x),np.ones(441)/441,'same');i=np.nonzero(e>.012)[0]
    if len(i):x=x[max(0,i[0]-700):i[-1]+2200]
    x=x.copy();x[:300]*=np.linspace(0,1,300);x[-600:]*=np.linspace(1,0,600);rms=np.sqrt((x[np.abs(x)>.02]**2).mean());return np.clip(x*.14/rms,-.98,.98)
os.makedirs('wav',exist_ok=True);t=TTS();S={}
for k,v,s in json.load(open('lines.json')):
    if os.path.exists(f'wav/{k}.wav') and k not in sys.argv:continue
    n,sp=V[v];S[n]=S.get(n) or t.get_voice_style(n)
    x,_=t.synthesize(s if s[-1] in '.!?' else s+'.',S[n],total_steps=12,speed=sp,lang='ko');sf.write(f'wav/{k}.wav',trim(x.reshape(-1),44100),44100)
print('ok')
