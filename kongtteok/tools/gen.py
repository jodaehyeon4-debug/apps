import json,sys,re,subprocess,numpy as np
from supertonic import TTS
L=json.load(open('lines.json'));part,of=int(sys.argv[1]),int(sys.argv[2]);only=sys.argv[3].split(',') if len(sys.argv)>3 else None
t=TTS(model_dir='/tmp/tts',auto_download=False,intra_op_num_threads=1,inter_op_num_threads=1);V={v:t.get_voice_style(voice_name=v) for v in ['F2','F1','F4','M2','M3']}
def who(k):
    if k[:2] in('tg','tw') and k!='twin':return ['M2']
    if k[:2] in('gb','gw'):return ['M3']
    if re.match(r'sp\d+$|p[1-6]$|under$|over$|bye$|br\d+$|rest$|br_no$|rush$',k):return ['F1','F4']
    return ['F2']
J=[(k,v) for k in L if not only or k in only for v in who(k)]
for k,v in J[part::of]:
    n=k if len(who(k))==1 else f'{k}_{v}';sp=.98 if v=='F2' else 1.05
    w,_=t.synthesize(L[k],voice_style=V[v],lang='ko',speed=sp,total_steps=12);w=np.asarray(w).reshape(-1)
    e=np.abs(w)>.012;i=np.where(e)[0];a,b=max(0,i[0]-1500),min(len(w),i[-1]+4500);w=w[a:b];w[-900:]*=np.linspace(1,0,900)
    w=w/np.sqrt(np.mean(w[np.abs(w)>.02]**2))*.13;w=np.clip(w,-.97,.97);t.save_audio(w[None].astype(np.float32),f'wav/{n}.wav')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'wav/{n}.wav','-ac','1','-ar','32000','-b:a','48k',f'mp3/{n}.mp3'],check=True)
