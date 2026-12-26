# wav/를 역할에 맞게 다듬어 voice/*.mp3와 길이표(list.json)로 만든다: python pack.py wav폴더 voice폴더
import json,os,subprocess,sys,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
W,O=sys.argv[1:3];os.makedirs(O,exist_ok=True)
def robot(x,r):
    # 쇳소리: 낮은 떨림을 섞고 아주 짧은 메아리를 겹친다
    t=np.arange(len(x))/r;y=x*.55+x*np.sign(np.sin(2*np.pi*62*t))*.35
    for d,g in((.0045,.45),(.0091,.28)):
        n=int(d*r);z=np.zeros_like(y);z[n:]=y[:-n];y=y+z*g
    return y*.8
def one(q):
    k,v,s=q;x,r=sf.read(f'{W}/{k}.wav');sr=r
    if v in'rw':x=robot(x,r)
    if v=='k':sr=int(r*.9)
    x=np.clip(x,-.98,.98);f=f'{O}/{k}.mp3'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af','highpass=f=90','-ar','32000','-b:a','48k','-map_metadata','-1',f],input=x.astype('float32').tobytes(),check=True);return k,round(len(x)/sr,2)
with ThreadPoolExecutor(4) as e:L=dict(e.map(one,json.load(open(f'{W}/../lines.json'))))
json.dump(L,open(f'{O}/list.json','w'),separators=(',',':'))
